import { useEffect, useState } from "react";
import { Dialog } from "@rio-cloud/rio-uikit";
import { Occurrence, OccurrenceStep } from "../../../../../models/occurrence";
import { OccurrenceStepEnum, OccurrenceStepLabelEnum } from "../../../../../enums/occurrenceStep";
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
import ConfirmDialog from "../../../../../components/dialogs/ConfirmDialog";

import { fetchOccurrenceStep } from "../../../../../api/fetchOccurence";

interface IFormDialogProps {
    showDialog: boolean;
    onClose: () => void;
    occurrence: Occurrence | null;
    parts: {partNumber: string}[];
    dtcModules: {module: string}[];
    summaryStep?: OccurrenceStep | null;
    step: OccurrenceStepEnum;
    isValidStep: (requiredFields: string[], occurrence: Occurrence) => boolean;
    loading: boolean;
    save: (occurrence: Occurrence) => Promise<boolean>;
    disabledAllFields: boolean;
    changeStep: (service: Occurrence, from: OccurrenceStepEnum, to: OccurrenceStepEnum) => Promise<Occurrence | null>;
}

const StepFormDialog = (props: IFormDialogProps) => {
    const [occurrence, setOccurrence] = useState<Occurrence | null>(null);

    useEffect(() => {
        const fetchStep = async () => {
            const occurrence = await fetchOccurrenceStep(props.occurrence?.id ?? '', props.step);
            setOccurrence(occurrence ?? {} as Occurrence);
        }
        if(props.showDialog) fetchStep();
    }, [props.step, props.showDialog]);

    const [view, setView] = useState<"form" | "changeStep">("form");

    const [hasUnsavedChanges, setHasUnsavedChanges] = useState<boolean>(false);
    const [showConfirmDialog, setShowConfirmDialog] = useState<boolean>(false);

    useEffect(() => {
        setView("form");
        setHasUnsavedChanges(false);
    }, [props.showDialog]);

    const formProps = {
        occurrence: occurrence,
        parts: props.parts,
        dtcModules: props.dtcModules,
        setOccurrenceValue: (attr: string, value: any) => {
            setOccurrence({ ...occurrence, [attr]: value } as Occurrence);
            setHasUnsavedChanges(true);
        },
        setOccurrenceStepValue: (step: OccurrenceStepLabelEnum, attr: string, value: any) => {
            setOccurrence({ ...occurrence, steps: occurrence?.steps?.map(stepEl => stepEl.name === step ? { ...stepEl, [attr]: value } : stepEl) ?? [] } as Occurrence);
            setHasUnsavedChanges(true);
        },
        step: occurrence?.steps?.find(s => s.step === props.step) ?? {} as OccurrenceStep,
        isValidStep: (requiredFields: string[]) => props.isValidStep(requiredFields, occurrence ?? {} as Occurrence),
        loading: props.loading,
        save: async (occurrence: Occurrence) => {
            const result = await props.save(occurrence);
            if (result) setHasUnsavedChanges(false);
            return result;
        },
        onClose: props.onClose,
        disabledAllFields: props.disabledAllFields
    }

    const form = () => {
        switch (props.step) {
            case OccurrenceStepEnum.CALL:
                return <CallForm {...formProps} />;

            case OccurrenceStepEnum.SCREENING:
                return <ScreeningForm {...formProps} />;

            case OccurrenceStepEnum.DISPLACEMENT:
                return <DisplacementForm {...formProps} />;

            case OccurrenceStepEnum.SECOND_DIAGNOSIS:
                return <SecondDiagnosisForm {...formProps} />;

            case OccurrenceStepEnum.REMOVAL:
                return <RemovalForm {...formProps} />;

            case OccurrenceStepEnum.THIRD_DIAGNOSIS:
                return <ThirdDiagnosisForm {...formProps} />;

            case OccurrenceStepEnum.FOURTH_DIAGNOSIS:
                return <FourthDiagnosisForm {...formProps} />;

            case OccurrenceStepEnum.ANALYSIS_WARRANTY:
                return <AnalysisWarrantyForm {...formProps} />;

            case OccurrenceStepEnum.CUSTOMER_OK:
                return <CustomerOkForm {...formProps} />;

            case OccurrenceStepEnum.PARTS:
                return <PartsForm {...formProps} />;

            case OccurrenceStepEnum.PARTS_IN_TRANSIT:
                return <PartsInTransitForm {...formProps} />;

            case OccurrenceStepEnum.AWAITING_REPAIR:
                return <AwaitingRepairForm {...formProps} />;

            case OccurrenceStepEnum.REPAIR:
                return <RepairForm {...formProps} />;

            case OccurrenceStepEnum.RELEASE:
                return <ReleaseForm {...formProps} />;

            default:
                return null;
        }
    }

    const changeStepProps = {
        step: occurrence?.steps?.find(s => s.step === props.step) ?? {} as OccurrenceStep,
        occurrence: occurrence ?? null,
        changeStep: async (occurrence: Occurrence, from: OccurrenceStepEnum, to: OccurrenceStepEnum) => {
            const result = await props.changeStep(occurrence, from, to);
            setOccurrence(result ?? {} as Occurrence);
            return result ?? {} as Occurrence;
        },
        onClose: props.onClose,
        requiredFields: [] as string[],
        isValidStep: (requiredFields: string[]) => props.isValidStep(requiredFields, occurrence ?? {} as Occurrence)
    }

    const changeStep = () => {
        let props = changeStepProps;
        switch (props.step.step) {
            case OccurrenceStepEnum.CALL:
                props.requiredFields = callStepRequiredFields;
                break;

            case OccurrenceStepEnum.SCREENING:
                props.requiredFields = screeningStepRequiredFields;
                break;

            case OccurrenceStepEnum.DISPLACEMENT:
                props.requiredFields = displacementStepRequiredFields;
                break;

            case OccurrenceStepEnum.SECOND_DIAGNOSIS:
                props.requiredFields = secondDiagnosisStepRequiredFields;
                break;

            case OccurrenceStepEnum.REMOVAL:
                props.requiredFields = removalStepRequiredFields;
                break;

            case OccurrenceStepEnum.THIRD_DIAGNOSIS:
                props.requiredFields = thirdDiagnosisStepRequiredFields;
                break;

            case OccurrenceStepEnum.FOURTH_DIAGNOSIS:
                props.requiredFields = fourthDiagnosisStepRequiredFields;
                break;

            case OccurrenceStepEnum.ANALYSIS_WARRANTY:
                props.requiredFields = analysisWarrantyStepRequiredFields;
                break;

            case OccurrenceStepEnum.CUSTOMER_OK:
                props.requiredFields = customerOkStepRequiredFields;
                break;

            case OccurrenceStepEnum.PARTS:
                props.requiredFields = partsStepRequiredFields;
                break;

            case OccurrenceStepEnum.PARTS_IN_TRANSIT:
                props.requiredFields = partsInTransitStepRequiredFields;
                break;

            case OccurrenceStepEnum.AWAITING_REPAIR:
                props.requiredFields = awaitingRepairStepRequiredFields;
                break;

            case OccurrenceStepEnum.REPAIR:
                props.requiredFields = repairStepRequiredFields;
                break;

            case OccurrenceStepEnum.RELEASE:
                props.requiredFields = releaseStepRequiredFields;
                break;

            default:
                props.requiredFields = [];
                break;
        }

        return <ChangeStepForm {...props} />;
    }

    return (
        <>
            <Dialog
                title="Dados da ocorrência"
                show={props.showDialog}
                onClose={props.onClose}
                onCloseValidation={() => {
                    if (hasUnsavedChanges) {
                        setShowConfirmDialog(true);
                        return false;
                    } else {
                        return true;
                    }
                }}
                bsSize="lg"
                body={(
                    <div className="flex gap-3">
                        <div className="w-[100px]">
                            {!props.summaryStep?.dtEnd && <div className="p-2 mb-4">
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
                            {occurrence ? (view === "form" ? form() : changeStep()) : <div className="text-center">Carregando...</div>}
                        </div>
                    </div>
                )}
            />

            <ConfirmDialog
                show={showConfirmDialog}
                title="Deseja realmente sair?"
                body="Todas as alterações serão perdidas."
                onClose={() => setShowConfirmDialog(false)}
                onConfirm={() => {
                    props.onClose();
                    setShowConfirmDialog(false);
                }}
            />
        </>
    );
};

export default StepFormDialog;