import useOccurrence from "../../../../hooks/useOccurrence";
import { GenericCard } from "./components/genericCards";
import { VehicleCard } from "./components/vehicleCards";
import { StepCharts } from "./components/stepCharts";
import { capitalize } from "../../../../utils/stringUtils";
import { OccurrenceStep } from "../../../../models/occurrence";
import { Occurrence } from "../../../../models/occurrence";
import { OccurrenceStepEnum, OccurrenceStepLabelEnum } from "../../../../enums/occurrenceStep";
import NewOccurrenceButton from "./components/newOccurrenceButton";

import Page from "../../Page";

import "./styles.scss";

export interface IForm {
  occurrence: Occurrence | null;
  step?: OccurrenceStep | null;
  parts?: {partNumber: string}[];
  dtcModules?: {module: string}[];
  isValidStep: (requiredFields: string[]) => boolean;
  loading: boolean;
  save: (occurrence: Occurrence) => Promise<boolean>;
  onClose: () => void;
  disabledAllFields?: boolean;
  setOccurrenceValue: (attr: string, value: any) => void;
  setOccurrenceStepValue: (
    step: OccurrenceStepLabelEnum,
    attr: string,
    value: any
  ) => void;
}

export interface IChildForm {
  parts?: {partNumber: string}[];
  dtcModules?: {module: string}[];
  hiddenFields: string[];
  disabledFields: string[];
  disabledAllFields?: boolean;
  occurrence: Occurrence | null;
  setOccurrenceValue: (attr: string, value: any) => void;
  requiredFields: string[];
  step?: OccurrenceStep | null;
  setOccurrenceStepValue: (
    step: OccurrenceStepLabelEnum,
    attr: string,
    value: any
  ) => void;
}

const KanbanPage = () => {
  const {
    occurrenceList,
    parts,
    dtcModules,
    isValidStep,
    loading,
    create,
    save,
    changeStep,
  } = useOccurrence();

  return (
    <Page>
      <>
        <StepCharts />

        <div className="my-6">
          <NewOccurrenceButton parts={parts} dtcModules={dtcModules} create={create} isValidStep={(requiredFields, newOccurrence) => isValidStep(requiredFields, newOccurrence)} />
        </div>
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
              {occurrenceList.map((occurrence) => (
                <VehicleCard
                  key={occurrence.id}
                  index={occurrenceList.indexOf(occurrence)}
                  occurrence={occurrence}
                  isValidStep={(requiredFields) =>
                    isValidStep(requiredFields, occurrence)
                  }
                  loading={loading}
                  save={() => save(occurrence)}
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
                    {Object.values(OccurrenceStepLabelEnum)
                      .map((step) => (
                        <div
                          className="width-300"
                          style={{ minWidth: "300px", marginRight: "20px" }}
                          key={step}
                        >
                          <div style={{ backgroundColor: "#C7D1D9" }}>
                            <span className="text-size-16 font-semibold flex items-center bg-white uppercase card-title">
                              {capitalize(step ?? '')}
                            </span>
                          </div>
                        </div>
                      ))}
                  </div>
                  {occurrenceList.map((occurrence) => {
                    return (
                      <div
                        className="flex"
                        style={{ borderBottom: "16px solid #FFFFFF" }}
                      >
                        {Object.values(OccurrenceStepEnum)
                          .map((step) => {
                            const summaryStep = occurrence.steps?.find(s => s.step === step);

                            return (
                              <GenericCard
                                key={occurrence.id}
                                occurrence={occurrence}
                                summaryStep={summaryStep}
                                step={step}
                                parts={parts}
                                dtcModules={dtcModules}
                                isValidStep={isValidStep}
                                loading={loading}
                                save={(occurrenceUpdated: Occurrence) => save(occurrenceUpdated)}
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
