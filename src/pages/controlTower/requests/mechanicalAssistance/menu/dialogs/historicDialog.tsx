import { Dialog } from "@rio-cloud/rio-uikit";
import { useState } from "react";

interface IHistoricDialogProps {
  open: boolean;
  onClose: () => void;
}

interface IHistoricLog {
  log: string,
  expectedDate: Date,
  expectedStart: Date,
  expectedEnd: Date,
  date: Date,
  responsible: string,
  done: boolean
}

const HistoricDialog = (props: IHistoricDialogProps) => {

  const [mockLogs, setMockLogs] = useState<IHistoricLog[]>([
    {
      log: 'Solicitação enviada',
      expectedDate: new Date(2024, 9, 10),
      expectedStart: new Date(2024, 9, 10, 8, 0),
      expectedEnd: new Date(2024, 9, 10, 12, 0),
      date: new Date(2024, 9, 10, 8, 0),
      responsible: 'Torre de controle',
      done: true
    },
    {
      log: 'Novo horário proposto',
      expectedDate: new Date(2024, 9, 10),
      expectedStart: new Date(2024, 9, 10, 8, 0),
      expectedEnd: new Date(2024, 9, 10, 12, 0),
      date: new Date(2024, 9, 10, 8, 0),
      responsible: 'Maggi',
      done: true
    },
    {
      log: 'Novo horário aceito',
      expectedDate: new Date(2024, 9, 10),
      expectedStart: new Date(2024, 9, 10, 8, 0),
      expectedEnd: new Date(2024, 9, 10, 12, 0),
      date: new Date(2024, 9, 10, 8, 0),
      responsible: 'Torre de controle',
      done: false
    },
  ]);

  return (
    <Dialog
      show={props.open}
      title="Histórico da solicitação"
      bsSize="md"
      onClose={props.onClose}
      body={
        <div className="pb-16">
          <div className="text-gray-700 mb-8">
            <p>Socorro mecânico</p>
            <p>10 de Outubro de 2024 &nbsp; | &nbsp; 08:00 - 12:00 &nbsp; | &nbsp; Maggi</p>
          </div>

          <div className="text-gray-700 mb-4">
            <p className="font-semibold">Meteor VW29.530 2024 &nbsp; | &nbsp; Placa: LSN4I49</p>
            <p className="text-gray-500">Chassi - 953G68241LR021010</p>
          </div>

          <hr />

          <div className="mt-4">
            {
              mockLogs
                .slice().reverse()
                .map((historicLog: IHistoricLog, index: number) => (
                  <>
                    <div className="py-3" key={index}>
                      <div className="inline-flex items-center text-gray-500 w-full">
                        <div>
                          {index !== 0 && <div className="border-r border-dashed border-gray-300 w-[13px] h-[13px]" />}
                          {
                            historicLog.done ?
                              <span className="rioglyph rioglyph-ok-sign rioglyph-filled text-color-primary text-size-h3 mr-8" /> :
                              <span className="rioglyph rioglyph-time-alt rioglyph-filled text-color-lighter text-size-h3 mr-8" />
                          }
                          <div className="border-r border-dashed border-gray-300 w-[13px] h-[15px]" style={{ marginBottom: index === 0 ? '-25px' : '-15px' }} />
                        </div>

                        <div>
                          <div className="font-medium w-[200px]">{historicLog.log}</div>
                          <div>
                            {historicLog.expectedDate.toLocaleDateString('pt-BR')} - {historicLog.expectedStart.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })} às {historicLog.expectedEnd.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                          </div>

                        </div>

                        <div className="border-x px-6 w-[150px]">
                          <div>Data:</div>
                          <div className="text-size-12">
                            {historicLog.date.toLocaleDateString('pt-BR')} - {historicLog.date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                          </div>
                        </div>

                        <div className="pl-4 text-size-h6 w-[200px]">{historicLog.responsible}</div>
                      </div>
                    </div>
                  </>
                ))
            }
          </div>

          {/* <div className="absolute top-72 bottom-10 left-[32px] border-l border-dashed border-gray-300"></div> */}
        </div>
      }
    />
  );
};

export default HistoricDialog;