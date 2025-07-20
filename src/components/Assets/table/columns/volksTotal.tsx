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
                    disabled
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