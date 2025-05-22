import { useState } from "react";

import { Dialog } from "@rio-cloud/rio-uikit";
import { MechanicalService } from "../../../../../models/mechanicalService";
import { capitalize } from "../../../../../utils/stringUtils";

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
import { MechanicalServiceStepEnum } from "../../../../../enums/mechanicalServiceStep";

interface ISummaryDialogProps {
    showDialog: boolean;
    mechanicalService: MechanicalService;
    setMechanicalServiceValue: (attr: string, value: any) => void;
    setMechanicalServiceStepValue: (step: MechanicalServiceStepEnum, attr: string, value: any) => void;
    isValidStep: (requiredFields: string[]) => boolean;
    loading: boolean;
    save: () => Promise<boolean>;
    onClose: () => void;
}

const SummaryDialog = (props: ISummaryDialogProps) => {
    const [step, setStep] = useState<MechanicalServiceStepEnum | undefined>(MechanicalServiceStepEnum.CALL);

    const formProps = {
        mechanicalService: props.mechanicalService,
        setMechanicalServiceValue: props.setMechanicalServiceValue,
        setMechanicalServiceStepValue: props.setMechanicalServiceStepValue,
        step: props.mechanicalService?.steps?.find((s) => s.id === step),
        isValidStep: props.isValidStep,
        loading: props.loading,
        save: props.save,
        onClose: props.onClose,
        disabledAllFields: true
    }

    const form = () => {
        if (!step) return null;

        switch (step) {
            case MechanicalServiceStepEnum.CALL:
                return <CallForm {...formProps} />;

            case MechanicalServiceStepEnum.SCREENING:
                return <ScreeningForm {...formProps} />;

            case MechanicalServiceStepEnum.DISPLACEMENT:
                return <DisplacementForm {...formProps} />;

            case MechanicalServiceStepEnum.SECOND_DIAGNOSIS:
                return <SecondDiagnosisForm {...formProps} />;

            case MechanicalServiceStepEnum.REMOVAL:
                return <RemovalForm {...formProps} />;

            case MechanicalServiceStepEnum.THIRD_DIAGNOSIS:
                return <ThirdDiagnosisForm {...formProps} />;

            case MechanicalServiceStepEnum.FOURTH_DIAGNOSIS:
                return <FourthDiagnosisForm {...formProps} />;

            case MechanicalServiceStepEnum.ANALYSIS_WARRANTY:
                return <AnalysisWarrantyForm {...formProps} />;

            case MechanicalServiceStepEnum.CUSTOMER_OK:
                return <CustomerOkForm {...formProps} />;

            case MechanicalServiceStepEnum.PARTS:
                return <PartsForm {...formProps} />;

            case MechanicalServiceStepEnum.PARTS_IN_TRANSIT:
                return <PartsInTransitForm {...formProps} />;

            case MechanicalServiceStepEnum.AWAITING_REPAIR:
                return <AwaitingRepairForm {...formProps} />;

            case MechanicalServiceStepEnum.REPAIR:
                return <RepairForm {...formProps} />;

            case MechanicalServiceStepEnum.RELEASE:
                return <ReleaseForm {...formProps} />;

            default:
                return null;
        }
    }

    return (
        <Dialog
            title="Resumo"
            show={props.showDialog}
            onClose={props.onClose}
            showCloseButton
            bsSize="lg"
            body={
                <>
                    <ul className="nav nav-tabs nav-justified">
                        {
                            Object.values(MechanicalServiceStepEnum)
                                .slice(0, 8)
                                .filter((childStep) => childStep !== null)
                                .map((childStep) => (
                                    <li key={childStep} className={`nav-item ${childStep === step ? "active" : ""}`}>
                                        <a href="#" className="cursor-pointer" onClick={() => setStep(childStep)}>{capitalize(childStep ?? '')}</a>
                                    </li>
                                ))
                        }
                    </ul>
                    <div className="h-[10px] w-full" />
                    <ul className="nav nav-tabs nav-justified mt-4">
                        {
                            Object.values(MechanicalServiceStepEnum)
                                .slice(8)
                                .filter((childStep) => childStep !== null)
                                .map((childStep) => (
                                    <li key={childStep} className={`nav-item ${childStep === step ? "active" : ""}`}>
                                        <a href="#" className="cursor-pointer" onClick={() => setStep(childStep)}>{capitalize(childStep ?? '')}</a>
                                    </li>
                                ))
                        }
                    </ul>
                    <div className="tab-content">
                        {form()}
                    </div>
                </>
            }
        />
    );
};

export default SummaryDialog;