import React from "react";
import { Occurrence, OccurrenceStep } from "../../../../../models/occurrence";
import {OccurrenceStepLabelEnum} from "../../../../../enums/occurrenceStep";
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
}

const CallFormBoxSchedule: React.FC<CallFormProps> = ({
                                                          occurrence,
                                                          step,
                                                          disabledAllFields,
                                                          setOccurrenceStepValue,
                                                          save,
                                                      }) => {
    const stepName = step?.name;

    if (!stepName) return null;

    const handleScheduleBox = async (): Promise<void> => {
        if (!occurrence) return;

        if (!occurrence.boxMechanic) {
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
                                    value={occurrence?.boxMechanic || ""}
                                    onChange={(e) =>
                                        setOccurrenceStepValue(
                                            stepName,
                                            "boxMechanic",
                                            e.target.value
                                        )
                                    }
                                    disabled={disabledAllFields}
                                >
                                    <option value="">Selecione...</option>
                                    <option value="Consultor 1">Consultor 1</option>
                                    <option value="Consultor 2">Consultor 2</option>
                                    <option value="Consultor 3">Consultor 3</option>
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
                                <div className="text-sm text-gray-700">
                                    {occurrence?.boxDate
                                        ? new Date(occurrence.boxDate).toLocaleString()
                                        : "Não agendado"}
                                </div>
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
                                    value={occurrence?.repairBox || ""}
                                    onChange={(e) =>
                                        setOccurrenceStepValue(stepName, "repairBox", e.target.value)
                                    }
                                    disabled={disabledAllFields}
                                >
                                    <option value="">Selecione...</option>
                                    <option value="Box 1">Box 1</option>
                                    <option value="Box 2">Box 2</option>
                                    <option value="Box 3">Box 3</option>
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
