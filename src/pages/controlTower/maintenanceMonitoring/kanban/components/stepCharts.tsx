import { useState } from "react";
import BarChart from "@rio-cloud/rio-uikit/BarChart";
import Bar from "@rio-cloud/rio-uikit/Bar";
import LineChart from "@rio-cloud/rio-uikit/LineChart";
import Line from "@rio-cloud/rio-uikit/Line";
import { BigNumbers } from "./bigNumbers";

import { AverageTimeOccurrenceAnalytics, BigNumberOccurrence, QuantityOccurrenceAnalytics } from "../../../../../models/occurrence";
import { OccurrenceStepEnum, OccurrenceStepLabelEnum } from "../../../../../enums/occurrenceStep";
import { formatMilisecondsInDaysHoursMinutes } from "../../../../../utils/dateUtils";

type LineData = {
  date: string;
  Quantidade: number;
};

export const StepCharts = (
  props:
    {
      chartQuantityAnalytics: QuantityOccurrenceAnalytics,
      averageTimeAnalytics: AverageTimeOccurrenceAnalytics,
      bigNumberAnalytics: BigNumberOccurrence
    }
) => {
  const [activeTab, setActiveTab] = useState(OccurrenceStepEnum.CALL);
  const [selectedMetric, setSelectedMetric] = useState<"average" | "quantity">(
    "average"
  );
  const [timePeriod, setTimePeriod] = useState<"daily" | "monthly">("daily");

  const CustomLabel = ({ x, y, width, index }: any) => {
    const label = formatMilisecondsInDaysHoursMinutes((props.averageTimeAnalytics[activeTab][index]?.averageInMinutes ?? 0) * 60000);
    return (
      <text x={x + width / 2} y={y - 6} textAnchor="middle" fill="#a7afbb" fontSize="16px">
        {label}
      </text>
    );
  };

  const getDateRange = (chartDataList: any[]) => {
    const now = new Date();

    if (timePeriod === "daily") {
      const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      const lastDayOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

      const sortedChartDataList = chartDataList.sort((a, b) => a.day.localeCompare(b.day));

      const start = sortedChartDataList[0] && (firstDayOfMonth.getTime() > new Date(sortedChartDataList[0].day).getTime()) ? new Date(sortedChartDataList[0].day) : firstDayOfMonth.toISOString().split('T')[0];
      const end = sortedChartDataList[sortedChartDataList.length - 1] && (lastDayOfMonth.getTime() < new Date(sortedChartDataList[sortedChartDataList.length - 1].day).getTime()) ? new Date(sortedChartDataList[sortedChartDataList.length - 1].day) : lastDayOfMonth.toISOString().split('T')[0];

      const dates = [];
      const startDate = new Date(start);
      const endDate = new Date(end);

      for (let date = startDate; date <= endDate; date.setDate(date.getDate() + 1)) {
        dates.push(date.toISOString().split('T')[0]);
      }

      return dates;
    }

    if (timePeriod === "monthly") {
      const firstDayOfYear = new Date(now.getFullYear(), 0, 1);
      const lastDayOfYear = new Date(now.getFullYear(), 11, 31);

      const sortedChartDataList = chartDataList.sort((a, b) => a.yearMonth.localeCompare(b.yearMonth));

      console.log(sortedChartDataList[sortedChartDataList.length - 1])

      const start = sortedChartDataList[0] && (new Date(`${sortedChartDataList[0].yearMonth}-01`).getTime() < firstDayOfYear.getTime()) ? new Date(`${sortedChartDataList[0].yearMonth}-01`) : firstDayOfYear;
      const end = sortedChartDataList[sortedChartDataList.length - 1] && (lastDayOfYear.getTime() < new Date(`${sortedChartDataList[sortedChartDataList.length - 1].yearMonth}-01`).getTime()) ? new Date(`${sortedChartDataList[sortedChartDataList.length - 1].yearMonth}-01`) : lastDayOfYear;

      const dates = [];
      const startDate = new Date(start);
      const endDate = new Date(end);

      for (let date = startDate; date <= endDate; date.setMonth(date.getMonth() + 1)) {
        dates.push(`${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`);
      }

      return dates;
    }

    return [];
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

        <BigNumbers bigNumberAnalytics={props.bigNumberAnalytics} />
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
                    {props.averageTimeAnalytics[OccurrenceStepEnum[stepEnum]]?.length > 0 ? formatMilisecondsInDaysHoursMinutes(((props.averageTimeAnalytics[OccurrenceStepEnum[stepEnum]]?.reduce((acc, curr) => {
                      return acc + (curr.averageInMinutes ?? 0);
                    }, 0) ?? 0) / props.averageTimeAnalytics[OccurrenceStepEnum[stepEnum]]?.length) * 60000) : '0m'}
                  </div>
                </button>
              ))}
            </div>

            <div className="height-300 overflow-x-auto max-w-full">
              <BarChart
                data={(
                  props.averageTimeAnalytics[activeTab]?.map((item: { name: string, average: string, averageInMinutes: number }) => ({
                    label: item.name,
                    'Média': item.averageInMinutes,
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
                    dataKey="Média"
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
                data={
                  getDateRange(props.chartQuantityAnalytics[timePeriod][activeTab] ?? [])
                    .map((date: string) => ({
                      date,
                      value: props.chartQuantityAnalytics[timePeriod][activeTab]?.find((item: { day?: string, yearMonth?: string, quantity: number }) => item.day === date || item.yearMonth === date)?.quantity ?? 0,
                    }))
                    .map((item: { date: string, value: number }) => {
                      if (timePeriod === "daily") {
                        const [year, month, day] = item.date.split('-');
                        item.date = `${day}-${month}-${year}`;
                      } else if (timePeriod === "monthly") {
                        const [year, month] = item.date.split('-');
                        const monthNames = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
                        item.date = `${monthNames[parseInt(month) - 1]}/${year}`;
                      }
                      return {
                        date: item.date,
                        'Quantidade': item.value,
                      }
                    })
                }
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
                    dataKey="Quantidade"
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
