import { useEffect } from "react";
import { LoadMoreButton } from "@rio-cloud/rio-uikit";
import Page from "../Page";

import { BigNumbers } from "./components/bigNumbers";
import MaintenanceTable from "./components/maintenanceTable";
import SkeletonTable from "./components/skeletonTable";
import EmptyTable from "./components/emptyTable";

import useUptimeAssets from "../../../hooks/useUptimeAsset";
import useAssetsPlans from "../../../hooks/useAssetsPlans";
import useAssetsConnectionStatus from "../../../hooks/useAssetsConnectionStatus";
import useMaintenance from "../../../hooks/useMainteinance";

const MonitoringContent = (props: any) => {

    const { loading, loadMoreLoading, loadAssetsPaged, assets, getMoreAssets, page, setPage, assetIdsPaged } = useMaintenance(props.assetIds);
    const { uptimeAssets, getUptimeAssets } = useUptimeAssets();
    const { assetsPlans, getAssetsPlans } = useAssetsPlans();
    const { assetsConnectionStatus, getAssetsConnectionStatus } = useAssetsConnectionStatus();

    useEffect(() => {
        loadAssetsPaged()
    }, [props.assetIds]);
    
    useEffect(() => {
        getUptimeAssets(assetIdsPaged[page]);
        getAssetsPlans(assetIdsPaged[page]);
        getAssetsConnectionStatus(assetIdsPaged[page]);
    }, [assetIdsPaged, page]);

    return (
        <>
            <BigNumbers
                assetIds={props.assetIds}
                setAssetIds={(e: string[]) => [setPage(0), props.setAssetIds(e)]}
            />
            <div style={{ marginTop: 30 }}>
                {
                    loading ?
                        <SkeletonTable searchValue={''} /> :
                        <>
                            <MaintenanceTable assets={assets} uptimeAssets={uptimeAssets} assetsConnectionStatus={assetsConnectionStatus} assetsPlans={assetsPlans} />
                            {
                                (assets.length > 0) && (loadMoreLoading ?
                                    <SkeletonTable onlyRows /> :
                                    <LoadMoreButton loaded={assets.length} total={props.assetIds.length} onLoadMore={getMoreAssets} loadMoreMessage='Carregar mais' noMoreMessage='Tudo carregado' />)
                            }

                            {assets.length === 0 && <EmptyTable />}
                        </>
                }
            </div>
        </>
    );
};

const Monitoring = () => {
    return (
        <Page>
            <MonitoringContent />
        </Page>
    );
}

export default Monitoring;