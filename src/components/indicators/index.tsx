import RepairIndicators from "./components/repairIndicators";
import useIndicators from "../../hooks/useIndicators";
import VerticalBarChart from "./components/verticalBarChart";
import GroupTable from "./components/table";

import "./styles.scss";
import { formatMilisecondsInDaysHoursMinutes } from "../../utils/dateUtils";

interface IIIndicatorProps {
  persona: "TOWER" | "MANAGER" | "CONSULTANT" | "PARTNERSHIP";
}

const Indicators = ({ persona }: IIIndicatorProps) => {
  const {
    loading,
    showIndicators,
    setShowIndicators,

    inProgressIndicators,
    inProgressTotals,

    selectedMetric,
    setSelectedMetric,

    inProgress,
    customer,
    model,
    emissionStandard,
    city,
    state,
    customerIndicators,
    modelIndicators,
    emissionStandardIndicators,
    stateIndicators,
    cityIndicators,
    groupIndicators,

    filterCharts,
  } = useIndicators(persona);

  return (
    <div>
      <div className="chart">
        <img
          className="w-[22px] h-[22px] cursor-pointer"
          src="/assets/images/chart.svg"
          alt=""
          onClick={() => setShowIndicators(!showIndicators)}
        />
      </div>

      {showIndicators && (
        <>
          <div
            className="bg-calendar-sidebar"
            onClick={() => setShowIndicators(!showIndicators)}
          />
          <div
            className="w-[80%] w-responsive fixed bg-white right-0 top-0 h-[100%] p-[20px] "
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
                      selectedMetric === "average"
                        ? "btn-primary"
                        : "btn-default"
                    }`}
                    onClick={() => setSelectedMetric("average")}
                  >
                    Média de tempo
                  </button>
                  <button
                    className={`btn rounded-tl-none rounded-bl-none w-[125px] ${
                      selectedMetric === "quantity"
                        ? "btn-primary"
                        : "btn-default"
                    }`}
                    onClick={() => setSelectedMetric("quantity")}
                  >
                    Quantidade
                  </button>
                </div>
              </div>
            </div>

            {selectedMetric === "average" && (
              <div className="overflow-y-scroll h-[100%] pb-[10%]">
                <div className="flex pt-[15px] gap-6">
                  <div className="w-[100%] overflow-x-scroll panel panel-default panel-body py-[0] min-h-[190px]">
                    <RepairIndicators
                      barChartData={inProgressIndicators.map((el) => ({
                        name: el.name,
                        value: el.averageTime,
                        color:
                          inProgress && inProgress !== el.name
                            ? "brand-primary-decent"
                            : "brand-info",
                      }))}
                      formatValue={(value: number) =>
                        formatMilisecondsInDaysHoursMinutes(value * 60 * 1000)
                      }
                      onBarClick={(element) =>
                        filterCharts("inProgress", element.name)
                      }
                    />
                  </div>
                  <div className="flex flex-column justify-between gap-6 w-[15%]">
                    <div className="border rounded flex flex-column items-center justify-center min-h-[85px]">
                      <p className="text-color-info text-[25px] m-[0] p-[5px]">
                        {loading
                          ? "-"
                          : formatMilisecondsInDaysHoursMinutes(
                              (inProgressTotals?.inProgressAverageTime ?? 0) *
                                60 *
                                1000
                            )}
                      </p>
                      <p className="text-[15px] text-color-darker m-[0]">
                        Total em reparo
                      </p>
                    </div>
                    <div className="border rounded flex flex-column items-center justify-center min-h-[85px]">
                      <p className="text-color-info text-[25px] m-[0] p-[5px]">
                        {loading
                          ? "-"
                          : formatMilisecondsInDaysHoursMinutes(
                              (inProgressTotals?.finishedAverageTime ?? 0) *
                                60 *
                                1000
                            )}
                      </p>
                      <p className="text-[15px] text-color-darker m-[0]">
                        Total concluído
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex pt-[25px] gap-6 vertical-charts">
                  <div className="min-h-[360px] overflow-auto">
                    <div className="flex pt-[25px] gap-6 vertical-charts">
                      <div className="w-[50%] h-[360px] overflow-auto">
                        <VerticalBarChart
                          title="Chamados por cliente"
                          data={customerIndicators.map((item) => ({
                            label: item.name,
                            value: item.averageTime,
                            color:
                              customer && customer !== item.name
                                ? "brand-primary-decent"
                                : "brand-info",
                          }))}
                          onBarClick={(element) =>
                            filterCharts("customer", element.label)
                          }
                          formatValue={(value: number) =>
                            formatMilisecondsInDaysHoursMinutes(
                              value * 60 * 1000
                            )
                          }
                          yAxisWidth={120}
                          marginRight={100}
                        />
                      </div>
                      <div className="w-[50%] h-[360px] overflow-auto">
                        <VerticalBarChart
                          title="Chamados por modelo"
                          data={modelIndicators.map((item) => ({
                            label: item.name,
                            value: item.averageTime,
                            color:
                              model && model !== item.name
                                ? "brand-secondary-decent"
                                : "brand-secondary",
                          }))}
                          yAxisWidth={120}
                          marginRight={100}
                          onBarClick={(element) =>
                            filterCharts("model", element.label)
                          }
                          formatValue={(value: number) =>
                            formatMilisecondsInDaysHoursMinutes(
                              value * 60 * 1000
                            )
                          }
                        />
                      </div>
                    </div>

                    <div className="flex pt-[25px] gap-6 vertical-charts">
                      <div className="w-[50%] min-h-[360px] overflow-auto">
                        <GroupTable data={groupIndicators} metric="average" />
                      </div>
                      <div className="w-[50%] min-h-[360px] overflow-auto">
                        <VerticalBarChart
                          title="Chamados por legislação"
                          data={emissionStandardIndicators.map((item) => ({
                            label: item.name,
                            value: item.averageTime,
                            color:
                              emissionStandard && emissionStandard !== item.name
                                ? "brand-primary-decent"
                                : "brand-primary",
                          }))}
                          yAxisWidth={120}
                          marginRight={100}
                          onBarClick={(element) =>
                            filterCharts("emissionStandard", element.label)
                          }
                          formatValue={(value: number) =>
                            formatMilisecondsInDaysHoursMinutes(
                              value * 60 * 1000
                            )
                          }
                        />
                      </div>
                    </div>

                    <div className="flex pt-[25px] gap-6 vertical-charts">
                      <div className="w-[50%] h-[360px] overflow-auto">
                        <VerticalBarChart
                          title="Chamados por cidade"
                          data={cityIndicators.map((item) => ({
                            label: item.name,
                            value: item.averageTime,
                            color:
                              city && city !== item.name
                                ? "brand-warning-decent"
                                : "color-map-marker-geofence",
                          }))}
                          yAxisWidth={120}
                          marginRight={100}
                          onBarClick={(element) =>
                            filterCharts("city", element.label)
                          }
                          formatValue={(value: number) =>
                            formatMilisecondsInDaysHoursMinutes(
                              value * 60 * 1000
                            )
                          }
                        />
                      </div>
                      <div className="w-[50%] h-[360px] overflow-auto">
                        <VerticalBarChart
                          title="Chamados por estado"
                          data={stateIndicators.map((item) => ({
                            label: item.name,
                            value: item.averageTime,
                            color:
                              state && state !== item.name
                                ? "brand-danger-decent"
                                : "color-warmup-salmon",
                          }))}
                          yAxisWidth={80}
                          marginRight={100}
                          onBarClick={(element) =>
                            filterCharts("state", element.label)
                          }
                          formatValue={(value: number) =>
                            formatMilisecondsInDaysHoursMinutes(
                              value * 60 * 1000
                            )
                          }
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {selectedMetric === "quantity" && (
              <div className="overflow-y-scroll h-[100%] pb-[10%]">
                <div className="flex pt-[15px] gap-6">
                  <div className="w-[100%] overflow-x-scroll panel panel-default panel-body py-[0] min-h-[190px]">
                    <RepairIndicators
                      barChartData={inProgressIndicators.map((el) => ({
                        name: el.name,
                        value: el.qtd,
                        color:
                          inProgress && inProgress !== el.name
                            ? "brand-primary-decent"
                            : "brand-info",
                      }))}
                      onBarClick={(element) =>
                        filterCharts("inProgress", element.name)
                      }
                    />
                  </div>
                  <div className="flex flex-column justify-between gap-6 w-[15%]">
                    <div className="border rounded flex flex-column items-center justify-center min-h-[85px]">
                      <p className="text-color-info text-[30px] m-[0] p-[5px]">
                        {loading ? "-" : inProgressTotals?.inProgressQtd}
                      </p>
                      <p className="text-[15px] text-color-darker m-[0]">
                        Total em reparo
                      </p>
                    </div>
                    <div className="border rounded flex flex-column items-center justify-center min-h-[85px]">
                      <p className="text-color-info text-[30px] m-[0] p-[5px]">
                        {loading ? "-" : inProgressTotals?.finishedQtd}
                      </p>
                      <p className="text-[15px] text-color-darker m-[0]">
                        Total concluído
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex pt-[25px] gap-6 vertical-charts">
                  <div className="w-[50%] h-[360px] overflow-auto">
                    <VerticalBarChart
                      title="Chamados por cliente"
                      data={customerIndicators.map((item) => ({
                        label: item.name,
                        value: item.qtd,
                        color:
                          customer && customer !== item.name
                            ? "brand-primary-decent"
                            : "brand-info",
                      }))}
                      onBarClick={(element) =>
                        filterCharts("customer", element.label)
                      }
                      yAxisWidth={120}
                      marginRight={100}
                    />
                  </div>
                  <div className="w-[50%] h-[360px] overflow-auto">
                    <VerticalBarChart
                      title="Chamados por modelo"
                      data={modelIndicators.map((item) => ({
                        label: item.name,
                        value: item.qtd,
                        color:
                          model && model !== item.name
                            ? "brand-secondary-decent"
                            : "brand-secondary",
                      }))}
                      yAxisWidth={120}
                      marginRight={100}
                      onBarClick={(element) =>
                        filterCharts("model", element.label)
                      }
                    />
                  </div>
                </div>

                <div className="flex pt-[25px] gap-6 vertical-charts">
                  <div className="w-[50%] min-h-[360px] overflow-auto">
                    <GroupTable data={groupIndicators} metric="quantity" />
                  </div>
                  <div className="w-[50%] min-h-[360px] overflow-auto">
                    <VerticalBarChart
                      title="Chamados por legislação"
                      data={emissionStandardIndicators.map((item) => ({
                        label: item.name,
                        value: item.qtd,
                        color:
                          emissionStandard && emissionStandard !== item.name
                            ? "brand-primary-decent"
                            : "brand-primary",
                      }))}
                      yAxisWidth={120}
                      marginRight={100}
                      onBarClick={(element) =>
                        filterCharts("emissionStandard", element.label)
                      }
                    />
                  </div>
                </div>

                <div className="flex pt-[25px] gap-6 vertical-charts">
                  <div className="w-[50%] h-[360px] overflow-auto">
                    <VerticalBarChart
                      title="Chamados por cidade"
                      data={cityIndicators.map((item) => ({
                        label: item.name,
                        value: item.qtd,
                        color:
                          city && city !== item.name
                            ? "brand-warning-decent"
                            : "color-map-marker-geofence",
                      }))}
                      yAxisWidth={120}
                      marginRight={100}
                      onBarClick={(element) =>
                        filterCharts("city", element.label)
                      }
                    />
                  </div>
                  <div className="w-[50%] h-[360px] overflow-auto">
                    <VerticalBarChart
                      title="Chamados por estado"
                      data={stateIndicators.map((item) => ({
                        label: item.name,
                        value: item.qtd,
                        color:
                          state && state !== item.name
                            ? "brand-danger-decent"
                            : "color-warmup-salmon",
                      }))}
                      yAxisWidth={80}
                      marginRight={100}
                      onBarClick={(element) =>
                        filterCharts("state", element.label)
                      }
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default Indicators;
