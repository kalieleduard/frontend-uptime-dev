import ApiService from "../services/api";

export const fetchDtcModules = async (assetIds: string[]): Promise<{module: string, spn: string, fmi: string}[]> => {
    const apiService = new ApiService(import.meta.env.VITE_ALERTS_URL, 'rio-maintenance');
    try {
        const response = await apiService.post<{alerts: {spn: string, fmi: string, description: string}[]}>(
            `/faultCodes/topFaults`,
            {
                "assetIds": assetIds,
                "tagIds": [],
                "startAt": new Date(new Date().setDate(new Date().getDate() - 1)).toISOString(),
                "endAt": new Date().toISOString(),
                "pageSize": 1000,
                "page": 0,
                "search": "",
                "zone": "UTC-3"
            }
        );
        
        // Remove duplicates based on spn, fmi, and module (description)
        const seen = new Set();
        return (response.data?.alerts ?? [])
            .map((el: {spn: string, fmi: string, description: string}) => ({
                spn: el.spn,
                fmi: el.fmi,
                module: el.description
            }))
            .filter(item => {
                const key = `${item.spn}-${item.fmi}-${item.module}`;
                if (seen.has(key)) return false;
                seen.add(key);
                return true;
            });
    } catch (error) {
        console.error(error);
        return [];
    }
}