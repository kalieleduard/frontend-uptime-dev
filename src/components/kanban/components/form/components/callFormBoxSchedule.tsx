import React from "react";
import { isMobile } from "@rio-cloud/rio-uikit/utils/deviceUtils";

interface CallFormBoxScheduleProps {
    mechanic?: string | null;
    boxDateStart?: string | Date | null;
    boxDateEnd?: string | Date | null;
    repairBox?: string | null;
    dealership?: string | null;
    onScheduleBox?: () => void;
}

// Mesma função, só para garantir o padrão do projeto
function formatDateRange(start?: string | Date | null, end?: string | Date | null): string {
    if (!start) return "-";
    const d1 = new Date(start);
    const pad = (n: number) => n.toString().padStart(2, "0");
    const data1 = `${pad(d1.getDate())}/${pad(d1.getMonth() + 1)}/${d1.getFullYear()}`;
    const hora1 = `${pad(d1.getHours())}h${pad(d1.getMinutes())}`;
    if (!end) return `${data1} - ${hora1}`;
    const d2 = new Date(end);
    const data2 = `${pad(d2.getDate())}/${pad(d2.getMonth() + 1)}/${pad(d2.getFullYear())}`;
    const hora2 = `${pad(d2.getHours())}h${pad(d2.getMinutes())}`;
    return `${data1} - ${hora1} até ${data2} - ${hora2}`;
}

const CallFormBoxSchedule: React.FC<CallFormBoxScheduleProps> = ({
                                                                     mechanic,
                                                                     boxDateStart,
                                                                     boxDateEnd,
                                                                     repairBox,
                                                                     dealership,
                                                                     onScheduleBox
                                                                 }) => {
    return (
        <div className="w-full my-6 p-6 pb-0 border rounded">
            <div className="flex items-center gap-2 mb-4">
                <span className="rioglyph rioglyph-wrench text-color-primary text-lg" />
                <h3 className="text-gray-700 font-semibold text-sm m-0">Box de reparo</h3>
            </div>
            <div className={`flex justify-between w-full gap-6 ${isMobile() ? 'flex-wrap' : ''}`}>
                {/* Consultor mecânico */}
                <div className="form-group form-group-lg w-full">
                    <label htmlFor="boxMechanic" className="truncate">
                        <span className="rioglyph rioglyph-user text-color-muted text-base" /> Consultor mecânico
                    </label>
                    <input
                        type="text"
                        className="form-control"
                        id="boxMechanic"
                        placeholder="-"
                        disabled={true}
                        value={mechanic || "-"}
                        maxLength={100}
                    />
                </div>

                {/* Data de atualização */}
                <div className="form-group form-group-lg w-full">
                    <label htmlFor="boxDate" className="truncate">
                        <span className="rioglyph rioglyph-clock text-color-muted text-base" /> Data de atualização
                    </label>
                    <input
                        type="text"
                        className="form-control"
                        id="boxDate"
                        placeholder="-"
                        disabled={true}
                        value={formatDateRange(boxDateStart, boxDateEnd)}
                        maxLength={100}
                    />
                </div>

                {/* Box de reparo */}
                <div className="form-group form-group-lg w-full">
                    <label htmlFor="repairBox" className="truncate">
                        <span className="rioglyph rioglyph-box text-color-muted text-base" /> Box de reparo
                    </label>
                    <input
                        type="text"
                        className="form-control"
                        id="repairBox"
                        placeholder="-"
                        disabled={true}
                        value={repairBox || "-"}
                        maxLength={100}
                    />
                </div>

                {/* Concessionária */}
                <div className="form-group form-group-lg w-full">
                    <label htmlFor="dealership" className="truncate">
                        <span className="rioglyph rioglyph-building text-color-muted text-base" /> Concessionária
                    </label>
                    <input
                        type="text"
                        className="form-control"
                        id="dealership"
                        placeholder="-"
                        disabled={true}
                        value={dealership || "-"}
                        maxLength={100}
                    />
                </div>

                {/* Botão Agendar Box */}
                <div className="form-group form-group-lg flex items-end ml-auto" style={{ minWidth: 160 }}>
                    <button
                        type="button"
                        className="btn btn-primary w-full"
                        style={{ height: 38, fontWeight: 600, fontSize: 15, borderRadius: 8 }}
                        onClick={onScheduleBox}
                    >
                        Agendar Box
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CallFormBoxSchedule;
