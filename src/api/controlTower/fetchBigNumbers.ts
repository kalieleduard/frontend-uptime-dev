import ApiService from "../../services/api";

export const fetchAttentionScores = async (assetIds: string[]): Promise<number[]> => {
    const apiService = new ApiService();
    
    try {
        const response = await apiService.post<any>(`/maintenance/status/vehicle/notice`, { assetIds });
        if (response.status === 200) {
            return [
                response.data.scores?.find((score: any) => score.id === 'CRITICAL_ERRORS')?.score ?? 0,
                response.data.scores?.find((score: any) => score.id === 'ATTENTION_ERRORS')?.score ?? 0,
            ] as number[];
        } else return [0, 0];
    } catch (error) {
        console.error(error);
        return [0, 0];
    }
}