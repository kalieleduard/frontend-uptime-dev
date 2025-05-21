import { useEffect, useState } from "react";
import { Dialog } from "@rio-cloud/rio-uikit";
import { MechanicalService, MechanicalServiceStep } from "../../../../../models/mechanicalService";
import { MechanicalServiceStepEnum } from "../../../../../enums/mechanicalServiceStep";
import { 
    analysisWarrantyStepRequiredFields, 
    awaitingRepairStepRequiredFields, 
    callStepRequiredFields, 
    customerOkStepRequiredFields, 
    displacementStepRequiredFields, 
    fourthDiagnosisStepRequiredFields, 
    partsInTransitStepRequiredFields, 
    partsStepRequiredFields, 
    releaseStepRequiredFields, 
    removalStepRequiredFields, 
    repairStepRequiredFields, 
    screeningStepRequiredFields, 
    secondDiagnosisStepRequiredFields, 
    thirdDiagnosisStepRequiredFields 
} from "../components/form/utils/required-fields-by-step";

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

import ChangeStepForm from "../components/form/changeStepForm";

interface IFormDialogProps {
    showDialog: boolean;
    onClose: () => void;
    mechanicalService: MechanicalService | null;
    parts: {partNumber: string}[];
    dtcModules: {module: string}[];
    setMechanicalServiceValue: (attr: string, value: any) => void;
    step: MechanicalServiceStep | null;
    setMechanicalServiceStepValue: (step: MechanicalServiceStepEnum, attr: string, value: any) => void;
    isValidStep: (requiredFields: string[]) => boolean;
    loading: boolean;
    save: () => Promise<boolean>;
    disabledAllFields: boolean;
    changeStep: (service: MechanicalService, from: MechanicalServiceStepEnum, to: MechanicalServiceStepEnum) => Promise<boolean>;
}

const StepFormDialog = (props: IFormDialogProps) => {
    const [view, setView] = useState<"form" | "changeStep">("form");

    useEffect(() => {
        setView("form");
    }, [props.mechanicalService, props.step]);

    const formProps = {
        mechanicalService: props.mechanicalService,
        parts: props.parts,
        dtcModules: props.dtcModules,
        setMechanicalServiceValue: props.setMechanicalServiceValue,
        setMechanicalServiceStepValue: props.setMechanicalServiceStepValue,
        step: props.step,
        isValidStep: props.isValidStep,
        loading: props.loading,
        save: props.save,
        onClose: props.onClose,
        disabledAllFields: props.disabledAllFields
    }

    const form = () => {
        switch (props.step?.step) {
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

    const changeStepProps = {
        step: props.step?.step ?? MechanicalServiceStepEnum.CALL,
        stepId: props.step?.id ?? '',
        mechanicalService: props.mechanicalService ?? null,
        changeStep: (mechanicalService: MechanicalService, from: MechanicalServiceStepEnum, to: MechanicalServiceStepEnum) => props.changeStep(mechanicalService, from, to),
        onClose: props.onClose,
        requiredFields: [] as string[],
        isValidStep: props.isValidStep
    }

    const changeStep = () => {
        let props = changeStepProps;
        switch (props.step) {
            case MechanicalServiceStepEnum.CALL:
                props.requiredFields = callStepRequiredFields;
                break;

            case MechanicalServiceStepEnum.SCREENING:
                props.requiredFields = screeningStepRequiredFields;
                break;

            case MechanicalServiceStepEnum.DISPLACEMENT:
                props.requiredFields = displacementStepRequiredFields;
                break;

            case MechanicalServiceStepEnum.SECOND_DIAGNOSIS:
                props.requiredFields = secondDiagnosisStepRequiredFields;
                break;

            case MechanicalServiceStepEnum.REMOVAL:
                props.requiredFields = removalStepRequiredFields;
                break;

            case MechanicalServiceStepEnum.THIRD_DIAGNOSIS:
                props.requiredFields = thirdDiagnosisStepRequiredFields;
                break;

            case MechanicalServiceStepEnum.FOURTH_DIAGNOSIS:
                props.requiredFields = fourthDiagnosisStepRequiredFields;
                break;

            case MechanicalServiceStepEnum.ANALYSIS_WARRANTY:
                props.requiredFields = analysisWarrantyStepRequiredFields;
                break;

            case MechanicalServiceStepEnum.CUSTOMER_OK:
                props.requiredFields = customerOkStepRequiredFields;
                break;

            case MechanicalServiceStepEnum.PARTS:
                props.requiredFields = partsStepRequiredFields;
                break;

            case MechanicalServiceStepEnum.PARTS_IN_TRANSIT:
                props.requiredFields = partsInTransitStepRequiredFields;
                break;

            case MechanicalServiceStepEnum.AWAITING_REPAIR:
                props.requiredFields = awaitingRepairStepRequiredFields;
                break;

            case MechanicalServiceStepEnum.REPAIR:
                props.requiredFields = repairStepRequiredFields;
                break;

            case MechanicalServiceStepEnum.RELEASE:
                props.requiredFields = releaseStepRequiredFields;
                break;

            default:
                props.requiredFields = [];
                break;
        }

        return <ChangeStepForm {...props} />;
    }

    return (
        <Dialog
            title="Dados da ocorrência"
            show={props.showDialog}
            onClose={props.onClose}
            showCloseButton
            bsSize="lg"
            body={(
                <div className="flex gap-3">
                    <div className="w-[100px]">
                        {!props.step?.checkOutAt && <div className="p-2 mb-4">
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
                        {view === "form" ? form() : changeStep()}
                    </div>
                </div>
            )}
        />
    );
};

export default StepFormDialog;