import ApiService from "../../services/api";

export const fetchAttentionScores = async (assetIds: string[]): Promise<number[]> => {
    const apiService = new ApiService();
    
    try {
        const chunkSize = 200;
        let totalScores = [0, 0];

        for (let i = 0; i < assetIds.length; i += chunkSize) {
            const chunk = assetIds.slice(i, i + chunkSize);
            const response = await apiService.post<any>(`/maintenance/status/vehicle/notice`, { assetIds: chunk });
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