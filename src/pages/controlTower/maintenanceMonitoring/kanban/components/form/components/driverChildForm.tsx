import { IChildForm } from "../../../";
import { formatPhoneNumber } from "../../../../../../../utils/phoneUtils";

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
                        value={props.occurrence?.driverName}
                        onChange={(e) => props.occurrence && props.setOccurrenceValue('driverName', e.target.value)}
                        maxLength={100}
                    />
                </div>}

                {!props.hiddenFields.includes("driverLicenseNumber") && <div className="form-group form-group-lg w-1/3">
                    <label htmlFor="driverLicenseNumber">CNH do motorista{props.requiredFields.includes("driverLicenseNumber") ? ' *' : ''}</label>
                    <input
                        type="text"
                        className="form-control"
                        id="driverLicenseNumber"
                        placeholder="CNH do motorista"
                        disabled={props.disabledAllFields || props.disabledFields.includes("driverLicenseNumber")}
                        value={props.occurrence?.driverLicenseNumber}
                        onChange={(e) => props.occurrence && props.setOccurrenceValue('driverLicenseNumber', e.target.value)}
                        maxLength={12}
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
                        value={props.occurrence?.driverPhone}
                        onChange={(e) => {
                            const formattedPhoneNumber = formatPhoneNumber(e.target.value);
                            props.occurrence && props.setOccurrenceValue('driverPhone', formattedPhoneNumber);
                        }}
                        maxLength={15}
                    />
                </div>}

            </div>
        </div>
    );
}

export default DriverChildForm;