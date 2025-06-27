import { useEffect, useState } from "react";
import { fetchAlerts } from "../api/fetchAlerts";

function useAssetAlert(assetIds: string[]) {
    const [alerts, setAlerts] = useState<any[]>([]);
    const [alertSidebar, setAlertSidebar] = useState(false);
    const [alert, setAlert] = useState<any>(null);

    useEffect(() => {
        getAlerts(assetIds);
    }, [assetIds.length]);

    const getAlerts = async (assetIds: string[]) => {
        const today = new Date();
        const startAt = new Date(today.setHours(0, 0, 0, 0)).toISOString();
        const endAt = new Date(today.setHours(23, 59, 59, 999)).toISOString();

        const bodyData = {
            pageSize: 50,
            page: 0,
            assetIds,
            tagIds: [],
            lampFilter: [],
            startAt: startAt,
            endAt: endAt,
            search: "",
            zone: "UTC-3",
        };

        const alerts = Array.isArray(await fetchAlerts(bodyData)) ? await fetchAlerts(bodyData) : [];
        setAlerts(alerts);
    }

    const hasAlert = (assetId: string): boolean => {
        if (!assetId && !alerts.length) return false;
        return alerts.some((alert) => alert?.vehicleId === assetId);
    };

    const handleAlertSidebar = (assetId: string) => {
        if (!assetId) return;
        const alert = alerts?.find((alert) => alert?.vehicleId === assetId);
        if (!alert) return;
        setAlertSidebar(!alertSidebar);
        setAlert(alert);
    };

    const handleCloseAlertSidebar = () => {
        setAlertSidebar(false);
        setAlert(null);
    };

    return { hasAlert, handleAlertSidebar, handleCloseAlertSidebar, alertSidebar, alert };
}

export default useAssetAlert;