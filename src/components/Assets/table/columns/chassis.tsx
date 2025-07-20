import { Asset } from "../../../../models/asset";

interface IChassisProps {
    asset: Asset;
    handleAssetManualsSidebar: (chassis: string) => void;
}

export const Chassis = ({ asset, handleAssetManualsSidebar }: IChassisProps) => {
    return (
        <div className="chassi-info truncate">
            <button
                type="button"
                onClick={() =>
                    handleAssetManualsSidebar(asset.chassis)
                }
            >
                <span className="chassi-info">{asset.chassis}</span>
            </button>
        </div>
    )
}