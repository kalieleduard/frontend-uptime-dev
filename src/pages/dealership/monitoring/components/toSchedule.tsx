import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { BigTableAsset } from "../../../../models/dealership/asset"

import ToScheduleDialog from "../dialogs/toScheduleDialog";

interface IToScheduleProps {
    asset: BigTableAsset;
}
const ToSchedule = ({asset}: IToScheduleProps) => {
    
    const navigate = useNavigate();
    const [showScheduleModal, setShowScheduleModal] = useState(false);

    return (
        <>
            <button 
                type="button" 
                onClick={() => {
                    if(asset?.volksTotalPlan) navigate(`/dealership/new-appointment?asset=${asset.id}`)
                    else setShowScheduleModal(true)
                }}
            >
                <span className="rioglyph rioglyph-calendar active" />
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