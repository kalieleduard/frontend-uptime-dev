import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Asset } from "../../../../models/asset"

import ToScheduleDialog from "../dialogs/toScheduleDialog";
import { MainSchedule } from "../../../../models/scheduleList";

interface IToScheduleProps {
    asset: Asset;
    schedulings: MainSchedule[];
}
const ToSchedule = ({asset, schedulings}: IToScheduleProps) => {
    const [enable, setEnable] = useState<boolean>(false);
    const hasMetrics = asset.odometer && asset.hourmeter;

    useEffect(() => {
        if (schedulings.length > 0) {
            const hasScheduling = schedulings.find(scheduling => scheduling.vehicleSchedule.vehicle.chassis === asset.chassis);
            setEnable(!hasScheduling);
        } else {
            setEnable(true);
        }
    }, [schedulings])
    
    const navigate = useNavigate();
    const [showScheduleModal, setShowScheduleModal] = useState(false);

    return (
        <>
            <button 
                type="button" 
                disabled={!enable || !hasMetrics}
                onClick={() => navigate(`/control-tower/new-appointment?asset=${asset.id}`)}
                // Hide the button if the asset has no volksTotalPlan (back after the volkstotal info is available)
                // onClick={() => {
                //     if(asset?.volksTotalPlan) navigate(`/control-tower/new-appointment?asset=${asset.id}`)
                //     else setShowScheduleModal(true)
                // }}
            >
                <span className={`rioglyph rioglyph-calendar ${enable && hasMetrics ? 'active' : ''}`} />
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