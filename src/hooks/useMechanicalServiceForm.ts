import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { MechanicalService, MechanicalServiceStep } from "../models/mechanicalService";

import { fetchMechanicalService } from "../api/fetchMechanicalService";
import { updateMechanicalService } from "../api/mechanicalService";
import { createMechanicalService } from "../api/mechanicalService";

import { MechanicalServiceSteps } from "../enums/mechanicalServiceSteps";

export const useMechanicalServiceForm = () => {
  const [loading, setLoading] = useState(true);
  const [serviceId, setServiceId] = useState<string | null>(null);
  const [service, setService] = useState<MechanicalService | null>(null);
  const [step, setStep] = useState<MechanicalServiceStep>();
  const [disabledAllFields, setDisabledAllFields] = useState(false);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const serviceId = searchParams.get("service-id");
      if (serviceId) {
        const service = await fetchMechanicalService(serviceId);
        if (service) {
          setServiceId(serviceId);
          setService(service);
        }
      }
      setLoading(false);
    };

    fetchData();
  }, []);

  const setMechanicalServiceStep = (steps: MechanicalServiceStep[], mechanicalServiceStep: MechanicalServiceSteps) => {
    const step = steps.find(step => step.step === mechanicalServiceStep);
    setStep(step);
    setDisabledAllFields(!!step?.checkOutAt)
  }

  const setMechanicalServiceStepValue = (mechanicalServiceStep: MechanicalServiceSteps, attr: string, value: any) => {
    const steps = service?.steps ?? [];
    const index = steps.findIndex(step => step.step === mechanicalServiceStep);
    if (index !== -1) {
      steps[index] = { ...steps[index], [attr]: value };
    }
    service ? setService({ ...service, steps }) : null;
  }

  const isValidStep = (requiredFields: string[]): boolean => {
    if (!service) return false;
    return requiredFields.every(field => {
      const value = service[field as keyof MechanicalService];
      return value !== undefined && value !== null && value !== "";
    });
  }

  const save = async (): Promise<boolean> => {
    setLoading(true);
    try {
      let success;
      if (serviceId) {
        success = await updateMechanicalService(service!);
      } else {
        success = await createMechanicalService(service!);
      }
      setLoading(false);
      return !!success;
    } catch (error: any) {
      console.error("Erro ao salvar:", error);
      setLoading(false);
      // TODO: Implement error handling
      return false;
    }
  }

  return {
    loading,
    step,
    service,
    setService,
    serviceId,
    isValidStep,
    save,
    setMechanicalServiceStep,
    setMechanicalServiceStepValue,
    disabledAllFields,
  };
}; 