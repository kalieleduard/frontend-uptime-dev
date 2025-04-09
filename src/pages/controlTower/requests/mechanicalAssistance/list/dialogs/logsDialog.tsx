import { Dialog } from "@rio-cloud/rio-uikit";
import { useState } from "react";
import { ActivationHistoricLog, MechanicalAssistance } from "../../../../../../models/mechanicalAssistance";

interface ILogsDialogProps {
  showDialog: boolean;
  handleClose: () => void;
  mechanicalAssistance: MechanicalAssistance;
  history: ActivationHistoricLog[];
}

const LogsDialog = (props: ILogsDialogProps) => {
  return (
    <Dialog show={props.showDialog} onClose={props.handleClose} showCloseButton>
      <Dialog.Title title={"Histórico da solicitação"} />
      <Dialog.Body>
        <div className="history-assistance">
          <section>
            <div className="flex flex-col">
              <span className="text-medium">Guinho</span>
              <span className="text-medium">
                {props.mechanicalAssistance.createdAt?.toLocaleDateString('pt-Br',{
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })} | {props.mechanicalAssistance.activation?.expectedStartDate
                    ? `${props.mechanicalAssistance.activation?.expectedStartDate?.toLocaleTimeString(
                        "pt-BR",
                        { hour: "2-digit", minute: "2-digit" }
                      )} - ${props.mechanicalAssistance.activation?.expectedEndDate?.toLocaleTimeString(
                        "pt-BR",
                        { hour: "2-digit", minute: "2-digit" }
                      )}`
                    : `${props.mechanicalAssistance.createdAt?.toLocaleTimeString(
                        "pt-BR",
                        { hour: "2-digit", minute: "2-digit" }
                      )} - ${new Date(
                        (props.mechanicalAssistance.createdAt?.getTime() ?? 0) +
                          4 * 60 * 60 * 1000
                      )?.toLocaleTimeString("pt-BR", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}`} | {props.mechanicalAssistance.activation?.dealership?.name}
              </span>
            </div>
            <div className="flex flex-col padding-top-20 padding-bottom-20 border-b">
              <span className="text-medium">
                {props.mechanicalAssistance.asset?.name || props.mechanicalAssistance.asset?.model} | Placa: {props.mechanicalAssistance.asset?.licensePlate}
              </span>
              <span className="text-normal">Chassi - {props.mechanicalAssistance.asset?.chassis}</span>
            </div>
          </section>
          <section className="padding-top-20 vertical-divider">
            {
              (props.history ?? [])
                .map((log: ActivationHistoricLog) => {
                  return (
                    <div className="flex items-center justify-between padding-left-15 padding-bottom-40">
                      <span className={`w-1/12 text-size-18 bg-lighter rounded-circle width-30 height-30 flex items-center justify-center rioglyph ${log.done ? 'rioglyph-ok' : 'rioglyph-time-alt'}`}></span>
                      <div className="w-4/12 flex flex-col padding-left-10 border-r">
                        <span>{log.log}</span>
                        <span>{log.expectedDate?.toLocaleDateString('pt-Br')} - {log.expectedStart?.toLocaleDateString('pt-Br', { hour: '2-digit', minute: '2-digit' })} - {log.expectedEnd?.toLocaleDateString('pt-Br', { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                      <div className="w-4/12 flex flex-col padding-left-10 border-r">
                        <span>Data:</span>
                        <span>{log.date?.toLocaleDateString('pt-Br')} - {log.date?.toLocaleDateString('pt-Br', { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                      <span className="w-3/12 text-medium padding-left-10">
                        {log.responsible}
                      </span>
                    </div>
                  )
                })
            }
          </section>
        </div>
      </Dialog.Body>
      <Dialog.Footer style={{ border: 0 }}>
        <div className="flex items-center justify-between padding-bottom-10">
          <p
              style={{ margin: "0 auto" }}
            className="text-medium text-size-18 cursor-pointer text-color-primary"
            onClick={props.handleClose}
          >
            Voltar
          </p>
          <div className="flex gap-6"></div>
        </div>
      </Dialog.Footer>
    </Dialog>
  );
};

export default LogsDialog;
