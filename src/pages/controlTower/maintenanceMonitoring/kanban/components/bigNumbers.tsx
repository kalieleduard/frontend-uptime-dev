import StatsWidgets from "@rio-cloud/rio-uikit/StatsWidgets";
import StatsWidget from "@rio-cloud/rio-uikit/StatsWidget";
import StatsWidgetNumber from "@rio-cloud/rio-uikit/StatsWidgetNumber";
import StatsWidgetSpacer from "@rio-cloud/rio-uikit/StatsWidgetSpacer";

export const BigNumbers = () => (
  <>
    <StatsWidgets className="margin-bottom-20">
      <StatsWidget>
        <StatsWidget.Body>
          <StatsWidgetNumber
            className="text-color-primary"
            value="45"
            label="Qtd. veículos"
          />
          <StatsWidgetSpacer />
          <StatsWidgetNumber
            className="text-color-primary"
            value="144"
            label="Qtd.  de chamados"
          />
        </StatsWidget.Body>
      </StatsWidget>

      <StatsWidget>
        <StatsWidget.Body>
          <StatsWidgetNumber
            className="text-color-warning"
            value="22h"
            label="Tempo total em reparo"
          />
          <StatsWidgetSpacer />
          <StatsWidgetNumber
            className="text-color-warning"
            value="97,8h"
            label="Tempo médio em reparo"
          />
        </StatsWidget.Body>
      </StatsWidget>
    </StatsWidgets>
  </>
);
