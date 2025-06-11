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

    const [localMechanic, setLocalMechanic] = React.useState<string>(
        occurrence?.boxMechanic || ""
    );
    const [localRepairBox, setLocalRepairBox] = React.useState<string>(
        occurrence?.repairBox || ""
    );
    const [localBoxDate, setLocalBoxDate] = React.useState<string>(
        occurrence?.boxDate ? formatForInput(occurrence.boxDate) : ""
    );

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

    const inputClass =
        "form-input w-full rounded-md border border-gray-300 px-3 py-2 text-sm h-[38px]";

    return (
        <>
            {!disabledAllFields && (
                <section
                    aria-label="Agendamento de Box"
                    className="mb-6 p-4 rounded border border-gray-300 bg-white"
                    style={{ maxWidth: "100%" }}
                >
                    {/* Título único "Box de reparo" com ícone */}
                    <div className="flex items-center gap-2 mb-4">
                        <span className="rioglyph rioglyph-wrench text-color-primary text-lg" />
                        <h3 className="text-gray-700 font-semibold text-sm m-0">Box de reparo</h3>
                    </div>

                    <div className="flex items-center gap-6 flex-wrap">
                        {/* Consultor mecânico */}
                        <div className="flex flex-col flex-1 min-w-[200px]">
                            <label
                                htmlFor="boxMechanic"
                                className="text-xs font-medium text-gray-600 mb-1 flex items-center gap-1"
                            >
                                <span className="rioglyph rioglyph-user text-color-muted text-base" />
                                Consultor mecânico
                            </label>
                            <select
                                id="boxMechanic"
                                className={inputClass}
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

                        {/* Data de atualização */}
                        <div className="flex flex-col flex-1 min-w-[200px]">
                            <label
                                htmlFor="boxDate"
                                className="text-xs font-medium text-gray-600 mb-1 flex items-center gap-1"
                            >
                                <span className="rioglyph rioglyph-clock text-color-muted text-base" />
                                Data de atualização
                            </label>
                            <input
                                type="datetime-local"
                                id="boxDate"
                                className={inputClass}
                                value={localBoxDate}
                                onChange={(e) => {
                                    const value = e.target.value;
                                    setLocalBoxDate(value);
                                    const date = value ? new Date(value) : null;
                                    if (date && stepName) {
                                        setOccurrenceStepValue(stepName, "boxDate", date);
                                    }
                                }}
                                disabled={disabledAllFields}
                            />
                        </div>

                        {/* Box de reparo */}
                        <div className="flex flex-col flex-1 min-w-[200px]">
                            <label
                                htmlFor="repairBox"
                                className="text-xs font-medium text-gray-600 mb-1 flex items-center gap-1"
                            >
                                <span className="rioglyph rioglyph-box text-color-muted text-base" />
                                Box de reparo
                            </label>
                            <select
                                id="repairBox"
                                className={inputClass}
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

                        {/* Botão Agendar Box */}
                        <div className="ml-auto">
                            <button
                                type="button"
                                className="btn btn-primary"
                                disabled={disabledAllFields}
                                onClick={handleScheduleBox}
                            >
                                Agendar Box
                            </button>
                        </div>
                    </div>
                </section>
            )}
        </>
    );
};

export default CallFormBoxSchedule;
