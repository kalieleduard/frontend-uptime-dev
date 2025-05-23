import { IChildForm } from "../../../";
import { formatCnpj } from "../../../../../../../utils/docsUtils";
import { formatPhoneNumber } from "../../../../../../../utils/phoneUtils";

const DealershipChildForm = (props: IChildForm) => {
    return (
        <div className="w-full my-6 p-6 pb-0 border rounded">
            <div className="flex justify-between w-full gap-6">
                {props.hiddenFields.includes("dealershipName") ? null : (
                    <div className="form-group form-group-lg w-1/2">
                        <label htmlFor="dealershipName">Nome da concessionária{props.requiredFields.includes("dealershipName") ? ' *' : ''}</label>
                        <input
                            type="text"
                            className="form-control"
                            id="dealershipName"
                            placeholder="Nome da concessionária"
                            disabled={props.disabledAllFields || props.disabledFields.includes("dealershipName")}
                            value={props.occurrence?.dealershipName}
                            onChange={(e) => props.occurrence && props.setOccurrenceValue('dealershipName', e.target.value)}
                            maxLength={100}
                        />
                    </div>
                )}

                {props.hiddenFields.includes("dealershipDn") ? null : (
                    <div className="form-group form-group-lg w-1/2">
                        <label htmlFor="dn">DN{props.requiredFields.includes("dealershipDn") ? ' *' : ''}</label>
                        <input
                            type="text"
                            className="form-control"
                            id="dn"
                            placeholder="DN"
                            disabled={props.disabledAllFields || props.disabledFields.includes("dealershipDn")}
                            value={props.occurrence?.dealershipDn}
                            onChange={(e) => props.occurrence && props.setOccurrenceValue('dealershipDn', e.target.value)}
                            maxLength={100}
                        />
                    </div>
                )}
            </div>

            <div className="flex justify-between w-full gap-6">
                {props.hiddenFields.includes("dealershipUniqueId") ? null : (
                    <div className="form-group form-group-lg w-1/3">
                        <label htmlFor="cnpj">CNPJ{props.requiredFields.includes("dealershipUniqueId") ? ' *' : ''}</label>
                        <input
                            type="text"
                            className="form-control"
                            id="cnpj"
                            placeholder="CNPJ"
                            disabled={props.disabledAllFields || props.disabledFields.includes("dealershipUniqueId")}
                            value={props.occurrence?.dealershipUniqueId}
                            onChange={(e) => {
                                const formattedCnpj = formatCnpj(e.target.value);
                                props.occurrence && props.setOccurrenceValue('dealershipUniqueId', formattedCnpj);
                            }}
                            maxLength={14}
                        />
                    </div>
                )}

                {props.hiddenFields.includes("dealershipLocation") ? null : (
                    <div className="form-group form-group-lg w-1/3">
                        <label htmlFor="location">Local{props.requiredFields.includes("dealershipLocation") ? ' *' : ''}</label>
                        <input
                            type="text"
                            className="form-control"
                            id="location"
                            placeholder="Local"
                            disabled={props.disabledAllFields || props.disabledFields.includes("dealershipLocation")}
                            value={props.occurrence?.dealershipLocation}
                            onChange={(e) => props.occurrence && props.setOccurrenceValue('dealershipLocation', e.target.value)}
                            maxLength={100}
                        />
                    </div>
                )}

                {props.hiddenFields.includes("dealershipRepresentative") ? null : (
                    <div className="form-group form-group-lg w-1/3">
                        <label htmlFor="representative">Representante{props.requiredFields.includes("dealershipRepresentative") ? ' *' : ''}</label>
                        <input
                            type="text"
                            className="form-control"
                            id="representative"
                            placeholder="Representante"
                            disabled={props.disabledAllFields || props.disabledFields.includes("dealershipRepresentative")}
                            value={props.occurrence?.dealershipRepresentative}
                            onChange={(e) => props.occurrence && props.setOccurrenceValue('dealershipRepresentative', e.target.value)}
                            maxLength={100}
                        />
                    </div>
                )}
            </div>

            <div className="flex justify-between w-full gap-6">
                {props.hiddenFields.includes("dealershipRegional") ? null : (
                    <div className="form-group form-group-lg w-1/3">
                        <label htmlFor="regional">Regional{props.requiredFields.includes("dealershipRegional") ? ' *' : ''}</label>
                        <input
                            type="text"
                            className="form-control"
                            id="regional"
                            placeholder="Regional"
                            disabled={props.disabledAllFields || props.disabledFields.includes("dealershipRegional")}
                            value={props.occurrence?.dealershipRegional}
                            onChange={(e) => props.occurrence && props.setOccurrenceValue('dealershipRegional', e.target.value)}
                            maxLength={100}
                        />
                    </div>
                )}

                {props.hiddenFields.includes("dealershipPhone") ? null : (
                    <div className="form-group form-group-lg w-1/3">
                        <label htmlFor="cellNumber">Número da célula{props.requiredFields.includes("dealershipPhone") ? ' *' : ''}</label>
                        <input
                            type="text"
                            className="form-control"
                            id="cellNumber"
                            placeholder="Número da célula"
                            disabled={props.disabledAllFields || props.disabledFields.includes("dealershipPhone")}
                            value={props.occurrence?.dealershipPhone}
                            onChange={(e) => {
                                const formattedPhoneNumber = formatPhoneNumber(e.target.value);
                                props.occurrence && props.setOccurrenceValue('dealershipPhone', formattedPhoneNumber);
                            }}
                            maxLength={15}
                        />
                    </div>
                )}

                {props.hiddenFields.includes("dealershipDemarcatedArea") ? null : (
                    <div className="form-group form-group-lg w-1/3">
                        <label htmlFor="demarcatedArea">Área demarcada{props.requiredFields.includes("dealershipDemarcatedArea") ? ' *' : ''}</label>
                        <input
                            type="text"
                            className="form-control"
                            id="demarcatedArea"
                            placeholder="Área demarcada"
                            disabled={props.disabledAllFields || props.disabledFields.includes("dealershipDemarcatedArea")}
                            value={props.occurrence?.dealershipDemarcatedArea}
                            onChange={(e) => props.occurrence && props.setOccurrenceValue('dealershipDemarcatedArea', e.target.value)}
                            maxLength={100}
                        />
                    </div>
                )}
            </div>
        </div>
    );
}

export default DealershipChildForm;