import { Dialog } from "@rio-cloud/rio-uikit";
import { MechanicalAssistance } from "../../../../../models/mechanicalAssistance";

export interface IInfoDialogProps {
    assistance?: MechanicalAssistance;
    showInfoDialog: boolean;
    setShowInfoDialog: (show: boolean) => void;
}

const InfoDialog = (props: IInfoDialogProps) => {
    return (
        <Dialog
            show={props.showInfoDialog}
            title="Informações"
            body={<div className="resume-container">
                <h5 className="text-size-20 text-color-black font-bold margin-bottom-20 text-color-gray">
                    AGD 001574
                </h5>

                <div className="row">
                    <div className="col-4">
                        <label className="block text-sm text-size-20 text-color-black font-bold margin-bottom-10">
                            Motorista
                        </label>
                        <div className="summary-field">
                            <div className="truncate">
                                {props.assistance?.driver?.name}
                            </div>
                        </div>
                    </div>
                    <div className="col-2">
                        <label className="block text-sm text-size-20 text-color-black font-bold margin-bottom-10">
                            CNH
                        </label>
                        <div className="summary-field">
                            <div className="truncate">
                                {props.assistance?.driver?.license}
                            </div>
                        </div>
                    </div>
                    <div className="col-3">
                        <label className="block text-sm text-size-20 text-color-black font-bold margin-bottom-10">
                            Telefone
                        </label>
                        <div className="summary-field">
                            <div className="truncate">
                                {props.assistance?.driver?.phone}
                            </div>
                        </div>
                    </div>
                    <div className="col-3">
                        <label className="block text-sm text-size-20 text-color-black font-bold margin-bottom-10">
                            E-mail
                        </label>
                        <div className="summary-field">
                            <div className="truncate">
                                {props.assistance?.driver?.email}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="p-4 bg-lighter my-[32px] vehicle-detais">
                    <div className="flex items-start gap-4">
                        <img
                            src="/assets/images/vehicle-thumb.png"
                            alt="Vehicle"
                            className="w-20 h-20 rounded"
                        />

                        <div className="flex-1 padding-left-10">
                            <p className="text-color-black text-size-16 font-medium m-0">
                                {props.assistance?.asset?.name || props.assistance?.asset?.model} | Placa: {props.assistance?.asset?.licensePlate}
                            </p>
                            <p className="text-color-status-resting text-size-14 m-0">
                                Chassi - {props.assistance?.asset?.chassis}
                                <br />
                                Odômetro: {props.assistance?.asset?.odometer?.toLocaleString('pt-Br')} km
                                | Horímetro:{" "}
                                {props.assistance?.asset?.hourmeter?.toLocaleString('pt-Br')}
                            </p>
                        </div>

                        {(props.assistance?.asset?.plans?.length ?? 0) >
                            0 && (
                                <div className="flex gap-6 margin-bottom-20">
                                    <span className="px-2 py-1 green-tag">RIO</span>
                                    <span className="px-2 py-1 green-tag">Em Garantia</span>
                                </div>
                            )}
                    </div>
                </div>

                <div className="mb-[32px]">
                    <label className="block text-sm text-size-20 text-color-black font-bold margin-bottom-10">
                        Tipo de agendamento
                    </label>
                    <div className="summary-field">
                        SOS | Socorro mecânico
                    </div>
                </div>

                <div className="mb-[32px]">
                    <label className="block text-sm text-size-20 text-color-black font-bold margin-bottom-10">
                        Local do veículo
                    </label>
                    <div className="summary-field">
                        <div className="my-2">Data inicial: {props.assistance?.activation?.expectedStartDate?.toLocaleDateString('pt-Br')} | Data final: {props.assistance?.activation?.expectedEndDate?.toLocaleDateString('pt-Br')}</div>

                        <div className="my-2">Hora inicial: {props.assistance?.activation?.expectedStartDate?.toLocaleTimeString('pt-Br', { hour: '2-digit', minute: '2-digit' })} | Hora final: {props.assistance?.activation?.expectedEndDate?.toLocaleTimeString('pt-Br', { hour: '2-digit', minute: '2-digit' })}</div>

                        <div className="my-2">Local do veículo: {props.assistance?.activation?.vehicleLocation?.street} {props.assistance?.activation?.vehicleLocation?.neighbourhood}, {props.assistance?.activation?.vehicleLocation?.city}, {props.assistance?.activation?.vehicleLocation?.state}</div>

                        <div className="my-2">Latitude: {props.assistance?.asset?.geoLocation?.lat} | Latitude: {props.assistance?.asset?.geoLocation?.lng}</div>
                    </div>
                </div>

                <div className="mb-[32px]">
                    <label className="block text-sm text-size-20 text-color-black font-bold margin-bottom-10">
                        Descreva o acidente/problema ocorrido
                    </label>
                    <div className="summary-field">
                        {props.assistance?.occurrence?.customerRequest}
                    </div>
                </div>

                <div className="mb-[32px]">
                    <label className="block text-sm text-size-20 text-color-black font-bold margin-bottom-10">
                        Peças a serem substituídas
                    </label>
                    <div className="summary-field">
                        {props.assistance?.occurrence?.partsCode}
                    </div>
                </div>

                <div className="mb-[32px]">
                    <label className="block text-sm text-size-20 text-color-black font-bold margin-bottom-10">
                        Concessionária
                    </label>
                    <div className="summary-field">
                        <div className="my-2 text-bold">{props.assistance?.activation?.dealership?.name}</div>
                        <div className="my-2">
                            {[props.assistance?.activation?.dealership?.address, props.assistance?.activation?.dealership?.neighborhood].filter(e => e).join(', ')} {' '}
                            {props.assistance?.activation?.dealership?.city} - {props.assistance?.activation?.dealership?.state}
                        </div>
                    </div>
                </div>
            </div>}
            onEsc={() => props.setShowInfoDialog(false)}
            onClose={() => props.setShowInfoDialog(false)}
            bsSize="lg"
            className="dialog-agendamento"
            showCloseButton
        />
    );
};

export default InfoDialog;
