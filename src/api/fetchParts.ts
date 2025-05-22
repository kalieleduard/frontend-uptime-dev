import ApiService from "../services/api";

export const fetchParts = async (): Promise<{partNumber: string}[]> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.get<any>(`/parts`);
        if (response.status === 200) {
            return response.data.map((el: any) => ({partNumber: el.PART_NUMBER}));
        } else return [];
    } catch (error) {
        console.error(error);
        return [];
    }
}