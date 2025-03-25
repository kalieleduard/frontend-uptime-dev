import { Dialog, OverlayTrigger, Popover, Switch } from "@rio-cloud/rio-uikit";
import { useState } from "react";

interface IStepDialogProps {
  open: boolean;
  onClose: () => void;
}

interface IStep {
  step: string;
  date?: Date;
  responsible: string;
  done: boolean;
}

const StepDialog = (props: IStepDialogProps) => {

  const [menuIndex, setMenuIndex] = useState<number>(-1);
  const [addStepIndex, setAddStepIndex] = useState<number>(-1);
  const [addStepPosition, setAddStepPosition] = useState<string>('');
  const [newStep, setNewStep] = useState<string>('');

  const [mockSteps, setMockSteps] = useState<IStep[]>([
    {
      step: 'Mecânico atribuído',
      date: new Date(),
      responsible: 'Maggi',
      done: true
    },
    {
      step: 'Notificar cliente',
      date: new Date(),
      responsible: 'Torre de controle',
      done: true
    },
    {
      step: 'Em deslocamento',
      date: new Date(),
      responsible: 'Torre de controle',
      done: true
    },
    {
      step: 'Chegada no local',
      responsible: '-',
      done: false
    }
  ]);

  const addStepComponent = (index: number, position: string) => {
    if (addStepIndex === index && addStepPosition === position) {
      return <div className="display-flex justify-content-between">
        <input
          type="text"
          placeholder="Novo deslocamento"
          className="form-control px-4 py-2 border border-gray-300 rounded-md text-gray-700"
          value={newStep}
          onChange={(e) => setNewStep(e.target.value)}
        />

        <button
          type="button" className="btn btn-danger btn-link w-[150px]"
          onClick={() => [setAddStepIndex(-1), setAddStepPosition(''), setNewStep('')]}
        >
          <span className="text-bold">Cancelar</span>
        </button>

        <button
          type="button" className="btn btn-primary btn-link w-[200px]"
          onClick={() => {
            const newSteps = [...mockSteps];
            if (position === 'before') {
              newSteps.splice(index, 0, {
                step: newStep,
                responsible: 'Torre de controle',
                done: false
              });
            } else {
              newSteps.splice(index + 1, 0, {
                step: newStep,
                responsible: 'Torre de controle',
                done: false
              });
            }
            setMockSteps(newSteps);
            setAddStepIndex(-1);
            setAddStepPosition('');
            setNewStep('');
          }}
        >
          <span className="text-bold mr-4">Confirmar etapa</span>
          <span className="rioglyph rioglyph-ok" aria-hidden="true"></span>
        </button>
      </div>
    }
    return null;
  }

  return (
    <Dialog
      show={props.open}
      title="Etapas do acionamento"
      bsSize="md"
      onClose={props.onClose}
      body={
        <div>
          <div className="text-gray-700 mb-8">
            <p>Socorro mecânico</p>
            <p>10 de Outubro de 2024 &nbsp; | &nbsp; 08:00 - 12:00 &nbsp; | &nbsp; Maggi</p>
          </div>

          <div className="text-gray-700 mb-4">
            <p className="font-semibold">Meteor VW29.530 2024 &nbsp; | &nbsp; Placa: LSN4I49</p>
            <p className="text-gray-500">Chassi - 953G68241LR021010</p>
          </div>

          <div className="space-y-6">
            {
              mockSteps.map((step: IStep, index: number) => (
                <>
                  {addStepComponent(index, 'before')}
                  <div className="border rounded-lg p-3" key={index}>
                    <div className="inline-flex items-center text-gray-500 w-full">
                      {
                        step.done ?
                          <span className="rioglyph rioglyph-ok-sign rioglyph-filled text-color-primary text-size-h3 mr-2" /> :
                          <span className="rioglyph rioglyph-time-alt rioglyph-filled text-color-lighter text-size-h3 mr-2" />
                      }

                      <div className="font-medium w-[200px]">{step.step}</div>

                      <div className="border-x px-6 w-[150px]">
                        <div>Data:</div>
                        <div className="text-size-12">
                          {
                            step.date ?
                              `${step.date.toLocaleDateString('pt-BR')} - ${step.date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}` :
                              '--/--/--- - --:--'
                          }
                        </div>
                      </div>

                      <div className="pl-4 text-size-h6 w-[200px]">{step.responsible}</div>

                      <div className="ml-auto">
                        <OverlayTrigger
                          show={menuIndex === index}
                          trigger="click"
                          onToggle={() => setMenuIndex(index)}
                          key="menu-left"
                          placement="left"
                          overlay={
                            <Popover id={`popover-positioned-left`} className="popover-over-popover">
                              <div
                                className="flex items-center cursor-pointer my-4"
                                onClick={() => {
                                  setAddStepIndex(index);
                                  setAddStepPosition('before');
                                  setMenuIndex(-1);
                                }}
                              >
                                <span className="text-color-darkest rioglyph rioglyph-arrow-up text-size-20 mr-4"></span>
                                <span className="text-color-darkest text-size-14 font-semibold">
                                  Inserir nova etapa acima
                                </span>
                              </div>

                              <div
                                className="flex items-center cursor-pointer my-4"
                                onClick={() => {
                                  setAddStepIndex(index);
                                  setAddStepPosition('after');
                                  setMenuIndex(-1);
                                }}
                              >
                                <span className="text-color-darkest rioglyph rioglyph-arrow-down text-size-20 mr-4"></span>
                                <span className="text-color-darkest text-size-14 font-semibold">
                                  Inserir nova etapa abaixo
                                </span>
                              </div>

                              <div
                                className="flex items-center cursor-pointer my-4"
                                onClick={() => {
                                  const newSteps = [...mockSteps];
                                  newSteps.splice(index, 1);
                                  setMockSteps(newSteps);
                                  setMenuIndex(-1);
                                }}
                              >
                                <span className="text-color-darkest rioglyph rioglyph-trash text-size-20 mr-4"></span>
                                <span className="text-color-darkest text-size-14 font-semibold">
                                  Excluir etapa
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

                    <div className="mt-4">
                      <Switch
                        disabled={step.done}
                        onChange={() => {
                          const newSteps = [...mockSteps];
                          newSteps[index] = {
                            ...newSteps[index],
                            done: !newSteps[index].done,
                            date: new Date(),
                            responsible: 'Torre de controle'
                          }
                          setMockSteps(newSteps);
                        }}
                        checked={step.done}
                        labelPosition='right'
                      >
                        <span className="font-semibold">Etapa realizada</span>
                      </Switch>
                    </div>
                  </div>
                  {addStepComponent(index, 'after')}
                </>
              ))
            }
          </div>
        </div>
      }
    />
  );
};

export default StepDialog;