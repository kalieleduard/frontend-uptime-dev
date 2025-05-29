import { useState } from "react";
import BarChart from "@rio-cloud/rio-uikit/BarChart";
import Bar from "@rio-cloud/rio-uikit/Bar";
import LineChart from "@rio-cloud/rio-uikit/LineChart";
import Line from "@rio-cloud/rio-uikit/Line";
import { BigNumbers } from "./bigNumbers";

import { AverageTimeOccurrenceAnalytics, QuantityOccurrenceAnalytics } from "../../../../../models/occurrence";
import { OccurrenceStepEnum, OccurrenceStepLabelEnum } from "../../../../../enums/occurrenceStep";

type LineData = {
  date: string;
  value: number;
};

const parseTimeToMinutes = (time: string): number => {
  const dayMatch = time.match(/(\d+)D\.\s*(\d{1,2})h(\d{1,2})/);
  if (dayMatch) {
    const [, d, h, m] = dayMatch;
    return parseInt(d) * 24 * 60 + parseInt(h) * 60 + parseInt(m);
  }

  const match = time.match(/(\d{1,2})h(\d{1,2})/);
  if (match) {
    const [, h, m] = match;
    return parseInt(h) * 60 + parseInt(m);
  }

  return 0;
};

export const StepCharts = (props: { chartQuantityAnalytics: QuantityOccurrenceAnalytics, averageTimeAnalytics: AverageTimeOccurrenceAnalytics }) => {
  const [activeTab, setActiveTab] = useState(OccurrenceStepEnum.CALL);  
  const [selectedMetric, setSelectedMetric] = useState<"average" | "quantity">(
    "average"
  );
  const [timePeriod, setTimePeriod] = useState<"daily" | "monthly">("daily");

  const CustomLabel = ({ x, y, width, index }: any) => {
    const label = props.averageTimeAnalytics[activeTab][index]?.average;
    return (
      <text x={x + width / 2} y={y - 6} textAnchor="middle" fill="#a7afbb" fontSize="16px">
        {label}
      </text>
    );
  };

  return (
    <>
      <div className="flex justify-between items-center gap-4 bg-[#E8EDF3] mb-[40px] rounded">
        <div className="flex overflow-hidden gap-6">
          <div>
            <button
              className={`btn rounded-tr-none rounded-br-none w-[125px] ${selectedMetric === "average" ? "btn-primary" : "btn-default"
                }`}
              onClick={() => setSelectedMetric("average")}
            >
              Média de tempo
            </button>
            <button
              className={`btn rounded-tl-none rounded-bl-none w-[125px] ${selectedMetric === "quantity" ? "btn-primary" : "btn-default"
                }`}
              onClick={() => setSelectedMetric("quantity")}
            >
              Quantidade
            </button>
          </div>

          {selectedMetric === "quantity" && (
            <div>
              <button
                className={`btn rounded-tr-none rounded-br-none w-[100px] ${timePeriod === "monthly" ? "btn-primary" : "btn-default"
                  }`}
                onClick={() => setTimePeriod("monthly")}
              >
                Mensal
              </button>
              <button
                className={`btn rounded-tl-none rounded-bl-none w-[100px] ${timePeriod === "daily" ? "btn-primary" : "btn-default"
                  }`}
                onClick={() => setTimePeriod("daily")}
              >
                Diário
              </button>
            </div>
          )}
        </div>

        <BigNumbers />
      </div>

      <div className="bg-white p-4 shadow rounded text-sm mb-[40px]">
        {selectedMetric === "average" && (
          <>
            <span className="flex w-full text-size-16 font-semibold py-[8px] border-b-2 mb-[16px] border-gray-100">
              Tempo médio por etapa de reparo
            </span>

            <div className="flex items-center justify-between overflow-x-auto pb-2 mb-4">
              {Object.keys(OccurrenceStepEnum).map((stepEnum) => (
                <button
                  key={stepEnum}
                  onClick={() => setActiveTab(OccurrenceStepEnum[stepEnum])}
                  className={`flex flex-col justify-center gap-6 w-full border border-gray-200 text-center transition bg-gray-100 h-[88px] text-size-14 ${activeTab === OccurrenceStepEnum[stepEnum]
                      ? "bg-white text-color-primary"
                      : "hover:bg-gray-100 text-color-gray"
                    }`} 
                >
                  <div>{OccurrenceStepLabelEnum[stepEnum]}</div>
                  <div className="font-semibold text-size-16">
                    {/* {props.averageTimeAnalytics[stepEnum]?.average} */}
                  </div>
                </button>
              ))}
            </div>

            <div className="height-300 overflow-x-auto max-w-full">
              <BarChart
                data={(
                  props.averageTimeAnalytics[activeTab]?.map((item: { name: string, average: string }) => ({
                    label: item.name,
                    // costs: parseTimeToMinutes(item.average),
                    costs: item.average,
                    original: item.average,
                  })) ?? []
                )}
                dataKey="label"
                xAxisOptions={{ dataKey: "label" }}
                showYAxis={false}
                margin={{ bottom: 15 }}
                style={{ color: "#a7afbb", fontSize: 14 }}
                bars={[
                  <Bar
                    key="bar"
                    dataKey="costs"
                    fill="#4F46E5"
                    unit="min"
                    radius={[3, 3, 0, 0]}
                    label={<CustomLabel />}
                  />,
                ]}
              />
            </div>
          </>
        )}

        {selectedMetric === "quantity" && (
          <>
            <span className="flex w-full text-size-16 font-semibold py-[8px] border-b-2 mb-[16px] border-gray-100">
              Quantidade por etapa de reparo -{" "}
              {timePeriod === "daily" ? "Diário" : "Mensal"}
            </span>

            <div className="flex items-center justify-between overflow-x-auto pb-2 mb-4">
              {Object.keys(OccurrenceStepEnum).map((stepEnum) => (
                <button
                  key={stepEnum}
                  onClick={() => setActiveTab(OccurrenceStepEnum[stepEnum])}
                  className={`flex flex-col justify-center gap-6 w-full border border-gray-200 text-center transition bg-gray-100 h-[88px] text-size-14 ${activeTab === OccurrenceStepEnum[stepEnum]
                      ? "bg-white text-color-primary"
                      : "hover:bg-gray-100 text-color-gray"
                    }`}
                >
                  <div>{OccurrenceStepLabelEnum[stepEnum]}</div>
                  <div className="font-semibold text-size-16">
                    {props.chartQuantityAnalytics[timePeriod][OccurrenceStepEnum[stepEnum]]?.reduce((acc, curr) => acc + curr.quantity, 0) ?? 0}
                  </div>
                </button>
              ))}
            </div>

            <div className="height-300 overflow-x-auto max-w-full">
              <LineChart
                data={(props.chartQuantityAnalytics[timePeriod][activeTab]?.map((item: { day?: string, yearMonth?: string, quantity: number }) => {
                  let date = '';
                  if (item.day) {
                    const [year, month, day] = item.day.split('-');
                    date = `${day}-${month}-${year}`;
                  } else if (item.yearMonth) {
                    const [year, month] = item.yearMonth.split('-');
                    const monthNames = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
                    date = `${monthNames[parseInt(month) - 1]}/${year}`;
                  }
                  return {
                    date,
                    value: item.quantity,
                  }
                }) ?? []).sort((a, b) => a.date.localeCompare(b.date))}
                dataKey={(entry: LineData) => entry.date}
                xAxisOptions={{ padding: { left: 30, right: 30 } }}
                showGrid
                gridOptions={{
                  vertical: false,
                  strokeDasharray: "0",
                  stroke: "gray-lighter",
                }}
                style={{ color: "#a7afbb", fontSize: 14 }}
                lines={[
                  <Line
                    key="line"
                    dataKey="value"
                    type="linear"
                    strokeWidth={2}
                  />,
                ]}
              />
            </div>
          </>
        )}
      </div>
    </>
  );
};
