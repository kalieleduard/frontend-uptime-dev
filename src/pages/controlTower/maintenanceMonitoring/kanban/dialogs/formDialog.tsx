import { useEffect } from "react";
import { Dialog } from "@rio-cloud/rio-uikit";
import CallForm from "../components/form/callForm";
import { MechanicalService, MechanicalServiceStep } from "../../../../../models/mechanicalService";
import { useMechanicalServiceForm } from "../../../../../hooks/useMechanicalServiceForm";
import { MechanicalServiceSteps } from "../../../../../enums/mechanicalServiceSteps";
import ScreeningForm from "../components/form/screeningForm";
import DisplacementForm from "../components/form/displacementForm";
import SecondDiagnosisForm from "../components/form/secondDiagnosisForm";
import RemovalForm from "../components/form/removalForm";
import ThirdDiagnosisForm from "../components/form/thirdDiagnosisForm";
import FourthDiagnosisForm from "../components/form/fourthDiagnosisForm";
import AnalysisWarrantyForm from "../components/form/analysisWarrantyForm";
import CustomerOkForm from "../components/form/customerOkForm";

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
        step: stepForm,
        setMechanicalServiceStep,
        setMechanicalServiceStepValue,
        isValidStep,
        loading,
        save
    } = useMechanicalServiceForm();

    useEffect(() => {
        if (service) {
            setMechanicalServiceStep(service.steps ?? [], step?.step ?? MechanicalServiceSteps.SUMMARY);
            setServiceForm(service);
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
            case MechanicalServiceSteps.SCREENING:
                return <ScreeningForm
                    service={serviceForm}
                    setService={setServiceForm}
                    setMechanicalServiceStepValue={setMechanicalServiceStepValue}
                    step={stepForm}
                    isValidStep={isValidStep}
                    loading={loading}
                    save={save}
                    onClose={onClose}
                />;
            case MechanicalServiceSteps.DISPLACEMENT:
                return <DisplacementForm
                    service={serviceForm}
                    setService={setServiceForm}
                    setMechanicalServiceStepValue={setMechanicalServiceStepValue}
                    step={stepForm}
                    isValidStep={isValidStep}
                    loading={loading}
                    save={save}
                    onClose={onClose}
                />;
            case MechanicalServiceSteps.SECOND_DIAGNOSIS:
                return <SecondDiagnosisForm
                    service={serviceForm}
                    setService={setServiceForm}
                    setMechanicalServiceStepValue={setMechanicalServiceStepValue}
                    step={stepForm}
                    isValidStep={isValidStep}
                    loading={loading}
                    save={save}
                    onClose={onClose}
                />;
            case MechanicalServiceSteps.REMOVAL:
                return <RemovalForm
                    service={serviceForm}
                    setService={setServiceForm}
                    setMechanicalServiceStepValue={setMechanicalServiceStepValue}
                    step={stepForm}
                    isValidStep={isValidStep}
                    loading={loading}
                    save={save}
                    onClose={onClose}
                />;
            case MechanicalServiceSteps.THIRD_DIAGNOSIS:
                return <ThirdDiagnosisForm
                    service={serviceForm}
                    setService={setServiceForm}
                    setMechanicalServiceStepValue={setMechanicalServiceStepValue}
                    step={stepForm}
                    isValidStep={isValidStep}
                    loading={loading}
                    save={save}
                    onClose={onClose}
                />;
            case MechanicalServiceSteps.FOURTH_DIAGNOSIS:
                return <FourthDiagnosisForm
                    service={serviceForm}
                    setService={setServiceForm}
                    setMechanicalServiceStepValue={setMechanicalServiceStepValue}
                    step={stepForm}
                    isValidStep={isValidStep}
                    loading={loading}
                    save={save}
                    onClose={onClose}
                />;
            case MechanicalServiceSteps.ANALYSIS_WARRANTY:
                return <AnalysisWarrantyForm
                    service={serviceForm}
                    setService={setServiceForm}
                    setMechanicalServiceStepValue={setMechanicalServiceStepValue}
                    step={stepForm}
                    isValidStep={isValidStep}
                    loading={loading}
                    save={save}
                    onClose={onClose}
                />;
            case MechanicalServiceSteps.CUSTOMER_OK:
                return <CustomerOkForm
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