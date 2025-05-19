import { IChildForm } from "../../../";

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
                        value={props.mechanicalService?.dealershipName}
                            onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('dealershipName', e.target.value)}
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
                        value={props.mechanicalService?.dealershipDn}
                            onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('dealershipDn', e.target.value)}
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
                        value={props.mechanicalService?.dealershipUniqueId}
                            onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('dealershipUniqueId', e.target.value)}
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
                        value={props.mechanicalService?.dealershipLocation}
                            onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('dealershipLocation', e.target.value)}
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
                        value={props.mechanicalService?.dealershipRepresentative}
                            onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('dealershipRepresentative', e.target.value)}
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
                        value={props.mechanicalService?.dealershipRegional}
                            onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('dealershipRegional', e.target.value)}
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
                        value={props.mechanicalService?.dealershipPhone}
                            onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('dealershipPhone', e.target.value)}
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
                        value={props.mechanicalService?.dealershipDemarcatedArea}
                            onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('dealershipDemarcatedArea', e.target.value)}
                        />
                    </div>
                )}
            </div>
        </div>
    );
}

export default DealershipChildForm;