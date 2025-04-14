import { useState } from "react";
import { MechanicalAssistance } from "../../../../../models/mechanicalAssistance";
import InfoDialog from "../dialogs/infoDialog";

const InfoLinkButton = ({ assistance }: { assistance: MechanicalAssistance }) => {
    const [showInfoDialog, setShowInfoDialog] = useState(false);

    return (
        <>
            <div>
                <span className="rioglyph rioglyph-document text-size-16 mr-4 text-color-gray"></span>
                <span
                    className="text-decoration-underline cursor-pointer"
                    onClick={() => setShowInfoDialog(true)}
                >
                    Visualizar infos
                </span>
            </div>

            <InfoDialog
                showInfoDialog={showInfoDialog}
                setShowInfoDialog={(e) => setShowInfoDialog(e)}
                assistance={assistance}
            />
        </>
    )
}

export default InfoLinkButton;