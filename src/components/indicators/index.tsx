import RepairIndicators from "./components/repairIndicators";
import useIndicators from "../../hooks/useIndicators";
import VerticalBarChart from "./components/verticalBarChart";
import GroupTable from "./components/table";

import "./styles.scss";

interface IIIndicatorProps {
  closeSidebar: () => void;
}

type CustomData = {
  label: string;
  color: string;
  value: number;
};

const callsByLegislation: CustomData[] = [
  { label: "Euro 6", value: 31, color: "brand-primary" },
  { label: "Euro 5", value: 27, color: "brand-primary" },
  { label: "Euro 4", value: 21, color: "brand-primary" },
  { label: "Elétrico", value: 19, color: "brand-primary" },
];

const callsByCity: CustomData[] = [
  { label: "São Paulo (SP)", value: 36, color: "color-map-marker-geofence" },
  {
    label: "Belo Horizonte (MG)",
    value: 32,
    color: "color-map-marker-geofence",
  },
  { label: "Curitiba (PR)", value: 29, color: "color-map-marker-geofence" },
  { label: "Salvador (BA)", value: 25, color: "color-map-marker-geofence" },
  {
    label: "Rio de Janeiro (RJ)",
    value: 23,
    color: "color-map-marker-geofence",
  },
  { label: "Porto Alegre (RS)", value: 21, color: "color-map-marker-geofence" },
  { label: "Campinas (SP)", value: 18, color: "color-map-marker-geofence" },
  { label: "Recife (PE)", value: 15, color: "color-map-marker-geofence" },
  { label: "Goiânia (GO)", value: 12, color: "color-map-marker-geofence" },
];

const callsByState: CustomData[] = [
  { label: "SP", value: 34, color: "color-warmup-salmon" },
  { label: "MG", value: 30, color: "color-warmup-salmon" },
  { label: "PR", value: 27, color: "color-warmup-salmon" },
  { label: "BA", value: 25, color: "color-warmup-salmon" },
  { label: "RJ", value: 22, color: "color-warmup-salmon" },
  { label: "RS", value: 20, color: "color-warmup-salmon" },
  { label: "SC", value: 18, color: "color-warmup-salmon" },
  { label: "GO", value: 16, color: "color-warmup-salmon" },
  { label: "PE", value: 14, color: "color-warmup-salmon" },
];

