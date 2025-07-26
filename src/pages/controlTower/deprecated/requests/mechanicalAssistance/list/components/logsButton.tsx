import useMechanicalAssistanceHistory from "../../../../../../../hooks/useMechanicalAssistanceHistory"
import { MechanicalAssistance } from "../../../../../../../models/mechanicalAssistance"
import LogsDialog from "../dialogs/logsDialog"

export interface ILogButtonProps {
    mechanicalAssistance: MechanicalAssistance,
    finished?: boolean
}

export const LogsButton = (props: ILogButtonProps) => {

    const {
        historyModal, setHistoryModal,
        history, getMechanicalAssistanceHistory
    } = useMechanicalAssistanceHistory(props.mechanicalAssistance.id ?? '')

    return (
        <>
            <div
                className={`flex items-center justify-center gap-5 schedule-tags__card truncate ${props.finished && 'border-color-success'}`}
                onClick={() => {
                    setHistoryModal(true);
                    getMechanicalAssistanceHistory();
                }}
                style={{ cursor: "pointer" }}
            >
                <span className="rioglyph rioglyph-time-alt padding-x-15 margin-right-5"></span>
                <span className="truncate margin-right-10">Ver log</span>
            </div>

            <LogsDialog
                mechanicalAssistance={props.mechanicalAssistance}
                history={history}
                showDialog={historyModal}
                handleClose={() => setHistoryModal(false)}
            />
        </>
    )
}