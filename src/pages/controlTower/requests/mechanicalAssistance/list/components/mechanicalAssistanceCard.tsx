import { OverlayTrigger, Popover } from "@rio-cloud/rio-uikit";
import { useNavigate } from "react-router-dom";
import { MechanicalAssistance } from "../../../../../../models/mechanicalAssistance";
import { useEffect, useState } from "react";
import StepDialog from "../dialogs/stepDialog";
import { LogsButton } from "./logsButton";
import { LogsMenuOption } from "./logsMenuOption";

const MechanicalAssistanceCard = ({
  mechanicalAssistance,
  finished,
  finishAssistance,
}: {
  mechanicalAssistance: MechanicalAssistance;
  finished?: boolean;
  finishAssistance?: (id: string) => void;
}) => {
  const navigate = useNavigate();

  const [stepDialog, setStepDialog] = useState(false);

  const getAssistanceTypeText = (type: string | undefined) => {
    switch (type) {
      case "A":
        return "Socorro Mecânico";
      case "W":
        return "Guincho";
      default:
        return type || "";
    }
  };

  return (
    <>
      <div className="bg-white p-6 w-full margin-top-25 full-schedule">
        <div className="flex padding-top-10 justify-between items-center mb-4">
          <div className="flex items-center space-x-2 w-9/12">
            <div className="flex gap-4 w-3/12">
              <span className="text-size-18 font-semibold text-color-map-marker-asset flex items-center truncate">
                <span className="padding-10 border rounded">
                  <img
                    style={{ width: 18, height: 18 }}
                    src="/assets/images/clipboard.svg"
                    alt=""
                  />
                </span>
              </span>
              <div className="flex flex-column padding-left-10">
                <span>
                  {getAssistanceTypeText(mechanicalAssistance?.occurType)}
                </span>
                <span>
                  {mechanicalAssistance.createdAt?.toLocaleDateString("pt-Br", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })}
                </span>
              </div>
            </div>
            <div className="flex gap-6">
              <div
                className={`flex items-center justify-center gap-5 schedule-tags__card truncate ${
                  finished && "border-color-success"
                }`}
              >
                <span className="rioglyph rioglyph-time-alt padding-x-15 margin-right-5"></span>
                <span className="truncate margin-right-10">
                  <span className="text-text-color-darker">
                    {mechanicalAssistance.activation?.expectedStartDate
                      ? `${mechanicalAssistance.activation?.expectedStartDate?.toLocaleTimeString(
                          "pt-BR",
                          { hour: "2-digit", minute: "2-digit" }
                        )} - ${mechanicalAssistance.activation?.expectedEndDate?.toLocaleTimeString(
                          "pt-BR",
                          { hour: "2-digit", minute: "2-digit" }
                        )}`
                      : `${mechanicalAssistance.createdAt?.toLocaleTimeString(
                          "pt-BR",
                          { hour: "2-digit", minute: "2-digit" }
                        )} - ${new Date(
                          (mechanicalAssistance.createdAt?.getTime() ?? 0) +
                            4 * 60 * 60 * 1000
                        )?.toLocaleTimeString("pt-BR", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}`}
                  </span>
                </span>
              </div>

              {mechanicalAssistance.activation?.dealership?.name && (
                <div
                  className={`flex items-center justify-center gap-5 schedule-tags__card truncate ${
                    finished && "border-color-success"
                  }`}
                >
                  <span className="rioglyph rioglyph-workshop padding-x-15 margin-right-5"></span>
                  <span className="truncate margin-right-10">
                    {mechanicalAssistance.activation?.dealership?.name}
                  </span>
                </div>
              )}

              {mechanicalAssistance.activation?.dealership?.city && (
                <div
                  className={`flex items-center justify-center gap-5 schedule-tags__card truncate ${
                    finished && "border-color-success"
                  }`}
                >
                  <span className="rioglyph rioglyph-pin padding-x-15 margin-right-5"></span>
                  <span className="truncate margin-right-10">
                    {mechanicalAssistance.activation?.dealership?.city},{" "}
                    {mechanicalAssistance.activation?.dealership?.state}
                  </span>
                </div>
              )}

              <LogsButton
                mechanicalAssistance={mechanicalAssistance}
                finished={finished}
              />
            </div>
          </div>
          <div className="w-3/12 flex items-center gap-6 justify-end">
            {finished && (
              <span className="flex items-center justify-center rounded-full waiting-winch text-center border-color-success bg-highlight-lightest text-color-rating-4">
                Finalizado
              </span>
            )}
            {!finished && (
              <OverlayTrigger
                trigger="click"
                key="left"
                placement="left"
                overlay={
                  <Popover id={`popover-positioned-left`}>
                    <div
                      className="popover-item flex items-center cursor-pointer"
                      onClick={() =>
                        navigate(
                          `/control-tower/requests/mechanical-assistance/assistance/${mechanicalAssistance.id}`
                        )
                      }
                    >
                      <span className="flex items-center justify-center text-color-darkest text-size-h4 rioglyph rioglyph-eye-option"></span>
                      <span className="text-color-darkest text-size-14 font-semibold">
                        Ver detalhes
                      </span>
                    </div>

                    <div
                      className="popover-item flex items-center cursor-pointer"
                      onClick={() =>
                        navigate(
                          `/control-tower/requests/mechanical-assistance/assistance?assistance-id=${mechanicalAssistance.id}`
                        )
                      }
                    >
                      <span className="flex items-center justify-center text-color-darkest rioglyph rioglyph-pencil-square"></span>
                      <span className="text-color-darkest text-size-14 font-semibold">
                        Editar informações
                      </span>
                    </div>

                    {mechanicalAssistance.activation && (
                      <div
                        className="popover-item flex items-center cursor-pointer"
                        onClick={() => setStepDialog(true)}
                      >
                        <span className="flex items-center justify-center text-color-darkest rioglyph rioglyph-arrow-up border-width-2 border-color-darkest rounded-circle text-size-10 height-20"></span>
                        <span className="text-color-darkest text-size-14 font-semibold">
                          Editar etapas
                        </span>
                      </div>
                    )}

                    <LogsMenuOption
                      mechanicalAssistance={mechanicalAssistance}
                    />

                    <div
                      className="popover-item flex items-center cursor-pointer"
                      onClick={() =>
                        finishAssistance?.(mechanicalAssistance.id ?? "")
                      }
                    >
                      <span className="flex items-center justify-center text-color-darkest rioglyph rioglyph-ok"></span>
                      <span className="text-color-darkest text-size-14 font-semibold">
                        Finalizar ocorrência
                      </span>
                    </div>
                  </Popover>
                }
              >
                <div>
                  <span className="rioglyph rioglyph-option-vertical cursor-pointer"></span>
                </div>
              </OverlayTrigger>
            )}
          </div>
        </div>

        <hr className="border-gray-200 my-2" />

        <div className="flex items-start justify-between mb-4 padding-top-25">
          <div className="flex space-x-2 w-full">
            <div className="flex flex-col width-350">
              <div className="flex gap-6 items-center">
                <img
                  src="/assets/images/vehicle-thumb.png"
                  alt="Veículo"
                  className="w-16 h-16 rounded-md"
                />
                <div className="flex flex-col">
                  <span className="text-size-14 font-semibold text-color-highlight-darkest">
                    {mechanicalAssistance.asset?.model} | Placa:{" "}
                    {mechanicalAssistance.asset?.licensePlate}
                  </span>
                  <span className="text-size-14 font-normal text-text-color-darker">
                    Chassi - {mechanicalAssistance.asset?.chassis}
                  </span>
                </div>
              </div>
            </div>

            {mechanicalAssistance.activation?.vehicleLocation?.street && (
              <div className="flex flex-col w-6/12">
                <div className="flex gap-6 items-center">
                  <div className="flex flex-col">
                    <span className="text-size-14 font-semibold text-color-highlight-darkest">
                      Localização do veículo
                    </span>
                    <span className="text-size-14 font-normal text-text-color-darker">
                      {mechanicalAssistance.activation?.vehicleLocation?.street}
                      {
                        mechanicalAssistance.activation?.vehicleLocation?.city
                      },{" "}
                      {mechanicalAssistance.activation?.vehicleLocation?.state}
                    </span>
                  </div>
                </div>
              </div>
            )}

            <div className="flex flex-col w-4/12">
              <div className="flex gap-6 items-center">
                <div className="flex flex-col">
                  <span className="text-size-14 font-semibold text-color-highlight-darkest">
                    Motorista
                  </span>
                  <span className="text-size-14 font-normal text-text-color-darker">
                    {mechanicalAssistance.driver?.name}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <StepDialog
        assistance={mechanicalAssistance}
        open={stepDialog}
        onClose={() => setStepDialog(false)}
      />

      {/*<div className="bg-white p-6 w-full margin-top-25 full-schedule">
        <div className="flex padding-top-10 justify-between items-center mb-4">
          <div className="flex items-center space-x-2 w-9/12">
            <div className="flex gap-4 w-3/12">
              <span className="text-size-18 font-semibold text-color-map-marker-asset flex items-center truncate">
                <span className="padding-10 border rounded">
                  <img src="/assets/images/clipboard.svg" alt="" />
                </span>
              </span>
              <div className="flex flex-column padding-left-10">
                <span>Guincho</span>
                <span>10 de Outubro de 2024</span>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="flex items-center justify-center gap-5 schedule-tags__card truncate">
                <span className="rioglyph rioglyph-time-alt padding-x-15 margin-right-5"></span>
                <span className="truncate margin-right-10">08:00 - 12:00</span>
              </div>

              <div className="flex items-center justify-center gap-5 schedule-tags__card truncate">
                <span className="rioglyph rioglyph-workshop padding-x-15 margin-right-5"></span>
                <span className="truncate margin-right-10">Dibracam</span>
              </div>

              <div className="flex items-center justify-center gap-5 schedule-tags__card truncate">
                <span className="rioglyph rioglyph-pin padding-x-15 margin-right-5"></span>
                <span className="truncate margin-right-10">São Paulo, SP</span>
              </div>

              <div className="flex items-center justify-center gap-5 schedule-tags__card truncate">
                <span className="rioglyph rioglyph-time-alt padding-x-15 margin-right-5"></span>
                <span className="truncate margin-right-10">Ver log</span>
              </div>
            </div>
          </div>
          <div className="w-3/12 flex items-center gap-6 justify-end">
            <span className="flex items-center justify-center rounded-full payment-info text-center">
              Atribuir nova concessionária
            </span>
            <OverlayTrigger
              trigger="click"
              key="left"
              placement="left"
              overlay={
                <Popover id={`popover-positioned-left`}>
                  <div className="popover-item flex items-center cursor-pointer">
                    <span className="flex items-center justify-center text-color-darkest text-size-h4 rioglyph rioglyph-eye-option"></span>
                    <span className="text-color-darkest text-size-14 font-semibold">
                      Ver detalhes
                    </span>
                  </div>

                  <div className="popover-item flex items-center cursor-pointer">
                    <span className="flex items-center justify-center text-color-darkest rioglyph rioglyph-pencil-square"></span>
                    <span className="text-color-darkest text-size-14 font-semibold">
                      Editar informações
                    </span>
                  </div>

                  <div
                    className="popover-item flex items-center cursor-pointer"
                    // onClick={() => setDeleteAppointmentDialog(true)}
                    onClick={() => { }}
                  >
                    <span className="flex items-center justify-center text-color-darkest text-size-12 height-20 border border-width-2 border-color-darkest rounded-circle rioglyph rioglyph-arrow-up"></span>
                    <span className="text-color-darkest text-size-14 font-semibold">
                      Editar etapas
                    </span>
                  </div>
                </Popover>
              }
            >
              <div>
                <span className="rioglyph rioglyph-option-vertical cursor-pointer"></span>
              </div>
            </OverlayTrigger>
          </div>
        </div>

        <hr className="border-gray-200 my-2" />

        <div className="flex items-start justify-between mb-4 padding-top-25">
          <div className="flex space-x-2 w-full items-center">
            <div className="flex flex-col width-350">
              <div className="flex gap-6 items-center">
                <img
                  src="/assets/images/vehicle-thumb.png"
                  alt="Veículo"
                  className="w-16 h-16 rounded-md"
                />
                <div className="flex flex-col">
                  <span className="text-size-14 font-semibold text-color-highlight-darkest">
                    Meteor VW29.530 2024 | Placa: LSN4I49
                  </span>
                  <span className="text-size-14 font-normal text-text-color-darker">
                    Chassi - 9536G8241LR021010
                  </span>
                </div>
              </div>
            </div>
            <div className="flex justify-between w-6/12 items-center">
              <div className="flex flex-col">
                <div className="flex gap-6 items-center">
                  <div className="flex flex-col">
                    <span className="text-size-14 font-semibold text-color-highlight-darkest">
                      Localização do veículo
                    </span>
                    <span className="text-size-14 font-normal text-text-color-darker">
                      Rodovia Raposo Tavares, Km 19,5 - Osasco, SP
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col">
                <div className="flex gap-6 items-center">
                  <div className="flex flex-col">
                    <span className="text-size-14 font-semibold text-color-highlight-darkest">
                      Motorista
                    </span>
                    <span className="text-size-14 font-normal text-text-color-darker">
                      Henrique de Sá
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col">
                <div className="flex gap-6 items-center">
                  <div className="flex flex-col">
                    <span className="text-size-14 font-normal text-text-color-darker">
                      Visualizar infos
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col w-4/12">
              <div className="flex gap-6 items-center justify-end">
                <button type="button" className="btn btn-primary">
                  Atribuir Concessionária
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 w-full margin-top-25 full-schedule">
        <div className="flex padding-top-10 justify-between items-center mb-4">
          <div className="flex items-center space-x-2 w-9/12">
            <div className="flex gap-4 w-3/12">
              <span className="text-size-18 font-semibold text-color-map-marker-asset flex items-center truncate">
                <span className="padding-10 border rounded">
                  <img src="/assets/images/clipboard.svg" alt="" />
                </span>
              </span>
              <div className="flex flex-column padding-left-10">
                <span>Guincho</span>
                <span>10 de Outubro de 2024</span>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="flex items-center justify-center gap-5 schedule-tags__card truncate">
                <span className="rioglyph rioglyph-time-alt padding-x-15 margin-right-5"></span>
                <span className="truncate margin-right-10">08:00 - 12:00</span>
              </div>

              <div className="flex items-center justify-center gap-5 schedule-tags__card truncate">
                <span className="rioglyph rioglyph-workshop padding-x-15 margin-right-5"></span>
                <span className="truncate margin-right-10">Dibracam</span>
              </div>

              <div className="flex items-center justify-center gap-5 schedule-tags__card truncate">
                <span className="rioglyph rioglyph-pin padding-x-15 margin-right-5"></span>
                <span className="truncate margin-right-10">São Paulo, SP</span>
              </div>

              <div className="flex items-center justify-center gap-5 schedule-tags__card truncate">
                <span className="rioglyph rioglyph-time-alt padding-x-15 margin-right-5"></span>
                <span className="truncate margin-right-10">Ver log</span>
              </div>
            </div>
          </div>
          <div className="w-3/12 flex items-center gap-6 justify-end">
            <span className="flex items-center justify-center rounded-full payment-info text-center">
              Novo Horário proposto
            </span>
            <OverlayTrigger
              trigger="click"
              key="left"
              placement="left"
              overlay={
                <Popover id={`popover-positioned-left`}>
                  <div className="popover-item flex items-center cursor-pointer">
                    <span className="flex items-center justify-center text-color-darkest text-size-h4 rioglyph rioglyph-eye-option"></span>
                    <span className="text-color-darkest text-size-14 font-semibold">
                      Ver detalhes
                    </span>
                  </div>

                  <div className="popover-item flex items-center cursor-pointer">
                    <span className="flex items-center justify-center text-color-darkest rioglyph rioglyph-pencil-square"></span>
                    <span className="text-color-darkest text-size-14 font-semibold">
                      Editar informações
                    </span>
                  </div>

                  <div
                    className="popover-item flex items-center cursor-pointer"
                    // onClick={() => setDeleteAppointmentDialog(true)}
                    onClick={() => { }}
                  >
                    <span className="flex items-center justify-center text-color-darkest text-size-12 height-20 border border-width-2 border-color-darkest rounded-circle rioglyph rioglyph-arrow-up"></span>
                    <span className="text-color-darkest text-size-14 font-semibold">
                      Editar etapas
                    </span>
                  </div>
                </Popover>
              }
            >
              <div>
                <span className="rioglyph rioglyph-option-vertical cursor-pointer"></span>
              </div>
            </OverlayTrigger>
          </div>
        </div>

        <hr className="border-gray-200 my-2" />

        <div className="flex items-start justify-between mb-4 padding-top-25">
          <div className="flex space-x-2 w-full items-center">
            <div className="flex flex-col width-350">
              <div className="flex gap-6 items-center">
                <img
                  src="/assets/images/vehicle-thumb.png"
                  alt="Veículo"
                  className="w-16 h-16 rounded-md"
                />
                <div className="flex flex-col">
                  <span className="text-size-14 font-semibold text-color-highlight-darkest">
                    Meteor VW29.530 2024 | Placa: LSN4I49
                  </span>
                  <span className="text-size-14 font-normal text-text-color-darker">
                    Chassi - 9536G8241LR021010
                  </span>
                </div>
              </div>
            </div>
            <div className="flex justify-between w-6/12 items-center">
              <div className="flex flex-col">
                <div className="flex gap-6 items-center">
                  <div className="flex flex-col">
                    <span className="text-size-14 font-semibold text-color-highlight-darkest">
                      Localização do veículo
                    </span>
                    <span className="text-size-14 font-normal text-text-color-darker">
                      Rodovia Raposo Tavares, Km 19,5 - Osasco, SP
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col">
                <div className="flex gap-6 items-center">
                  <div className="flex flex-col">
                    <span className="text-size-14 font-semibold text-color-highlight-darkest">
                      Motorista
                    </span>
                    <span className="text-size-14 font-normal text-text-color-darker">
                      Henrique de Sá
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col">
                <div className="flex gap-6 items-center">
                  <div className="flex flex-col">
                    <span className="text-size-14 font-normal text-text-color-darker">
                      Visualizar infos
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col w-4/12">
              <div className="flex gap-6 items-center justify-end">
                <button type="button" className="btn btn-primary">
                  Aceitar
                </button>
                <button type="button" className="btn btn-default">
                  Recusar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>*/}

      {/* <DeleteAppointmentDialog
        scheduleId={props.schedule?.id}
        showDialog={deleteAppointmentDialog}
        handleClose={() => setDeleteAppointmentDialog(false)}
        userType={props.userType}
        deleteAppointment={(scheduleId: string) => {
          setDeleteAppointmentDialog(false);
          props.deleteAppointment(scheduleId);
        }}
      /> */}
    </>
  );
};

export default MechanicalAssistanceCard;
