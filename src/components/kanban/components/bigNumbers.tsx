import StatsWidgets from "@rio-cloud/rio-uikit/StatsWidgets";
import StatsWidget from "@rio-cloud/rio-uikit/StatsWidget";
import StatsWidgetNumber from "@rio-cloud/rio-uikit/StatsWidgetNumber";
import StatsWidgetSpacer from "@rio-cloud/rio-uikit/StatsWidgetSpacer";
import { BigNumberOccurrence } from "../../../models/occurrence";

export const BigNumbers = (props: {
  bigNumberAnalytics: BigNumberOccurrence;
  finalized?: boolean;
}) => (
  <>
    <StatsWidgets className="margin-bottom-20">
      <StatsWidget>
        <StatsWidget.Body>
          <StatsWidgetNumber
            className="text-color-primary"
            value={props.bigNumberAnalytics.totalOfVehicle}
            label="Qtd. veículos"
          />
          <StatsWidgetSpacer />
          <StatsWidgetNumber
            className="text-color-primary"
            value={props.bigNumberAnalytics.totalOfOccurrence}
            label={`Chamados ${props.finalized ? 'finalizados' : 'em andamento'}`}
          />
        </StatsWidget.Body>
      </StatsWidget>

      <StatsWidget>
        <StatsWidget.Body>
          <StatsWidgetNumber
            className="text-color-warning"
            value={props.bigNumberAnalytics.totalInService}
            label="Tempo total em serviço"
          />
          <StatsWidgetSpacer />
          <StatsWidgetNumber
            className="text-color-warning"
            value={props.bigNumberAnalytics.averageInService}
            label="Tempo médio em reparo"
          />
        </StatsWidget.Body>
      </StatsWidget>
    </StatsWidgets>
  </>
);
