import { useEffect, useState } from "react";
import Page from "../Page";
import { Loading } from "../../../utils/loading";

import { Asset } from "../../../models/controlTower/asset";

import { fetchMaintenance } from "../../../api/controlTower/fetchMaintenance";

import { BigNumbers } from "./components/bigNumbers";
import MaintenanceTable from "./components/maintenanceTable";
import { LoadMoreButton } from "@rio-cloud/rio-uikit";

const MaintenanceControlContent = (props: any) => {
    const [loading, setLoading] = useState<boolean>(true);

    const [assets, setAssets] = useState<Asset[]>([]);
    const [filteredAssets, setFilteredAssets] = useState<Asset[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const [assets,] = await fetchMaintenance({
                ...props,
                limit: 500,
            });
            setAssets(assets);
            setFilteredAssets(assets);
            setLoading(false);
        };

        const filterAssets = (defaultAssets?: Asset[]) => {
            if (defaultAssets) {
                setFilteredAssets(defaultAssets);
            } else {
                const childFilteredAssets = assets.filter(
                    (asset) =>
                        props.assetIds.includes(asset.id) ||
                        props.groupIds.some((group: string) =>
                            (asset.groups ?? ["ungruped"]).includes(group)
                        )
                );
                setFilteredAssets(childFilteredAssets);
            }
        };
        if ((!props.assetIds && !props.groupIds) || assets.length === 0)
            fetchData();
        else if (props.assetIds.length === 0 && props.groupIds.length === 0)
            filterAssets(assets);
        else filterAssets();
    }, [props.assetIds, props.groupIds]);

    const fetchTableData = async () => {
        const [assetsFetched,] = await fetchMaintenance({ ...props, limit: 500, lastAssetId: assets?.[assets.length - 1]?.id });
        setAssets([...assets, ...assetsFetched]);
        setFilteredAssets([...assets, ...assetsFetched]);
    };

    return (
        <>
            {loading ? (
                <Loading label="Carregando..." />
            ) : (
                <>
                    <BigNumbers
                        assetIds={props.assetIds}
                        assets={assets}
                        setFilteredAssets={setFilteredAssets}
                    />
                    <div style={{ marginTop: 30 }}>
                        <MaintenanceTable assets={filteredAssets} />
                        <LoadMoreButton loaded={assets.length} total={assets.length} onLoadMore={fetchTableData} loadMoreMessage='Carregar mais' noMoreMessage='Tudo carregado' />
                    </div>
                </>
            )}
        </>
    );
};

const MaintenanceControl = () => {
    return (
        <Page>
            <MaintenanceControlContent />
        </Page>
    );
}

export default MaintenanceControl;