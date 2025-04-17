import { useState } from "react";
import { AssetMetrics } from "../models/asset";
import { fetchAssetMetrics } from "../api/fetchAssets";

function useAssestMetrics() {
    const [assetsMetrics, setAssetsMetrics] = useState<AssetMetrics[]>([]);

    const getAssetsMetrics = async (assetIds: string[]) => {
        if (assetIds?.length) {
            const data = await fetchAssetMetrics(assetIds);
            setAssetsMetrics([...assetsMetrics, ...data]);
        }
    }

    return { assetsMetrics, getAssetsMetrics }
}

export default useAssestMetrics;