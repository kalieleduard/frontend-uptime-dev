import { useState } from "react";
import { isMobile } from "@rio-cloud/rio-uikit/utils/deviceUtils";
import NewOccurrenceFormDialog from "../dialogs/newOccurrenceFormDialog";
import { Occurrence } from "../../../models/occurrence";
import { OccurrenceStepLabelEnum, OccurrenceStepEnum } from "../../../enums/occurrenceStep";

export interface INewOccurrenceButtonProps {
    parts: {partNumber: string}[];
    dtcModules: {module: string}[];
    create: (occurrence: Occurrence) => Promise<{wasCreated: boolean, error?: string}>;
    isValidStep: (requiredFields: string[], occurrence: Occurrence) => boolean;
    persona: 'MANAGER' | 'TOWER' | 'CONSULTANT' | 'PARTNERSHIP';
    partners: { id: string, name: string }[];
}

const NewOccurrenceButton = (props: INewOccurrenceButtonProps) => {
    const [showDialog, setShowDialog] = useState(false);

    const [occurrence, setOccurrence] = useState<Occurrence>({
        steps: [
            {
                name: OccurrenceStepLabelEnum.CALL,
                step: OccurrenceStepEnum.CALL,
                dtEnd: null,
                latest: 0,
                observation: '',
                report: '',
                estimatedTime: '0',
            }
        ]
    } as Occurrence);

    return (
        <div className={`flex items-center ${isMobile() ? "w-full" : ""}`}>
            <button
                type="button"
                className={`btn bg-primary ${isMobile() ? "w-full" : "mt-4"}`}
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

            {!isMobile() ? <div className="border border-left-only border-width-2 mx-5 h-6 text-center mt-4" /> : null}

            <NewOccurrenceFormDialog
                occurrence={occurrence}
                setOccurrence={setOccurrence}
                showDialog={showDialog}
                onClose={() => setShowDialog(false)}
                parts={props.parts}
                partners={props.partners}
                dtcModules={props.dtcModules}
                create={props.create}
                isValidStep={props.isValidStep}
                persona={props.persona}
            />
        </div>
    );
};

export default NewOccurrenceButton;
