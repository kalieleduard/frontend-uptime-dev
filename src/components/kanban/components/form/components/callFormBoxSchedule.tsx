import React from "react";
import { Occurrence, OccurrenceStep } from "../../../../../models/occurrence";
import { OccurrenceStepLabelEnum } from "../../../../../enums/occurrenceStep";

interface CallFormProps {
    occurrence?: Occurrence | null;
    disabledAllFields: boolean;
    step?: OccurrenceStep | null;
    setOccurrenceStepValue: (
        step: OccurrenceStepLabelEnum,
        field: keyof Occurrence,
        value: string | Date
    ) => void;
    save: (occurrence: Occurrence) => Promise<boolean>;

    mechanics: string[];
    repairBoxes: string[];
}

function formatForInput(date: string | Date): string {
    const d = new Date(date);
    const pad = (n: number) => n.toString().padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
        d.getHours()
    )}:${pad(d.getMinutes())}`;
}

const CallFormBoxSchedule: React.FC<CallFormProps> = ({
                                                          occurrence,
                                                          step,
                                                          disabledAllFields,
                                                          setOccurrenceStepValue,
                                                          save,
                                                          mechanics,
                                                          repairBoxes,
                                                      }) => {
    const stepName = step?.name;

    // Local states for immediate UI update
    const [localMechanic, setLocalMechanic] = React.useState<string>(
        occurrence?.boxMechanic || ""
    );
    const [localRepairBox, setLocalRepairBox] = React.useState<string>(
        occurrence?.repairBox || ""
    );
    const [localBoxDate, setLocalBoxDate] = React.useState<string>(
        occurrence?.boxDate ? formatForInput(occurrence.boxDate) : ""
    );

    // Sync local state when occurrence changes
    React.useEffect(() => {
        setLocalMechanic(occurrence?.boxMechanic || "");
        setLocalRepairBox(occurrence?.repairBox || "");
        setLocalBoxDate(occurrence?.boxDate ? formatForInput(occurrence.boxDate) : "");
    }, [occurrence?.boxMechanic, occurrence?.repairBox, occurrence?.boxDate]);

    if (!stepName) return null;

    const handleScheduleBox = async (): Promise<void> => {
        if (!occurrence) return;

        if (!localMechanic) {
            alert("Por favor, selecione um consultor mecânico.");
            return;
        }

        const now = new Date();
        setOccurrenceStepValue(stepName, "boxDate", now);

        const success = await save(occurrence);
        if (success) {
            alert("Box agendado com sucesso!");
        } else {
            alert("Erro ao agendar box. Tente novamente.");
        }
    };

    return (
        <>
            {!disabledAllFields && (
                <section
                    aria-label="Agendamento de Box"
                    className="mb-6 border border-gray-300 rounded p-4"
                    style={{ backgroundColor: "#f8fafc" }}
                >
                    <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-2 mb-4">
                        <span className="rioglyph rioglyph-wrench text-color-primary text-lg" />
                        Agendamento de Box
                    </h3>

                    <div className="flex flex-wrap gap-4 items-center">
                        {/* Consultor mecânico */}
                        <div className="flex items-center gap-2 border border-gray-300 rounded px-4 py-2 min-w-[200px]">
                            <span className="rioglyph rioglyph-user text-color-muted" />
                            <div className="flex flex-col w-full">
                                <label
                                    htmlFor="boxMechanic"
                                    className="text-xs font-medium text-color-muted mb-1"
                                >
                                    Consultor mecânico
                                </label>
                                <select
                                    id="boxMechanic"
                                    className="form-select w-full"
                                    value={localMechanic}
                                    onChange={(e) => {
                                        setLocalMechanic(e.target.value);
                                        setOccurrenceStepValue(stepName, "boxMechanic", e.target.value);
                                    }}
                                    disabled={disabledAllFields}
                                >
                                    <option value="">Selecione...</option>
                                    {mechanics.map((m) => (
                                        <option key={m} value={m}>
                                            {m}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* Data de atualização */}
                        <div className="flex items-center gap-2 border border-gray-300 rounded px-4 py-2 min-w-[200px]">
                            <span className="rioglyph rioglyph-calendar text-color-muted" />
                            <div className="flex flex-col w-full">
                                <label
                                    htmlFor="boxDate"
                                    className="text-xs font-medium text-color-muted mb-1"
                                >
                                    Data de atualização
                                </label>
                                <input
                                    type="datetime-local"
                                    id="boxDate"
                                    className="form-control"
                                    disabled={disabledAllFields}
                                    value={localBoxDate}
                                    onChange={(e) => {
                                        const value = e.target.value;
                                        setLocalBoxDate(value);
                                        const date = value ? new Date(value) : null;
                                        if (date && stepName) {
                                            setOccurrenceStepValue(stepName, "boxDate", date);
                                        }
                                    }}
                                />
                            </div>
                        </div>

                        {/* Box de reparo */}
                        <div className="flex items-center gap-2 border border-gray-300 rounded px-4 py-2 min-w-[200px]">
                            <span className="rioglyph rioglyph-box text-color-muted" />
                            <div className="flex flex-col w-full">
                                <label
                                    htmlFor="repairBox"
                                    className="text-xs font-medium text-color-muted mb-1"
                                >
                                    Box de reparo
                                </label>
                                <select
                                    id="repairBox"
                                    className="form-select w-full"
                                    value={localRepairBox}
                                    onChange={(e) => {
                                        setLocalRepairBox(e.target.value);
                                        setOccurrenceStepValue(stepName, "repairBox", e.target.value);
                                    }}
                                    disabled={disabledAllFields}
                                >
                                    <option value="">Selecione...</option>
                                    {repairBoxes.map((box) => (
                                        <option key={box} value={box}>
                                            {box}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Botão Agendar Box */}
                    <div className="flex justify-end mt-4">
                        <button
                            type="button"
                            className="btn btn-primary"
                            disabled={disabledAllFields}
                            onClick={handleScheduleBox}
                        >
                            Agendar Box
                        </button>
                    </div>
                </section>
            )}
        </>
    );
};

export default CallFormBoxSchedule;
