import StatsWidgets from "@rio-cloud/rio-uikit/StatsWidgets";
import StatsWidget from "@rio-cloud/rio-uikit/StatsWidget";
import StatsWidgetNumber from "@rio-cloud/rio-uikit/StatsWidgetNumber";
import StatsWidgetSpacer from "@rio-cloud/rio-uikit/StatsWidgetSpacer";
import { BigNumberOccurrence } from "../../../models/occurrence";
import { useLocation } from "react-router-dom";

export const BigNumbers = (props: {
  bigNumberAnalytics: BigNumberOccurrence;
  finalized?: boolean;
}) => {
  const location = useLocation();
  const isHistorico = location.pathname.includes("history");

  const colorPrimary = isHistorico ? "text-color-dark" : "text-color-primary";
  const colorWarning = isHistorico ? "text-color-dark" : "text-color-warning";

  return (
    <>
      <StatsWidgets className="margin-bottom-20">
        <StatsWidget>
          <StatsWidget.Body>
            <StatsWidgetNumber
              className={colorPrimary}
              value={props.bigNumberAnalytics.totalOfVehicle}
              label="Qtd. veículos"
            />
            <StatsWidgetSpacer />
            <StatsWidgetNumber
              className={colorPrimary}
              value={props.bigNumberAnalytics.totalOfOccurrence}
              label={`Chamados ${
                props.finalized ? "finalizados" : "em andamento"
              }`}
            />
          </StatsWidget.Body>
        </StatsWidget>

        <StatsWidget>
          <StatsWidget.Body>
            <StatsWidgetNumber
              className={colorWarning}
              value={props.bigNumberAnalytics.totalInService}
              label="Tempo total em serviço"
            />
            <StatsWidgetSpacer />
            <StatsWidgetNumber
              className={colorWarning}
              value={props.bigNumberAnalytics.averageInService}
              label="Tempo médio em reparo"
            />
          </StatsWidget.Body>
        </StatsWidget>
      </StatsWidgets>
    </>
  );
};
