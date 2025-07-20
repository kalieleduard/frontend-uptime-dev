import { AssetPlanList } from "../../../../models/asset"
import { Asset } from "../../../../models/asset"

interface IRioProps {
    assetsPlans: AssetPlanList[]
    asset: Asset
}

export const Rio = ({ assetsPlans, asset }: IRioProps) => {
    return (
        <div
            className="rio text-center"
            style={{ whiteSpace: "nowrap" }}
        >
            {(
                assetsPlans.find(
                    (el) => el.assetId === asset.id
                )?.plan ?? []
            ).length > 0 ? (
                <span className="text-color-gray">
                    {(
                        assetsPlans.find(
                            (el) => el.assetId === asset.id
                        )?.plan ?? []
                    )
                        .map((plan) => plan.name)
                        .join(", ")}
                </span>
            ) : (
                <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => window.open("https://latam-marketplace.rio.cloud/customerCenter/services", "_blank")}
                >
                    <span
                        className="rioglyph rioglyph-shopping-cart"
                        aria-hidden="true"
                    ></span>
                </button>
            )}
        </div>
    )
}