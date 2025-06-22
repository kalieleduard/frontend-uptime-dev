import { OverlayTrigger, Popover } from "@rio-cloud/rio-uikit";
import CancelDispatchDialog from "./dialogs/cancelDispatchDialog";
import { Occurrence, OccurrenceDispatch } from "../../../../../../models/occurrence";
import { useDispatch } from "../../../../../../hooks/useDispatch";

interface DispatchCardProps {
  statusTexto?: string;
  exibirParecer?: boolean;

  occurrence: Occurrence | null;
  occurrenceDispatch: OccurrenceDispatch;
  cancelDispatch?: (occurrence: Occurrence, dispatch: OccurrenceDispatch, reason: string, description: string) => Promise<{wasCanceled: boolean, error?: string, dispatch?: OccurrenceDispatch}>;
}

const DispatchCard = (props: DispatchCardProps) => {

  const { dealership, statusColor, newStatus, setNewStatus, showCancelDialog, setShowCancelDialog, route } = useDispatch(props);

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
                  {props.occurrenceDispatch.occurrenceType ?? "Socorro mecânico"}
                </span>
                <span className="text-color-dark text-size-14">{(props.occurrenceDispatch.createdAt ?? new Date()).toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" })}</span>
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
              <span className="text-color-dark text-size-14">{props.occurrenceDispatch.payer}</span>
            </div>

            <div className="flex items-center justify-center px-[10px] gap-2 h-[48px] bg-[#F9FDFD] border-2 border-[#CEF0F3] rounded">
              <span className="rioglyph rioglyph-workshop bg-[#FFFFFF] p-2 border rounded"></span>
              <span className="font-semibold ml-2">{dealership?.name}</span>
            </div>

            <div className="flex items-center justify-center px-[10px] gap-2 h-[48px] bg-[#F9FDFD] border-2 border-[#CEF0F3] rounded">
              <span className="rioglyph rioglyph-pin bg-[#FFFFFF] p-2 border rounded"></span>
              <span className="font-semibold ml-2">{[dealership?.city, dealership?.state].filter(Boolean).join(', ')}</span>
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
                  <span className="font-semibold">Modelo:</span> {props.occurrence?.vehicleModel}
                </span>
                <span className="text-size-14 text-color-dark">
                  <span className="font-semibold">Placa:</span> {props.occurrence?.vehicleLicensePlate}
                </span>
              </div>
              <span className="text-size-14 text-color-dark">
                <span className="font-semibold">Chassi:</span> {props.occurrence?.vehicleChassis}
              </span>
            </div>

            <div className="flex flex-col ml-8">
              <span className="text-size-14 font-semibold text-color-dark">
                Localização do veículo
              </span>
              <span className="text-size-14">{route?.destination}</span>
            </div>

            <div className="flex flex-col ml-8">
              <span className="text-size-14 font-semibold text-color-dark">
                Mecânico
              </span>
              <span className="text-size-14">-</span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            {props.exibirParecer && (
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

      <CancelDispatchDialog
        open={showCancelDialog}
        onClose={() => setShowCancelDialog(false)}
        occurrence={props.occurrence}
        occurrenceDispatch={props.occurrenceDispatch}
        cancelDispatch={props.cancelDispatch}
        updateStatus={setNewStatus}
      />
    </>
  );
};

export default DispatchCard;
