import { OverlayTrigger, Popover } from "@rio-cloud/rio-uikit";

const AssistanceActivationCard = () => {
    const placements = ["left"] as const;

    return (
        <>
            <div>Dados do acionamento</div>
            <div className="border rounded-xl p-4 bg-white mt-4">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="flex items-center gap-1 text-gray-700 mr-[74px]">
                            <div className="px-3 py-3 rounded-lg border border-gray-200 mr-4">
                                <span className="rioglyph rioglyph-clipboard text-size-20 text-color-dark"></span>
                            </div>
                            <div className="text-medium">
                                <div>Socorro mecânico</div>
                                <div>10 de Outubro de 2024</div>
                            </div>
                        </span>
                        <span className="flex items-center gap-1 bg-highlight-lightest px-3 py-2 rounded text-gray-700 border-2 border-color-highlight-lighter mr-4">
                            <div className="px-2 py-1 rounded-lg border border-gray-200 mr-2 bg-white">
                                <span className="rioglyph rioglyph-time-alt text-size-18"></span>
                            </div>
                            <span className="text-medium">08:00 - 12:00</span>
                        </span>

                        <span className="flex items-center gap-1 bg-highlight-lightest px-3 py-2 rounded text-gray-700 border-2 border-color-highlight-lighter mr-4">
                            <div className="px-2 py-1 rounded-lg border border-gray-200 mr-2 bg-white">
                                <span className="rioglyph rioglyph-workshop text-size-18"></span>
                            </div>
                            <span className="text-medium">Dibracam</span>
                        </span>

                        <span className="flex items-center gap-1 bg-highlight-lightest px-3 py-2 rounded text-gray-700 border-2 border-color-highlight-lighter mr-4">
                            <div className="px-2 py-1 rounded-lg border border-gray-200 mr-2 bg-white">
                                <span className="rioglyph rioglyph-pin text-size-18"></span>
                            </div>
                            <span className="text-medium">São Paulo, SP</span>
                        </span>
                        
                        <span className="flex items-center gap-1 bg-highlight-lightest px-3 py-2 rounded text-gray-700 border-2 border-color-highlight-lighter mr-4">
                            <div className="px-2 py-1 rounded-lg border border-gray-200 mr-2 bg-white">
                                <span className="rioglyph rioglyph-time-alt text-size-18"></span>
                            </div>
                            <span className="text-decoration-underline text-medium">Ver log</span>
                        </span>
                    </div>

                    <span className="bg-highlight-lightest px-3 py-1 rounded-full text-sm text-color-info border border-color-info ml-auto">
                        Aguardando confirmação de guincho
                    </span>

                    {placements.map((placement) => (
                            <OverlayTrigger
                                trigger="click"
                                key={placement}
                                placement={placement}
                                overlay={
                                    <Popover id={`popover-positioned-${placement}`}>
                                        {/* <div
                                            className="popover-item flex items-center cursor-pointer"
                                            onClick={() => navigate(`/${props.userType}/appointments/appointment?scheduling-id=${props.schedule?.id}`)}
                                        >
                                            <span className="text-color-darkest rioglyph rioglyph-calendar"></span>
                                            <span className="text-color-darkest text-size-14 font-semibold">
                                                Reagendar
                                            </span>
                                        </div>

                                        <div
                                            className="popover-item flex items-center cursor-pointer"
                                            onClick={() => props.setAppointment(props.schedule)}
                                        >
                                            <span className="text-color-darkest text-size-h4 rioglyph rioglyph-eye-option"></span>
                                            <span className="text-color-darkest text-size-14 font-semibold">
                                                Ver detalhes
                                            </span>
                                        </div>

                                        <div
                                            className="popover-item flex items-center cursor-pointer"
                                            onClick={() => setDeleteAppointmentDialog(true)}
                                        >
                                            <span className="text-color-darkest text-size-h4 rioglyph rioglyph-remove-circle"></span>
                                            <span className="text-color-darkest text-size-14 font-semibold">
                                                Cancelar
                                            </span>
                                        </div> */}
                                    </Popover>
                                }
                            >
                                <div>
                                    <span className="rioglyph rioglyph-option-vertical cursor-pointer"></span>
                                </div>
                            </OverlayTrigger>
                        ))}
                </div>

                <div className="border-t my-3"></div>

                <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                    <img
                        src="/assets/images/vehicle-thumb.png"
                        alt="Veículo"
                        className="w-16 h-16 rounded-md mr-4"
                    />

                    <div className="mr-8">
                        <p className="text-gray-800 font-semibold">Meteor VW29.530 2024 | Placa: <span className="font-bold">LSN4I49</span></p>
                        <p className="text-gray-500">Chassi - 953G68241LR021010</p>
                    </div>

                    <div>
                        <p><strong>Localização do veículo</strong></p>
                        <p className="text-gray-600">SP 176, KM 23 - Sentido Sul | Baeta Neves, São Bernardo do Campo - São Paulo, SP</p>
                    </div>

                    <div className="ml-auto mr-16">
                        <p><strong>Motorista</strong></p>
                        <p className="text-gray-600">Henrique de Sá</p>
                    </div>
                </div>
            </div>
        </>
    );
}

export default AssistanceActivationCard;