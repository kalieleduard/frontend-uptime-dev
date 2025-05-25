
import { useState } from "react";
import { Dialog } from "@rio-cloud/rio-uikit";
import NewOccurrenceForm from "../components/form/newOccurrenceForm";
import { OccurrenceStepLabelEnum } from "../../../../../enums/occurrenceStep";
import { Occurrence } from "../../../../../models/occurrence";

interface IFormDialogProps {
    occurrence: Occurrence;
    setOccurrence: (occurrence: Occurrence) => void;
    showDialog: boolean;
    onClose: () => void;
    parts: {partNumber: string}[];
    dtcModules: {module: string}[];
    create: (occurrence: Occurrence) => Promise<boolean>;
    isValidStep: (requiredFields: string[], occurrence: Occurrence) => boolean;
}

const NewOccurrenceFormDialog = (props: IFormDialogProps) => {
    const formProps = {
        occurrence: props.occurrence,
        parts: props.parts,
        dtcModules: props.dtcModules,
        setOccurrence: (updatedOccurrence: Partial<Occurrence>) => props.setOccurrence({...props.occurrence, ...updatedOccurrence}),
        setOccurrenceValue: (attr: string, value: any) => props.setOccurrence({ ...props.occurrence, [attr]: value }),
        setOccurrenceStepValue: (step: OccurrenceStepLabelEnum, attr: string, value: any) => props.setOccurrence({ ...props.occurrence, steps: props.occurrence.steps?.map(stepEl => stepEl.name === step ? { ...stepEl, [attr]: value } : stepEl) ?? [] }),
        step: {
            id: OccurrenceStepLabelEnum.CALL,
            name: OccurrenceStepLabelEnum.CALL,
            dtStart: new Date(),
            dtEnd: null,
            latest: 0,
        },
        isValidStep: (requiredFields: string[]) => props.isValidStep(requiredFields, props.occurrence),
        loading: false,
        save: async (occurrence: Occurrence) => {
            const success = await props.create(occurrence);
            if (success) {
                props.onClose();
            }
            return success;
        },
        onClose: props.onClose,
        disabledAllFields: false
    }
    return (
        <Dialog
            title="Novo chamado"
            show={props.showDialog}
            onClose={props.onClose}
            showCloseButton
            bsSize="lg"
            body={<NewOccurrenceForm {...formProps} />}
        />
    );
};

export default NewOccurrenceFormDialog;