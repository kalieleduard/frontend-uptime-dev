import { Asset } from "../../../models/asset"

import ToSchedule from "./columns/toSchedule"
import { Vehicle } from "./columns/vehicle"
import { Chassis } from "./columns/chassis"
import { Odometer } from "./columns/odometer"
import { Hourmeter } from "./columns/hourmeter"
import { SkeletonData } from "./components/skeletonData"

import { UptimeTooltip } from "../../UptimeTooltip"

import "../styles.scss";

interface IFixedTableProps {
    assets: Asset[]
    uptimeAssets: Asset[]
    availableToScheduleAssetIds: string[]
    hasAlert: (assetId: string) => boolean
    handleAlertSidebar: (assetId: string) => void
    handleAssetManualsSidebar: (chassis: string) => void
    setStateUpdatedAt: (updatedAt: number) => void
    columns: ('toSchedule' | 'vehicle' | 'chassis' | 'odometer' | 'hourmeter' | 'licensePlate' | 'account')[]
}

export const FixedTable = (props: IFixedTableProps) => {
    const {
        hasAlert,
        handleAlertSidebar,
        handleAssetManualsSidebar,
        setStateUpdatedAt,
    } = props

    return (
        <div className="tables-row__fixed">
            <table className="table table-layout-fixed table-bordered">
                <thead>
                    <tr>
                        {props.columns.includes('toSchedule') && <th></th>}
                        {props.columns.includes('vehicle') && <th>Veículo</th>}
                        {props.columns.includes('chassis') && <th>Chassi</th>}
                        {props.columns.includes('odometer') && <th>Odômetro</th>}
                        {props.columns.includes('hourmeter') && <th>Horímetro</th>}
                        {props.columns.includes('licensePlate') && <th>Placa</th>}
                        {props.columns.includes('account') && <th>Conta</th>}
                    </tr>
                </thead>

                <tbody>
                    {props.assets.map((asset: Asset, assetIndex: number) => (
                        <tr key={assetIndex}>
                            {/* Scheduling */}
                            {props.columns.includes('toSchedule') && asset.schedulings?.previous && (
                                <td>
                                    <ToSchedule
                                        asset={asset}
                                        uptimeAssets={props.uptimeAssets}
                                        availableToScheduleAssetIds={props.availableToScheduleAssetIds}
                                    />
                                </td>
                            )}

                            {/* Vehicle */}
                            {props.columns.includes('vehicle') && (
                                <td>
                                    <Vehicle
                                        asset={asset}
                                        hasAlert={hasAlert}
                                        handleAlertSidebar={handleAlertSidebar}
                                    />
                                </td>
                            )}

                            {/* Chassis */}
                            {props.columns.includes('chassis') && (
                                <td>
                                    <Chassis
                                        asset={asset}
                                        handleAssetManualsSidebar={handleAssetManualsSidebar}
                                    />
                                </td>
                            )}

                            {/* Odometer */}
                            {props.columns.includes('odometer') && (
                                <td>
                                    <Odometer
                                        asset={asset}
                                        uptimeAssets={props.uptimeAssets}
                                        setStateUpdatedAt={setStateUpdatedAt}
                                    />
                                </td>
                            )}

                            {/* Hourmeter */}
                            {props.columns.includes('hourmeter') && (
                                <td>
                                    <Hourmeter
                                        asset={asset}
                                        uptimeAssets={props.uptimeAssets}
                                        setStateUpdatedAt={setStateUpdatedAt}
                                    />
                                </td>
                            )}

                            {/* License Plate */}
                            {props.columns.includes('licensePlate') && (
                                <td>
                                    {asset.licensePlate ?
                                        <UptimeTooltip content={<div className="truncate">{asset.licensePlate}</div>} placement="top" />
                                        : <SkeletonData />
                                    }
                                </td>
                            )}

                            {/* Account */}
                            {props.columns.includes('account') && (
                                <td>
                                    {asset.accountName ?
                                        <UptimeTooltip content={<div className="line-clamp-3">{asset.accountName}</div>} placement="top" />
                                        : <SkeletonData />
                                    }
                                </td>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}