import DatePicker from "@rio-cloud/rio-uikit/components/datepicker/DatePicker";
import { IChildForm } from "../../../";
import { Moment } from "moment";

const VehicleChildForm = (props: IChildForm) => {
    return (
        <div className="w-full my-6 p-6 pb-0 border rounded">

            <div className="flex justify-between w-full gap-6">
                {!props.hiddenFields.includes("vehicleChassis") && <div className="form-group form-group-lg w-1/2">
                    <label htmlFor="vehicleChassis">Chassis{props.requiredFields.includes("vehicleChassis") ? ' *' : ''}</label>
                    <input
                        id="vehicleChassis"
                        type="text"
                        className="form-control"
                        placeholder="Chassis"
                        disabled={props.disabledAllFields || props.disabledFields.includes("vehicleChassis")}
                        value={props.occurrence?.vehicleChassis}
                        onChange={(e) => props.occurrence && props.setOccurrenceValue('vehicleChassis', e.target.value)}
                        maxLength={17}
                    />
                </div>}

                {!props.hiddenFields.includes("vehicleModel") && <div className="form-group form-group-lg w-1/2">
                    <label htmlFor="vehicleModel">Modelo do veículo{props.requiredFields.includes("vehicleModel") ? ' *' : ''}</label>
                    <input
                        id="vehicleModel"
                        type="text"
                        className="form-control"
                        placeholder="Modelo do veículo"
                        disabled={props.disabledAllFields || props.disabledFields.includes("vehicleModel")}
                        value={props.occurrence?.vehicleModel}
                        onChange={(e) => props.occurrence && props.setOccurrenceValue('vehicleModel', e.target.value)}
                        maxLength={100}
                    />
                </div>}
            </div>

            <div className="flex justify-between w-full gap-6">
                {!props.hiddenFields.includes("vehicleLicensePlate") && <div className="form-group form-group-lg w-1/3">
                    <label htmlFor="vehicleLicensePlate">Placa do veículo{props.requiredFields.includes("vehicleLicensePlate") ? ' *' : ''}</label>
                    <input
                        id="vehicleLicensePlate"
                        type="text"
                        className="form-control"
                        placeholder="Placa do veículo"
                        disabled={props.disabledAllFields || props.disabledFields.includes("vehicleLicensePlate")}
                        value={props.occurrence?.vehicleLicensePlate}
                        onChange={(e) => props.occurrence && props.setOccurrenceValue('vehicleLicensePlate', e.target.value)}
                        maxLength={7}
                    />
                </div>}

                {!props.hiddenFields.includes("vehicleType") && <div className="form-group form-group-lg w-1/3">
                    <label htmlFor="vehicleType">Tipo de veículo{props.requiredFields.includes("vehicleType") ? ' *' : ''}</label>
                    <input
                        id="vehicleType"
                        type="text"
                        className="form-control"
                        placeholder="Tipo de veículo"
                        disabled={props.disabledAllFields || props.disabledFields.includes("vehicleType")}
                        value={props.occurrence?.vehicleType}
                        onChange={(e) => props.occurrence && props.setOccurrenceValue('vehicleType', e.target.value)}
                        maxLength={100}
                    />
                </div>}

                {!props.hiddenFields.includes("vehicleName") && <div className="form-group form-group-lg w-1/3">
                    <label htmlFor="vehicleName">Nome do veículo{props.requiredFields.includes("vehicleName") ? ' *' : ''}</label>
                    <input
                        id="vehicleName"
                        type="text"
                        className="form-control"
                        placeholder="Nome do veículo"
                        disabled={props.disabledAllFields || props.disabledFields.includes("vehicleName")}
                        value={props.occurrence?.vehicleName}
                        onChange={(e) => props.occurrence && props.setOccurrenceValue('vehicleName', e.target.value)}
                        maxLength={100}
                    />
                </div>}
            </div>

            <div className="flex justify-between w-full gap-6">
                {!props.hiddenFields.includes("vehicleYear") && <div className="form-group form-group-lg w-1/2">
                    <label htmlFor="vehicleYear">Ano{props.requiredFields.includes("vehicleYear") ? ' *' : ''}</label>
                    <input
                        id="vehicleYear"
                        type="text"
                        className="form-control"
                        placeholder="Ano"
                        disabled={props.disabledAllFields || props.disabledFields.includes("vehicleYear")}
                        value={props.occurrence?.vehicleYear}
                        onChange={(e) => {
                            const value = e.target.value;
                            if (value === '' || /^[0-9]*$/.test(value)) {
                                props.occurrence && props.setOccurrenceValue('vehicleYear', parseInt(value));
                            }
                        }}
                        maxLength={4}
                    />
                </div>}

                {!props.hiddenFields.includes("vehicleSaleDate") && <div className="form-group form-group-lg w-1/2">
                    <label htmlFor="vehicleSaleDate">Data de venda{props.requiredFields.includes("vehicleSaleDate") ? ' *' : ''}</label>
                    {props.disabledAllFields || props.disabledFields.includes("vehicleSaleDate") ? (
                        <input
                            id="vehicleSaleDate"
                            type="text"
                            className="form-control"
                            placeholder="Data de venda"
                            disabled={true}
                            value={props.occurrence?.vehicleSaleDate ? new Date(props.occurrence?.vehicleSaleDate).toLocaleDateString('pt-BR') : ''}
                        />
                    ) : (
                        <DatePicker
                            id="vehicleSaleDate"
                            className="form-control"
                            value={props.occurrence?.vehicleSaleDate}
                            onChange={(result: Moment | string) =>
                                props.occurrence && props.setOccurrenceValue('vehicleSaleDate', new Date(result as string))
                            }
                            dateFormat="DD-MM-YYYY"
                            timeFormat={false}
                            locale="pt-BR"
                        />
                    )}
                </div>}
            </div>

            <div className="flex justify-between w-full gap-6">
                {!props.hiddenFields.includes("vehicleOdometer") && <div className="form-group form-group-lg w-1/2">
                    <label htmlFor="vehicleOdometer">Odômetro{props.requiredFields.includes("vehicleOdometer") ? ' *' : ''}</label>
                    <input
                        id="vehicleOdometer"
                        type="text"
                        className="form-control"
                        placeholder="Odômetro"
                        disabled={props.disabledAllFields || props.disabledFields.includes("vehicleOdometer")}
                        value={props.occurrence?.vehicleOdometer}
                        onChange={(e) => {
                            const value = e.target.value;
                            if (value === '' || /^[0-9]*$/.test(value)) {
                                props.occurrence && props.setOccurrenceValue('vehicleOdometer', parseInt(value));
                            }
                        }}
                        maxLength={6}
                    />
                </div>}

                {!props.hiddenFields.includes("vehicleHourmeter") && <div className="form-group form-group-lg w-1/2">
                    <label htmlFor="vehicleHourmeter">Horímetro{props.requiredFields.includes("vehicleHourmeter") ? ' *' : ''}</label>
                    <input
                        id="vehicleHourmeter"
                        type="text"
                        className="form-control"
                        placeholder="Horímetro"
                        disabled={props.disabledAllFields || props.disabledFields.includes("vehicleHourmeter")}
                        value={props.occurrence?.vehicleHourmeter}
                        onChange={(e) => {
                            const value = e.target.value;
                            if (value === '' || /^[0-9]*$/.test(value)) {
                                props.occurrence && props.setOccurrenceValue('vehicleHourmeter', parseInt(value));
                            }
                        }}
                        maxLength={6}
                    />
                </div>}
            </div>

            <div className="flex justify-between w-full gap-6">
                {!props.hiddenFields.includes("customer") && <div className="form-group form-group-lg w-1/3">
                    <label htmlFor="customer">Nome do cliente{props.requiredFields.includes("customer") ? ' *' : ''}</label>
                    <input
                        id="customer"
                        type="text"
                        className="form-control"
                        placeholder="Nome do cliente"
                        disabled={props.disabledAllFields || props.disabledFields.includes("customer")}
                        value={props.occurrence?.customer}
                        onChange={(e) => props.occurrence && props.setOccurrenceValue('customer', e.target.value)}
                        maxLength={100}
                    />
                </div>}

                {!props.hiddenFields.includes("renter") && <div className="form-group form-group-lg w-1/3">
                    <label htmlFor="renter">Locatário{props.requiredFields.includes("renter") ? ' *' : ''}</label>
                    <input
                        id="renter"
                        type="text"
                        className="form-control"
                        placeholder="Locatário"
                        disabled={props.disabledAllFields || props.disabledFields.includes("renter")}
                        value={props.occurrence?.renter}
                        onChange={(e) => props.occurrence && props.setOccurrenceValue('renter', e.target.value)}
                        maxLength={100}
                    />
                </div>}

                {!props.hiddenFields.includes("emissionStandard") && <div className="form-group form-group-lg w-1/3">
                    <label htmlFor="emissionStandard">Legislação{props.requiredFields.includes("emissionStandard") ? ' *' : ''}</label>
                    <input
                        id="emissionStandard"
                        type="text"
                        className="form-control"
                        placeholder="Legislação"
                        disabled={props.disabledAllFields || props.disabledFields.includes("emissionStandard")}
                        value={props.occurrence?.emissionStandard}
                        onChange={(e) => props.occurrence && props.setOccurrenceValue('emissionStandard', e.target.value)}
                        maxLength={100}
                    />
                </div>}
            </div>
        </div>
    );
};

export default VehicleChildForm;