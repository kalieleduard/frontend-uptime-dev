import { useEffect, useState } from "react";
import { OccurrencesInProgressIndicators } from "../models/indicators";
import { fetchOccurrencesInProgressIndicators } from "../api/fetchIndicators";

function useIndicators() {
    const [loading, setLoading] = useState<boolean>(false);
    const [inProgressIndicators, setInProgressIndicators] = useState<OccurrencesInProgressIndicators | null>(null);

    useEffect(() => {
        setLoading(true);
        fetchOccurrencesInProgressIndicators().then(setInProgressIndicators).finally(() => setLoading(false));
    }, []);

    return {
        loading,
        inProgressIndicators,
    }
}

export default useIndicators;