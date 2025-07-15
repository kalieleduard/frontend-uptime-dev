import SimpleTooltip from "@rio-cloud/rio-uikit/SimpleTooltip";
import { CheckupService } from "../../../models/checkup";
import { isOverdueCheckup } from "../../../services/periodicReviewsService";
import { Scheduling } from "../../../models/schedule";
import { isMobile } from "@rio-cloud/rio-uikit/utils/deviceUtils";
import { useState } from "react";

interface ICardProps {
  scheduling: Scheduling;
  isOilChange?: boolean;
  index?: number;
  isSigned?: boolean;
}

const Card = ({ scheduling, isOilChange, index, isSigned }: ICardProps) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className={`border rounded-lg revision-card ${isOpen ? "" : "!h-[45px]"}`}>
      <div className={`flex justify-between items-center mb-2 px-4 border-color-light ${isOpen ? "border-b" : ""}`}>
        <SimpleTooltip
          placement="top"
          textAlignment="left"
          content={scheduling.checkup?.description
            ? scheduling.checkup.description
            : `Revisão ${String(index).padStart(2, "0")}`}
        >
          <p className="p-0 m-0 revision-card__title truncate">
            {scheduling.checkup?.description
              ? scheduling.checkup.description
              : `Revisão ${String(index).padStart(2, "0")}`}
          </p>
        </SimpleTooltip>
        <span className="rioglyph rioglyph-eye-option cursor-pointer" onClick={() => setIsOpen(!isOpen)}></span>
      </div>

      {/* <div className="flex justify-between mb-2 text-lg p-4 border-b border-color-light">
        <span className="text-size-14 text-color-dark">
          {scheduling.checkup.odometer.toLocaleString('pt-Br')} Km
        </span>
        <span className="text-size-14 text-color-dark">{scheduling.checkup.hourmeter} H</span>
      </div> */}

      {isOpen && <>
        <div className={`flex justify-between gap-3 p-4 ${isMobile() ? "flex-wrap" : ""}`}>
          <div className="form-group w-full">
            <label>OS nº:</label>
            <input
              type="text"
              readOnly
              value={scheduling?.os}
              className="form-control mt-1 p-2 border border-gray-300 rounded-md text-gray-700 input-sm"
            />
          </div>
          <div
            className={`form-group w-full ${isOverdueCheckup(scheduling) ? "has-error" : ""}`}
          >
            <label>Data:</label>
            <input
              type="text"
              readOnly
              value={scheduling.date?.toLocaleDateString("pt-BR")}
              className="form-control mt-1 p-2 border border-gray-300 rounded-md text-gray-700 input-sm"
            />
          </div>
        </div>
        <div className="form-group flex flex-wrap justify-between p-4 field-section">
          <label className="block w-full text-size-12 text-color-dark">
            Horímetro:
            <input
              type="text"
              readOnly
              value={scheduling.hourmeter?.toLocaleString("pt-Br")}
              className="form-control mt-1 p-2 border border-gray-300 rounded-md text-gray-700"
            />
          </label>
          <label className="block w-full text-size-12 text-color-dark">
            Km:
            <input
              type="text"
              readOnly
              value={scheduling.odometer?.toLocaleString("pt-Br")}
              className="form-control mt-1 p-2 border border-gray-300 rounded-md text-gray-700"
            />
          </label>
        </div>

        {scheduling.isSigned && (
          <div className="flex justify-between items-center font-semibold text-color-primary text-teal-600 footer-card">
            <span
              className={`w-3/4 text-size-12 ${!isSigned ? "text-color-gray" : ""}`}
            >
              Carimbo Digital{" "}
              <span style={{ display: isSigned ? "block" : "none" }}>
                Marcado
              </span>
            </span>
            <span
              className={`w-1/4 text-size-20 rioglyph rioglyph-ok-circle ${!isSigned ? "text-color-gray" : ""}`}
            />
          </div>
        )}
      </>}
    </div>
  );
};

export default Card;
