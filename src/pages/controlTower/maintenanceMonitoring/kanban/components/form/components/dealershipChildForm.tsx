import { IChildForm } from "../../..";

const DealershipChildForm = (props: IChildForm) => {
    return (
        <div className="w-full my-6 p-6 pb-0 border rounded">
            <div className="flex justify-between w-full gap-6">
                <div className="form-group form-group-lg w-1/2">
                    <label htmlFor="dealershipName">Nome da concessionária*</label>
                    <input 
                        type="text" 
                        className="form-control" 
                        id="dealershipName" 
                        placeholder="Nome da concessionária" 
                        disabled={props.disabledFields.includes("dealershipName")}
                        value={props.service?.dealershipName}
                        onChange={(e) => props.service && props.setService({ ...props.service, dealershipName: e.target.value })}
                    />
                </div>

                <div className="form-group form-group-lg w-1/2">
                    <label htmlFor="dn">DN*</label>
                    <input 
                        type="text" 
                        className="form-control" 
                        id="dn" 
                        placeholder="DN" 
                        disabled={props.disabledFields.includes("dn")}
                        value={props.service?.dn}
                        onChange={(e) => props.service && props.setService({ ...props.service, dn: e.target.value })}
                    />
                </div>
            </div>

            <div className="flex justify-between w-full gap-6">
                <div className="form-group form-group-lg w-1/3">
                    <label htmlFor="cnpj">CNPJ*</label>
                    <input 
                        type="text" 
                        className="form-control" 
                        id="cnpj" 
                        placeholder="CNPJ" 
                        disabled={props.disabledFields.includes("cnpj")}
                        value={props.service?.cnpj}
                        onChange={(e) => props.service && props.setService({ ...props.service, cnpj: e.target.value })}
                    />
                </div>
                
                <div className="form-group form-group-lg w-1/3">
                    <label htmlFor="location">Local*</label>
                    <input 
                        type="text" 
                        className="form-control" 
                        id="location" 
                        placeholder="Local" 
                        disabled={props.disabledFields.includes("location")}
                        value={props.service?.location}
                        onChange={(e) => props.service && props.setService({ ...props.service, location: e.target.value })}
                    />
                </div>

                <div className="form-group form-group-lg w-1/3">
                    <label htmlFor="representative">Representante*</label>
                    <input 
                        type="text" 
                        className="form-control" 
                        id="representative" 
                        placeholder="Representante" 
                        disabled={props.disabledFields.includes("representative")}
                        value={props.service?.representative}
                        onChange={(e) => props.service && props.setService({ ...props.service, representative: e.target.value })}
                    />
                </div>
            </div>

            <div className="flex justify-between w-full gap-6">
                <div className="form-group form-group-lg w-1/3">
                    <label htmlFor="regional">Regional*</label>
                    <input 
                        type="text" 
                        className="form-control" 
                        id="regional" 
                        placeholder="Regional" 
                        disabled={props.disabledFields.includes("regional")}
                        value={props.service?.regional}
                        onChange={(e) => props.service && props.setService({ ...props.service, regional: e.target.value })}
                    />
                </div>
                
                <div className="form-group form-group-lg w-1/3">
                    <label htmlFor="cellNumber">Número da célula*</label>
                    <input 
                        type="text" 
                        className="form-control" 
                        id="cellNumber" 
                        placeholder="Número da célula" 
                        disabled={props.disabledFields.includes("cellNumber")}
                        value={props.service?.cellNumber}
                        onChange={(e) => props.service && props.setService({ ...props.service, cellNumber: e.target.value })}
                    />
                </div>
                
                <div className="form-group form-group-lg w-1/3">
                    <label htmlFor="demarcatedArea">Área demarcada*</label>
                    <input 
                        type="text" 
                        className="form-control" 
                        id="demarcatedArea" 
                        placeholder="Área demarcada" 
                        disabled={props.disabledFields.includes("demarcatedArea")}
                        value={props.service?.demarcatedArea}
                        onChange={(e) => props.service && props.setService({ ...props.service, demarcatedArea: e.target.value })}
                    />
                </div>
            </div>
        </div>
    );
}

export default DealershipChildForm;