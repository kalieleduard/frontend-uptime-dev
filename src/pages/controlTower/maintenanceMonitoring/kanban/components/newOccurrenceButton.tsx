import { useState } from "react";
import NewOccurrenceFormDialog from "../dialogs/newOccurrenceFormDialog";
import { Occurrence } from "../../../../../models/occurrence";

export interface INewOccurrenceButtonProps {
    parts: {partNumber: string}[];
    dtcModules: {module: string}[];
    create: (occurrence: Occurrence) => Promise<boolean>;
    isValidStep: (requiredFields: string[], occurrence: Occurrence) => boolean;
}

const NewOccurrenceButton = (props: INewOccurrenceButtonProps) => {
    const [showDialog, setShowDialog] = useState(false);

    const [occurrence, setOccurrence] = useState<Occurrence>({} as Occurrence);

    return (
        <>
            <button
                type="button"
                className="btn bg-primary padding-7"
                onClick={() => {
                    setOccurrence({} as Occurrence);
                    setShowDialog(true);
                }}
            >
                <span
                    className="rioglyph rioglyph-plus"
                    aria-hidden="true"
                />
                <span className="padding-left-5">
                    Criar chamado
                </span>
            </button>

            <NewOccurrenceFormDialog
                occurrence={occurrence}
                setOccurrence={setOccurrence}
                showDialog={showDialog}
                onClose={() => setShowDialog(false)}
                parts={props.parts}
                dtcModules={props.dtcModules}
                create={props.create}
                isValidStep={props.isValidStep}
            />
        </>
    );
};

export default NewOccurrenceButton;
