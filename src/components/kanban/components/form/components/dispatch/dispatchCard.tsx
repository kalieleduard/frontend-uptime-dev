import { useState } from "react";
import { OverlayTrigger, Popover } from "@rio-cloud/rio-uikit";
import CancelDispatchDialog from "./dialogs/cancelDispatchDialog";
import {
  Occurrence,
  OccurrenceDispatch,
} from "../../../../../../models/occurrence";
import { useDispatch } from "../../../../../../hooks/useDispatch";
import { makeOccurrenceDispatchAvailable } from "../../../../../../api/occurrence";
import ErrorDialog from "../../../../../dialogs/ErrorDialog";
import RefusalReasonDialog from "./dialogs/refusalReasonDialog";
import CreateTripDialog from "./dialogs/createTripDialog";

interface DispatchCardProps {
  status?: string;
  occurrence: Occurrence | null;
  occurrenceDispatch: OccurrenceDispatch;
  cancelDispatch?: (
    occurrence: Occurrence,
    dispatch: OccurrenceDispatch,
    reason: string,
    description: string
  ) => Promise<{
    wasCanceled: boolean;
    error?: string;
    dispatch?: OccurrenceDispatch;
  }>;
  persona?: "MANAGER" | "TOWER" | "CONSULTANT" | "PARTNERSHIP";
}

