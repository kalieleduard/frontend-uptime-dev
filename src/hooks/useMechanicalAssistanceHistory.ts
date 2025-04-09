import { useState } from "react";
import { ActivationHistoricLog } from "../models/mechanicalAssistance";
import { fetchMechanicalAssistanceHistory } from "../api/fetchMechanicalAssistance";

function useMechanicalAssistanceHistory(mechanicalAssistanceId: string) {
    const [historyModal, setHistoryModal] = useState<boolean>(false)
    const [history, setHistory] = useState<ActivationHistoricLog[]>([]);

    const getMechanicalAssistanceHistory = async () => {
        const data = await fetchMechanicalAssistanceHistory(mechanicalAssistanceId);
        setHistory([...history, ...data]);
    }

    return { 
        historyModal, setHistoryModal,
        history, getMechanicalAssistanceHistory
    }
}

export default useMechanicalAssistanceHistory;