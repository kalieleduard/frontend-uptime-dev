import { useState } from "react";
import { isMobile } from "@rio-cloud/rio-uikit/utils/deviceUtils";
import { OverlayTrigger, Popover } from "@rio-cloud/rio-uikit";
import { useNavigate } from "react-router-dom";
import { MechanicalAssistance } from "../../../../../../../models/mechanicalAssistance";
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

  const getPriorityText = (priority: number) => {
    switch (priority) {
      case 0:
        return "Baixa";
      case 1:
        return "Média";
      case 2:
        return "Alta";
      default:
        return "";
    }
  };

  return (
    <>
      <div className="bg-white p-6 w-full margin-top-25 full-schedule">
        <div className="flex padding-top-10 justify-between items-center mb-4">
          <div className="flex items-center space-x-2 w-9/12">
            <div className={`flex gap-4 ${isMobile() ? "width-full" : "width-350"}`}>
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
            {!isMobile() ? <div className="flex gap-6">
              <div
                className={`flex items-center justify-center gap-5 schedule-tags__card truncate ${finished && "border-color-success"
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
                  className={`flex items-center justify-center gap-5 schedule-tags__card truncate ${finished && "border-color-success"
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
                  className={`flex items-center justify-center gap-5 schedule-tags__card truncate ${finished && "border-color-success"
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
            </div> : null}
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
            <div className={`flex flex-col ${isMobile() ? "width-full" : "width-350"}`}>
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

            {!isMobile() ?
              <>
                <div className="flex flex-col w-6/12">
                  <div className="flex gap-6 items-center">
                    <div className="flex flex-col">
                      <span className="text-size-14 font-semibold text-color-highlight-darkest">
                        Localização do veículo
                      </span>
                      <span className="text-size-14 font-normal text-text-color-darker flex gap-6">
                        {mechanicalAssistance.activation?.vehicleLocation
                          ?.street ? (
                          <span>
                            {
                              mechanicalAssistance.activation?.vehicleLocation
                                ?.street
                            }
                            ,
                          </span>
                        ) : (
                          <span>Rua não informada,</span>
                        )}
                        {mechanicalAssistance.activation?.vehicleLocation?.city ? (
                          <span>
                            {mechanicalAssistance.activation?.vehicleLocation?.city}
                            ,{" "}
                          </span>
                        ) : (
                          <span>Cidade não informada,</span>
                        )}
                        {mechanicalAssistance.activation?.vehicleLocation?.state ? (
                          <span>
                            {
                              mechanicalAssistance.activation?.vehicleLocation
                                ?.state
                            }
                          </span>
                        ) : (
                          <span>Estado não informado</span>
                        )}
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
                        {mechanicalAssistance.driver?.name}
                      </span>
                    </div>
                  </div>
                </div>
              </> : null}
          </div>
        </div>
      </div>

      <StepDialog
        assistance={mechanicalAssistance}
        open={stepDialog}
        onClose={() => setStepDialog(false)}
      />
    </>
  );
};

export default MechanicalAssistanceCard;
