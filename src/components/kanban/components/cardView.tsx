import { isMobile } from "@rio-cloud/rio-uikit/utils/deviceUtils";
import {
  OccurrenceStepEnum,
  OccurrenceStepLabelEnum,
} from "../../../enums/occurrenceStep";
import { Occurrence, OccurrenceDispatch, OccurrenceReview } from "../../../models/occurrence";
import { GenericCard, SkeletonGenericCard } from "./genericCards";
import { SkeletonVehicleCard, VehicleCard } from "./vehicleCards";
import ScrollTopWrapper from "../../../components/ScrollTopWrapper";

interface ICardViewProps {
  occurrenceList: Occurrence[];
  parts: { partNumber: string }[];
  dtcModules: { module: string }[];
  partners?: { id: string, name: string }[];
  isValidStep: (requiredFields: string[], occurrence: Occurrence) => boolean;
  loading: boolean;
  changeStep: (
    service: Occurrence,
    from: OccurrenceStepEnum,
    to: OccurrenceStepEnum
  ) => Promise<Occurrence | null>;
  save: (occurrence: Occurrence) => Promise<boolean>;
  getNotFilledRequiredFields: (requiredFields: string[], occurrence: Occurrence) => string[];
  finishOccurrence: (occurrence: Occurrence) => Promise<boolean>;
  disabledAllFields?: boolean;
  persona: 'MANAGER' | 'TOWER' | 'CONSULTANT' | 'PARTNERSHIP';
  finalized?: boolean;
  review: OccurrenceReview[];
  reviewStep: (occurrenceId: string, step: OccurrenceStepEnum, rate: number, comment?: string) => Promise<void>;
  getReview: (occurrenceId: string) => Promise<void>;
  occurrenceStepAvailable: string[];
  addDispatch?: (occurrence: Occurrence, dispatch: OccurrenceDispatch) => Promise<{wasCreated: boolean, error?: string, dispatch?: OccurrenceDispatch}>;
  cancelDispatch?: (occurrence: Occurrence, dispatch: OccurrenceDispatch, reason: string, description: string) => Promise<{wasCanceled: boolean, error?: string, dispatch?: OccurrenceDispatch}>;
}

const CardView = (props: ICardViewProps) => {
  const {
    occurrenceList,
    parts,
    dtcModules,
    partners,
    isValidStep,
    loading,
    save,
    changeStep,
    getNotFilledRequiredFields,
    finishOccurrence,
    disabledAllFields,
    persona,
    finalized,
    review,
    reviewStep,
    getReview,
    occurrenceStepAvailable,
    addDispatch,
    cancelDispatch,
    } = props;

  return (
    <div className="bg-white p-[12px] pt-[6px] kanban-cards">
      <div className="flex">
        {!isMobile() ? (
          <div className="gap-4 kanban-cards__vehicles">
            <div
              style={{
                backgroundColor: "#C7D1D9",
                padding: "8px 8px 0px 8px",
              }}
              className="width-300"
            >
              <span className="text-size-16 font-semibold flex items-center bg-white uppercase card-title">
                Veículo
              </span>
            </div>

            {loading ? (
              <>
                {new Array(5).fill(0).map((_, index) => (
                  <SkeletonVehicleCard key={index} index={index} />
                ))}
              </>
            ) : null}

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
                disabledAllFields={disabledAllFields}
                persona={persona}
                finalized={finalized}
                occurrenceStepAvailable={occurrenceStepAvailable}
                partners={partners}
                changeStep={changeStep}
                getNotFilledRequiredFields={getNotFilledRequiredFields}
              />
            ))}
          </div>
        ) : null}

        <div className={`bg-white kanban-cards__generics ${isMobile() ? "!pl-0" : ""}`}>
          <ScrollTopWrapper contentWidth={isMobile() ? `${occurrenceStepAvailable.length * 365}px` : `${occurrenceStepAvailable.length * 320}px`} maxHeight="100%">
            <div>
              <div className="flex bg-[#C7D1D9] pl-[8px] pr-[8px] pb-[0px] pt-[8px] mt-[6px]">
                {["Veículo", ...occurrenceStepAvailable.map(step => OccurrenceStepLabelEnum[step as keyof typeof OccurrenceStepLabelEnum])]
                  .filter((step) => (!isMobile() ? step !== "Veículo" : true))
                  .map((step) => (
                    <div
                      className="width-300"
                      style={{ minWidth: "300px", marginRight: "20px" }}
                      key={step}
                    >
                      <div style={{ backgroundColor: "#C7D1D9" }}>
                        <span className="text-size-16 font-semibold flex items-center bg-white uppercase card-title">
                          {step}
                        </span>
                      </div>
                    </div>
                  ))}
              </div>

              {loading ? (
                <>
                  {new Array(5).fill(0).map((_, index) => (
                    <div
                      className="flex"
                      style={{ borderBottom: "16px solid #FFFFFF" }}
                    >
                      {new Array(Object.values(OccurrenceStepEnum).length)
                        .fill(0)
                        .map((_, index) => (
                          <SkeletonGenericCard key={index} index={index} />
                        ))}
                    </div>
                  ))}
                </>
              ) : null}

              {occurrenceList.map((occurrence, index) => {
                return (
                  <div
                    className="flex"
                    style={{ borderBottom: "16px solid #FFFFFF" }}
                  >
                    {isMobile() ? (
                      <div
                        className="kanban-cards__vehicles relative pt-0 pr-[20px] !h-[185px] !pb-[30px]"
                        style={{ backgroundColor: "#C7D1D9" }}
                      >
                        <VehicleCard
                          key={occurrence.id}
                          index={index}
                          occurrence={occurrence}
                          isValidStep={(requiredFields) =>
                            isValidStep(requiredFields, occurrence)
                          }
                          loading={loading}
                          save={() => save(occurrence)}
                          disabledAllFields={disabledAllFields}
                          persona={persona}
                          finalized={finalized}
                          occurrenceStepAvailable={occurrenceStepAvailable}
                          partners={partners}
                          changeStep={changeStep}
                          getNotFilledRequiredFields={getNotFilledRequiredFields}
                        />
                      </div>
                    ) : null}

                    {occurrenceStepAvailable.map((stepKey, index) => {
                      const step = OccurrenceStepEnum[stepKey as keyof typeof OccurrenceStepEnum];
                      const summaryStep = occurrence.steps?.find(
                        (s) => s.step === step
                      );

                      return (
                        <GenericCard
                          key={occurrence.id + index}
                          occurrence={occurrence}
                          summaryStep={summaryStep}
                          step={step}
                          parts={parts}
                          dtcModules={dtcModules}
                          partners={partners}
                          isValidStep={isValidStep}
                          loading={loading}
                          save={(occurrenceUpdated: Occurrence) =>
                            save(occurrenceUpdated)
                          }
                          changeStep={changeStep}
                          getNotFilledRequiredFields={getNotFilledRequiredFields}
                          finishOccurrence={finishOccurrence}
                          disabledAllFields={disabledAllFields}
                          persona={persona}
                          finalized={finalized}
                          review={review}
                          reviewStep={reviewStep}
                          getReview={getReview}
                          occurrenceStepAvailable={occurrenceStepAvailable}
                          addDispatch={addDispatch}
                          cancelDispatch={cancelDispatch}
                        />
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </ScrollTopWrapper>
        </div>
      </div>
    </div>
  );
};

export default CardView;
