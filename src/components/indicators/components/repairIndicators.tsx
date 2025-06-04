import BarChart from "@rio-cloud/rio-uikit/BarChart";
import Bar from "@rio-cloud/rio-uikit/Bar";

export const barChartData = [
  { label: "Chamado", value: 95 },
  { label: "Triagem", value: 92 },
  { label: "Deslocamento", value: 30 },
  { label: "2º Diagnose", value: 76 },
  { label: "Remoção", value: 65 },
  { label: "3º Diagnose", value: 48 },
  { label: "4º Diagnose", value: 33 },
  { label: "Análise garantia", value: 40 },
  { label: "Ok do cliente", value: 37 },
  { label: "Peças", value: 34 },
  { label: "Peças em trânsito", value: 28 },
];

const RepairIndicators = () => {
  return (
    <div className="panel panel-default panel-body margin-bottom-0 w-full h-[177px]">
      <BarChart
        data={barChartData}
        dataKey="label"
        xAxisOptions={{ dataKey: "label" }}
        showYAxis={false}
        margin={{ bottom: 0, top: 10 }}
        tooltip={false}
        style={{
          color: "#666666",
          fontSize: 10,
          fontWeight: 600,
        }}
        bars={[
          <Bar
            key="bar"
            isAnimationActive={false}
            dataKey="value"
            color="color-map-marker-info"
            radius={[3, 3, 0, 0]}
            label={{
              position: "top",
              formatter: (value: number) => `${value}`,
              fontSize: 14,
            }}
            barSize={50}
          />,
        ]}
      />
    </div>
  );
};

export default RepairIndicators;
