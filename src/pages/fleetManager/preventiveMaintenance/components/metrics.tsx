import { useEffect, useState } from "react";
import { fetchAssetHourmeter, fetchAssetOdometer } from "../../../../api/fleetManager/fetchAssetMetrics";

export const Odometer = (assetId: string) => {
    const [odometer, setOdometer] = useState<string>('-');
    useEffect(() => {
        fetchAssetOdometer(assetId).then((data) => {
            setOdometer(data);
        });
    }, [assetId]);

    return (
        <div>
            {odometer === '-' ? '-' : `${odometer} km`}
        </div>
    );
}

export const Hourmeter = (assetId: string) => {
    const [hourmeter, setHourmeter] = useState<string>('-');
    useEffect(() => {
        fetchAssetHourmeter(assetId).then((data) => {
            setHourmeter(data);
        });
    }, []);

    return (
        <div>
            {hourmeter === '-' ? '-' : `${hourmeter} h`}
        </div>
    );
}