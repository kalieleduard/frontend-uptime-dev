import { Asset } from "../../../../models/asset"

interface ICampaignsProps {
    asset: Asset
    hasCampaign: (asset: Asset) => boolean
    handleCampaignsSidebar: (asset: Asset) => void
}

export const Campaigns = ({ asset, hasCampaign, handleCampaignsSidebar }: ICampaignsProps) => {
    return (
        <div
            className="acoes-oficina cursor-pointer"
            onClick={() => hasCampaign(asset) && handleCampaignsSidebar(asset)}
        >
            <span className="rioglyph rioglyph-calendar-today" />
            {(asset?.campaigns?.number ?? 0) > 0 && (
                <span className="alert-info">
                    {asset?.campaigns?.number}
                </span>
            )}
        </div>
    )
}