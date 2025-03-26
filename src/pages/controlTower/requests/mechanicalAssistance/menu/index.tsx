import { useState } from "react";
import { OverlayTrigger, Popover } from "@rio-cloud/rio-uikit";
import { useNavigate } from "react-router-dom";
import StepDialog from "./dialogs/stepDialog";
import HistoricDialog from "./dialogs/historicDialog";
import { MechanicalAssistanceActivation } from "../../../../../models/mechanicalAssistance";

interface IMenuProps {
    assistanceId: string;
    activation: MechanicalAssistanceActivation;
}

const Menu = (props: IMenuProps) => {
    const navigate = useNavigate();

    const [stepDialogOpen, setStepDialogOpen] = useState(false);
    const [historicDialogOpen, setHistoricDialogOpen] = useState(false);

    return (
        <>
            <OverlayTrigger
                trigger="click"
                key="menu-left"
                placement="left"
                overlay={
                    <Popover id={`popover-positioned-left`}>
                        <div
                            className="flex items-center cursor-pointer my-4"
                            onClick={() => navigate(`/control-tower/requests/mechanical-assistance/assistance/${props.assistanceId}`)}
                        >
                            <span className="text-color-darkest rioglyph rioglyph-eye-option text-size-20 mr-4"></span>
                            <span className="text-color-darkest text-size-14 font-semibold">
                                Ver detalhes
                            </span>
                        </div>
                        
                        <div
                            className="flex items-center cursor-pointer my-4"
                            onClick={() => navigate(`/control-tower/requests/mechanical-assistance/assistance?assistance-id=${props.assistanceId}`)}
                        >
                            <span className="text-color-darkest rioglyph rioglyph-pencil-square text-size-16 mr-4"></span>
                            <span className="text-color-darkest text-size-14 font-semibold">
                                Editar informações
                            </span>
                        </div>
                        
                        <div
                            className="flex items-center cursor-pointer my-4"
                            onClick={() => setStepDialogOpen(true)}
                        >
                            <span className="text-color-darkest rioglyph rioglyph-arrow-up rioglyph-filled text-size-16 mr-4"></span>
                            <span className="text-color-darkest text-size-14 font-semibold">
                                Editar etapas
                            </span>
                        </div>
                        
                        <div
                            className="flex items-center cursor-pointer my-4"
                            onClick={() => setHistoricDialogOpen(true)}
                        >
                            <span className="text-color-darkest rioglyph rioglyph-time-alt text-size-18 mr-4"></span>
                            <span className="text-color-darkest text-size-14 font-semibold">
                                Histórico
                            </span>
                        </div>
                    </Popover>
                }
            >
                <div>
                    <span className="rioglyph rioglyph-option-vertical cursor-pointer"></span>
                </div>
            </OverlayTrigger>

            <StepDialog 
                open={stepDialogOpen} 
                onClose={() => setStepDialogOpen(false)}
                steps={props.activation.steps ?? []}
                activation={props.activation!}
                assistanceId={props.assistanceId}
            />

            <HistoricDialog 
                open={historicDialogOpen} 
                onClose={() => setHistoricDialogOpen(false)}
                logs={props.activation.logs ?? []}
                activation={props.activation!}
            />
        </>
    );
}

export default Menu;