import BarChart from "@rio-cloud/rio-uikit/BarChart";
import Bar from "@rio-cloud/rio-uikit/Bar";
import {
  OccurrenceStepEnum,
  OccurrenceStepLabelEnum,
} from "../../../enums/occurrenceStep";
import { Loading } from "../../../utils/loading";
import { formatMilisecondsInDaysHoursMinutes } from "../../../utils/dateUtils";

interface IRepairIndicators {
  steps: {
    step: OccurrenceStepEnum;
    total: number;
  }[];
  loading?: boolean;
}

const RepairIndicators = (props: IRepairIndicators) => {
  const { steps, loading } = props;

  const barChartData = steps.map((step) => ({
    label:
      OccurrenceStepLabelEnum[
        step.step as keyof typeof OccurrenceStepLabelEnum
      ] ?? "Não definido",
    value: step.total,
  }));

  return (
    <div className="panel panel-default panel-body margin-bottom-0 w-full h-[177px]">
      {loading ? (
        <div className="flex items-center justify-center h-[100%]">
          <Loading label="Carregando indicadores..." />
        </div>
      ) : (
        <BarChart
          data={barChartData}
          dataKey="label"
          xAxisOptions={{ dataKey: "label" }}
          showYAxis={false}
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
              color="color-map-marker-info"
              radius={[3, 3, 0, 0]}
              label={{
                position: "top",
                formatter: (value: number) =>
                  formatMilisecondsInDaysHoursMinutes(value),
                fontSize: 12,
              }}
              barSize={50}
            />,
          ]}
        />
      )}
    </div>
  );
};

export default RepairIndicators;
