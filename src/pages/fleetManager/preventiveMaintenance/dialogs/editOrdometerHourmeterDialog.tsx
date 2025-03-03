import { Button, Dialog } from "@rio-cloud/rio-uikit";
import { useState } from "react";
import { Asset } from "../../../../models/asset";

interface IEditOrdometerHourmeterDialogProps {
    type: string;
    asset: Asset;
    onClose: () => void;
}

export const EditOrdometerHourmeterDialog = (props: IEditOrdometerHourmeterDialogProps) => {
    const [open, setOpen] = useState(false);
    const [value, setValue] = useState<number | undefined>();

    return (
        <>
            <span
                className="rioglyph rioglyph-pencil-square text-size-18 cursor-pointer"
                onClick={() => setOpen(true)}
            />

            <Dialog
                show={open}
                title={`Atualizar ${props.type === 'odometer' ? 'Odômetro' : 'Horímetro'}`}
                subtitle="Informe abaixo o valor desejado."
                bsSize="xs"
                footer={
                    <>
                        <Button
                            onClick={() => {
                                if(!value) return;
                                if(props.type === 'odometer') {
                                    props.asset.odometer = value;
                                    props.asset.lastOdometerUpdate = new Date();
                                } else {
                                    props.asset.hourmeter = value;
                                    props.asset.lastHourmeterUpdate = new Date();
                                }
                                setOpen(false);
                                props.onClose();
                            }}
                            className="btn btn-primary margin-right-10"
                            disabled={!value}
                        >
                            Atualizar
                        </Button>
                        <Button
                            onClick={() => setOpen(false)}
                        >
                            Fechar
                        </Button>
                    </>
                }
                body={
                    <div className="w-full mx-auto bg-white rounded-lg p-6">
                        <div className="form-group">
                            <label htmlFor="value">{props.type === 'odometer' ? 'Odômetro' : 'Horímetro'}</label>
                            <input
                                id="value"
                                className="form-control"
                                type="number"
                                placeholder="Valor"
                                onChange={(e) => setValue(parseFloat(e.target.value))}
                            />
                        </div>
                    </div>
                }
            />
        </>
    )
}