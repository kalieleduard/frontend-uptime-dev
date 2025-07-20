
import { useNavigate } from "react-router-dom";
import { TableToolbar, LoadMoreButton } from "@rio-cloud/rio-uikit";

import { Asset, AssetConnectStatus, AssetPlanList } from "../../../models/asset";

import { FixedTable } from "./fixedTable";
import { ScrollableTable } from "./scrollableTable";
import { SkeletonTable } from "./skeletonTable";
import { EmptyTable } from "./emptyTable";

import "../styles.scss";

interface IAssetsTableProps {
    loading: boolean;
    loadMoreLoading: boolean;
    allSummaryAssetsLength: number;
    getMoreAssets: () => void;
    assets: Asset[];
    uptimeAssets: Asset[];
    assetsPlans: AssetPlanList[];
    assetsConnectionStatus: AssetConnectStatus[];
    availableToScheduleAssetIds: string[];
    handleAlertSidebar: (assetId: string) => void;
    handleAssetManualsSidebar: (assetId: string) => void;
    setStateUpdatedAt: () => void;
    hasAlert: (assetId: string) => boolean;
    hasCampaign: (asset: Asset) => boolean;
    handleCampaignsSidebar: (asset: Asset) => void;
    handlePeriodicReviewSidebar: (asset: Asset) => void;
    assetHasMetrics: (asset: Asset, uptimeAssets: Asset[]) => boolean;
    fixedColumns: ('toSchedule' | 'vehicle' | 'chassis' | 'odometer' | 'hourmeter' | 'licensePlate' | 'account')[];
    scrollableColumns: ('campaigns' | 'periodicReviews' | 'score' | 'group' | 'warrantyStatus' | 'status' | 'rio' | 'volksTotal' | 'lastCheckup' | 'nextScheduling')[];
}

export const AssetsTable = (props: IAssetsTableProps) => {
    return (
        props.loading ?
            <SkeletonTable fixedColumns={props.fixedColumns} scrollableColumns={props.scrollableColumns} /> :
            <>
                <AssetsTableContent {...props} />
                {
                    (props.assets.length > 0) && (props.loadMoreLoading ?
                        <SkeletonTable onlyRows fixedColumns={props.fixedColumns} scrollableColumns={props.scrollableColumns} /> :
                        <LoadMoreButton loaded={props.assets.length} total={props.allSummaryAssetsLength} onLoadMore={props.getMoreAssets} loadMoreMessage='Carregar mais' noMoreMessage='Tudo carregado' />)
                }

                {props.assets.length === 0 && <EmptyTable />}
            </>
    );
};

const AssetsTableContent = (props: IAssetsTableProps) => {
    const navigate = useNavigate();
    return (
        <div id="TableCommonDemo">
            <TableToolbar>
                <div className="table-toolbar-container">
                    <div className="table-toolbar-group-right">
                        <div className="table-toolbar-column table-toolbar-column-spacer">
                            <button
                                type="button"
                                className="btn bg-highlight-darker padding-7"
                                onClick={() => navigate(`/control-tower/appointments/appointment`)}
                            >
                                <span className="text-capitalize padding-right-5">
                                    Criar agendamento
                                </span>
                                <span
                                    className="rioglyph rioglyph-plus-sign"
                                    aria-hidden="true"
                                />
                            </button>
                        </div>
                    </div>
                </div>
            </TableToolbar>

            <div className="tables-row">
                
                <FixedTable
                    assets={props.assets}
                    uptimeAssets={props.uptimeAssets}
                    availableToScheduleAssetIds={props.availableToScheduleAssetIds}
                    hasAlert={props.hasAlert}
                    handleAlertSidebar={props.handleAlertSidebar}
                    handleAssetManualsSidebar={props.handleAssetManualsSidebar}
                    setStateUpdatedAt={props.setStateUpdatedAt}
                    columns={props.fixedColumns}
                />

                <ScrollableTable
                    assets={props.assets}
                    uptimeAssets={props.uptimeAssets}
                    assetsPlans={props.assetsPlans}
                    assetsConnectionStatus={props.assetsConnectionStatus}
                    hasCampaign={props.hasCampaign}
                    handleCampaignsSidebar={props.handleCampaignsSidebar}
                    handlePeriodicReviewSidebar={props.handlePeriodicReviewSidebar}
                    assetHasMetrics={props.assetHasMetrics}
                    columns={props.scrollableColumns}
                />

                
            </div>

            
        </div>
    );
};

export default AssetsTable;
