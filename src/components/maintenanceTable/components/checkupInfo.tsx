import OverlayTrigger from "@rio-cloud/rio-uikit/OverlayTrigger";
import Tooltip from "@rio-cloud/rio-uikit/Tooltip";
import CheckupDetailDialog from "../dialogs/checkupDetailDialog";
import { useState } from "react";
import { Asset } from "../../../models/fleetManager/asset";

interface ICheckupInfoProps {
    asset?: Asset;
}

const CheckupInfo = ({ asset }: ICheckupInfoProps) => {
    const [checkupDetailDialog, setCheckupDetailDialog] = useState<boolean>(false);

    if(!asset || (asset?.nextCheckups.length === 0)) return null;

    return (
        <div>
            <OverlayTrigger
                key={crypto.randomUUID()}
                trigger="click"
                placement="left"
                overlay={
                    <Tooltip id="tooltip" allowOnTouch>
                        <div className="tooltip-card flex flex-column padding-10 gap-6">
                            <h3 className="flex flex-column text-size-18 font-bold items-start text-left">
                                Revisão {asset.nextCheckups[0].checkup.name}
                                <span className="text-size-12 font-normal">
                                    {asset.nextCheckups[0]?.date?.toLocaleDateString('pt-BR')} ou {asset.nextCheckups[0]?.checkup.odometer} KM
                                </span>
                            </h3>
                            <ul className="text-left">
                                {
                                    asset.nextCheckups[0].checkup.services
                                        .slice(0, 4)
                                        .map((service, index) => (
                                            <li key={index}>
                                                {service.description}
                                            </li>
                                        ))
                                }
                            </ul>
                            <button
                                className="btn btn-primary"
                                onClick={() => setCheckupDetailDialog(true)}
                            >
                                <span>Ver lista completa</span>
                            </button>
                        </div>
                    </Tooltip>
                }
            >
                <span className="cursor-pointer rioglyph rioglyph-exclamation text-size-12 text-color-white icon-revision"></span>
            </OverlayTrigger>

            <CheckupDetailDialog
                asset={asset}
                showCheckupDetailDialog={checkupDetailDialog} 
                setShowCheckupDetailDialog={(e:boolean) => setCheckupDetailDialog(e)} 
            />
        </div>
    );
}

export default CheckupInfo;