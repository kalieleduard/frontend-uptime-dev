import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { getUserProfile } from "../configuration/login/loginSlice";
import { MechanicalService } from "../models/mechanicalService";
import { fetchMechanicalService } from "../api/fetchMechanicalService";
import { updateMechanicalService } from "../api/mechanicalService";
import { createMechanicalService } from "../api/mechanicalService";
import { MechanicalServiceSteps } from "../enums/mechanicalServiceSteps";

export const useMechanicalServiceForm = () => {
  const [loading, setLoading] = useState(true);
  const [step, setStep] = useState(MechanicalServiceSteps.SUMMARY);
  const [service, setService] = useState<MechanicalService | null>(null);
  const [serviceId, setServiceId] = useState<string | null>(null);
  const [searchParams] = useSearchParams();
  const userProfile = useSelector(getUserProfile);
  const navigate = useNavigate();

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

  const isValidStep = (currentStep: number): boolean => {
    if (!service) return false;

    switch (currentStep) {
      case MechanicalServiceSteps.SUMMARY:
        return !!(
          service.chassis &&
          service.vehicleModel &&
          service.licensePlate &&
          service.vehicleType &&
          service.vehicleName &&
          service.customer
        );

      case MechanicalServiceSteps.CALL:
        return !!(
          service.driverName &&
          service.driverLocation &&
          service.mechanicLocation &&
          service.towTruckLocation &&
          service.occurrenceType
        );

      case MechanicalServiceSteps.TRIAGE:
        return !!(
          service.serviceCriticality &&
          service.observations &&
          service.isUnitStopped
        );

      case MechanicalServiceSteps.DISPLACEMENT:
        return !!(
          service.driverLocation &&
          service.mechanicLocation &&
          service.towTruckLocation
        );

      case MechanicalServiceSteps.SECOND_DIAGNOSIS:
        return !!(
          service.moduleSpnFmi &&
          service.report &&
          service.visualInspection
        );

      case MechanicalServiceSteps.REMOVAL:
        return !!(
          service.driverLocation &&
          service.mechanicLocation &&
          service.towTruckLocation
        );

      case MechanicalServiceSteps.THIRD_DIAGNOSIS:
        return !!(
          service.moduleSpnFmi &&
          service.report &&
          service.visualInspection
        );

      case MechanicalServiceSteps.FOURTH_DIAGNOSIS:
        return !!(
          service.tasNumber &&
          service.tasStatus &&
          service.report
        );

      case MechanicalServiceSteps.ANALYSIS_WARRANTY:
        return !!(
          service.report &&
          service.serviceValidationChecklist
        );

      case MechanicalServiceSteps.CUSTOMER_OK:
        return !!(
          service.report &&
          service.serviceValidationChecklist
        );

      case MechanicalServiceSteps.PARTS:
        return !!(
          service.partsStatus &&
          service.partsList &&
          service.orderNumber
        );

      case MechanicalServiceSteps.PARTS_IN_TRANSIT:
        return !!(
          service.partsStatus &&
          service.orderStatus &&
          service.partsOrderDate
        );

      case MechanicalServiceSteps.AWAITING_REPAIR:
        return !!(
          service.partsStatus &&
          service.orderStatus &&
          service.partsEstimatedDate
        );

      case MechanicalServiceSteps.REPAIR:
        return !!(
          service.repairSolution &&
          service.estimatedRepairTime &&
          service.report
        );

      case MechanicalServiceSteps.INSPECTION:
        return !!(
          service.serviceValidationChecklist &&
          service.report
        );

      case MechanicalServiceSteps.RELEASE:
        return !!(
          service.serviceValidationChecklist &&
          service.report
        );

      case MechanicalServiceSteps.MECHANICAL_ASSISTANCE:
        return !!(
          service.driverLocation &&
          service.mechanicLocation &&
          service.towTruckLocation
        );

      case MechanicalServiceSteps.SHAREPOINT:
        return true; // This step is for documentation purposes only

      default:
        return false;
    }
  };

  const save = async () => {
    setLoading(true);
    try {
      if (serviceId) {
        await updateMechanicalService(service!);
      } else {
        await createMechanicalService(service!);
      }
      setLoading(false);
      navigate("/control-tower/requests/mechanical-service");
    } catch (error: any) {
      console.error("Erro ao salvar:", error);
      setLoading(false);
      // TODO: Implement error handling
    }
  };

  const nextStep = () => {
    if (isValidStep(step)) {
      setStep(step + 1);
    }
  };

  const previousStep = () => {
    if (step > MechanicalServiceSteps.SUMMARY) {
      setStep(step - 1);
    }
  };

  return {
    loading,
    step,
    setStep,
    service,
    setService,
    serviceId,
    MechanicalServiceSteps,
    isValidStep,
    save,
    nextStep,
    previousStep,
  };
}; 