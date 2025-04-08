import { Dialog } from "@rio-cloud/rio-uikit";
import { useState } from "react";

interface IViewAssistanceLogsProps {
  showDialog: boolean;
  handleClose: () => void;
}

const ViewAssistanceLogs = (props: IViewAssistanceLogsProps) => {
  const [loading, setLoading] = useState(false);

  return (
    <Dialog show={props.showDialog} onClose={props.handleClose} showCloseButton>
      <Dialog.Title title={"Histórico da solicitação"} />
      <Dialog.Body>
        <div className="history-assistance">
          <section>
            <div className="flex flex-col">
              <span className="text-medium">Guinho</span>
              <span className="text-medium">
                10 de Outubro de 2024 | 08:00 - 12:00 | Maggi
              </span>
            </div>
            <div className="flex flex-col padding-top-20 padding-bottom-20 border-b">
              <span className="text-medium">
                Meteor VW29.530 2024 | Placa: LSN4I49
              </span>
              <span className="text-normal">Chassi - 9536G8241LR021010</span>
            </div>
          </section>
          <section className="padding-top-20 vertical-divider">
            <div className="flex items-center justify-between padding-left-15 padding-bottom-40">
              <span className="w-1/12 text-size-18 bg-lighter rounded-circle width-30 height-30 flex items-center justify-center rioglyph rioglyph-time-alt"></span>
              <div className="w-4/12 flex flex-col padding-left-10 border-r">
                <span>Solicitação enviada:</span>
                <span>10/10/2024 - 08:00 - 12:00</span>
              </div>
              <div className="w-4/12 flex flex-col padding-left-10 border-r">
                <span>Data:</span>
                <span>10/10/2024 - 06:43</span>
              </div>
              <span className="w-3/12 text-medium padding-left-10">
                Torre de controle
              </span>
            </div>
            <div className="flex items-center justify-between padding-left-15 padding-bottom-40">
              <span className="w-1/12 text-size-18 bg-lighter rounded-circle width-30 height-30 flex items-center justify-center rioglyph rioglyph-time-alt"></span>
              <div className="w-4/12 flex flex-col padding-left-10 border-r">
                <span>Novo Horário Proposto:</span>
                <span>10/10/2024 - 12:00 - 14:00</span>
              </div>
              <div className="w-4/12 flex flex-col padding-left-10 border-r">
                <span>Data:</span>
                <span>10/10/2024 - 07:16</span>
              </div>
              <span className="w-3/12 text-medium padding-left-10">Maggi</span>
            </div>
            <div className="flex items-center justify-between padding-left-15 padding-bottom-40">
              <span
                style={{ backgroundColor: "#DCFAE6" }}
                className="w-1/12 text-size-16 rounded-circle width-30 height-30 flex items-center justify-center rioglyph rioglyph-ok"
              ></span>
              <div className="w-4/12 flex flex-col padding-left-10 border-r">
                <span>Novo Horário Aceito:</span>
                <span>10/10/2024 - 12:00 - 14:00</span>
              </div>
              <div className="w-4/12 flex flex-col padding-left-10 border-r">
                <span>Data:</span>
                <span>10/10/2024 - 07:16</span>
              </div>
              <span className="w-3/12 text-medium padding-left-10">
                Torre de controle
              </span>
            </div>
            <div className="flex items-center justify-between padding-left-15 padding-bottom-40">
              <span
                style={{ backgroundColor: "#DCFAE6" }}
                className="w-1/12 text-size-16 rounded-circle width-30 height-30 flex items-center justify-center rioglyph rioglyph-ok"
              ></span>
              <div className="w-4/12 flex flex-col padding-left-10 border-r">
                <span>Guincheiro aceitou:</span>
                <span>10/10/2024 - 12:00 - 14:00</span>
              </div>
              <div className="w-4/12 flex flex-col padding-left-10 border-r">
                <span>Data:</span>
                <span>10/10/2024 - 07:16</span>
              </div>
              <span className="w-3/12 text-medium padding-left-10">
                Torre de controle
              </span>
            </div>
          </section>
        </div>
      </Dialog.Body>
      <Dialog.Footer style={{ border: 0 }}>
        <div className="flex items-center justify-between padding-bottom-10">
          {!loading ? (
            <p
              style={{ margin: "0 auto" }}
              className="text-medium text-size-18 cursor-pointer text-color-primary"
              onClick={props.handleClose}
            >
              Voltar
            </p>
          ) : (
            <p></p>
          )}
          <div className="flex gap-6"></div>
        </div>
      </Dialog.Footer>
    </Dialog>
  );
};

export default ViewAssistanceLogs;
