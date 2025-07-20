import { Asset } from "../../../../models/asset"
import { AssetConnectStatus } from "../../../../models/asset"

interface IStatusProps {
    asset: Asset
    assetsConnectionStatus: AssetConnectStatus[]
}

export const Status = ({ asset, assetsConnectionStatus }: IStatusProps) => {
    return (
        <div className="truncate">
            <span
                className={
                    ["Online", "Conectado"].includes(
                        assetsConnectionStatus.find(
                            (el) => el.assetId === asset.id
                        )?.connection ?? ""
                    )
                        ? "rioglyph rioglyph-wifi text-color-status-available padding-right-5"
                        : ["Offline", "Desconectado"].includes(
                            assetsConnectionStatus.find(
                                (el) => el.assetId === asset.id
                            )?.connection ?? ""
                        )
                            ? "rioglyph rioglyph-wifi-off padding-right-5"
                            : undefined
                }
            ></span>
            {["Online", "Conectado"].includes(
                assetsConnectionStatus.find(
                    (el) => el.assetId === asset.id
                )?.connection ?? ""
            )
                ? "Conectado"
                : "Não conectado"}
        </div>
    )
}