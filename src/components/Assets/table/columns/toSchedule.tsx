import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Asset } from "../../../../models/asset";
import ToScheduleDialog from "../../dialogs/toScheduleDialog";

import { assetHasOneMetric } from "../../../../services/assetService";

interface IToScheduleProps {
    asset: Asset;
    uptimeAssets: Asset[];
    availableToScheduleAssetIds: string[];
}

const ToSchedule = ({asset, uptimeAssets, availableToScheduleAssetIds}: IToScheduleProps) => {
    const navigate = useNavigate();
    const [showScheduleModal, setShowScheduleModal] = useState(false);

    const hasMetrics = assetHasOneMetric(asset, uptimeAssets) && availableToScheduleAssetIds.includes(asset.id);

    return (
        <>
            <button 
                type="button" 
                disabled={!!asset.schedulings?.next?.[0]?.date || !hasMetrics}
                onClick={() => navigate(`/control-tower/appointments/appointment?asset=${asset.id}&chassis=${asset.chassis}&name=${asset.name || asset.model}`)}
            >
                <span className={`rioglyph rioglyph-calendar ${!asset.schedulings?.next?.[0]?.date && hasMetrics ? 'active' : ''}`} />
            </button>

            <ToScheduleDialog
                asset={asset}
                isOpen={showScheduleModal}
                onClose={() => setShowScheduleModal(false)}
            />
        </>
    )
}

export default ToSchedule;