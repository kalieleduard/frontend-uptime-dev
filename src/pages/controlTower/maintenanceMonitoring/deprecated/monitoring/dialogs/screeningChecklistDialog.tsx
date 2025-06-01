import { Checkbox, Dialog } from "@rio-cloud/rio-uikit";
import { Asset } from "../../../../../../models/asset";
import { CheckupPart } from "../../../../../../models/checkup";

interface IScreeningChecklistDialogProps {
    showDialog: boolean;
    onClose: () => void;
    checkupParts?: CheckupPart[] | undefined;
    partsChecked: string[];
    asset?: Asset | undefined;
}
export const ScreeningChecklistDialog = ({ showDialog, onClose, checkupParts, partsChecked, asset }: IScreeningChecklistDialogProps) => {
    return (
        <Dialog
            show={showDialog}
            title='Checklist'
            footer={(
                <button type="button" className="btn btn-primary" onClick={onClose}>
                    <span className="text-capitalize">Fechar</span>
                </button>
            )}
            body={(
                <div>
                    <h5 className="text-color-primary">Triagem</h5>
                    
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
                        (checkupParts ?? []).map((checkupPart, checkupPartIndex) => (
                            <div key={checkupPartIndex} className="padding-y-5">
                                <Checkbox 
                                    checked={partsChecked.includes(checkupPart.code)}
                                    onChange={(checked) => {
                                        if(checked) {
                                            partsChecked.push(checkupPart.code);
                                        } else {
                                            partsChecked.splice(partsChecked.indexOf(checkupPart.code), 1);
                                        }
                                    }}
                                >{checkupPart.qtd}x {checkupPart.code} - {checkupPart.description}</Checkbox>
                            </div>
                        ))
                    }
                </div>
            )}
            onClose={onClose}
            showCloseButton
            bsSize='md'
        />

    )
}