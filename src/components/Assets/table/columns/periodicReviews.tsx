import { Asset } from "../../../../models/asset"
import { SkeletonData } from "../components/skeletonData"

interface IPeriodicReviewsProps {
    asset: Asset
    handlePeriodicReviewSidebar: (asset: Asset) => void
}

export const PeriodicReviews = ({ asset, handlePeriodicReviewSidebar }: IPeriodicReviewsProps) => {
    return asset.schedulings?.previous ?
        <div className="revisoes-periodicas">
            <button
                type="button"
                className="btn btn-primary btn-action text-size-22"
                onClick={() => handlePeriodicReviewSidebar(asset)}
            >
                <span
                    className="rioglyph rioglyph-book"
                    aria-hidden="true"
                ></span>
            </button>
        </div>
        : <SkeletonData />
}