import ApiService from "../../services/api";

export const fetchAttentionScores = async (assetIds: string[]): Promise<number[]> => {
    const apiService = new ApiService();
    
    try {
        let totalScores = [0, 0];

        const chunkSize = 5000;
        for (let i = 0; i < assetIds.length; i += chunkSize) {
            const chunk = assetIds.slice(i, i + chunkSize);
            const response = await apiService.post<any>(`/big-numbers/vehicle/notice`, { assetIds: chunk });
            if (response.status === 200) {
                totalScores[0] += response.data.scores?.find((score: any) => score.id === 'CRITICAL_ERRORS')?.score ?? 0;
                totalScores[1] += response.data.scores?.find((score: any) => score.id === 'ATTENTION_ERRORS')?.score ?? 0;
            }
        }

        return totalScores;
    } catch (error) {
        console.error(error);
        return [0, 0];
    }
}

export const fetchPastDueMaintenance = async (assetIds: string[]): Promise<number> => {
    const apiService = new ApiService();
    
    try {
        let total = 0;

        const chunkSize = 5000;
        for (let i = 0; i < assetIds.length; i += chunkSize) {
            const chunk = assetIds.slice(i, i + chunkSize);
            const response = await apiService.post<any>(`/big-numbers/vehicle/past-due-maintenance`, { assetIds: chunk });
            if (response.status === 200) total += response.data.total ?? 0;
        }

        return total;
    } catch (error) {
        console.error(error);
        return 0;
    }
}

export const fetchInProgress = async (assetIds: string[]): Promise<number> => {
    const apiService = new ApiService();
    
    try {
        let total = 0;

        const chunkSize = 5000;
        for (let i = 0; i < assetIds.length; i += chunkSize) {
            const chunk = assetIds.slice(i, i + chunkSize);
            const response = await apiService.post<any>(`/big-numbers/vehicle/in-progress`, { assetIds: chunk });
            if (response.status === 200) total += response.data.total ?? 0;
        }

        return total;
    } catch (error) {
        console.error(error);
        return 0;
    }
}

export const fetchAvailableToSchedule = async (assetIds: string[]): Promise<number> => {
    const apiService = new ApiService();
    
    try {
        let total = 0;

        const chunkSize = 5000;
        for (let i = 0; i < assetIds.length; i += chunkSize) {
            const chunk = assetIds.slice(i, i + chunkSize);
            const response = await apiService.post<any>(`/big-numbers/available-to-schedule`, { assetIds: chunk.filter(el => el) });
            if (response.status === 200) total += response.data.total ?? 0;
        }

        return total;
    } catch (error) {
        console.error(error);
        return 0;
    }
}

export const fetchRioAssets = async (assetIds: string[]): Promise<number> => {
    const apiService = new ApiService();
    
    try {
        let total = 0;

        const chunkSize = 5000;
        for (let i = 0; i < assetIds.length; i += chunkSize) {
            const chunk = assetIds.slice(i, i + chunkSize);
            const response = await apiService.post<any>(`/big-numbers/vehicle/rio`, { assetIds: chunk });
            if (response.status === 200) total += response.data.total ?? 0;
        }

        return total;
    } catch (error) {
        console.error(error);
        return 0;
    }
}

export const fetchVolksTotalAssets = async (assetIds: string[]): Promise<number> => {
    const apiService = new ApiService();
    
    try {
        let total = 0;

        const chunkSize = 5000;
        for (let i = 0; i < assetIds.length; i += chunkSize) {
            const chunk = assetIds.slice(i, i + chunkSize);
            const response = await apiService.post<any>(`/big-numbers/vehicle/volks-total`, { assetIds: chunk });
            if (response.status === 200) total += response.data.total ?? 0;
        }

        return total;
    } catch (error) {
        console.error(error);
        return 0;
    }
}