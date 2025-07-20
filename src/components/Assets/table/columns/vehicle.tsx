import { Asset } from "../../../../models/asset";

interface IVehicleProps {
    asset: Asset;
    hasAlert: (assetId: string) => boolean;
    handleAlertSidebar: (assetId: string) => void;
}

export const Vehicle = ({ asset, hasAlert, handleAlertSidebar }: IVehicleProps) => {
    return (
        <div className="warning-vehicle">
            <span className="vehicle-name" title={asset.name}>
                {asset.name ?? asset.model}
            </span>
            {hasAlert(asset.id) ? (
                <button
                    type="button"
                    className="btn btn-secondary btn-action text-size-h6"
                    onClick={() => handleAlertSidebar(asset.id)}
                >
                    <span
                        className="rioglyph rioglyph-warning-sign"
                        aria-hidden="true"
                    ></span>
                </button>
            ) : null}
        </div>
    )
}