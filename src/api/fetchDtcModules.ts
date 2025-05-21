import ApiService from "../services/api";

export const fetchDtcModules = async (): Promise<{module: string}[]> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.get<any>(`/dtc-modules`);
        return response.data.map((el: any) => ({module: el.MODULE}));
    } catch (error) {
        console.error(error);
        return [];
    }
}