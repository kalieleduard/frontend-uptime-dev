import { OccurrenceStepEnum, OccurrenceStepLabelEnum } from "../../../../../enums/occurrenceStep";
import { Occurrence } from "../../../../../models/occurrence";
import { capitalize } from "../../../../../utils/stringUtils";
import { GenericCard } from "./genericCards";
import { VehicleCard } from "./vehicleCards";

interface ICardViewProps {
    occurrenceList: Occurrence[];
    parts: { partNumber: string }[];
    dtcModules: { module: string }[];
    isValidStep: (requiredFields: string[], occurrence: Occurrence) => boolean;
    loading: boolean;
    changeStep: (service: Occurrence, from: OccurrenceStepEnum, to: OccurrenceStepEnum) => Promise<Occurrence | null>;
    save: (occurrence: Occurrence) => Promise<boolean>;
}

const CardView = (props: ICardViewProps) => {
    const { occurrenceList, parts, dtcModules, isValidStep, loading, save, changeStep } = props;

    return (
        <div className="bg-white p-[12px] pt-[6px] kanban-cards">
            <div style={{ backgroundColor: "#C7D1D9" }} className="flex">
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
    );
};

export default CardView;