import BarChart from "@rio-cloud/rio-uikit/BarChart";
import Bar from "@rio-cloud/rio-uikit/Bar";

type CustomData = {
  label: string;
  color: string;
  value: number;
};

interface VerticalBarChartProps {
  title: string;
  data: CustomData[];
  yAxisWidth?: number;
  marginRight?: number;
  onBarClick?: (value: { label: string; value: number }) => void;
  formatValue?: (value: number) => string;
}

const VerticalBarChart = ({
  title,
  data,
  yAxisWidth,
  marginRight,
  onBarClick,
  formatValue,
}: VerticalBarChartProps) => {
  const sanitizedData = data.map((item) => ({
    ...item,
    label: item.label?.trim() || "-",
  }));

  return (
    <div className="panel panel-default panel-body margin-bottom-0 min-h-[360px]">
      <p className="border-b pb-[12px] mb-[12px]">{title}</p>
      <BarChart
        data={sanitizedData}
        tooltip={false}
        layout="vertical"
        useDataColors
        margin={{ right: marginRight || 40 }}
        barCategoryGap="15%"
        xAxisOptions={{
          dataKey: "value",
          type: "number",
          height: 0,
          axisLine: false,
          tickLine: false,
          tick: false,
        }}
        yAxisOptions={{
          dataKey: "label",
          type: "category",
          width: yAxisWidth || 90,
          tickLine: false,
          axisLine: false,
          tickMargin: 8,
          fontStyle: "normal",
        }}
        bars={[
          <Bar
            key="value"
            dataKey="value"
            label={{
              position: "right",
              fill: "#666666",
              width: 100,
              fontSize: 14,
              formatter: (value: number) =>
                formatValue ? formatValue(value) : `${value}`,
            }}
            onClick={onBarClick}
            barSize={30}
          />,
        ]}
      />
    </div>
  );
};

export default VerticalBarChart;
