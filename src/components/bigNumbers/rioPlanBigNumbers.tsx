import StatsWidget from "@rio-cloud/rio-uikit/StatsWidget";
import { ICardBigNumberProps } from ".";
import StatsWidgetNumber from "@rio-cloud/rio-uikit/StatsWidgetNumber";
import StatsWidgetSpacer from "@rio-cloud/rio-uikit/StatsWidgetSpacer";
import { isRioPlanFilterDisabled } from "../../services/fleetManager/maintenanceTableService";

const RioPlanBigNumbers = ({
    assetFilter,
    setAssetFilter,
    getDisabledColor
}: ICardBigNumberProps) => {
    return (
        <StatsWidget className="card">
            <StatsWidget.Header>RIO</StatsWidget.Header>
            <StatsWidget.Body>
                <StatsWidgetNumber
                    className={`
                        ${getDisabledColor(
                                (assetFilter.hasRioPlanFilter === undefined || assetFilter.hasRioPlanFilter === false) && !isRioPlanFilterDisabled(assetFilter.hasRioPlanFilter, assetFilter.planId),
                                'text-color-status-driving'
                            )} 
                        cursor-pointer
                        `}
                    value="05"
                    label="Com RIO"
                    onClick={() =>
                        setAssetFilter({
                            ...assetFilter,
                            hasRioPlanFilter: assetFilter.hasRioPlanFilter === true ? undefined : true,
                        })
                    }
                />
                <StatsWidgetSpacer />
                <StatsWidgetNumber
                    className={`
                        ${getDisabledColor(
                                (assetFilter.hasRioPlanFilter === undefined || assetFilter.hasRioPlanFilter === true) && !isRioPlanFilterDisabled(assetFilter.hasRioPlanFilter, assetFilter.planId),
                                'text-color-danger'
                            )} 
                        cursor-pointer
                        `}
                    value="02"
                    label="Sem RIO"
                    onClick={() =>
                        setAssetFilter({
                            ...assetFilter,
                            hasRioPlanFilter: assetFilter.hasRioPlanFilter === false ? undefined : false,
                            planId: undefined,
                        })
                    }
                />
            </StatsWidget.Body>
            <StatsWidget.Body>
                <StatsWidgetNumber
                    className={`
                        ${getDisabledColor(
                                (assetFilter.hasRioPlanFilter === false || assetFilter.planId !== 'premium') && !isRioPlanFilterDisabled(assetFilter.hasRioPlanFilter, assetFilter.planId),
                                ''
                            )} 
                        cursor-pointer
                        `}
                    value="03"
                    label="Premium"
                    onClick={() =>
                        assetFilter.hasRioPlanFilter && setAssetFilter({
                            ...assetFilter,
                            planId: assetFilter.planId === 'premium' ? undefined : "premium",
                        })
                    }
                />
                <StatsWidgetSpacer />
                <StatsWidgetNumber
                    className={`
                        ${getDisabledColor(
                                (assetFilter.hasRioPlanFilter === false || assetFilter.planId !== 'basics') && !isRioPlanFilterDisabled(assetFilter.hasRioPlanFilter, assetFilter.planId),
                                ''
                            )} 
                        cursor-pointer
                        `}
                    value="01"
                    label="Basics"
                    onClick={() =>
                        assetFilter.hasRioPlanFilter && setAssetFilter({
                            ...assetFilter,
                            planId: assetFilter.planId === 'basics' ? undefined : "basics",
                        })
                    }
                />
                <StatsWidgetSpacer />
                <StatsWidgetNumber
                    className={`
                        ${getDisabledColor(
                                (assetFilter.hasRioPlanFilter === false || assetFilter.planId !== 'e-fleet') && !isRioPlanFilterDisabled(assetFilter.hasRioPlanFilter, assetFilter.planId),
                                ''
                            )} 
                        cursor-pointer
                        `}
                    value="01"
                    label="E-fleet"
                    onClick={() =>
                        assetFilter.hasRioPlanFilter && setAssetFilter({
                            ...assetFilter,
                            planId: assetFilter.planId === 'e-fleet' ? undefined : "e-fleet",
                        })
                    }
                />
            </StatsWidget.Body>
        </StatsWidget>
    )
}

export default RioPlanBigNumbers;