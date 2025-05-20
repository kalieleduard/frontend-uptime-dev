import useMechanicalService, {
  mechanicalServiceSteps,
} from "../../../../hooks/useMechanicalService";
import { GenericCard } from "./components/genericCards";
import { VehicleCard } from "./components/vehicleCards";
import { StepCharts } from "./components/stepCharts";
import { capitalize } from "../../../../utils/stringUtils";
import { MechanicalServiceStep } from "../../../../models/mechanicalService";
import { MechanicalService } from "../../../../models/mechanicalService";
import { MechanicalServiceSteps } from "../../../../enums/mechanicalServiceSteps";

import Page from "../../Page";

import "./styles.scss";

export interface IForm {
  mechanicalService: MechanicalService | null;
  step?: MechanicalServiceStep | null;
  setMechanicalServiceValue: (attr: string, value: any) => void;
  setMechanicalServiceStepValue: (
    step: MechanicalServiceSteps,
    attr: string,
    value: any
  ) => void;
  isValidStep: (requiredFields: string[]) => boolean;
  loading: boolean;
  save: () => Promise<boolean>;
  onClose: () => void;
  disabledAllFields?: boolean;
}

export interface IChildForm {
  hiddenFields: string[];
  disabledFields: string[];
  disabledAllFields?: boolean;
  mechanicalService: MechanicalService | null;
  setMechanicalServiceValue: (attr: string, value: any) => void;
  requiredFields: string[];
  step?: MechanicalServiceStep | null;
  setMechanicalServiceStepValue: (
    step: MechanicalServiceSteps,
    attr: string,
    value: any
  ) => void;
}

const KanbanPage = () => {
  const {
    mechanicalServiceList,
    setMechanicalServiceValue,
    setMechanicalServiceStepValue,
    isValidStep,
    loading,
    save,
    changeStep,
  } = useMechanicalService();

  return (
    <Page>
      <>
        <StepCharts />
        <div className="bg-white p-[12px] pt-[6px] kanban-cards">
          <div style={{ backgroundColor: "#C7D1D9" }} className="flex">
            <div className="gap-4 kanban-cards__vehicles">
              <div
                style={{
                  backgroundColor: "#C7D1D9",
                  padding: "8px 8px 0px 8px",
                }}
              >
                <span className="text-size-16 font-semibold flex items-center bg-white uppercase card-title">
                  Veículo
                </span>
              </div>
              {mechanicalServiceList.map((mechanicalService, index) => (
                <VehicleCard
                  key={mechanicalService.id}
                  index={index}
                  mechanicalService={mechanicalService}
                  setMechanicalServiceValue={(attr, value) =>
                    setMechanicalServiceValue(mechanicalService, attr, value)
                  }
                  setMechanicalServiceStepValue={(
                    mechanicalServiceStep,
                    attr,
                    value
                  ) =>
                    setMechanicalServiceStepValue(
                      mechanicalService,
                      mechanicalServiceStep,
                      attr,
                      value
                    )
                  }
                  isValidStep={(requiredFields) =>
                    isValidStep(requiredFields, mechanicalService)
                  }
                  loading={loading}
                  save={() => save(mechanicalService)}
                />
              ))}
            </div>

            <div className="bg-white kanban-cards__generics">
              <div className="rotate">
                <div className="rotate-back">
                  <div
                    style={{
                      backgroundColor: "#C7D1D9",
                      padding: "8px 8px 0px 8px",
                      minWidth: "4480px",
                    }}
                    className="flex"
                  >
                    {mechanicalServiceSteps
                      .filter((step) => step.step !== null)
                      .map((step, index) => (
                        <div
                          className="width-300"
                          style={{ minWidth: "300px", marginRight: "20px" }}
                          key={index}
                        >
                          <div style={{ backgroundColor: "#C7D1D9" }}>
                            <span className="text-size-16 font-semibold flex items-center bg-white uppercase card-title">
                              {capitalize(step.label)}
                            </span>
                          </div>
                        </div>
                      ))}
                  </div>
                  {mechanicalServiceList.map((mechanicalService) => {
                    return (
                      <div
                        className="flex"
                        style={{ borderBottom: "16px solid #FFFFFF" }}
                      >
                        {mechanicalServiceSteps
                          .filter((step) => step.step !== null)
                          .map((step) => {
                            const stepFound = mechanicalService.steps?.find(
                              (s) => s.step === step.step
                            );

                            return (
                              <GenericCard
                                key={mechanicalService.id}
                                mechanicalService={mechanicalService}
                                step={stepFound}
                                setMechanicalServiceValue={(attr, value) =>
                                  setMechanicalServiceValue(
                                    mechanicalService,
                                    attr,
                                    value
                                  )
                                }
                                setMechanicalServiceStepValue={(
                                  mechanicalServiceStep,
                                  attr,
                                  value
                                ) =>
                                  setMechanicalServiceStepValue(
                                    mechanicalService,
                                    mechanicalServiceStep,
                                    attr,
                                    value
                                  )
                                }
                                isValidStep={(requiredFields) =>
                                  isValidStep(requiredFields, mechanicalService)
                                }
                                loading={loading}
                                save={() => save(mechanicalService)}
                                changeStep={changeStep}
                              />
                            );
                          })}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    </Page>
  );
};

export default KanbanPage;
