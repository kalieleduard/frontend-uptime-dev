import { isMobile } from "@rio-cloud/rio-uikit/utils/deviceUtils";
import { OccurrenceStepEnum, OccurrenceStepLabelEnum } from "../../../../../enums/occurrenceStep";
import { Occurrence } from "../../../../../models/occurrence";
import { capitalize } from "../../../../../utils/stringUtils";
import { GenericCard, SkeletonGenericCard } from "./genericCards";
import { SkeletonVehicleCard, VehicleCard } from "./vehicleCards";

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
    const {
        occurrenceList,
        parts,
        dtcModules,
        isValidStep,
        loading,
        save,
        changeStep
    } = props;

    return (
        <div className="bg-white p-[12px] pt-[6px] kanban-cards">
            <div style={{ backgroundColor: "#C7D1D9" }} className="flex">
                {!isMobile() ? <div className="gap-4 kanban-cards__vehicles">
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

                    {loading ?
                        <>
                            {new Array(5).fill(0).map((_, index) => (
                                <SkeletonVehicleCard key={index} index={index} />
                            ))}
                        </>
                        : null}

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
                </div> : null}

                <div className={`bg-white kanban-cards__generics ${isMobile() ? "!pl-0" : ""}`}>
                    <div className="rotate">
                        <div className="rotate-back">
                            <div
                                style={{
                                    backgroundColor: "#C7D1D9",
                                    padding: "8px 8px 0px 8px",
                                    minWidth: isMobile() ? "4800px" : "4480px",
                                }}
                                className="flex"
                            >
                                {['Veículo', ...Object.values(OccurrenceStepLabelEnum)]
                                    .filter(step => !isMobile() ? step !== 'Veículo' : true)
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

                            {loading ?
                                <>
                                    {
                                        new Array(5).fill(0).map((_, index) => (
                                            <div className="flex" style={{ borderBottom: "16px solid #FFFFFF" }}>
                                                {new Array(Object.values(OccurrenceStepEnum).length).fill(0).map((_, index) => (
                                                    <SkeletonGenericCard key={index} index={index} />
                                                ))}
                                            </div>))
                                    }
                                </>
                                : null}

                            {occurrenceList.map((occurrence, index) => {
                                return (
                                    <div className="flex" style={{ borderBottom: "16px solid #FFFFFF" }}>
                                        {isMobile() ? <div
                                            className="kanban-cards__vehicles relative pt-0 pr-[20px] !h-[169px] !pb-[30px]"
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
                                            />
                                        </div> : null}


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