const Indicators = ({ closeSidebar }: IIIndicatorProps) => {
  const {
    loading,

    inProgressIndicators,
    selectedMetric,
    setSelectedMetric,

    customer,
    model,
    emissionStandard,
    city,
    state,

    setCustomer,
    setModel,
    setEmissionStandard,
    setCity,
    setState,

    customerIndicators,
    modelIndicators,

    disableChart,
  } = useIndicators();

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
          </div>
        </div>

        {selectedMetric === "average" && (
          <div className="overflow-y-scroll h-[100%] pb-[10%]">
            <div className="flex pt-[15px] gap-6">
              <div className="w-[85%]">
                <RepairIndicators
                  steps={inProgressIndicators?.totalBySteps ?? []}
                  loading={loading}
                />
              </div>
              <div className="flex flex-column justify-between gap-6 w-[15%]">
                <div className="border rounded flex flex-column items-center justify-center h-[80px]">
                  <p className="text-color-info text-[30px]">{loading ? '-' : inProgressIndicators?.totalOfInProgressOccurrence}</p>
                  <p className="text-[15px] text-color-darker">Total em reparo</p>
                </div>
                <div className="border rounded flex flex-column items-center justify-center h-[80px]">
                  <p className="text-color-info text-[30px]">{loading ? '-' : inProgressIndicators?.totalOfFinishedOccurrence}</p>
                  <p className="text-[15px] text-color-darker">Total concluído</p>
                </div>
              </div>
            </div>

            <div className="flex pt-[25px] gap-6 vertical-charts">
              <div className="min-h-[360px] overflow-auto">
                <div className="flex pt-[25px] gap-6 vertical-charts">
                  <div className="w-[50%] min-h-[360px] overflow-auto">
                    <VerticalBarChart
                      title="Chamados por cliente"
                      data={customerIndicators
                        .map(item => ({
                          label: item.name,
                          value: item.qtd,
                          color: disableChart("customer") || (customer && customer !== item.name) ? 'brand-primary-decent' : 'brand-info'
                        }))
                      }
                      onBarClick={(element) => {
                        if (!disableChart("customer")) {
                          setCustomer(element.label === customer ? '' : element.label)
                        }
                      }}
                    />
                  </div>
                  <div className="w-[50%] min-h-[360px] overflow-auto">
                    <VerticalBarChart
                      title="Chamados por modelo"
                      data={modelIndicators
                        .map(item => ({
                          label: item.name,
                          value: item.qtd,
                          color: disableChart("model") || (model && model !== item.name) ? 'brand-secondary-decent' : 'brand-secondary'
                        }))
                      }
                      yAxisWidth={150}
                      marginRight={-60}
                      onBarClick={(element) => {
                        if (!disableChart("model")) {
                          setModel(element.label === model ? '' : element.label)
                        }
                      }}
                    />
                  </div>
                </div>

                <div className="flex pt-[25px] gap-6 vertical-charts">
                  <div className="w-[50%] min-h-[360px] overflow-auto">
                    <GroupTable />
                  </div>
                  <div className="w-[50%] min-h-[360px] overflow-auto">
                    <VerticalBarChart
                      title="Chamados por legislação"
                      data={callsByLegislation
                        .map(item => ({
                          ...item,
                          color: disableChart("emissionStandard") || (emissionStandard && emissionStandard !== item.label) ? 'brand-primary-decent' : item.color
                        }))
                      }
                      yAxisWidth={60}
                      marginRight={0}
                      onBarClick={(element) => {
                        if (!disableChart("emissionStandard")) {
                          setEmissionStandard(element.label === emissionStandard ? '' : element.label)
                        }
                      }}
                    />
                  </div>
                </div>

                <div className="flex pt-[25px] gap-6 vertical-charts">
                  <div className="w-[50%] min-h-[360px] overflow-auto">
                    <VerticalBarChart
                      title="Chamados por cidade"
                      data={callsByCity
                        .map(item => ({
                          ...item,
                          color: disableChart("city") || (city && city !== item.label) ? 'brand-warning-decent' : item.color
                        }))
                      }
                      yAxisWidth={140}
                      marginRight={0}
                      onBarClick={(element) => {
                        if (!disableChart("city")) {
                          setCity(element.label === city ? '' : element.label)
                        }
                      }}
                    />
                  </div>
                  <div className="w-[50%] min-h-[360px] overflow-auto">
                    <VerticalBarChart
                      title="Chamados por estado"
                      data={callsByState
                        .map(item => ({
                          ...item,
                          color: disableChart("state") || (state && state !== item.label) ? 'brand-danger-decent' : item.color
                        }))
                      }
                      yAxisWidth={50}
                      marginRight={0}
                      onBarClick={(element) => {
                        if (!disableChart("state")) {
                          setState(element.label === state ? '' : element.label)
                        }
                      }}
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
              <div className="w-[85%]">
                <RepairIndicators
                  steps={inProgressIndicators?.totalBySteps ?? []}
                  loading={loading}
                />
              </div>
              <div className="flex flex-column justify-between gap-6 w-[15%]">
                <div className="border rounded flex flex-column items-center justify-center h-[80px]">
                  <p className="text-color-info text-[30px] m-[0]">{loading ? '-' : inProgressIndicators?.totalOfInProgressOccurrence}</p>
                  <p className="text-[15px] text-color-darker m-[0]">
                    Total em reparo
                  </p>
                </div>
                <div className="border rounded flex flex-column items-center justify-center h-[80px]">
                  <p className="text-color-info text-[30px] m-[0]">{loading ? '-' : inProgressIndicators?.totalOfFinishedOccurrence}</p>
                  <p className="text-[15px] text-color-darker m-[0]">
                    Total concluído
                  </p>
                </div>
              </div>
            </div>

            <div className="flex pt-[25px] gap-6 vertical-charts">
              <div className="w-[50%] min-h-[360px] overflow-auto">
                <VerticalBarChart
                  title="Chamados por cliente"
                  data={customerIndicators.map(item => ({
                    label: item.name,
                    value: item.qtd,
                    color: disableChart("customer") || (customer && customer !== item.name) ? 'brand-primary-decent' : 'brand-info'
                  }))}
                  onBarClick={(element) => {
                    if (!disableChart("customer")) {
                      setCustomer(element.label === customer ? '' : element.label)
                    }
                  }}
                />
              </div>
              <div className="w-[50%] min-h-[360px] overflow-auto">
                <VerticalBarChart
                  title="Chamados por modelo"
                  data={modelIndicators.map(item => ({
                    label: item.name,
                    value: item.qtd,
                    color: disableChart("model") || (model && model !== item.name) ? 'brand-secondary-decent' : 'brand-secondary'
                  }))}
                  yAxisWidth={150}
                  marginRight={-60}
                  onBarClick={(element) => {
                    if (!disableChart("model")) {
                      setModel(element.label === model ? '' : element.label)
                    }
                  }}
                />
              </div>
            </div>

            <div className="flex pt-[25px] gap-6 vertical-charts">
              <div className="w-[50%] min-h-[360px] overflow-auto">
                <GroupTable />
              </div>
              <div className="w-[50%] min-h-[360px] overflow-auto">
                <VerticalBarChart
                  title="Chamados por legislação"
                  data={callsByLegislation.map(item => ({
                    ...item,
                    color: disableChart("emissionStandard") || (emissionStandard && emissionStandard !== item.label) ? 'brand-primary-decent' : item.color
                  }))}
                  yAxisWidth={60}
                  marginRight={0}
                  onBarClick={(element) => {
                    if (!disableChart("emissionStandard")) {
                      setEmissionStandard(element.label === emissionStandard ? '' : element.label)
                    }
                  }}
                />
              </div>
            </div>

            <div className="flex pt-[25px] gap-6 vertical-charts">
              <div className="w-[50%] min-h-[360px] overflow-auto">
                <VerticalBarChart
                  title="Chamados por cidade"
                  data={callsByCity.map(item => ({
                    ...item,
                    color: disableChart("city") || (city && city !== item.label) ? 'brand-warning-decent' : item.color
                  }))}
                  yAxisWidth={140}
                  marginRight={0}
                  onBarClick={(element) => {
                    if (!disableChart("city")) {
                      setCity(element.label === city ? '' : element.label)
                    }
                  }}
                />
              </div>
              <div className="w-[50%] min-h-[360px] overflow-auto">
                <VerticalBarChart
                  title="Chamados por estado"
                  data={callsByState.map(item => ({
                    ...item,
                    color: disableChart("state") || (state && state !== item.label) ? 'brand-danger-decent' : item.color
                  }))}
                  yAxisWidth={50}
                  marginRight={0}
                  onBarClick={(element) => {
                    if (!disableChart("state")) {
                      setState(element.label === state ? '' : element.label)
                    }
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Indicators;
