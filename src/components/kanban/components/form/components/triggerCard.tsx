import React, { useState } from "react";
import { OverlayTrigger, Popover } from "@rio-cloud/rio-uikit";
import CancelTriggerDialog from "../dialogs/cancelTrigger";
import { Occurrence, OccurrenceDispatch } from "../../../../../models/occurrence";

interface TriggerCardProps {
  statusTexto?: string;
  exibirParecer?: boolean;

  occurrence: Occurrence | null;
  occurrenceDispatch: OccurrenceDispatch;
  cancelDispatch?: (occurrence: Occurrence, dispatch: OccurrenceDispatch, reason: string, description: string) => Promise<{wasCanceled: boolean, error?: string, dispatch?: OccurrenceDispatch}>;
}

const TriggerCard: React.FC<TriggerCardProps> = ({
  statusTexto,
  exibirParecer = false,

  occurrence,
  occurrenceDispatch,
  cancelDispatch,
}) => {
  const [showCancelDialog, setShowCancelDialog] = React.useState(false);

  const statusColor = (status: string) => {
    switch (status) {
      case "Indisponível para atendimento":
        return "#AB2A34";
      case "Aguardando concessionária":
        return "#428AC9";
      default:
        return "#10B981";
    }
  }

  const [newStatus, setNewStatus] = useState<string>(statusTexto ?? "");

  return (
    <>
      <div className="p-6 mt-[10px] border rounded">
        <div className="flex justify-between w-full gap-6 items-center pb-[5px]">
          <div className="flex items-center gap-[25px] w-[90%]">
            <div className="flex gap-6 items-center">
              <div className="flex items-center justify-center p-2 border rounded w-[40px] h-[40px]">
                <img
                  src="/assets/images/clipboard.svg"
                  alt=""
                  style={{ width: 18, height: 18 }}
                />
              </div>
              <div className="flex flex-col">
                <span className="text-color-dark font-semibold text-size-14">
                  Socorro mecânico
                </span>
                <span className="text-color-dark text-size-14">{occurrenceDispatch.createdAt?.toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" })}</span>
              </div>
            </div>

            <div className="flex flex-col">
              <span className="text-color-dark font-semibold text-size-14">
                Protocolo de acionamento
              </span>
              <span className="text-color-dark text-size-14">-</span>
            </div>

            <div className="flex flex-col">
              <span className="text-color-dark font-semibold text-size-14">
                Fonte pagadora
              </span>
              <span className="text-color-dark text-size-14">{occurrenceDispatch.payer}</span>
            </div>

            <div className="flex items-center justify-center px-[10px] gap-2 h-[48px] bg-[#F9FDFD] border-2 border-[#CEF0F3] rounded">
              <span className="rioglyph rioglyph-workshop bg-[#FFFFFF] p-2 border rounded"></span>
              <span className="font-semibold">{occurrenceDispatch.occurrenceType}</span>
            </div>

            <div className="flex items-center justify-center px-[10px] gap-2 h-[48px] bg-[#F9FDFD] border-2 border-[#CEF0F3] rounded">
              <span className="rioglyph rioglyph-pin bg-[#FFFFFF] p-2 border rounded"></span>
              <span className="font-semibold">{occurrence?.dealershipLocation}</span>
            </div>
          </div>

          <div className="flex items-center justify-end w-[10%]">
            {newStatus === "Aguardando concessionária" && (
            <OverlayTrigger
              trigger="click"
              key="left"
              placement="left"
              overlay={
                <Popover id={`popover-positioned-left`}>
                  <div
                    className="popover-item flex items-center cursor-pointer"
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
          <div className="flex items-center gap-6">
            <span className="flex items-center justify-center border rounded-full bg-[#F3F4F7] w-[40px] h-[40px]">
              <span className="rioglyph rioglyph-truck text-[#667085] text-size-14"></span>
            </span>

            <div className="flex flex-col">
              <div className="flex gap-[20px] mb-1">
                <span className="text-size-14 text-color-dark">
                  <span className="font-semibold">Modelo:</span> {occurrence?.vehicleModel}
                </span>
                <span className="text-size-14 text-color-dark">
                  <span className="font-semibold">Placa:</span> {occurrence?.vehicleLicensePlate}
                </span>
              </div>
              <span className="text-size-14 text-color-dark">
                <span className="font-semibold">Chassi:</span> {occurrence?.vehicleChassis}
              </span>
            </div>

            <div className="flex flex-col ml-8">
              <span className="text-size-14 font-semibold text-color-dark">
                Localização do veículo
              </span>
              <span className="text-size-14">{occurrence?.dealershipLocation}</span>
            </div>

            <div className="flex flex-col ml-8">
              <span className="text-size-14 font-semibold text-color-dark">
                Mecânico
              </span>
              <span className="text-size-14">-</span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            {exibirParecer && (
              <div className="flex items-center gap-2 cursor-pointer">
                <span className="rioglyph rioglyph-clipboard text-[18px] text-[#A7AFBB]"></span>
                <span className="text-[#2A3740] underline text-size-14">
                  Visualizar parecer
                </span>
              </div>
            )}

            <span
              className={`px-[10px] py-[4px] bg-[#F5F8FB] border rounded-full text-size-14`}
              style={{ borderColor: statusColor(newStatus), color: statusColor(newStatus) }}
            >
              {newStatus}
            </span>
          </div>
        </div>
      </div>

      <CancelTriggerDialog
        open={showCancelDialog}
        onClose={() => setShowCancelDialog(false)}
        occurrence={occurrence}
        occurrenceDispatch={occurrenceDispatch}
        cancelDispatch={cancelDispatch}
        updateStatus={setNewStatus}
      />
    </>
  );
};

export default TriggerCard;
