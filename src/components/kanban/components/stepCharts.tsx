import { useState, useEffect } from "react";
import BarChart from "@rio-cloud/rio-uikit/BarChart";
import Bar from "@rio-cloud/rio-uikit/Bar";
import LineChart from "@rio-cloud/rio-uikit/LineChart";
import Line from "@rio-cloud/rio-uikit/Line";
import { BigNumbers } from "./bigNumbers";
import { useLocation } from "react-router-dom";
import {
  AverageTimeOccurrenceAnalytics,
  BigNumberOccurrence,
  QuantityOccurrenceAnalytics,
} from "../../../models/occurrence";
import {
  OccurrenceStepEnum,
  OccurrenceStepLabelEnum,
} from "../../../enums/occurrenceStep";
import { formatMilisecondsInDaysHoursMinutes } from "../../../utils/dateUtils";
import { OverlayTrigger, Tooltip } from "@rio-cloud/rio-uikit";

type LineData = {
  date: string;
  qtd: number;
};

export const StepCharts = (props: {
  chartQuantityAnalytics: QuantityOccurrenceAnalytics;
  averageTimeAnalytics: AverageTimeOccurrenceAnalytics;
  bigNumberAnalytics: BigNumberOccurrence;
  finalized?: boolean;
  occurrenceStepAvailable: string[];
}) => {
  const [activeTab, setActiveTab] = useState(OccurrenceStepEnum.CALL);
  const [selectedMetric, setSelectedMetric] = useState<"average" | "quantity">(
    "average"
  );
  const [timePeriod, setTimePeriod] = useState<"daily" | "monthly">("daily");
  const [viewportWidth, setViewportWidth] = useState<number>(
    typeof window !== "undefined" ? window.innerWidth : 1200
  );

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const isResponsiveView = viewportWidth <= 1024;
  const chartWidthMultiplier = isResponsiveView ? 80 : 100;
  const defaultChartMinWidth = isResponsiveView ? 400 : 600;
  const dynamicBarSize = isResponsiveView ? 48 : 60;

  // Função para ajustar dados com altura mínima para barras
  const adjustDataWithMinHeight = (data: any[], minHeightPercentage: number = 5) => {
    if (!data || data.length === 0) return data;
    
    const maxValue = Math.max(...data.map(item => item.time));
    const minValue = Math.min(...data.map(item => item.time));
    
    if (maxValue === minValue || (maxValue - minValue) / maxValue < 0.01) {
      if (maxValue <= 1) {
        return data.map((item, index) => ({
          ...item,
          time: 8 + (index * 1),
          originalTime: item.time
        }));
      }
      
      return data.map((item, index) => ({
        ...item,
        time: maxValue * (0.3 + (index * 0.1)),
        originalTime: item.time
      }));
    }
    
    const minHeight = Math.max((maxValue * minHeightPercentage) / 100, 10);
    
    return data.map(item => ({
      ...item,
      time: Math.max(item.time, minHeight),
      originalTime: item.time
    }));
  };

  const CustomLabel = ({ x, y, width, index }: any) => {
    const originalTime = props.averageTimeAnalytics[activeTab][index]?.averageInMinutes ?? 0;
    const label = formatMilisecondsInDaysHoursMinutes(originalTime * 60000);
    return (
      <text
        x={x + width / 2}
        y={y - 6}
        textAnchor="middle"
        fill="#a7afbb"
        fontSize={isResponsiveView ? "12px" : "16px"}
      >
        {label}
      </text>
    );
  };

  const location = useLocation();
  const isHistorico = location.pathname.includes("history");

  const getDateRange = (chartDataList: any[]) => {
    const now = new Date();

    if (timePeriod === "daily") {
      const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      const lastDayOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

      const sortedChartDataList = chartDataList.sort((a, b) =>
        a.day.localeCompare(b.day)
      );

      const start =
        sortedChartDataList[0] &&
        firstDayOfMonth.getTime() >
          new Date(sortedChartDataList[0].day).getTime()
          ? new Date(sortedChartDataList[0].day)
          : firstDayOfMonth.toISOString().split("T")[0];
      const end =
        sortedChartDataList[sortedChartDataList.length - 1] &&
        lastDayOfMonth.getTime() <
          new Date(
            sortedChartDataList[sortedChartDataList.length - 1].day
          ).getTime()
          ? new Date(sortedChartDataList[sortedChartDataList.length - 1].day)
          : lastDayOfMonth.toISOString().split("T")[0];

      const dates = [];
      const startDate = new Date(start);
      const endDate = new Date(end);

      for (
        let date = startDate;
        date <= endDate;
        date.setDate(date.getDate() + 1)
      ) {
        dates.push(date.toISOString().split("T")[0]);
      }

      return dates;
    }

    if (timePeriod === "monthly") {
      const firstDayOfYear = new Date(now.getFullYear(), 0, 1);
      const lastDayOfYear = new Date(now.getFullYear(), 11, 31);

      const sortedChartDataList = chartDataList.sort((a, b) =>
        a.yearMonth.localeCompare(b.yearMonth)
      );

      const start =
        sortedChartDataList[0] &&
        new Date(`${sortedChartDataList[0].yearMonth}-01`).getTime() <
          firstDayOfYear.getTime()
          ? new Date(`${sortedChartDataList[0].yearMonth}-01`)
          : firstDayOfYear;
      const end =
        sortedChartDataList[sortedChartDataList.length - 1] &&
        lastDayOfYear.getTime() <
          new Date(
            `${
              sortedChartDataList[sortedChartDataList.length - 1].yearMonth
            }-01`
          ).getTime()
          ? new Date(
              `${
                sortedChartDataList[sortedChartDataList.length - 1].yearMonth
              }-01`
            )
          : lastDayOfYear;

      const dates = [];
      const startDate = new Date(start);
      const endDate = new Date(end);

      for (
        let date = startDate;
        date <= endDate;
        date.setMonth(date.getMonth() + 1)
      ) {
        dates.push(
          `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
            2,
            "0"
          )}`
        );
      }

      return dates;
    }

    return [];
  };

  const [showAverageTimeChart, setShowAverageTimeChart] = useState(true);
  const [showQuantityChart, setShowQuantityChart] = useState(true);

  const contentWithTooltip = (content: any) => {
    return (
      <OverlayTrigger
        placement={"top"}
        overlay={
          <Tooltip id="tooltip" allowOnTouch>
            <div className="flex flex-col padding-10">{content}</div>
          </Tooltip>
        }
      >
        <div className="truncate">{content}</div>
      </OverlayTrigger>
    );
  };

  const CustomTick = ({ x, y, payload }: any) => {
    const label = payload.value;
    const truncated = label;

    return (
      <g transform={`translate(${x},${y})`}>
        <foreignObject x={-30} y={0} width={60} height={20}>
          {contentWithTooltip(truncated)}
        </foreignObject>
      </g>
    );
  };

  return (
    <>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#E8EDF3] rounded">
        <div className="flex flex-col md:flex-row md:flex-wrap overflow-visible gap-6 w-full md:flex-1">
          <div className="justify-content-center flex items-center flex-shrink-0">
            <button
              className={`btn rounded-tr-none rounded-br-none w-1/2 ${
                selectedMetric === "average" ? "btn-primary" : "btn-default"
              }`}
              onClick={() => setSelectedMetric("average")}
            >
              <span className="px-4">Média de tempo</span>
            </button>
            <button
              className={`btn rounded-tl-none rounded-bl-none w-1/2 ${
                selectedMetric === "quantity" ? "btn-primary" : "btn-default"
              }`}
              onClick={() => setSelectedMetric("quantity")}
            >
              Quantidade
            </button>
          </div>

          {selectedMetric === "quantity" && (
            <div>
              <button
                className={`btn rounded-tr-none rounded-br-none w-1/2 ${
                  timePeriod === "monthly" ? "btn-primary" : "btn-default"
                }`}
                onClick={() => setTimePeriod("monthly")}
              >
                Mensal
              </button>
              <button
                className={`btn rounded-tl-none rounded-bl-none w-1/2 ${
                  timePeriod === "daily" ? "btn-primary" : "btn-default"
                }`}
                onClick={() => setTimePeriod("daily")}
              >
                Diário
              </button>
            </div>
          )}
        </div>

        <BigNumbers
          bigNumberAnalytics={props.bigNumberAnalytics}
          finalized={props.finalized}
        />
      </div>

      <div className="bg-white shadow rounded text-sm p-4  ">
        {selectedMetric === "average" && (
          <>
            <span className="flex w-full justify-between text-size-16 font-semibold p-8">
              <div>Tempo médio por etapa de reparo</div>
              <div
                className="cursor-pointer"
                onClick={() => setShowAverageTimeChart(!showAverageTimeChart)}
              >
                <span
                  className={`rioglyph rioglyph-chevron-${
                    showAverageTimeChart ? "up" : "down"
                  }`}
                />
              </div>
            </span>

            {showAverageTimeChart && (
              <div className="flex items-center overflow-x-auto flex-nowrap pb-2 mb-4 -mx-4 px-4 snap-x snap-mandatory gap-3">
                {props.occurrenceStepAvailable.map((stepEnum) => {
                  const stepKey =
                    OccurrenceStepEnum[
                    stepEnum as keyof typeof OccurrenceStepEnum
                    ];
                  const isActive = activeTab === stepKey;
                  return (
                    <div
                      key={stepEnum}
                      onClick={() => setActiveTab(stepKey)}
                      className={`flex flex-col justify-center border-b-2 border-t-2 text-left transition bg-gray-100 h-[65px] px-4 flex-none min-w-[150px] sm:flex-1 sm:min-w-0 cursor-pointer ${isActive
                        ? "bg-white text-color-primary font-semibold border-b-4 border-b-[#30B4C0]"
                        : "hover:bg-gray-100 text-color-gray"
                        } ${stepEnum !==
                          props.occurrenceStepAvailable[
                          props.occurrenceStepAvailable.length - 1
                          ]
                          ? "border-r-[1px]"
                          : ""
                        } snap-start`}
                    >
                      <div className="text-size-12 line-clamp-2 h-[25px]">
                        {
                          OccurrenceStepLabelEnum[
                          stepEnum as keyof typeof OccurrenceStepLabelEnum
                          ]
                        }
                      </div>
                      <div className="font-semibold text-size-16 truncate mt-2">
                        {props.averageTimeAnalytics[stepKey]?.length > 0
                          ? contentWithTooltip(
                            formatMilisecondsInDaysHoursMinutes(
                              ((props.averageTimeAnalytics[stepKey]?.reduce(
                                (acc, curr) => {
                                  return acc + (curr.averageInMinutes ?? 0);
                                },
                                0
                              ) ?? 0) /
                                props.averageTimeAnalytics[stepKey]?.length) *
                                60000
                            )
                          )
                          : '0m'}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {showAverageTimeChart && (
              <div className="w-full h-full overflow-x-auto px-8 py-4">
                <div
                  style={{
                    minWidth: "100%",
                    width: `${
                      chartWidthMultiplier *
                      (props.averageTimeAnalytics[activeTab]?.length || 0)
                    }px`,
                    height: isResponsiveView ? '150px' : '185px',
                  }}
                  className="pb-2"
                >
                  <BarChart
                    data={adjustDataWithMinHeight(
                      props.averageTimeAnalytics[activeTab]?.map(
                        (item: {
                          name: string;
                          average: string;
                          averageInMinutes: number;
                        }) => ({
                          label: item.name,
                          time: item.averageInMinutes,
                        })
                      ) ?? []
                    )}
                    dataKey="label"
                    xAxisOptions={{
                      dataKey: "label",
                      tick: <CustomTick />,
                    }}
                    tooltip={false}
                    showYAxis={false}
                    margin={{ bottom: 10, top: 31 }}
                    style={{
                      color: "#a7afbb",
                      fontSize: 14,
                      textAlign: "center",
                    }}
                    width={Math.max(
                      (props.averageTimeAnalytics[activeTab]?.length || 0) *
                      chartWidthMultiplier,
                      defaultChartMinWidth
                    )}
                    bars={[
                      <Bar
                        key="bar"
                        isAnimationActive={false}
                        dataKey={(e: any) => e.time}
                        radius={[3, 3, 0, 0]}
                        label={<CustomLabel />}
                        barSize={dynamicBarSize}
                        color={isHistorico ? "gray" : "color-highlight"}
                      />,
                    ]}
                  />
                </div>
              </div>
            )}
          </>
        )}

        {selectedMetric === "quantity" && (
          <>
            <span className="flex w-full justify-between text-size-16 font-semibold p-8">
              <div>
                Quantidade por etapa de reparo -{" "}
                {timePeriod === "daily" ? "Diário" : "Mensal"}
              </div>
              <div
                className="cursor-pointer"
                onClick={() => setShowQuantityChart(!showQuantityChart)}
              >
                <span
                  className={`rioglyph rioglyph-chevron-${
                    showQuantityChart ? "up" : "down"
                  }`}
                />
              </div>
            </span>

            {showQuantityChart && (
              <div className="flex items-center overflow-x-auto flex-nowrap pb-2 mb-4 -mx-4 px-4 snap-x snap-mandatory gap-3">
                {props.occurrenceStepAvailable.map((stepEnum) => (
                  <div
                    key={stepEnum}
                    onClick={() =>
                      setActiveTab(
                        OccurrenceStepEnum[
                          stepEnum as keyof typeof OccurrenceStepEnum
                        ]
                      )
                    }
                    className={`flex flex-col justify-center border-b-2 border-t-2 text-left transition bg-gray-100 h-[65px] px-4 flex-none min-w-[150px] sm:flex-1 sm:min-w-0 cursor-pointer ${
                      activeTab ===
                      OccurrenceStepEnum[
                        stepEnum as keyof typeof OccurrenceStepEnum
                      ]
                      ? "bg-white text-color-primary font-bold border-b-4 border-b-[#30B4C0]"
                      : "hover:bg-gray-100 text-color-gray"
                    } ${
                      stepEnum !==
                      props.occurrenceStepAvailable[
                        props.occurrenceStepAvailable.length - 1
                      ]
                        ? "border-r-[1px]"
                        : ""
                      } snap-start`}
                  >
                    <div className="text-size-12 line-clamp-2 h-[25px]">
                      {
                        OccurrenceStepLabelEnum[
                          stepEnum as keyof typeof OccurrenceStepLabelEnum
                        ]
                      }
                    </div>
                    <div className="font-semibold text-size-16 truncate mt-2">
                      {contentWithTooltip(
                        props.chartQuantityAnalytics[timePeriod][
                          OccurrenceStepEnum[
                            stepEnum as keyof typeof OccurrenceStepEnum
                          ]
                        ]?.reduce((acc, curr) => acc + curr.quantity, 0) ?? 0
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {showQuantityChart && (
              <div className="w-full px-4 sm:px-20 py-4 overflow-x-auto">
                <div
                  style={{
                    width: isResponsiveView
                      ? `${Math.max(
                        (props.chartQuantityAnalytics[timePeriod][activeTab]
                          ?.length || 0) * (isResponsiveView ? 160 : 130),
                        500
                      )}px`
                      : '100%',
                    height: 250,
                  }}
                >
                  <LineChart
                    className="w-full h-full"
                    data={getDateRange(
                      props.chartQuantityAnalytics[timePeriod][activeTab] ?? []
                    )
                      .map((date: string) => ({
                        date,
                        value:
                          props.chartQuantityAnalytics[timePeriod][
                            activeTab
                          ]?.find(
                            (item: {
                              day?: string;
                              yearMonth?: string;
                              quantity: number;
                            }) => item.day === date || item.yearMonth === date
                          )?.quantity ?? 0,
                      }))
                      .map((item: { date: string; value: number }) => {
                        if (timePeriod === "daily") {
                          const [year, month, day] = item.date.split('-');
                          item.date = `${day}-${month}-${year}`;
                        } else if (timePeriod === "monthly") {
                          const [year, month] = item.date.split("-");
                          const monthNames = [
                            "Jan",
                            "Fev",
                            "Mar",
                            "Abr",
                            "Mai",
                            "Jun",
                            "Jul",
                            "Ago",
                            "Set",
                            "Out",
                            "Nov",
                            "Dez",
                          ];
                          item.date = `${monthNames[parseInt(month) - 1]
                            }/${year}`;
                        }
                        return { date: item.date, qtd: item.value };
                      })}
                    dataKey={(entry: LineData) => entry.date}
                    xAxisOptions={{
                      padding: { left: 30, right: 30 },
                      tick: {
                        angle: -25,
                        textAnchor: isResponsiveView ? 'end' : 'middle',
                        dy: isResponsiveView ? 0 : 3
                      } as any
                    }}
                    showGrid
                    tooltip={false}
                    margin={{ bottom: isResponsiveView ? 35 : 15, top: 25 }}
                    gridOptions={{
                      vertical: false,
                      horizontal: false,
                      strokeDasharray: "0",
                      stroke: "gray-lighter",
                    }}
                    style={{ color: "#a7afbb", fontSize: 14 }}
                    lines={[
                      <Line
                        key="line"
                        dataKey="qtd"
                        type="linear"
                        strokeWidth={2}
                        isAnimationActive={false}
                        label={{
                          offset: 10,
                          position: "top",
                          fill: "#a7afbb",
                          fontSize: 14,
                          formatter: (value: number) =>
                            value > 0 ? `${value}` : "",
                        }}
                        strokeColor={isHistorico ? "gray" : "color-highlight"}
                      />,
                    ]}
                  />
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
};