const DispatchCard = (props: DispatchCardProps) => {
  const {
    optionsOccurrenceType,
    optionsPayer,
    dealership,
    statusColor,
    newStatus,
    setNewStatus,
    showCancelDialog,
    setShowCancelDialog,
    route,
    showCancelReasonDialog,
    setShowCancelReasonDialog,
    setNewRefusal,
    newRefusal,
    drivers,
    newDriverName,
    setNewDriverName,
  } = useDispatch(props);

  const [errorDialog, setErrorDialog] = useState<string | null>(null);

  const [showCreateTripDialog, setShowCreateTripDialog] =
    useState<boolean>(false);

  return (
    <>
      <div className="p-6 mt-[10px] border rounded">
        <div className="flex justify-between w-full gap-6 items-center pb-[5px]">
          <div
            className={`flex justify-between items-center gap-[25px] ${
              newStatus === "Disponível" ||
              newStatus === "Indisponível para atendimento"
                ? "w-[100%]"
                : "w-[98%]"
            }`}
          >
            {" "}
            <div className="flex">
              <div className="flex gap-6 items-center">
                <div className="flex items-center justify-center p-2 border rounded w-[40px] h-[40px]">
                  <img
                    src="/assets/images/clipboard.svg"
                    alt=""
                    style={{ width: 18, height: 18 }}
                  />
                </div>
                <div className="flex flex-col w-[200px]">
                  <span className="text-color-dark font-semibold text-size-14">
                    {optionsOccurrenceType.find(
                      (option) =>
                        option.id === props.occurrenceDispatch.occurrenceType
                    )?.label ?? "Socorro mecânico"}
                  </span>
                  <span className="text-color-dark text-size-14">
                    {(
                      props.occurrenceDispatch.createdAt ?? new Date()
                    ).toLocaleDateString("pt-BR", {
                      day: "2-digit",
                      month: "long",
                      year: "numeric",
                    })}
                  </span>
                </div>
              </div>
              <div className="flex flex-col w-[250px]">
                <span className="text-color-dark font-semibold text-size-14">
                  Protocolo de acionamento
                </span>
                <span className="text-color-dark text-size-14">-</span>
              </div>
              {props.persona !== "MANAGER" && (
                <div className="flex flex-col">
                  <span className="text-color-dark font-semibold text-size-14">
                    Fonte pagadora
                  </span>
                  <span className="text-color-dark text-size-14">
                    {optionsPayer.find(
                      (option) => option.id === props.occurrenceDispatch.payer
                    )?.label ?? ""}
                  </span>
                </div>
              )}
            </div>
            <div className="flex items-center justify-end gap-6">
              <div className="flex items-center justify-center px-[10px] gap-2 h-[48px] bg-[#F9FDFD] border-2 border-[#CEF0F3] rounded">
                <span className="rioglyph rioglyph-workshop bg-[#FFFFFF] p-2 border rounded"></span>
                <span className="font-semibold ml-2">{dealership?.name}</span>
              </div>
              <div className="flex items-center justify-center px-[10px] gap-2 h-[48px] bg-[#F9FDFD] border-2 border-[#CEF0F3] rounded">
                <span className="rioglyph rioglyph-pin bg-[#FFFFFF] p-2 border rounded"></span>
                <span className="font-semibold ml-2">
                  {[dealership?.city, dealership?.state]
                    .filter(Boolean)
                    .join(", ")}
                </span>
              </div>
            </div>
          </div>

          <div
            className={`flex items-center justify-end ${
              newStatus === "Disponível" ||
              newStatus === "Indisponível para atendimento"
                ? "hidden"
                : "w-[2%]"
            }`}
          >
            {" "}
            {newStatus === "Aguardando concessionária" &&
              !["MANAGER"].includes(props.persona ?? "") && (
                <OverlayTrigger
                  trigger="click"
                  key="left"
                  placement="left"
                  overlay={
                    <Popover
                      id={`popover-positioned-left`}
                      className="w-[250px]"
                    >
                      <div
                        className="popover-item flex items-center cursor-pointer w-[250px]"
                        onClick={async () => {
                          if (props.occurrence && props.occurrenceDispatch.id) {
                            const dispatchUpdated =
                              await makeOccurrenceDispatchAvailable(
                                props.occurrence.id,
                                props.occurrenceDispatch.id
                              );
                            if (dispatchUpdated) {
                              setNewStatus("Disponível");
                            }
                          } else {
                            setErrorDialog(
                              "Ocorreu um erro ao confirmar acionamento"
                            );
                          }
                        }}
                      >
                        <span className="flex items-center justify-center text-color-darkest text-size-h4 rioglyph rioglyph-ok-sign"></span>
                        <span className="text-color-darkest text-size-14 font-semibold">
                          Confirmar acionamento
                        </span>
                      </div>

                      <div
                        className="popover-item flex items-center cursor-pointer w-[250px]"
                        onClick={() => setShowCancelDialog(true)}
                      >
                        <span className="flex items-center justify-center text-color-darkest text-size-h4 rioglyph rioglyph-eye-option"></span>
                        <span className="text-color-darkest text-size-14 font-semibold">
                          Cancelar acionamento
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

        <div className="flex justify-between items-center mt-5">
          <div className="flex items-center">
            <span className="flex items-center justify-center border rounded-full bg-[#F3F4F7] w-[40px] h-[40px] mr-[15px]">
              <span className="rioglyph rioglyph-truck text-[#667085] text-size-14"></span>
            </span>

            <div className="flex flex-col w-[200px]">
              <div className="flex gap-[20px] mb-1">
                <span className="text-size-14 text-color-dark">
                  <span className="font-semibold">Modelo:</span>{" "}
                  {props.occurrence?.vehicleModel || "-"}
                </span>
                <span className="text-size-14 text-color-dark">
                  <span className="font-semibold">Placa:</span>{" "}
                  {props.occurrence?.vehicleLicensePlate || "-"}
                </span>
              </div>
              <span className="text-size-14 text-color-dark">
                <span className="font-semibold">Chassi:</span>{" "}
                {props.occurrence?.vehicleChassis || "-"}
              </span>
            </div>

            <div className="flex flex-col w-[250px]">
              <span className="text-size-14 font-semibold text-color-dark">
                Localização do veículo
              </span>
              <span className="text-size-14 text-color-dark whitespace-nowrap overflow-hidden text-ellipsis route-destination">
                {route?.destination || "-"}
              </span>
            </div>

            <div className="flex flex-col">
              <span className="text-size-14 font-semibold text-color-dark">
                Mecânico
              </span>
              <span className="text-size-14">{newDriverName ?? "-"}</span>
            </div>
          </div>

          <div className="flex items-center justify-end gap-6">
            {newStatus === "Indisponível para atendimento" && (
              <div
                className="flex items-center gap-2 cursor-pointer"
                onClick={() => setShowCancelReasonDialog(true)}
              >
                <span className="rioglyph rioglyph-clipboard text-[18px] text-[#A7AFBB]"></span>
                <span className="text-[#2A3740] underline text-size-14">
                  Visualizar parecer
                </span>
              </div>
            )}

            <span
              className={`px-[10px] py-[4px] bg-[#F5F8FB] border rounded-full text-size-14`}
              style={{
                borderColor: statusColor(newStatus),
                color: statusColor(newStatus),
              }}
            >
              {newStatus}
            </span>

            {newStatus === "Disponível" &&
              !["MANAGER"].includes(
                props.persona ?? ""
              ) /*&& !newDriverName */ && (
                <button
                  className={`btn btn-default btn-sm`}
                  // onClick={() => setShowCreateTripDialog(true)}
                  onClick={() =>
                    window.open(
                      `${
                        import.meta.env.VITE_ROUTING_URL
                      }/#/routing/trips/schedule?id=${
                        props.occurrenceDispatch.route
                      }&trip=true`,
                      "_blank"
                    )
                  }
                >
                  Atribuir{" "}
                  {props.occurrenceDispatch.occurrenceType?.includes(
                    "Socorro"
                  ) ||
                  props.occurrenceDispatch.occurrenceType?.includes(
                    "ASSISTANCE"
                  )
                    ? "mecânico"
                    : "guincho"}
                </button>
              )}

            {/*newStatus === "Disponível" && newDriverName && <button
              className={`btn btn-default btn-sm`}
              onClick={() => window.open(import.meta.env.VITE_ROUTING_URL, '_blank')}
            >
              Acompanhar viagens</button>*/}
          </div>
        </div>
      </div>

      <CancelDispatchDialog
        open={showCancelDialog}
        onClose={() => setShowCancelDialog(false)}
        occurrence={props.occurrence}
        occurrenceDispatch={props.occurrenceDispatch}
        cancelDispatch={props.cancelDispatch}
        updateStatus={(status, reason, description) => {
          setNewStatus(status);
          setNewRefusal({ reason, description });
        }}
      />

      <RefusalReasonDialog
        show={showCancelReasonDialog}
        onClose={() => setShowCancelReasonDialog(false)}
        newRefusal={newRefusal ?? { reason: "", description: "" }}
      />

      <ErrorDialog
        show={!!errorDialog}
        onClose={() => setErrorDialog(null)}
        title="Ops! Ocorreu um erro"
        body={errorDialog}
      />

      <CreateTripDialog
        show={showCreateTripDialog}
        onClose={() => setShowCreateTripDialog(false)}
        occurrence={props.occurrence}
        occurrenceDispatch={props.occurrenceDispatch}
        routeId={props.occurrenceDispatch.route ?? ""}
        onTripCreated={(driverName: string) => {
          setNewStatus("Disponível");
          setNewDriverName(driverName);
        }}
        drivers={drivers}
      />
    </>
  );
};

export default DispatchCard;
