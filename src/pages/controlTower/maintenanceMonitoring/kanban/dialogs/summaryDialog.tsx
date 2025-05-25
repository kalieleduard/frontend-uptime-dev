import { useState } from "react";

import { ButtonDropdown, Dialog } from "@rio-cloud/rio-uikit";
import { Occurrence } from "../../../../../models/occurrence";
import { capitalize } from "../../../../../utils/stringUtils";

import { OccurrenceStepLabelEnum } from "../../../../../enums/occurrenceStep";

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
import { isMobile } from "@rio-cloud/rio-uikit/utils/deviceUtils";

interface ISummaryDialogProps {
    showDialog: boolean;
    occurrence: Occurrence;
    isValidStep: (requiredFields: string[]) => boolean;
    loading: boolean;
    save: () => Promise<boolean>;
    onClose: () => void;
}

const SummaryDialog = (props: ISummaryDialogProps) => {
    const [step, setStep] = useState<OccurrenceStepLabelEnum | undefined>(OccurrenceStepLabelEnum.CALL);

    const formProps = {
        occurrence: props.occurrence,
        setOccurrenceValue: () => { },
        setOccurrenceStepValue: () => { },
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
            case OccurrenceStepLabelEnum.CALL:
                return <CallForm {...formProps} />;

            case OccurrenceStepLabelEnum.SCREENING:
                return <ScreeningForm {...formProps} />;

            case OccurrenceStepLabelEnum.DISPLACEMENT:
                return <DisplacementForm {...formProps} />;

            case OccurrenceStepLabelEnum.SECOND_DIAGNOSIS:
                return <SecondDiagnosisForm {...formProps} />;

            case OccurrenceStepLabelEnum.REMOVAL:
                return <RemovalForm {...formProps} />;

            case OccurrenceStepLabelEnum.THIRD_DIAGNOSIS:
                return <ThirdDiagnosisForm {...formProps} />;

            case OccurrenceStepLabelEnum.FOURTH_DIAGNOSIS:
                return <FourthDiagnosisForm {...formProps} />;

            case OccurrenceStepLabelEnum.ANALYSIS_WARRANTY:
                return <AnalysisWarrantyForm {...formProps} />;

            case OccurrenceStepLabelEnum.CUSTOMER_OK:
                return <CustomerOkForm {...formProps} />;

            case OccurrenceStepLabelEnum.PARTS:
                return <PartsForm {...formProps} />;

            case OccurrenceStepLabelEnum.PARTS_IN_TRANSIT:
                return <PartsInTransitForm {...formProps} />;

            case OccurrenceStepLabelEnum.AWAITING_REPAIR:
                return <AwaitingRepairForm {...formProps} />;

            case OccurrenceStepLabelEnum.REPAIR:
                return <RepairForm {...formProps} />;

            case OccurrenceStepLabelEnum.RELEASE:
                return <ReleaseForm {...formProps} />;

            default:
                return null;
        }
    }

    const mobileStepMenu = () => {
        const [isOpen, setIsOpen] = useState(false);

        const mobileMenuItems = Object.values(OccurrenceStepLabelEnum)
            .slice(0, 8)
            .filter((childStep) => childStep !== null)
            .map((childStep) => ({
                label: capitalize(childStep ?? ''),
                value: childStep,
                onSelect: () => setStep(childStep)
            }));

        return (
            <div>
                <ButtonDropdown
                    title='Selecionar etapa'
                    items={mobileMenuItems}
                    open={isOpen}
                    onOpen={() => setIsOpen(true)}
                    onClose={() => setIsOpen(false)}
                />
            </div>
        );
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
                    {isMobile() ? mobileStepMenu() : (
                        <>
                            <ul className="nav nav-tabs nav-justified">
                                {
                                    Object.values(OccurrenceStepLabelEnum)
                                        .slice(0, 8)
                                        .filter((childStep) => childStep !== null)
                                        .map((childStep) => (
                                            <li key={childStep} className={`nav-item ${childStep === step ? "active" : ""}`}>
                                                <a href="#" className="cursor-pointer" onClick={() => setStep(childStep)}>{childStep}</a>
                                            </li>
                                        ))
                                }
                            </ul>
                            <div className="h-[10px] w-full" />
                            <ul className="nav nav-tabs nav-justified mt-4">
                                {
                                    Object.values(OccurrenceStepLabelEnum)
                                        .slice(8)
                                        .filter((childStep) => childStep !== null)
                                        .map((childStep) => (
                                            <li key={childStep} className={`nav-item ${childStep === step ? "active" : ""}`}>
                                                <a href="#" className="cursor-pointer" onClick={() => setStep(childStep)}>{capitalize(childStep ?? '')}</a>
                                            </li>
                                        ))
                                }
                            </ul>
                        </>
                    )}
                    <div className="tab-content">
                        {form()}
                    </div>
                </>
            }
        />
    );
};

export default SummaryDialog;