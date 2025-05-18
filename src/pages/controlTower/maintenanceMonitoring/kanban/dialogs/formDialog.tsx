import { useEffect, useState } from "react";
import { Dialog } from "@rio-cloud/rio-uikit";
import { MechanicalService, MechanicalServiceStep } from "../../../../../models/mechanicalService";
import { useMechanicalServiceForm } from "../../../../../hooks/useMechanicalServiceForm";
import { MechanicalServiceSteps } from "../../../../../enums/mechanicalServiceSteps";

import CallForm from "../components/form/callForm";
import ScreeningForm from "../components/form/screeningForm";
import DisplacementForm from "../components/form/displacementForm";
import SecondDiagnosisForm from "../components/form/secondDiagnosisForm";
import RemovalForm from "../components/form/removalForm";
import ThirdDiagnosisForm from "../components/form/thirdDiagnosisForm";
import FourthDiagnosisForm from "../components/form/fourthDiagnosisForm";
import AnalysisWarrantyForm from "../components/form/analysisWarrantyForm";
import CustomerOkForm from "../components/form/customerOkForm";
import PartsForm from "../components/form/partsForm";
import PartsInTransitForm from "../components/form/partsInTransitForm";
import AwaitingRepairForm from "../components/form/awaitingRepairForm";
import RepairForm from "../components/form/repairForm";
import ReleaseForm from "../components/form/releaseForm";

import ChangeStepForm from "../components/changeStepForm";

interface IFormDialogProps {
    showDialog: boolean;
    onClose: () => void;
    service: MechanicalService | null;
    step: MechanicalServiceStep | null;
    checkInService: (service: MechanicalService, step: MechanicalServiceSteps) => Promise<boolean>;
    checkOutService: (service: MechanicalService, step: MechanicalServiceSteps) => Promise<boolean>;
}

export const FormDialog = ({ showDialog, onClose, service, step, checkInService, checkOutService }: IFormDialogProps) => {
    const {
        service: serviceForm,
        setService: setServiceForm,
        step: stepForm,
        setMechanicalServiceStep,
        setMechanicalServiceStepValue,
        isValidStep,
        loading,
        save,
        disabledAllFields
    } = useMechanicalServiceForm();

    const [view, setView] = useState<"form" | "changeStep">("form");

    useEffect(() => {
        if (service) {
            setMechanicalServiceStep(service.steps ?? [], step?.step ?? MechanicalServiceSteps.CALL);
            setServiceForm(service);
        }
        setView("form");
    }, [service, step]);

    const formProps = {
        service: serviceForm,
        setService: setServiceForm,
        setMechanicalServiceStepValue,
        step: stepForm,
        isValidStep,
        loading,
        save,
        onClose,
        disabledAllFields
    }

    const form = () => {
        switch (step?.step) {
            case MechanicalServiceSteps.CALL:
                return <CallForm {...formProps} />;

            case MechanicalServiceSteps.SCREENING:
                return <ScreeningForm {...formProps} />;

            case MechanicalServiceSteps.DISPLACEMENT:
                return <DisplacementForm {...formProps} />;

            case MechanicalServiceSteps.SECOND_DIAGNOSIS:
                return <SecondDiagnosisForm {...formProps} />;

            case MechanicalServiceSteps.REMOVAL:
                return <RemovalForm {...formProps} />;

            case MechanicalServiceSteps.THIRD_DIAGNOSIS:
                return <ThirdDiagnosisForm {...formProps} />;

            case MechanicalServiceSteps.FOURTH_DIAGNOSIS:
                return <FourthDiagnosisForm {...formProps} />;

            case MechanicalServiceSteps.ANALYSIS_WARRANTY:
                return <AnalysisWarrantyForm {...formProps} />;

            case MechanicalServiceSteps.CUSTOMER_OK:
                return <CustomerOkForm {...formProps} />;

            case MechanicalServiceSteps.PARTS:
                return <PartsForm {...formProps} />;

            case MechanicalServiceSteps.PARTS_IN_TRANSIT:
                return <PartsInTransitForm {...formProps} />;

            case MechanicalServiceSteps.AWAITING_REPAIR:
                return <AwaitingRepairForm {...formProps} />;

            case MechanicalServiceSteps.REPAIR:
                return <RepairForm {...formProps} />;

            case MechanicalServiceSteps.RELEASE:
                return <ReleaseForm {...formProps} />;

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
            bsSize="lg"
            body={(
                <div className="flex gap-3">
                    <div className="w-[100px]">
                        {step?.checkInAt && !step?.checkOutAt && <div className="p-2 mb-4">
                            <span 
                                className={`rioglyph rioglyph-compare text-size-h1 cursor-pointer ${view === "changeStep" ? "text-color-primary" : "text-color-gray"}`} 
                                onClick={() => setView("changeStep")}
                            />
                        </div>}
                        <div className="p-2 mb-4">
                            <span 
                                className={`rioglyph rioglyph-clipboard text-size-h1 cursor-pointer ${view === "form" ? "text-color-primary" : "text-color-gray"}`} 
                                onClick={() => setView("form")}
                            />
                        </div>
                    </div>
                    <div className="w-full">
                        {view === "form" ? 
                        form() : 
                        <ChangeStepForm 
                            step={step?.step ?? MechanicalServiceSteps.CALL} 
                            service={service ?? null} 
                            checkInService={(service, step) => checkInService(service, step)} 
                            checkOutService={(service, step) => checkOutService(service, step)} 
                            onClose={onClose}
                        />}
                    </div>
                </div>
            )}
        />
    );
};