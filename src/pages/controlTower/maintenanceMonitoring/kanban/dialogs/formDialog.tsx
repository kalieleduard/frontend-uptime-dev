import { useEffect } from "react";
import { Dialog } from "@rio-cloud/rio-uikit";
import CallForm from "../components/form/callForm";
import { MechanicalService, MechanicalServiceStep } from "../../../../../models/mechanicalService";
import { useMechanicalServiceForm } from "../../../../../hooks/useMechanicalServiceForm";
import { MechanicalServiceSteps } from "../../../../../enums/mechanicalServiceSteps";

interface IFormDialogProps {
    showDialog: boolean;
    onClose: () => void;
    service: MechanicalService | null;
    step: MechanicalServiceStep | null;
}

export const FormDialog = ({ showDialog, onClose, service, step }: IFormDialogProps) => {
    const {
        service: serviceForm,
        setService: setServiceForm,
        setMechanicalServiceStep,
        setMechanicalServiceStepValue,
        step: stepForm,
        isValidStep,
        loading,
        save
    } = useMechanicalServiceForm();

    useEffect(() => {
        if (service) {
            setServiceForm(service);
            setMechanicalServiceStep(step?.step ?? MechanicalServiceSteps.SUMMARY);
        }
    }, [service]);

    const form = () => {
        switch (step?.step) {
            case MechanicalServiceSteps.CALL:
                return <CallForm
                    service={serviceForm}
                    setService={setServiceForm}
                    setMechanicalServiceStepValue={setMechanicalServiceStepValue}
                    step={stepForm}
                    isValidStep={isValidStep}
                    loading={loading}
                    save={save}
                    onClose={onClose}
                />;
            default:
                return null;
        }
    }

    return (
        <Dialog
            title="Dados da ocorrência"
            show={showDialog}
            onClose={onClose}
            showCloseButton
            bsSize="xl"
            body={(
                form()
            )}
        />
    );
};