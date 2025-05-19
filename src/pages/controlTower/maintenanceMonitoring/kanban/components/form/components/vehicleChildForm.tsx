import { IChildForm } from "../../../kanbanTemp";

const VehicleChildForm = (props: IChildForm) => {
    return (
        <div className="w-full my-6 p-6 pb-0 border rounded">

            <div className="flex justify-between w-full gap-6">
                {!props.hiddenFields.includes("chassis") && <div className="form-group form-group-lg w-1/2">
                    <label htmlFor="chassis">Chassis{props.requiredFields.includes("chassis") ? ' *' : ''}</label>
                    <input
                        id="chassis"
                        type="text"
                        className="form-control"
                        placeholder="Chassis"
                        disabled={props.disabledAllFields || props.disabledFields.includes("chassis")}
                        value={props.service?.chassis}
                        onChange={(e) => props.service && props.setService({ ...props.service, chassis: e.target.value })}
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
                        value={props.service?.vehicleModel}
                        onChange={(e) => props.service && props.setService({ ...props.service, vehicleModel: e.target.value })}
                    />
                </div>}
            </div>

            <div className="flex justify-between w-full gap-6">
                {!props.hiddenFields.includes("licensePlate") && <div className="form-group form-group-lg w-1/3">
                    <label htmlFor="licensePlate">Placa do veículo{props.requiredFields.includes("licensePlate") ? ' *' : ''}</label>
                    <input
                        id="licensePlate"
                        type="text"
                        className="form-control"
                        placeholder="Placa do veículo"
                        disabled={props.disabledAllFields || props.disabledFields.includes("licensePlate")}
                        value={props.service?.licensePlate}
                        onChange={(e) => props.service && props.setService({ ...props.service, licensePlate: e.target.value })}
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
                        value={props.service?.vehicleType}
                        onChange={(e) => props.service && props.setService({ ...props.service, vehicleType: e.target.value })}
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
                        value={props.service?.vehicleName}
                        onChange={(e) => props.service && props.setService({ ...props.service, vehicleName: e.target.value })}
                    />
                </div>}
            </div>

            <div className="flex justify-between w-full gap-6">
                {!props.hiddenFields.includes("year") && <div className="form-group form-group-lg w-1/2">
                    <label htmlFor="year">Ano{props.requiredFields.includes("year") ? ' *' : ''}</label>
                    <input
                        id="year"
                        type="text"
                        className="form-control"
                        placeholder="Ano"
                        disabled={props.disabledAllFields || props.disabledFields.includes("year")}
                        value={props.service?.year}
                        onChange={(e) => {
                            const value = e.target.value;
                            if (value === '' || /^[0-9]*$/.test(value)) {
                                props.service && props.setService({ ...props.service, year: parseInt(value) });
                            }
                        }}
                    />
                </div>}

                {!props.hiddenFields.includes("saleDate") && <div className="form-group form-group-lg w-1/2">
                    <label htmlFor="saleDate">Data de venda{props.requiredFields.includes("saleDate") ? ' *' : ''}</label>
                    <input
                        id="saleDate"
                        type="text"
                        className="form-control"
                        placeholder="Data de venda"
                        disabled={props.disabledAllFields || props.disabledFields.includes("saleDate")}
                    />
                </div>}
            </div>

            <div className="flex justify-between w-full gap-6">
                {!props.hiddenFields.includes("odometer") && <div className="form-group form-group-lg w-1/2">
                    <label htmlFor="odometer">Odômetro{props.requiredFields.includes("odometer") ? ' *' : ''}</label>
                    <input
                        id="odometer"
                        type="text"
                        className="form-control"
                        placeholder="Odômetro"
                        disabled={props.disabledAllFields || props.disabledFields.includes("odometer")}
                        value={props.service?.odometer}
                        onChange={(e) => {
                            const value = e.target.value;
                            if (value === '' || /^[0-9]*$/.test(value)) {
                                props.service && props.setService({ ...props.service, odometer: parseInt(value) });
                            }
                        }}
                    />
                </div>}

                {!props.hiddenFields.includes("hourmeter") && <div className="form-group form-group-lg w-1/2">
                    <label htmlFor="hourmeter">Horímetro{props.requiredFields.includes("hourmeter") ? ' *' : ''}</label>
                    <input
                        id="hourmeter"
                        type="text"
                        className="form-control"
                        placeholder="Horímetro"
                        disabled={props.disabledAllFields || props.disabledFields.includes("hourmeter")}
                        value={props.service?.hourmeter}
                        onChange={(e) => {
                            const value = e.target.value;
                            if (value === '' || /^[0-9]*$/.test(value)) {
                                props.service && props.setService({ ...props.service, hourmeter: parseInt(value) });
                            }
                        }}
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
                        value={props.service?.customer}
                        onChange={(e) => props.service && props.setService({ ...props.service, customer: e.target.value })}
                    />
                </div>}

                {!props.hiddenFields.includes("lessee") && <div className="form-group form-group-lg w-1/3">
                    <label htmlFor="lessee">Locatário{props.requiredFields.includes("lessee") ? ' *' : ''}</label>
                    <input
                        id="lessee"
                        type="text"
                        className="form-control"
                        placeholder="Locatário"
                        disabled={props.disabledAllFields || props.disabledFields.includes("lessee")}
                        value={props.service?.lessee}
                        onChange={(e) => props.service && props.setService({ ...props.service, lessee: e.target.value })}
                    />
                </div>}

                {!props.hiddenFields.includes("legislation") && <div className="form-group form-group-lg w-1/3">
                    <label htmlFor="legislation">Legislação{props.requiredFields.includes("legislation") ? ' *' : ''}</label>
                    <input
                        id="legislation"
                        type="text"
                        className="form-control"
                        placeholder="Legislação"
                        disabled={props.disabledAllFields || props.disabledFields.includes("legislation")}
                        value={props.service?.legislation}
                        onChange={(e) => props.service && props.setService({ ...props.service, legislation: e.target.value })}
                    />
                </div>}
            </div>
        </div>
    );
};

export default VehicleChildForm;