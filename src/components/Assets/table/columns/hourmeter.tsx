import { SimpleTooltip } from "@rio-cloud/rio-uikit"
import { Asset } from "../../../../models/asset"
import { getUptimeAsset } from "../../../../services/assetService"

import { EditOrdometerHourmeterDialog } from "../../dialogs/editOrdometerHourmeterDialog"

interface IHourmeterProps {
    asset: Asset;
    uptimeAssets: Asset[];
    setStateUpdatedAt: (updatedAt: number) => void;
}

export const Hourmeter = ({ asset, uptimeAssets, setStateUpdatedAt }: IHourmeterProps) => {
    return (
        <div className="text-center">
            {asset.hourmeter ? (
                <div>
                    <div className="truncate">{asset.hourmeter.toLocaleString("pt-BR") + " h"}</div>
                    <SimpleTooltip content={`Atualizado em ${asset?.lastHourmeterUpdate?.toLocaleDateString("pt-BR")}`}>
                        <div className="text-size-11 margin-top-5 text-color-highlight line-clamp-2">
                            {asset?.lastHourmeterUpdate ? `Atualizado em ${asset?.lastHourmeterUpdate?.toLocaleDateString("pt-BR")}` : ""}
                        </div>
                    </SimpleTooltip>
                </div>
            ) : getUptimeAsset(asset, uptimeAssets)?.hourmeter ? (
                <div className="truncate">
                    <div className="truncate">
                        {getUptimeAsset(asset, uptimeAssets)?.hourmeter?.toLocaleString("pt-BR") + " h"}
                        {asset.chassis && <span className="margin-left-10">
                            <EditOrdometerHourmeterDialog
                                type="hourmeter"
                                asset={asset}
                                onClose={() =>
                                    setStateUpdatedAt(new Date().getTime())
                                }
                            />
                        </span>}
                    </div>
                    {getUptimeAsset(asset, uptimeAssets)?.lastHourmeterUpdate ? (
                        <SimpleTooltip content={`Atualizado em ${getUptimeAsset(asset, uptimeAssets)?.lastHourmeterUpdate?.toLocaleDateString("pt-BR")}`}>
                            <div className="text-size-11 margin-top-5 text-color-highlight line-clamp-2">
                                Atualizado em {getUptimeAsset(asset, uptimeAssets)?.lastHourmeterUpdate?.toLocaleDateString("pt-BR")}
                            </div>
                        </SimpleTooltip>
                    ) : null}
                </div>
            ) : (
                asset.chassis && <EditOrdometerHourmeterDialog
                    type="hourmeter"
                    asset={asset}
                    onClose={() =>
                        setStateUpdatedAt(new Date().getTime())
                    }
                />
            )}
        </div>
    )
}