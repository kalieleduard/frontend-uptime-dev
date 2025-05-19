import { IChildForm } from "../../../";

const DriverChildForm = (props: IChildForm) => {
    return (
        <div className="w-full my-6 p-6 pb-0 border rounded">

            <div className="flex justify-between w-full gap-6">
                {!props.hiddenFields.includes("driverName") && <div className="form-group form-group-lg w-1/3">
                    <label htmlFor="driverName">Nome do motorista{props.requiredFields.includes("driverName") ? ' *' : ''}</label>
                    <input
                        type="text"
                        className="form-control"
                        id="driverName"
                        placeholder="Nome do motorista"
                        disabled={props.disabledAllFields || props.disabledFields.includes("driverName")}
                        value={props.mechanicalService?.driverName}
                        onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('driverName', e.target.value)}
                    />
                </div>}

                {!props.hiddenFields.includes("driverLicense") && <div className="form-group form-group-lg w-1/3">
                    <label htmlFor="driverLicense">CNH do motorista{props.requiredFields.includes("driverLicense") ? ' *' : ''}</label>
                    <input
                        type="text"
                        className="form-control"
                        id="driverLicense"
                        placeholder="CNH do motorista"
                        disabled={props.disabledAllFields || props.disabledFields.includes("driverLicense")}
                        value={props.mechanicalService?.driverLicense}
                        onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('driverLicense', e.target.value)}
                    />
                </div>}

                {!props.hiddenFields.includes("driverPhone") && <div className="form-group form-group-lg w-1/3">
                    <label htmlFor="driverPhone">Telefone do motorista{props.requiredFields.includes("driverPhone") ? ' *' : ''}</label>
                    <input
                        type="text"
                        className="form-control"
                        id="driverPhone"
                        placeholder="Telefone do motorista"
                        disabled={props.disabledAllFields || props.disabledFields.includes("driverPhone")}
                        value={props.mechanicalService?.driverPhone}
                        onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('driverPhone', e.target.value)}
                    />
                </div>}

            </div>
        </div>
    );
}

export default DriverChildForm;