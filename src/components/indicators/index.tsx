import RepairIndicators from "./components/repairIndicators";
import useIndicators from "../../hooks/useIndicators";
import VerticalBarChart from "./components/verticalBarChart";
import GroupTable from "./components/table";
import { formatMilisecondsInDaysHoursMinutes } from "../../utils/dateUtils";

import "./styles.scss";
import { SimpleTooltip } from "@rio-cloud/rio-uikit";

interface IIIndicatorProps {
  setChassisList: (chassisList: string[]) => void;
  persona: "TOWER" | "MANAGER" | "CONSULTANT" | "PARTNERSHIP";
}

const Indicators = ({ persona, setChassisList }: IIIndicatorProps) => {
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
    filteredChassisList,
  } = useIndicators(persona, setChassisList);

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
            className="w-[85%] w-responsive fixed bg-white right-0 top-0 h-[100%] p-[20px] "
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
              <div className="overflow-y-scroll h-[100%] pb-[10%] pr-[1%]">
                <div className="flex pt-[15px] gap-6">
                  <div
                    style={{ transform: "rotateX(180deg)" }}
                    className="w-[100%] overflow-x-scroll panel panel-default panel-body py-[5px] min-h-[190px]"
                  >
                    <div className="" style={{ transform: "rotateX(180deg)" }}>
                      <RepairIndicators
                        barChartData={
                          inProgressIndicators
                            .map((el) => {
                              const chassisSet = new Set(filteredChassisList);
                              const filteredCount = el.chassisList.filter(
                                (chassis) => chassisSet.has(chassis)
                              )?.length;
                              return (filteredCount || inProgress) &&
                                el.averageTime > 0
                                ? {
                                    name: el.name,
                                    value:
                                      el.averageTime / (filteredCount || 1),
                                    color:
                                      inProgress && inProgress !== el.name
                                        ? "brand-primary-decent"
                                        : "brand-info",
                                  }
                                : undefined;
                            })
                            .filter(Boolean) as {
                            name: string;
                            value: number;
                            color: string;
                          }[]
                        }
                        formatValue={(value: number) =>
                          formatMilisecondsInDaysHoursMinutes(value * 60 * 1000)
                        }
                        onBarClick={(element) =>
                          filterCharts("inProgress", element.name)
                        }
                      />
                    </div>
                  </div>
                  <div className="flex flex-column justify-between gap-6 w-[15%]">
                    <div className="border rounded flex flex-column items-center justify-center min-h-[85px]">
                      <div className="w-full flex justify-center">
                        <div
                          className="text-color-info text-[25px] m-[0] p-[5px] whitespace-nowrap overflow-hidden"
                          style={{ fontSize: "clamp(12px, 2.5vw, 25px)" }}
                        >
                          {loading ? (
                            "-"
                          ) : (
                            <SimpleTooltip
                              placement="top"
                              content={formatMilisecondsInDaysHoursMinutes(
                                (inProgressTotals?.inProgressAverageTime ?? 0) *
                                  60 *
                                  1000
                              )}
                            >
                              <div
                                className="text-color-info text-[25px] m-[0] p-[5px] whitespace-nowrap overflow-hidden"
                                style={{ fontSize: "clamp(12px, 2.5vw, 25px)" }}
                              >
                                {loading
                                  ? "-"
                                  : formatMilisecondsInDaysHoursMinutes(
                                      (inProgressTotals?.inProgressAverageTime ??
                                        0) *
                                        60 *
                                        1000
                                    )}
                              </div>
                            </SimpleTooltip>
                          )}
                        </div>
                      </div>
                      <div className="w-full flex justify-center">
                        <div
                          className="text-[15px] text-color-darker m-[0]"
                          style={{ fontSize: "clamp(12px, 1.5vw, 15px)" }}
                        >
                          Total em reparo
                        </div>
                      </div>
                    </div>
                    <div className="border rounded flex flex-column items-center justify-center min-h-[85px]">
                      <div className="w-full flex justify-center">
                        <div
                          className="text-color-info text-[25px] m-[0] p-[5px] whitespace-nowrap overflow-hidden"
                          style={{ fontSize: "clamp(12px, 2.5vw, 25px)" }}
                        >
                          {loading ? (
                            "-"
                          ) : (
                            <SimpleTooltip
                              placement="top"
                              content={formatMilisecondsInDaysHoursMinutes(
                                (inProgressTotals?.finishedAverageTime ?? 0) *
                                  60 *
                                  1000
                              )}
                            >
                              <div
                                className="text-color-info text-[25px] m-[0] p-[5px] whitespace-nowrap overflow-hidden"
                                style={{ fontSize: "clamp(12px, 2.5vw, 25px)" }}
                              >
                                {loading
                                  ? "-"
                                  : formatMilisecondsInDaysHoursMinutes(
                                      (inProgressTotals?.finishedAverageTime ??
                                        0) *
                                        60 *
                                        1000
                                    )}
                              </div>
                            </SimpleTooltip>
                          )}
                        </div>
                      </div>
                      <div className="w-full flex justify-center">
                        <div
                          className="text-[15px] text-color-darker m-[0]"
                          style={{ fontSize: "clamp(12px, 1.5vw, 15px)" }}
                        >
                          Total concluído
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-6 vertical-charts">
                  <div className="min-h-[360px] overflow-auto">
                    <div className="flex pt-[25px] gap-6 vertical-charts">
                      <div className="w-[50%] h-[360px] overflow-auto">
                        <VerticalBarChart
                          title="Chamados por cliente"
                          data={
                            customerIndicators
                              .map((item) => {
                                const chassisSet = new Set(filteredChassisList);
                                const filteredCount = item.chassisList?.filter(
                                  (chassis) => chassisSet.has(chassis)
                                )?.length;
                                return filteredCount || customer
                                  ? {
                                      label: item.name,
                                      value:
                                        item.averageTime / (filteredCount || 1),
                                      color:
                                        customer && customer !== item.name
                                          ? "brand-primary-decent"
                                          : "brand-info",
                                    }
                                  : undefined;
                              })
                              .filter(Boolean)
                              .sort((a, b) => (b?.value ?? 0) - (a?.value ?? 0)) as {
                              label: string;
                              value: number;
                              color: string;
                            }[]
                          }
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
                          data={
                            modelIndicators
                              .map((item) => {
                                const chassisSet = new Set(filteredChassisList);
                                const filteredCount = item.chassisList?.filter(
                                  (chassis) => chassisSet.has(chassis)
                                )?.length;
                                return filteredCount || model
                                  ? {
                                      label: item.name,
                                      value:
                                        item.averageTime / (filteredCount || 1),
                                      color:
                                        model && model !== item.name
                                          ? "brand-secondary-decent"
                                          : "brand-secondary",
                                    }
                                  : undefined;
                              })
                              .filter(Boolean)
                              .sort((a, b) => (b?.value ?? 0) - (a?.value ?? 0)) as {
                              label: string;
                              value: number;
                              color: string;
                            }[]
                          }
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
                          data={
                            emissionStandardIndicators
                              .map((item) => {
                                const chassisSet = new Set(filteredChassisList);
                                const filteredCount = item.chassisList?.filter(
                                  (chassis) => chassisSet.has(chassis)
                                )?.length;
                                return filteredCount || emissionStandard
                                  ? {
                                      label: item.name,
                                      value:
                                        item.averageTime / (filteredCount || 1),
                                      color:
                                        emissionStandard &&
                                        emissionStandard !== item.name
                                          ? "brand-primary-decent"
                                          : "brand-primary",
                                    }
                                  : undefined;
                              })
                              .filter(Boolean)
                              .sort((a, b) => (b?.value ?? 0) - (a?.value ?? 0)) as {
                              label: string;
                              value: number;
                              color: string;
                            }[]
                          }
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
                          data={
                            cityIndicators
                              .map((item) => {
                                const chassisSet = new Set(filteredChassisList);
                                const filteredCount = item.chassisList?.filter(
                                  (chassis) => chassisSet.has(chassis)
                                )?.length;
                                return filteredCount || city
                                  ? {
                                      label: item.name,
                                      value:
                                        item.averageTime / (filteredCount || 1),
                                      color:
                                        city && city !== item.name
                                          ? "brand-warning-decent"
                                          : "color-map-marker-geofence",
                                    }
                                  : undefined;
                              })
                              .filter(Boolean)
                              .sort((a, b) => (b?.value ?? 0) - (a?.value ?? 0)) as {
                              label: string;
                              value: number;
                              color: string;
                            }[]
                          }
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
                          data={
                            stateIndicators
                              .map((item) => {
                                const chassisSet = new Set(filteredChassisList);
                                const filteredCount = item.chassisList?.filter(
                                  (chassis) => chassisSet.has(chassis)
                                )?.length;
                                return filteredCount || state
                                  ? {
                                      label: item.name,
                                      value:
                                        item.averageTime / (filteredCount || 1),
                                      color:
                                        state && state !== item.name
                                          ? "brand-danger-decent"
                                          : "color-warmup-salmon",
                                    }
                                  : undefined;
                              })
                              .filter(Boolean)
                              .sort((a, b) => (b?.value ?? 0) - (a?.value ?? 0)) as {
                              label: string;
                              value: number;
                              color: string;
                            }[]
                          }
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
              <div className="overflow-y-scroll h-[100%] pb-[10%] pr-[1%]">
                <div className="flex pt-[15px] gap-6">
                  <div
                    style={{ transform: "rotateX(180deg)" }}
                    className="w-[100%] overflow-x-scroll panel panel-default panel-body py-[5px] min-h-[190px]"
                  >
                    <div className="" style={{ transform: "rotateX(180deg)" }}>
                      <RepairIndicators
                        barChartData={
                          inProgressIndicators
                            .map((el) => {
                              const chassisSet = new Set(filteredChassisList);
                              const filteredCount = el.chassisList.filter(
                                (chassis) => chassisSet.has(chassis)
                              )?.length;
                              return (filteredCount || inProgress) && el.qtd > 0
                                ? {
                                    name: el.name,
                                    value: filteredCount || el.qtd,
                                    color:
                                      inProgress && inProgress !== el.name
                                        ? "brand-primary-decent"
                                        : "brand-info",
                                  }
                                : undefined;
                            })
                            .filter(Boolean) as {
                            name: string;
                            value: number;
                            color: string;
                          }[]
                        }
                        onBarClick={(element) =>
                          filterCharts("inProgress", element.name)
                        }
                      />
                    </div>
                  </div>
                  <div className="flex flex-column justify-between gap-6 w-[15%]">
                    <div className="border rounded flex flex-column items-center justify-center min-h-[85px]">
                      <p
                        className="text-color-info text-[30px] m-[0] p-[5px] whitespace-nowrap overflow-hidden"
                        style={{ fontSize: "clamp(12px, 3vw, 30px)" }}
                      >
                        {loading ? "-" : inProgressTotals?.inProgressQtd}
                      </p>
                      <p className="text-[15px] text-color-darker m-[0]">
                        Total em reparo
                      </p>
                    </div>
                    <div className="border rounded flex flex-column items-center justify-center min-h-[85px]">
                      <p
                        className="text-color-info text-[30px] m-[0] p-[5px] whitespace-nowrap overflow-hidden"
                        style={{ fontSize: "clamp(12px, 3vw, 30px)" }}
                      >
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
                      data={
                        customerIndicators
                          .map((item) => {
                            const chassisSet = new Set(filteredChassisList);
                            const filteredCount = item.chassisList?.filter(
                              (chassis) => chassisSet.has(chassis)
                            )?.length;
                            return filteredCount || customer
                              ? {
                                  label: item.name,
                                  value: filteredCount || item.qtd,
                                  color:
                                    customer && customer !== item.name
                                      ? "brand-primary-decent"
                                      : "brand-info",
                                }
                              : undefined;
                          })
                          .filter(Boolean)
                          .sort((a, b) => (b?.value ?? 0) - (a?.value ?? 0)) as {
                          label: string;
                          value: number;
                          color: string;
                        }[]
                      }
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
                      data={
                        modelIndicators
                          .map((item) => {
                            const chassisSet = new Set(filteredChassisList);
                            const filteredCount = item.chassisList?.filter(
                              (chassis) => chassisSet.has(chassis)
                            )?.length;
                            return filteredCount || model
                              ? {
                                  label: item.name,
                                  value: filteredCount || item.qtd,
                                  color:
                                    model && model !== item.name
                                      ? "brand-secondary-decent"
                                      : "brand-secondary",
                                }
                              : undefined;
                          })
                          .filter(Boolean)
                          .sort((a, b) => (b?.value ?? 0) - (a?.value ?? 0)) as {
                          label: string;
                          value: number;
                          color: string;
                        }[]
                      }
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
                      data={
                        emissionStandardIndicators
                          .map((item) => {
                            const chassisSet = new Set(filteredChassisList);
                            const filteredCount = item.chassisList?.filter(
                              (chassis) => chassisSet.has(chassis)
                            )?.length;
                            return filteredCount || emissionStandard
                              ? {
                                  label: item.name,
                                  value: filteredCount || item.qtd,
                                  color:
                                    emissionStandard &&
                                    emissionStandard !== item.name
                                      ? "brand-primary-decent"
                                      : "brand-primary",
                                }
                              : undefined;
                          })
                          .filter(Boolean)
                          .sort((a, b) => (b?.value ?? 0) - (a?.value ?? 0)) as {
                          label: string;
                          value: number;
                          color: string;
                        }[]
                      }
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
                      data={
                        cityIndicators
                          .map((item) => {
                            const chassisSet = new Set(filteredChassisList);
                            const filteredCount = item.chassisList?.filter(
                              (chassis) => chassisSet.has(chassis)
                            )?.length;
                            return filteredCount || city
                              ? {
                                  label: item.name,
                                  value: filteredCount || item.qtd,
                                  color:
                                    city && city !== item.name
                                      ? "brand-warning-decent"
                                      : "color-map-marker-geofence",
                                }
                              : undefined;
                          })
                          .filter(Boolean)
                          .sort((a, b) => (b?.value ?? 0) - (a?.value ?? 0)) as {
                          label: string;
                          value: number;
                          color: string;
                        }[]
                      }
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
                      data={
                        stateIndicators
                          .map((item) => {
                            const chassisSet = new Set(filteredChassisList);
                            const filteredCount = item.chassisList?.filter(
                              (chassis) => chassisSet.has(chassis)
                            )?.length;
                            return filteredCount || state
                              ? {
                                  label: item.name,
                                  value: filteredCount || item.qtd,
                                  color:
                                    state && state !== item.name
                                      ? "brand-danger-decent"
                                      : "color-warmup-salmon",
                                }
                              : undefined;
                          })
                          .filter(Boolean)
                          .sort((a, b) => (b?.value ?? 0) - (a?.value ?? 0)) as {
                          label: string;
                          value: number;
                          color: string;
                        }[]
                      }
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
