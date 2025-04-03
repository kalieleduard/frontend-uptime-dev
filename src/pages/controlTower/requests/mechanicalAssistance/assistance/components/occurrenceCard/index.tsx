import { useState } from "react";
import { OverlayTrigger, Popover } from "@rio-cloud/rio-uikit";
import { Scheduling } from "../../../../../../../models/schedule";
import { useNavigate } from "react-router-dom";
import DeleteAppointmentDialog from "./dialogs/deleteAppointmentDialog";

const OccurrenceCard = () => {
  const placements = ["left"] as const;
  const navigate = useNavigate();
  const [deleteAppointmentDialog, setDeleteAppointmentDialog] =
    useState<boolean>(false);
  return (
    <>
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
            <span className="flex items-center justify-center rounded-full waiting-winch text-center">
              Aguardando confirmação de guincho
            </span>
            {placements.map((placement) => (
              <OverlayTrigger
                trigger="click"
                key={placement}
                placement={placement}
                overlay={
                  <Popover id={`popover-positioned-${placement}`}>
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
                      onClick={() => setDeleteAppointmentDialog(true)}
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
            ))}{" "}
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
                    Meteor VW29.530 2024 | Placa: LSN4I49
                  </span>
                  <span className="text-size-14 font-normal text-text-color-darker">
                    Chassi - 9536G8241LR021010
                  </span>
                </div>
              </div>
            </div>
            <div className="flex flex-col w-6/12">
              <div className="flex gap-6 items-center">
                <div className="flex flex-col">
                  <span className="text-size-14 font-semibold text-color-highlight-darkest">
                    Localização do veículo
                  </span>
                  <span className="text-size-14 font-normal text-text-color-darker">
                    SP 176, KM 23 - Sentido Sul | Baeta Neves, São Bernardo do
                    Campo - São Paulo, SP
                  </span>
                </div>
              </div>
            </div>
            <div className="flex flex-col w-4/12">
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
              Atribuir nova concessionária
            </span>
            {placements.map((placement) => (
              <OverlayTrigger
                trigger="click"
                key={placement}
                placement={placement}
                overlay={
                  <Popover id={`popover-positioned-${placement}`}>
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
                      onClick={() => setDeleteAppointmentDialog(true)}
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
            ))}{" "}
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
            {placements.map((placement) => (
              <OverlayTrigger
                trigger="click"
                key={placement}
                placement={placement}
                overlay={
                  <Popover id={`popover-positioned-${placement}`}>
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
                      onClick={() => setDeleteAppointmentDialog(true)}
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
            ))}{" "}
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
      </div>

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

export default OccurrenceCard;
