import { useEffect, useState } from "react";
import { MaintenancePart } from "../models/checkup";
import { fetchParts } from "../api/fetchParts";

function useParts(modelId: string, odometer: number) {
    const [parts, setParts] = useState<MaintenancePart[]>([]);

    useEffect(() => {
        if (modelId && odometer > 0) {
            getParts(modelId, odometer);
        }
    }, [modelId, odometer]);

    const getParts = async (modelId: string, odometer: number) => {
        const data = await fetchParts(modelId, odometer);
        setParts(data);
    }

    return { parts }
}

export default useParts;