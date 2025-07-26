import useMechanicalAssistanceHistory from "../../../../../../../hooks/useMechanicalAssistanceHistory"
import { MechanicalAssistance } from "../../../../../../../models/mechanicalAssistance"
import LogsDialog from "../dialogs/logsDialog"

export interface ILogsMenuOptionProps {
    mechanicalAssistance: MechanicalAssistance
}

export const LogsMenuOption = (props: ILogsMenuOptionProps) => {

    const {
        historyModal, setHistoryModal,
        history, getMechanicalAssistanceHistory
    } = useMechanicalAssistanceHistory(props.mechanicalAssistance.id ?? '')

    return (
        <>
            <div
                className="popover-item flex items-center cursor-pointer"
                onClick={() => {
                    setHistoryModal(true);
                    getMechanicalAssistanceHistory();
                }}
            >
                <span className="flex items-center justify-center text-color-darkest rioglyph rioglyph-time-alt text-size-20"></span>
                <span className="text-color-darkest text-size-14 font-semibold">
                    Histórico
                </span>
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