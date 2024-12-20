import { useState } from "react";
import { Asset } from "../../../models/fleetManager/asset"
import ToScheduleDialog from "../dialogs/toScheduleDialog";

interface IToScheduleProps {
    asset: Asset;
}
const ToSchedule = ({asset}: IToScheduleProps) => {

    const [showScheduleModal, setShowScheduleModal] = useState(false);

    return (
        <>
            <button type="button" onClick={() => setShowScheduleModal(true)}>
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