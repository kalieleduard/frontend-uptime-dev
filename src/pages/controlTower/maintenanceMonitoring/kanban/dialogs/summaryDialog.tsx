import { useState } from "react";

import { Dialog } from "@rio-cloud/rio-uikit";
import { Occurrence } from "../../../../../models/occurrence";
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
import { OccurrenceStepEnum } from "../../../../../enums/occurrenceStep";

interface ISummaryDialogProps {
    showDialog: boolean;
    occurrence: Occurrence;
    setOccurrenceValue: (attr: string, value: any) => void;
    setOccurrenceStepValue: (step: OccurrenceStepEnum, attr: string, value: any) => void;
    isValidStep: (requiredFields: string[]) => boolean;
    loading: boolean;
    save: () => Promise<boolean>;
    onClose: () => void;
}

const SummaryDialog = (props: ISummaryDialogProps) => {
    const [step, setStep] = useState<OccurrenceStepEnum | undefined>(OccurrenceStepEnum.CALL);

    const formProps = {
        occurrence: props.occurrence,
        setOccurrenceValue: props.setOccurrenceValue,
        setOccurrenceStepValue: props.setOccurrenceStepValue,
        step: props.occurrence?.steps?.find((s) => s.id === step),
        isValidStep: props.isValidStep,
        loading: props.loading,
        save: props.save,
        onClose: props.onClose,
        disabledAllFields: true
    }

    const form = () => {
        if (!step) return null;

        switch (step) {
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
                            Object.values(OccurrenceStepEnum)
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
                            Object.values(OccurrenceStepEnum)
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