import { Checkbox, Dialog, Divider } from "@rio-cloud/rio-uikit";
import { Asset } from "../../../../models/dealership/asset";
import { useEffect, useState } from "react";
import { IService } from "../../../../models/ticket";

interface IInspectionChecklistDialogProps {
    showDialog: boolean;
    onClose: () => void;
    services: IService[];
    setServices: (services: IService[]) => void;
    asset: Asset;
}
export const InspectionChecklistDialog = ({ showDialog, onClose, services, setServices, asset }: IInspectionChecklistDialogProps) => {
    const [checklist, setChecklist] = useState<IService[]>(services);
    
    useEffect(() => {
        setChecklist(services);
    }, [showDialog, services]);

    const setAllChecklist = (serviceIndex: number, checked: boolean) => {
        setChecklist(
            checklist
            .map((s, i) => i === serviceIndex ? {
                ...s,
                checklist: s.checklist.map(c => ({
                    ...c,
                    checked
                }))
            } : s)
        );
    }

    return (
        <Dialog
            show={showDialog}
            title='Checklist'
            footer={(
                <button 
                    type="button" 
                    disabled={checklist.some(service => service.checklist.some(check => !check.checked))} 
                    className="btn btn-primary" 
                    onClick={() => [setServices(checklist), onClose()]}
                >
                    <span className="text-capitalize">Confirmar</span>
                </button>
            )}
            body={(
                <div>
                    <h5 className="text-color-primary">Revisão de entrega</h5>
                    
                    <div className="flex items-start gap-4 border rounded padding-5 margin-y-15">
                        <img
                            src="/assets/images/vehicle-thumb.png"
                            alt="Vehicle"
                            className="w-15 h-15 rounded"
                        />

                        <div className="flex-1 padding-left-10">
                            <p className="text-color-black text-size-16 font-medium m-0">
                                {asset?.name || asset?.model}
                            </p>
                            <p className="text-color-status-resting text-size-14 m-0">
                                Chassi - {asset?.chassis}
                            </p>
                        </div>
                    </div>

                    {
                        checklist.map((service, serviceIndex) => (
                            <div key={serviceIndex}>
                                <div className="text-bold padding-bottom-10">{service.service}</div>
                                <Checkbox 
                                    checked={service.checklist.every(c => c.checked)}
                                    onChange={(e) => setAllChecklist(serviceIndex, e.target.checked)}
                                ><div className="text-bold padding-bottom-10">Selecionar todos</div></Checkbox>
                                {
                                    service.checklist.map((check, checklistIndex) => (
                                        <div key={checklistIndex} className="padding-y-5">
                                            <Checkbox 
                                                checked={check.checked}
                                                onChange={(e) => {
                                                    setChecklist(
                                                        checklist
                                                        .map((s, i) => i === serviceIndex ? {
                                                            ...s,
                                                            checklist: s.checklist.map((c, j) => j === checklistIndex ? {
                                                                ...c,
                                                                checked: e.target.checked
                                                            } : c)
                                                        } : s)
                                                    );
                                                }}
                                            >{check.description}</Checkbox>
                                        </div>
                                    ))
                                }
                                <Divider />
                            </div>
                        ))
                    }
                    <div className="text-color-primary">
                        Esta Concessionária garante que o veículo mencionado neste manual foi rigorosamente inspecionado para entrega ao cliente, de acordo com os procedimentos técnicos da MAN Latin America.
                    </div>
                </div>
            )}
            onClose={() => [setServices(checklist), onClose()]}
            showCloseButton
            bsSize='md'
        />

    )
}