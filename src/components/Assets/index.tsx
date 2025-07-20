import { useState } from "react";

import useAssetAlert from "../../hooks/useAssetAlert";
import useAssetManuals from "../../hooks/useAssetManuals";
import useAssetCampaign from "../../hooks/useAssetCampaign";
import useAssetPeriodicReview from "../../hooks/useAssetPeriodicReviews";

import { Asset, AssetConnectStatus, AssetPlanList } from "../../models/asset";
import { ManualDialog } from "../../pages/controlTower/monitoring/dialogs/manualDialog";

import Inspections from "../inspections";
import VehicleAlerts from "../vehicleAlerts";
import PeriodicReviews from "../periodicReviews";

import AssetsTable from "./table";

import { assetHasMetrics } from "../../services/assetService";

import "./styles.scss";

interface IAssetsProps {
    assets: Asset[];
    uptimeAssets: Asset[];
    assetsPlans: AssetPlanList[];
    assetsConnectionStatus: AssetConnectStatus[];
    availableToScheduleAssetIds: string[];
    userRole: 'TOWER' | 'CONSULTANT' | 'MANAGER' | 'PARTNERSHIP';
    fixedColumns: ('toSchedule' | 'vehicle' | 'chassis' | 'odometer' | 'hourmeter' | 'licensePlate' | 'account')[];
    scrollableColumns: ('campaigns' | 'periodicReviews' | 'score' | 'group' | 'warrantyStatus' | 'status' | 'rio' | 'volksTotal' | 'lastCheckup' | 'nextScheduling')[];
    loading: boolean;
    loadMoreLoading: boolean;
    allSummaryAssetsLength: number;
    getMoreAssets: () => void;
}

export const Assets = (props: IAssetsProps) => {
    const [, setStateUpdatedAt] = useState(new Date().getTime());

    const {
        hasAlert,
        handleAlertSidebar,
        handleCloseAlertSidebar,
        alertSidebar,
        assetAlerts,
    } = useAssetAlert(props.assets.map((asset) => asset.id));

    const {
        assetManuals,
        handleAssetManualsSidebar,
        handleCloseAssetManualsSidebar,
        assetManualsDialog,
        assetManualsLoading,
        assetManualsChassis,
    } = useAssetManuals();

    const {
        hasCampaign,
        handleCampaignsSidebar,
        handleCloseCampaignSidebar,
        campaignSidebar,
        campaigns,
        campaignsAssetId,
    } = useAssetCampaign();

    const {
        handlePeriodicReviewSidebar,
        handleClosePeriodicReviewSidebar,
        periodicReviewSidebar,
        assetPeriodicReviews,
    } = useAssetPeriodicReview();

    return (
        <div>
            <AssetsTable
                assets={props.assets}
                uptimeAssets={props.uptimeAssets}
                assetsPlans={props.assetsPlans}
                assetsConnectionStatus={props.assetsConnectionStatus}
                availableToScheduleAssetIds={props.availableToScheduleAssetIds}
                handleAlertSidebar={handleAlertSidebar}
                handleAssetManualsSidebar={handleAssetManualsSidebar}
                setStateUpdatedAt={() => setStateUpdatedAt(new Date().getTime())}
                hasAlert={hasAlert}
                hasCampaign={hasCampaign}
                handleCampaignsSidebar={handleCampaignsSidebar}
                handlePeriodicReviewSidebar={handlePeriodicReviewSidebar}
                assetHasMetrics={assetHasMetrics}
                fixedColumns={props.fixedColumns}
                scrollableColumns={props.scrollableColumns}
                loading={props.loading}
                loadMoreLoading={props.loadMoreLoading}
                allSummaryAssetsLength={props.allSummaryAssetsLength}
                getMoreAssets={props.getMoreAssets}
            />

            {alertSidebar && (
                <VehicleAlerts
                    alerts={assetAlerts}
                    closeSidebar={handleCloseAlertSidebar}
                />
            )}

            <ManualDialog
                show={assetManualsDialog}
                chassis={assetManualsChassis}
                close={handleCloseAssetManualsSidebar}
                manuals={assetManuals}
                loading={assetManualsLoading}
            />

            {campaignSidebar && (
                <Inspections
                    inspectionsData={{ list: campaigns?.list }}
                    closeSidebar={handleCloseCampaignSidebar}
                    assetId={campaignsAssetId!}
                    userRole={props.userRole}
                />
            )}

            {periodicReviewSidebar && (
                <PeriodicReviews
                    dialog={periodicReviewSidebar}
                    asset={assetPeriodicReviews}
                    closeSidebar={handleClosePeriodicReviewSidebar}
                    scheduleIds={[
                        ...(assetPeriodicReviews?.schedulings?.next?.map((review) => review.id) ?? []),
                        ...(assetPeriodicReviews?.schedulings?.previous?.map((review) => review.id) ?? []),
                    ]}
                    userRole={props.userRole}
                />
            )}
        </div>
    )

}