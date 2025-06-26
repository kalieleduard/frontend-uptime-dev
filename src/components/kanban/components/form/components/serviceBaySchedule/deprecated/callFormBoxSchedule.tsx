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
  const data1 = `${pad(d1.getDate())}/${pad(
    d1.getMonth() + 1
  )}/${d1.getFullYear()}`;
  const hora1 = `${pad(d1.getHours())}h${pad(d1.getMinutes())}`;
  if (!end) return `${data1} - ${hora1}`;
  const d2 = new Date(end);
  const data2 = `${pad(d2.getDate())}/${pad(
    d2.getMonth() + 1
  )}/${d2.getFullYear()}`;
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
    <section className="flex flex-col w-full gap-6 my-6 p-6 border rounded">
      <span className="text-color-dark">Box de reparo</span>
      <div className="flex items-center justify-between gap-[25px] w-full">
        <div className="flex justify-between w-full gap-[24px] items-center">
          <div className="flex items-center justify-center p-2 border rounded w-[40px] h-[40px]">
            <img
              src="/assets/images/clipboard.svg"
              alt=""
              style={{ width: 18, height: 18 }}
            />
          </div>
          <div className="flex flex-col w-[30%]">
            <span className="text-color-dark font-semibold text-size-14">
              Data de atualização
            </span>
            <span className="text-color-dark text-size-14">
              {formatDateRange(boxDateStart, boxDateEnd)}
            </span>
          </div>
          <div className="flex min-w-[500px] items-center justify-start px-[10px] gap-2 h-[48px] bg-[#F9FDFD] border-2 border-[#CEF0F3] rounded">
            <span className="rioglyph rioglyph-time-alt bg-[#FFFFFF] p-2 border rounded"></span>
            <span className="font-semibold">{repairBox || "-"}</span>
          </div>
          <button
            type="button"
            className="btn btn-lg btn-primary h-[48px] w-[150px] text-size-16"
            onClick={onScheduleBox}
            aria-label="Agendar box de reparo"
          >
            Agendar Box
          </button>
        </div>
      </div>

      {/* <div className="cfb-box__card">
        <div className="cfb-box__grid">
          <div
            className="cfb-box__grid-icon"
            role="presentation"
            tabIndex={-1}
            aria-label="Ícone de ferramenta"
          >
            <i className="rioglyph rioglyph-clipboard cfb-box__grid-bigicon" />
          </div>

          <div className="cfb-box__grid-cell">
            <span className="cfb-box__label">Data de atualização</span>
            <span className="cfb-box__value">
              {formatDateRange(boxDateStart, boxDateEnd)}
            </span>
          </div>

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
      </div> */}
    </section>
  );
};

export default CallFormBoxSchedule;
