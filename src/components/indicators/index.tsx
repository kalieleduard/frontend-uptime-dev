import { useState } from "react";
import "./styles.scss";
import RepairIndicators from "./components/repairIndicators";
import useIndicators from "../../hooks/useIndicators";

interface IIIndicatorProps {
  closeSidebar: () => void;
}

const Indicators = ({ closeSidebar }: IIIndicatorProps) => {
  const [selectedMetric, setSelectedMetric] = useState<"average" | "quantity">(
    "average"
  );

  const { loading, inProgressIndicators } = useIndicators();

  return (
    <>
      <div className="bg-calendar-sidebar" onClick={() => closeSidebar()} />
      <div
        className="w-[60%] fixed bg-white right-0 top-0 h-[100%] p-[20px]"
        style={{ zIndex: "1000" }}
      >
        <div className="flex items-center justify-between border-b pb-[15px] mb-[15px]">
          <p className="text-[#2A3740] text-[20px] font-semibold">
            Indicadores de reparo em andamento
          </p>
          <div className="flex">
            <div>
              <button
                className={`btn rounded-tr-none rounded-br-none w-[125px] ${
                  selectedMetric === "average" ? "btn-primary" : "btn-default"
                }`}
                onClick={() => setSelectedMetric("average")}
              >
                Média de tempo
              </button>
              <button
                className={`btn rounded-tl-none rounded-bl-none w-[125px] ${
                  selectedMetric === "quantity" ? "btn-primary" : "btn-default"
                }`}
                onClick={() => setSelectedMetric("quantity")}
              >
                Quantidade
              </button>
            </div>
          </div>
        </div>

        <div className="flex pt-[15px] gap-6">
          <div className="w-[85%]">
            <RepairIndicators 
              steps={inProgressIndicators?.totalBySteps ?? []}
            />
          </div>
          <div className="flex flex-column justify-between gap-6 w-[15%]">
            <div className="border rounded flex flex-column items-center justify-center h-[80px]">
              <p className="text-color-info text-[30px]">{inProgressIndicators?.totalOfInProgressOccurrence}</p>
              <p className="text-[15px] text-color-darker">Total em reparo</p>
            </div>
            <div className="border rounded flex flex-column items-center justify-center h-[80px]">
              <p className="text-color-info text-[30px]">{inProgressIndicators?.totalOfFinishedOccurrence}</p>
              <p className="text-[15px] text-color-darker">Total concluído</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Indicators;
