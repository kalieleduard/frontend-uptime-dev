import ApiService from "../../services/api";

export const fetchAssetOdometer = async (assetId: String): Promise<string> => {
    const apiService = new ApiService();
    
    try {
        const response = await apiService.get<any>(`/checkups/${assetId}/checkups-schedules`);
        if (response.status === 200) {
            return response.data.odometer ?? '-';
        } else return '-';
    } catch (error) {
        console.error(error);
        return '-';
    }
}

export const fetchAssetHourmeter = async (assetId: String): Promise<string> => {
    const apiService = new ApiService();
    
    try {
        const response = await apiService.get<any>(`/checkups/${assetId}/checkups-schedules`);
        if (response.status === 200) {
            return response.data.hourMeter ?? '-';
        } else return '-';
    } catch (error) {
        console.error(error);
        return '-';
    }
}

export const fetchAssetDetail = async (assetId: String): Promise<any> => {
    const apiService = new ApiService();
    
    try {
        const response = await apiService.get<any>(`/checkups/${assetId}/checkups-schedules`);
        if (response.status === 200) {
            return response.data;
        } else return null;
    } catch (error) {
        console.error(error);
        return null;
    }
}