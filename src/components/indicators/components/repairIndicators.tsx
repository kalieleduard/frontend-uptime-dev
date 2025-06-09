import BarChart from "@rio-cloud/rio-uikit/BarChart";
import Bar from "@rio-cloud/rio-uikit/Bar";
import { Loading } from "../../../utils/loading";

interface IRepairIndicators {
  barChartData: {
    name: string;
    value: number;
  }[];
  formatValue?: (value: number) => string;
  onBarClick?: (element: any) => void;
}

const RepairIndicators = (props: IRepairIndicators) => {
  const { barChartData, formatValue, onBarClick } = props;

  return (
    <div className="panel panel-default panel-body margin-bottom-0 w-full h-[177px]">
      <BarChart
        data={barChartData}
        dataKey="name"
        xAxisOptions={{ dataKey: "name" }}
        showYAxis={false}
        useDataColors
        margin={{ bottom: -10, top: 15 }}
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
            radius={[3, 3, 0, 0]}
            label={{
              position: "top",
              formatter: (value: number) =>
                formatValue ? formatValue(value) : value,
              fontSize: 14,
              fill: "#808080",
              fontWeight: 500,
            }}
            barSize={50}
            onClick={onBarClick}
          />,
        ]}
      />
    </div>
  );
};

export default RepairIndicators;
