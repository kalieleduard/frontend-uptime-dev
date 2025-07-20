import { Asset, AssetConnectStatus, AssetPlanList } from "../../../models/asset"

import useTableScroll from "../../../hooks/useTableScroll"
import { Campaigns } from "./columns/campaigns"
import { PeriodicReviews } from "./columns/periodicReviews"
import { WarrantyStatus } from "./columns/warrantyStatus"
import { Status } from "./columns/status"
import { Rio } from "./columns/rio"
import { VolksTotal } from "./columns/volksTotal"
import { LastCheckup } from "./columns/lastCheckup"
import { NextScheduling } from "./columns/nextScheduling"

import "../styles.scss";

interface IScrollableTableProps {
    assets: Asset[]
    uptimeAssets: Asset[]
    assetsPlans: AssetPlanList[]
    assetsConnectionStatus: AssetConnectStatus[]
    hasCampaign: (asset: Asset) => boolean
    handleCampaignsSidebar: (asset: Asset) => void
    handlePeriodicReviewSidebar: (asset: Asset) => void
    assetHasMetrics: (asset: Asset, uptimeAssets: Asset[]) => boolean
    columns: ('campaigns' | 'periodicReviews' | 'score' | 'group' | 'warrantyStatus' | 'status' | 'rio' | 'volksTotal' | 'lastCheckup' | 'nextScheduling')[]
}

export const ScrollableTable = (props: IScrollableTableProps) => {
    const {
        hasCampaign,
        handleCampaignsSidebar,
        handlePeriodicReviewSidebar,
        assetHasMetrics,
    } = props

    const { scrolledClass, scrollableTableRef } = useTableScroll()

    return (
        <div
            className={`scrollabe-table ${scrolledClass ? "scrolled-ativo" : ""}`}
            ref={scrollableTableRef}
            data-scrolled={scrolledClass}
        >
            <table
                className="table table-layout-fixed table-column-overflow-hidden table-bordered table-head-filled min-w-[1650px]"
            >
                <thead>
                    <tr>
                        {props.columns.includes('campaigns') && <th>Campanhas de Campo</th>}
                        {props.columns.includes('periodicReviews') && <th>Revisões Periódicas</th>}
                        {props.columns.includes('score') && <th>Score</th>}
                        {props.columns.includes('group') && <th>Grupo de Manutenção</th>}
                        {props.columns.includes('warrantyStatus') && <th>Status Garantia</th>}
                        {props.columns.includes('status') && <th>Status</th>}
                        {props.columns.includes('rio') && <th>Rio</th>}
                        {props.columns.includes('volksTotal') && <th>Volks Total</th>}
                        {props.columns.includes('lastCheckup') && <th>Ultima Revisão</th>}
                        {props.columns.includes('nextScheduling') && <th>Próxima Revisão</th>}
                    </tr>
                </thead>

                <tbody>
                    {props.assets.map((asset: Asset, assetIndex: number) => (
                        <tr key={assetIndex}>

                            {/* Campaigns */}
                            {props.columns.includes('campaigns') && (
                                <td>
                                    <Campaigns
                                        asset={asset}
                                        hasCampaign={hasCampaign}
                                        handleCampaignsSidebar={handleCampaignsSidebar}
                                    />
                                </td>
                            )}

                            {/* Periodic Reviews */}
                            {props.columns.includes('periodicReviews') && (
                                <td>
                                    <PeriodicReviews
                                        asset={asset}
                                        handlePeriodicReviewSidebar={handlePeriodicReviewSidebar}
                                    />
                                </td>
                            )}

                            {/* Score */}
                            {props.columns.includes('score') && (
                                <td><div className="text-center text-color-light">-</div></td>
                            )}

                            {/* Group */}
                            {props.columns.includes('group') && (
                                <td><div className="text-center">{asset.groupName}</div></td>
                            )}

                            {/* Warranty Status */}
                            {props.columns.includes('warrantyStatus') && (
                                <td><WarrantyStatus asset={asset} /></td>
                            )}

                            {/* Status */}
                            {props.columns.includes('status') && (
                                <td><Status asset={asset} assetsConnectionStatus={props.assetsConnectionStatus} /></td>
                            )}

                            {/* Rio */}
                            {props.columns.includes('rio') && (
                                <td><Rio assetsPlans={props.assetsPlans} asset={asset} /></td>
                            )}

                            {/* Volks Total */}
                            {props.columns.includes('volksTotal') && (
                                <td><VolksTotal asset={asset} /></td>
                            )}

                            {/* Last Checkup */}
                            {props.columns.includes('lastCheckup') && (
                                <td><LastCheckup asset={asset} /></td>
                            )}

                            {/* Next Scheduling */}
                            {props.columns.includes('nextScheduling') && (
                                <td><NextScheduling asset={asset} hasMetrics={assetHasMetrics(asset, props.uptimeAssets)} /></td>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}