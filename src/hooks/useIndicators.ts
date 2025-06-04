import { useEffect, useState } from "react";
import { OccurrencesInProgressIndicators } from "../models/indicators";
import { fetchOccurrencesInProgressAverageTimeIndicators, fetchOccurrencesInProgressQtdIndicators } from "../api/fetchIndicators";

function useIndicators() {
    const [selectedMetric, setSelectedMetric] = useState<"average" | "quantity" >("average");
    const [inProgressIndicators, setInProgressIndicators] = useState<OccurrencesInProgressIndicators | null>(null);

    useEffect(() => {
        if (selectedMetric === "quantity") {
            fetchOccurrencesInProgressQtdIndicators()
                .then(setInProgressIndicators)
        } else {
            fetchOccurrencesInProgressAverageTimeIndicators()
                .then(setInProgressIndicators)
        }
    }, [selectedMetric]);

    return {
        inProgressIndicators,
        selectedMetric,
        setSelectedMetric,
    }
}

export default useIndicators;