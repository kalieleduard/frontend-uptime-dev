import React from "react";
import "./CallFormBoxSchedule.scss";

interface CallFormBoxScheduleProps {
    boxDateStart?: string | Date | null;
    boxDateEnd?: string | Date | null;
    repairBox?: string | null;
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
                                                                     boxDateStart,
                                                                     boxDateEnd,
                                                                     repairBox,
                                                                     onScheduleBox,
                                                                 }) => {
    return (
        <section className="cfb-box">
            <div className="cfb-box__header">
                <span className="cfb-box__title">Box de reparo</span>
            </div>
            <div className="cfb-box__card">
                <div className="cfb-box__grid">
                    {/* Coluna 1: Ícone vertical */}
                    <div
                        className="cfb-box__grid-icon"
                        role="presentation"
                        tabIndex={-1}
                        aria-label="Ícone de ferramenta"
                    >
                        <i className="rioglyph rioglyph-clipboard cfb-box__grid-bigicon" />
                    </div>

                    {/* Coluna 2: Data de atualização */}
                    <div className="cfb-box__grid-cell">
                        <span className="cfb-box__label">Data de atualização</span>
                        <span className="cfb-box__value">{formatDateRange(boxDateStart, boxDateEnd)}</span>
                    </div>

                    {/* Coluna 3: Box de reparo */}
                    <div className="cfb-box__merge-cell">
                        <div
                            className="cfb-box__tag"
                            role="presentation"
                            tabIndex={-1}
                            aria-label="Box de reparo"
                        >
                            <div className="cfb-box__tag-icon">
                                <i className="rioglyph rioglyph-time-alt" />
                            </div>
                            <div className="cfb-box__tag-content">
                                <span className="cfb-box__tag-value">{repairBox || "-"}</span>
                            </div>
                        </div>
                    </div>

                    {/* Coluna 4: Botão Agendar Box */}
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
