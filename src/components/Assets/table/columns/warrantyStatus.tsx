import { Asset } from "../../../../models/asset"

interface IWarrantyStatusProps {
    asset: Asset
}

export const WarrantyStatus = ({ asset }: IWarrantyStatusProps) => {
    return (
        <div className="status-garantia display-grid place-items-center">
            <span
                className={
                    asset.warrantyStatus === "Em Garantia"
                        ? "text-color-garantia"
                        : "text-color-expirada"
                }
            >
                {asset.warrantyStatus}
            </span>
        </div>
    )
}