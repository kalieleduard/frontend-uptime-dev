import { useState } from "react";
import { Asset } from "../models/asset";
import { fetchMaintenance } from "../api/fetchMaintenance";

function useMaintenance(assetIds: string[]) {
    const [loading, setLoading] = useState<boolean>(true);
    const [loadMoreLoading, setLoadMoreLoading] = useState<boolean>(false);
    const [page, setPage] = useState<number>(0);

    const [assets, setAssets] = useState<Asset[]>([]);
    const [assetIdsPaged, setAssetIdsPaged] = useState<string[][]>([]);

    const loadAssetsPaged = () => {
        if(assetIds.length) {
            const chunkSize = 50;
            const pagedIds = [];
            for (let i = 0; i < assetIds.length; i += chunkSize) {
                pagedIds.push(assetIds.slice(i, i + chunkSize));
            }
            setAssetIdsPaged(pagedIds);
            getAssets(pagedIds);
        } else {
            setAssets([]);
            setAssetIdsPaged([]);
            setPage(0);
        }
    }

    const getAssets = async (pagedIds: string[][]) => {
        if(!pagedIds[page]?.length) return;
        setLoading(true);
        const [data,] = await fetchMaintenance({
            ids: pagedIds[page],
            limit: 500,
        });
        setAssets(data);
        setLoading(false);
    }

    const getMoreAssets = async () => {
        setPage(page + 1);
        setLoadMoreLoading(true);
        const [data,] = await fetchMaintenance({
            ids: assetIdsPaged[page],
            limit: 500,
        });
        setAssets([...assets, ...data]);
        setLoadMoreLoading(false);
    }

    return { loading, loadMoreLoading, loadAssetsPaged, assets, getMoreAssets, page, setPage, assetIdsPaged }
}

export default useMaintenance;