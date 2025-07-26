import { Dialog } from "@rio-cloud/rio-uikit";
import { ActivationHistoricLog, MechanicalAssistance } from "../../../../../../../models/mechanicalAssistance";

interface IHistoricDialogProps {
  open: boolean;
  onClose: () => void;
  assistance?: MechanicalAssistance | null;
}

const HistoricDialog = (props: IHistoricDialogProps) => {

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
            <p>
              {props.assistance?.activation?.expectedStartDate?.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })} 
              &nbsp; | &nbsp; 
              {props.assistance?.activation?.expectedStartDate?.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })} - {props.assistance?.activation?.expectedEndDate?.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })} 
              &nbsp; | &nbsp; 
              {props.assistance?.activation?.dealership?.name}
            </p>
          </div>

          <div className="text-gray-700 mb-4">
            <p className="font-semibold">{props.assistance?.asset?.name || props.assistance?.asset?.model} &nbsp; | &nbsp; Placa: {props.assistance?.asset?.licensePlate}</p>
            <p className="text-gray-500">Chassi - {props.assistance?.asset?.chassis}</p>
          </div>

          <hr />

          <div className="mt-4">
            {
              (props.assistance?.activation?.logs ?? [])
                .slice().reverse()
                .map((historicLog: ActivationHistoricLog, index: number) => (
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
        </div>
      }
    />
  );
};

export default HistoricDialog;