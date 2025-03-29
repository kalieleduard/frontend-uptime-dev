import { useState } from "react";
import { OverlayTrigger, Popover } from "@rio-cloud/rio-uikit";
import { Scheduling } from "../../models/schedule";
import { useNavigate } from "react-router-dom";
import DeleteAppointmentDialog from "./dialogs/deleteAppointmentDialog";

export type userType = 'fleet-manager' | 'dealership' | 'control-tower';

interface IAppointmentCardProps {
    schedule?: Scheduling;
    setAppointment: (schedule: Scheduling | undefined) => void;
    userType: userType;
    deleteAppointment: (scheduleId: string) => void;
}

const AppointmentCard = (props: IAppointmentCardProps) => {
    const placements = ["left"] as const;
    const navigate = useNavigate();
    const [deleteAppointmentDialog, setDeleteAppointmentDialog] = useState<boolean>(false);
    return (
        <>
            <div
                key={props.schedule?.id}
                className="bg-white p-6 w-full margin-top-25 full-schedule"
            >
                <div className="flex padding-top-10 justify-between items-center mb-4">
                    <div className="flex items-center space-x-2 w-9/12">
                        <span className="text-size-18 font-semibold text-color-map-marker-asset flex items-center w-3/12 truncate">
                            <span className="rioglyph rioglyph-calendar text-color-map-marker-asset"></span>
                            {props.schedule?.scheduleTime.toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" })}
                        </span>
                        <div className="flex gap-6 schedule-tags w-9/12 media_leftRow">
                            <div className="flex items-center justify-center gap-5 schedule-tags__card">
                                <span className="rioglyph rioglyph-time-alt"></span>
                                <span>
                                    {props.schedule?.scheduleTime.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}
                                </span>
                            </div>

                            <div className="flex items-center justify-center gap-5 schedule-tags__card truncate">
                                <span className="rioglyph rioglyph-workshop padding-x-15 margin-right-5"></span>
                                <span className="truncate margin-right-10">{props.schedule?.dealership?.name}</span>
                            </div>

                            <div className="flex items-center justify-center gap-5 schedule-tags__card truncate">
                                <span className="rioglyph rioglyph-pin padding-x-15 margin-right-5"></span>
                                <span className="truncate margin-right-10">{props.schedule?.dealership?.address}</span>
                            </div>
                        </div>
                    </div>
                    <div className="w-3/12 flex items-center gap-6 justify-end">
                        <span className="flex items-center justify-center rounded-full payment-info text-center" style={{ marginBottom: 0, marginTop: 2 }}>
                            Pagamento na concessionária
                        </span>
                        {placements.map((placement) => (
                            <OverlayTrigger
                                trigger="click"
                                key={placement}
                                placement={placement}
                                overlay={
                                    <Popover id={`popover-positioned-${placement}`}>
                                        <div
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
                                        </div>
                                    </Popover>
                                }
                            >
                                <div>
                                    <span className="rioglyph rioglyph-option-vertical cursor-pointer"></span>
                                </div>
                            </OverlayTrigger>
                        ))}{" "}
                    </div>
                </div>

                <hr className="border-gray-200 my-2" />

                <div className="flex items-start justify-between mb-4 padding-top-25">
                    <div className="flex space-x-2 w-9/12">
                        <div className="flex flex-col pr-10">
                            <div className="flex items-center justify-center gap-6 payment-method">
                                <span className="text-size-16 font-bold text-color-map-marker-asset">
                                    Valor a ser pago
                                </span>
                                <span className="text-size-14 font-bold flex items-center justify-around price-value">
                                    {props.schedule?.totalPrice}
                                </span>
                            </div>

                            <div className="flex flex-col padding-top-25">
                                {props.schedule?.comments ? (
                                    <>
                                        <span className="text-size-14 font-semibold text-color-highlight-darkest">
                                            Importante!
                                        </span>
                                        <span className="text-size-14 font-normal text-color-highlight-darkest">
                                            {props.schedule?.comments}
                                        </span>
                                    </>
                                ) : null}
                            </div>
                        </div>
                        <div className="flex flex-col padding-right-10 media_leftRow">
                            <span className="text-size-14 font-semibold text-color-highlight-darkest">
                                Solicitante
                            </span>
                            <span className="text-size-14 font-normal text-color-highlight-darkest">
                                {props.schedule?.scheduledBy || props.schedule?.consultant}
                            </span>
                        </div>
                    </div>
                    <div className="w-3/12 flex items-center justify-end">
                        <div className="flex gap-6 items-center">
                            <img
                                src="/assets/images/vehicle-thumb.png"
                                alt="Veículo"
                                className="w-16 h-16 rounded-md"
                            />
                            <div className="flex flex-col">
                                <span className="text-size-14 font-semibold text-color-highlight-darkest">
                                    {props.schedule?.asset.name}
                                </span>
                                <span className="text-size-14 font-normal text-text-color-darker">
                                    Chassi - {props.schedule?.asset.chassis}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="display-flex gap-20 margin-top-25 margin-bottom-15">
                    <button
                        type="button"
                        className="btn btn-secondary width-250"
                        onClick={() => navigate(`/${props.userType}/maintenance-monitoring/monitoring?scheduling-id=${props.schedule?.id}`)}
                    >
                        Acompanhar manutenção
                    </button>
                </div>
            </div>

            <DeleteAppointmentDialog 
                scheduleId={props.schedule?.id} 
                showDialog={deleteAppointmentDialog}
                handleClose={() => setDeleteAppointmentDialog(false)} 
                userType={props.userType}
                deleteAppointment={(scheduleId: string) => {
                    setDeleteAppointmentDialog(false);
                    props.deleteAppointment(scheduleId)
                }}
            />
        </>
    );
}

export default AppointmentCard;