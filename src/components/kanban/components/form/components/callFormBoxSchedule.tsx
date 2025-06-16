import React from "react";
import "./CallFormBoxSchedule.scss";

interface CallFormBoxScheduleProps {
    mechanic?: string | null;
    boxDateStart?: string | Date | null;
    boxDateEnd?: string | Date | null;
    repairBox?: string | null;
    dealership?: string | null;
    onScheduleBox?: () => void;
}

function formatDateRange(
    start?: string | Date | null,
    end?: string | Date | null
): string {
    if (!start) return "-";
    const d1 = new Date(start);
    const pad = (n: number) => n.toString().padStart(2, "0");
    const data1 = `${pad(d1.getDate())}/${pad(d1.getMonth() + 1)}/${d1.getFullYear()}`;
    const hora1 = `${pad(d1.getHours())}h${pad(d1.getMinutes())}`;
    if (!end) return `${data1} - ${hora1}`;
    const d2 = new Date(end);
    const data2 = `${pad(d2.getDate())}/${pad(d2.getMonth() + 1)}/${d2.getFullYear()}`;
    const hora2 = `${pad(d2.getHours())}h${pad(d2.getMinutes())}`;
    return `${data1} - ${hora1} até ${data2} - ${hora2}`;
}

const CallFormBoxSchedule: React.FC<CallFormBoxScheduleProps> = ({
                                                                     mechanic,
                                                                     boxDateStart,
                                                                     boxDateEnd,
                                                                     repairBox,
                                                                     dealership,
                                                                     onScheduleBox,
                                                                 }) => {
    return (
        <section className="cfb-box">
            {/* Header */}
            <div className="cfb-box__header">


                <span className="cfb-box__title">Box de reparo</span>
            </div>
            {/* Card de informações */}
            <div className="cfb-box__card">
                <div className="cfb-box__grid">
                    {/* Coluna 1: Ícone vertical (ocupa 2 linhas) */}
                    <div
                        className="cfb-box__grid-icon"
                        role="button"
                        tabIndex={0}
                        aria-label="Ação do ícone de ferramenta"
                        onClick={() => {}}
                    >
                        <i className="rioglyph rioglyph-clipboard cfb-box__grid-bigicon" />
                    </div>

                    {/* Coluna 2: Consultor mecânico */}
                    <div className="cfb-box__grid-cell">
                        <span className="cfb-box__label">Consultor mecânico</span>
                        <span className="cfb-box__value">{mechanic || "-"}</span>
                    </div>

                    {/* Coluna 3: Data de atualização */}
                    <div className="cfb-box__grid-cell">
                        <span className="cfb-box__label">Data de atualização</span>
                        <span className="cfb-box__value">{formatDateRange(boxDateStart, boxDateEnd)}</span>
                    </div>

                    {/* Coluna 4: Box de reparo (merge 2 linhas, label com borda) */}
                    <div className="cfb-box__merge-cell">
                        <div
                            className="cfb-box__tag"
                            role="button"
                            tabIndex={0}
                            aria-label="Ação do card de box de reparo"
                            onClick={() => {}}
                        >
                            <div className="cfb-box__tag-icon">
                                <i className="rioglyph rioglyph-time-alt" />
                            </div>
                                <div className="cfb-box__tag-content">
                                <span className="cfb-box__tag-value">{repairBox || "-"}</span>
                            </div>
                        </div>

                    </div>

                    {/* Coluna 5: Concessionária (merge 2 linhas, label com borda) */}
                    <div className="cfb-box__merge-cell">
                        <div
                            className="cfb-box__tag"
                            role="button"
                            tabIndex={0}
                            aria-label="Ação do card de concessionária"
                            onClick={() => {}}
                        >
                            <div className="cfb-box__tag-icon">
                                <i className="rioglyph rioglyph-workshop" />
                            </div>
                                <div className="cfb-box__tag-content">
                                <span className="cfb-box__tag-value">{dealership || "-"}</span>
                            </div>
                        </div>

                    </div>

                    {/* Coluna 6: Botão (merge 2 linhas, alinhado ao final) */}
                    <div className="cfb-box__grid-action">
                        <button
                            type="button"
                            className="cfb-box__button"
                            onClick={onScheduleBox}
                            aria-label="Agendar box de reparo"
                        >
                            Agendar Box
                        </button>
                    </div>
                </div>
            </div>
        </section>

    );
};

export default CallFormBoxSchedule;
