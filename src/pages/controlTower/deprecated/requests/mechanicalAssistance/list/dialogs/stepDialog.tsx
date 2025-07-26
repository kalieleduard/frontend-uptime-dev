import { Dialog, OverlayTrigger, Popover, Switch } from "@rio-cloud/rio-uikit";
import { ActivationStep, MechanicalAssistance } from "../../../../../../../models/mechanicalAssistance";
import useMechanicalAssistanceStep from "../../../../../../../hooks/useMechanicalAssistanceStep";

interface IStepDialogProps {
  open: boolean;
  onClose: () => void;
  assistance?: MechanicalAssistance | null;
}

const StepDialog = (props: IStepDialogProps) => {

  const {
    menuIndex, setMenuIndex, 
    steps, addStepIndex, addStepPosition, newStep, setNewStep, newStepLoading,
    addStepBefore, addStepAfter,
    deleteStep, markStepStatus,
    handleCancelAddStep, handleAddStep,
  } = useMechanicalAssistanceStep(props.assistance, props.open);

  const addStepComponent = (index: number, position: string) => {
    if (addStepIndex === index && addStepPosition === position) {
        return <div className="display-flex justify-content-between">
            <input
                type="text"
                placeholder="Nova etapa"
                className="form-control px-4 py-2 border border-gray-300 rounded-md text-gray-700"
                value={newStep}
                onChange={(e) => setNewStep(e.target.value)}
                disabled={newStepLoading}
            />

            <button
                type="button" className="btn btn-danger btn-link w-[150px]" disabled={newStepLoading}
                onClick={() => handleCancelAddStep()}
            >
                <span className="text-bold">Cancelar</span>
            </button>

            <button
                type="button" className={`btn btn-primary btn-link w-[200px] ${newStepLoading ? 'btn-loading' : ''}`} disabled={newStepLoading}
                onClick={() => handleAddStep(position, index)}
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
            <p>
              {props.assistance?.createdAt?.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}
              &nbsp; | &nbsp;
              {props.assistance?.activation?.expectedStartDate
                ? `${props.assistance?.activation?.expectedStartDate?.toLocaleTimeString(
                  "pt-BR",
                  { hour: "2-digit", minute: "2-digit" }
                )} - ${props.assistance?.activation?.expectedEndDate?.toLocaleTimeString(
                  "pt-BR",
                  { hour: "2-digit", minute: "2-digit" }
                )}`
                : `${props.assistance?.createdAt?.toLocaleTimeString(
                  "pt-BR",
                  { hour: "2-digit", minute: "2-digit" }
                )} - ${new Date(
                  (props.assistance?.createdAt?.getTime() ?? 0) +
                  4 * 60 * 60 * 1000
                )?.toLocaleTimeString("pt-BR", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}`}
              &nbsp; | &nbsp;
              {props.assistance?.activation?.dealership?.name}
            </p>
          </div>

          <div className="text-gray-700 mb-4">
            <p className="font-semibold">{props.assistance?.asset?.name || props.assistance?.asset?.model} &nbsp; | &nbsp; Placa: {props.assistance?.asset?.licensePlate}</p>
            <p className="text-gray-500">Chassi - {props.assistance?.asset?.chassis}</p>
          </div>

          <div className="space-y-6">
            {addStepComponent(-1, 'after')}
            {
              steps.map((step: ActivationStep, index: number) => (
                <>
                  {addStepComponent(index, 'before')}
                  <div className="border rounded-lg p-3" key={index}>
                    <div className="inline-flex items-center text-gray-500 w-full">
                      {
                        step.done ?
                          <span className="rioglyph rioglyph-ok-sign rioglyph-filled text-color-primary text-size-h3 mr-2" /> :
                          <span className="rioglyph rioglyph-time-alt rioglyph-filled text-color-lighter text-size-h3 mr-2" />
                      }

                      <div className="font-medium w-[200px]">{step.step}
                        <br />
                        {!step.isDefault ? 
                          <div className="text-color-primary text-size-12">Etapa personalizada</div> : null
                        }
                      </div>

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
                          onToggle={(show) => setMenuIndex(show ? index : -1)}
                          key="menu-left"
                          placement="left"
                          overlay={
                            <Popover id={`popover-positioned-left`} className="popover-over-popover">
                              <div
                                className="flex items-center cursor-pointer my-4"
                                onClick={() => addStepBefore(index)}
                              >
                                <span className="text-color-darkest rioglyph rioglyph-arrow-up text-size-20 mr-4"></span>
                                <span className="text-color-darkest text-size-14 font-semibold">
                                  Inserir nova etapa acima
                                </span>
                              </div>

                              <div
                                className="flex items-center cursor-pointer my-4"
                                onClick={() => addStepAfter(index)}
                              >
                                <span className="text-color-darkest rioglyph rioglyph-arrow-down text-size-20 mr-4"></span>
                                <span className="text-color-darkest text-size-14 font-semibold">
                                  Inserir nova etapa abaixo
                                </span>
                              </div>

                              {step.isDefault ? null : <div
                                className="flex items-center cursor-pointer my-4"
                                onClick={() => deleteStep(index)}
                              >
                                <span className="text-color-darkest rioglyph rioglyph-trash text-size-20 mr-4"></span>
                                <span className="text-color-darkest text-size-14 font-semibold">
                                  Excluir etapa
                                </span>

                              </div>}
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
                        onChange={() => markStepStatus(index)}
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

            {steps.length === 0 && !addStepPosition ? <>
              <hr />
              <div className="text-center">
                <button
                  type="button"
                  className="btn bg-highlight-darker padding-7"
                  onClick={() => addStepAfter(-1)}
                >
                  <span className="text-capitalize padding-right-5">
                    Nova etapa
                  </span>
                  <span className="rioglyph rioglyph-plus-sign" aria-hidden="true" />
                </button>
              </div>
            </> : null}
          </div>
        </div>
      }
    />
  );
};

export default StepDialog;