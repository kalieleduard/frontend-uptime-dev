import { IInspection } from "../../services/fleetManager/inspectionsService";
import { useState } from "react";
import ScheduleModal from "./schedule-modal";

interface IInspectionProps {
  inspection: IInspection;
  setInspection: () => void;
}

const Inspection = ({ inspection, setInspection }: IInspectionProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="border rounded">
      <div className="padding-left-15 padding-right-15 padding-top-15">
        <span
          className="rioglyph rioglyph-arrow-left margin-right-15 cursor-pointer"
          aria-hidden="true"
          onClick={setInspection}
        ></span>
        <span className="text-size-16">Campanhas de Campo</span>
      </div>

      <hr />

      <div className="padding-15 schedule-fixed-box">
        <div>
          <img
            src={inspection.photoUrl}
            alt="Inspection"
            className="rounded width-100pct height-150"
            style={{ objectFit: "cover" }}
          />

          <div className="padding-top-15 text-bold">Ação de Campo:</div>
          {inspection.fullAction}

          <div className="padding-top-15 text-bold">Modelos:</div>
          {inspection.models}

          <div className="padding-top-15 text-bold">Descrição:</div>
          {inspection.description}

          <div className="margin-top-50 width-100pct">
            <div className="text-center">
              <button type="button" className="btn btn-primary">
                <span className="text-capitalize">Agendar imediatamente</span>
              </button>
            </div>

            <div className="padding-top-15 text-center">
              <button
                type="button"
                className="btn btn-default"
                onClick={() => setIsModalOpen(true)}
              >
                Agendar juntamente com a revisão
              </button>
            </div>
          </div>
        </div>
      </div>

      <ScheduleModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default Inspection;
