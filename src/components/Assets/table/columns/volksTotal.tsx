import { useNavigate } from "react-router-dom";
import { Asset } from "../../../../models/asset"

interface IVolksTotalProps {
    asset: Asset
}

export const VolksTotal = ({ asset }: IVolksTotalProps) => {
    return (
        <div className="volks-total text-center">
            {asset.volksTotalPlan !== "" ? (
                <span className="text-color-gray">
                    {asset.volksTotalPlan}
                </span>
            ) : (
                <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => window.open("https://americas.rio.cloud/marketplace/overview", "_blank")}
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