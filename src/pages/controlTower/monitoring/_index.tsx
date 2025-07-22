/*import { useEffect, useState } from "react";

import BigNumbers from "../../../components/bigNumbers";

import useMaintenance from "../../../hooks/useMainteinance";
import useAssetsConnectionStatus from "../../../hooks/useAssetsConnectionStatus";
import useUptimeAssets from "../../../hooks/useUptimeAsset";
import useAssets from "../../../hooks/useAssets";
import useAssetsPlans from "../../../hooks/useAssetsPlans";

import { Asset } from "../../../models/asset";
import { Assets } from "../../../components/assets";

const MonitoringContent = (props: any) => {

    const { allAssets } = useAssets();
    const { allSummaryAssets, assetIds, loading, loadMoreLoading, loadAssetsPaged, assets, getMoreAssets, page, assetIdsPaged, disableBigNumber } = useMaintenance();
    const { uptimeAssets, getUptimeAssets } = useUptimeAssets();
    const { assetsPlans, getAssetsPlans } = useAssetsPlans();
    const { assetsConnectionStatus, getAssetsConnectionStatus } = useAssetsConnectionStatus();

    const [availableToScheduleAssetIds, setAvailableToScheduleAssetIds] = useState<string[]>([]);

    useEffect(() => {
        loadAssetsPaged(undefined, undefined, allAssets);
    }, []);

    useEffect(() => {
        if (props.assetIds?.length) loadAssetsPaged(props.assetIds, true, allAssets);
    }, [props.assetIds]);

    useEffect(() => {
        getUptimeAssets(assetIdsPaged[page]?.map((asset: any) => asset.identification));
        getAssetsConnectionStatus(assetIdsPaged[page]?.map((asset: any) => asset.id));
    }, [assetIdsPaged, page]);
    
    useEffect(() => {
        getAssetsPlans(assets?.map((asset: Asset) => asset.accountAssetId ?? asset.id));
    }, [assets]);

    return (
        <>
            {loading ?
                <BigNumbers assetIds={[]} setAssetIds={() => { }} assets={[]} bigTableLoading={loading} allAssets={allAssets} persona={props.persona} /> :
                <BigNumbers
                    assetIds={assetIds}
                    setAssetIds={(assetIds: string[] | undefined) => loadAssetsPaged(assetIds, undefined, allAssets)}
                    assets={allSummaryAssets}
                    disabled={disableBigNumber}
                    bigTableLoading={loading}
                    allAssets={allAssets}
                    persona={props.persona}
                    setAvailableToScheduleAssetIds={setAvailableToScheduleAssetIds}
                />}
            <div style={{ marginTop: 30 }}>
                <Assets
                    assets={assets}
                    uptimeAssets={uptimeAssets}
                    assetsConnectionStatus={assetsConnectionStatus}
                    assetsPlans={assetsPlans}
                    availableToScheduleAssetIds={availableToScheduleAssetIds}
                    userRole={props.persona}
                    fixedColumns={['toSchedule', 'vehicle', 'chassis', 'odometer', 'hourmeter', 'licensePlate', 'account']}
                    scrollableColumns={['campaigns', 'periodicReviews', 'score', 'group', 'warrantyStatus', 'status', 'rio', 'volksTotal', 'lastCheckup', 'nextScheduling']}
                    loading={loading}
                    loadMoreLoading={loadMoreLoading}
                    allSummaryAssetsLength={allSummaryAssets.length}
                    getMoreAssets={getMoreAssets}
                />
            </div>
        </>
    );
};

const Monitoring = (props: any) => {
    return <MonitoringContent {...props} />;
}

export default Monitoring;*/