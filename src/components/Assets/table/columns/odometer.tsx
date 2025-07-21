import { SimpleTooltip } from "@rio-cloud/rio-uikit"
import { Asset } from "../../../../models/asset"
import { getUptimeAsset } from "../../../../services/assetService"
import { EditOrdometerHourmeterDialog } from "../../dialogs/editOrdometerHourmeterDialog";

interface IOdometerProps {
    asset: Asset;
    uptimeAssets: Asset[];
    setStateUpdatedAt: (updatedAt: number) => void;
}

export const Odometer = ({ asset, uptimeAssets, setStateUpdatedAt }: IOdometerProps) => {
    return (
        <div className="text-center">
            {asset.odometer ? (
                <div>
                    <div className="truncate">{asset.odometer.toLocaleString("pt-BR") + " km"}</div>
                    <SimpleTooltip content={`Atualizado em ${asset?.lastOdometerUpdate?.toLocaleDateString("pt-BR")}`}>
                        <div className="text-size-11 margin-top-5 text-color-highlight line-clamp-2">
                            {asset?.lastOdometerUpdate ? `Atualizado em ${asset?.lastOdometerUpdate?.toLocaleDateString("pt-BR")}` : ""}
                        </div>
                    </SimpleTooltip>
                </div>
            ) : getUptimeAsset(asset, uptimeAssets)?.odometer ? (
                <div className="truncate">
                    <div className="truncate">
                        {getUptimeAsset(asset, uptimeAssets)?.odometer?.toLocaleString("pt-BR") + " km"}
                        {asset.chassis && <span className="margin-left-10">
                            <EditOrdometerHourmeterDialog
                                type="odometer"
                                asset={asset}
                                onClose={() =>
                                    setStateUpdatedAt(new Date().getTime())
                                }
                            />
                        </span>}
                    </div>
                    {getUptimeAsset(asset, uptimeAssets)
                        ?.lastOdometerUpdate ? (
                        <SimpleTooltip content={`Atualizado em ${getUptimeAsset(asset, uptimeAssets)?.lastOdometerUpdate?.toLocaleDateString("pt-BR")}`}>
                            <div className="text-size-11 margin-top-5 text-color-highlight line-clamp-2">
                                Atualizado em {getUptimeAsset(asset, uptimeAssets)?.lastOdometerUpdate?.toLocaleDateString("pt-BR")}
                            </div>
                        </SimpleTooltip>
                    ) : null}
                </div>
            ) : (
                asset.chassis && <EditOrdometerHourmeterDialog
                    type="odometer"
                    asset={asset}
                    onClose={() =>
                        setStateUpdatedAt(new Date().getTime())
                    }
                />
            )}
        </div>
    )
}