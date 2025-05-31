import { useState } from "react";
import "./styles.scss";

interface IIIndicatorProps {
  closeSidebar: () => void;
}

const Indicators = ({ closeSidebar }: IIIndicatorProps) => {
  const [selectedMetric, setSelectedMetric] = useState<"average" | "quantity">(
    "average"
  );
  return (
    <>
      <div className="bg-calendar-sidebar" onClick={() => closeSidebar()} />
      <div
        className="w-[70%] fixed bg-white right-0 top-0 h-[100%] p-[20px]"
        style={{ zIndex: "1000" }}
      >
        <div className="flex items-center justify-between">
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
      </div>
    </>
  );
};

export default Indicators;
