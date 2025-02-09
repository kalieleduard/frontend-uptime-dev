import { useEffect, useState } from "react";
import StatsWidget from "@rio-cloud/rio-uikit/StatsWidget";
import StatsWidgetNumber from "@rio-cloud/rio-uikit/StatsWidgetNumber";
import StatsWidgetSpacer from "@rio-cloud/rio-uikit/StatsWidgetSpacer";

import { isRioPlanFilterDisabled } from "../../../../../services/fleetManager/maintenanceTableService";
import { fetchVolksTotalAssets } from "../../../../../api/fleetManager/fetchBigNumbers";

const VolksTotalPlanBigNumbers = ({ assetIds }: { assetIds: string[] }) => {
    const [withVolksTotalPlan, setWithVolksTotalPlan] = useState<number>(0);
        const [withVolksTotalPlanLoading, setWithVolksTotalPlanLoading] = useState<boolean>(true);
    
        const [withoutVolksTotalPlan, setWithoutVolksTotalPlan] = useState<number>(0);
        const [withoutVolksTotalPlanLoading, setWithoutVolksTotalPlanLoading] = useState<boolean>(true);
        
        useEffect(() => {
            const fetchData = async () => {
                setWithVolksTotalPlanLoading(true);
                setWithoutVolksTotalPlanLoading(true);
    
                const fetchWithRioPlanPromise = fetchVolksTotalAssets(assetIds);
    
                fetchWithRioPlanPromise.then((withRioPlan) => {
                    setWithVolksTotalPlan(withRioPlan);
                    setWithoutVolksTotalPlan(assetIds.length - withRioPlan);
    
                    setWithVolksTotalPlanLoading(false);
                    setWithoutVolksTotalPlanLoading(false);
                });
            }
    
            if(assetIds.length) fetchData();
        }, [assetIds]);
        
    return (
        <StatsWidget className="card">
            <StatsWidget.Header>VolksTotal</StatsWidget.Header>
            <StatsWidget.Body className="mt-4">
                <StatsWidgetNumber
                    className={withVolksTotalPlanLoading ? `animate-pulse` : `cursor-pointer text-color-status-driving`}
                    value={withVolksTotalPlanLoading ?
                        <div className="width-30 height-40 bg-gray-300 rounded mb-8"></div> :
                        withVolksTotalPlan
                    }
                    label={withVolksTotalPlanLoading ?
                        <div className="width-70 h-8 bg-gray-300 rounded"></div> :
                        <span>Com VolksTotal</span>
                    }
                    onClick={() => {
                        // setAssetFilter({
                        //     ...assetFilter,
                        //     hasVolksTotalPlanFilter: assetFilter.hasVolksTotalPlanFilter === true ? undefined : true,
                        // })
                    }}
                />
                <StatsWidgetSpacer />
                <StatsWidgetNumber
                    className={withoutVolksTotalPlanLoading ? `animate-pulse` : `cursor-pointer text-color-danger`}
                    value={withoutVolksTotalPlanLoading ?
                        <div className="width-30 height-40 bg-gray-300 rounded mb-8"></div> :
                        withoutVolksTotalPlan
                    }
                    label={withoutVolksTotalPlanLoading ?
                        <div className="width-70 h-8 bg-gray-300 rounded"></div> :
                        <span>Sem VolksTotal</span>
                    }
                    onClick={() => {
                        // setAssetFilter({
                        //     ...assetFilter,
                        //     hasVolksTotalPlanFilter: assetFilter.hasVolksTotalPlanFilter === false ? undefined : false,
                        //     volksTotalPlan: undefined,
                        // })
                    }}
                />
            </StatsWidget.Body>
            {/* <StatsWidget.Body>
                <StatsWidgetNumber
                    className={`
                        ${getDisabledColor(
                                (assetFilter.hasVolksTotalPlanFilter === false || assetFilter.volksTotalPlan !== 'Prev') && !isRioPlanFilterDisabled(assetFilter.hasVolksTotalPlanFilter, assetFilter.volksTotalPlan),
                                ''
                            )} 
                        cursor-pointer
                        `}
                    value={bigNumberVolksTotal?.prev}
                    label="Prev"
                    onClick={() =>
                        assetFilter.hasVolksTotalPlanFilter && setAssetFilter({
                            ...assetFilter,
                            volksTotalPlan: assetFilter.volksTotalPlan === 'Prev' ? undefined : "Prev",
                        })
                    }
                />
                <StatsWidgetSpacer />
                <StatsWidgetNumber
                    className={`
                        ${getDisabledColor(
                                (assetFilter.hasVolksTotalPlanFilter === false || assetFilter.volksTotalPlan !== 'Max') && !isRioPlanFilterDisabled(assetFilter.hasVolksTotalPlanFilter, assetFilter.volksTotalPlan),
                                ''
                            )} 
                        cursor-pointer
                        `}
                    value={bigNumberVolksTotal?.max}
                    label="Max"
                    onClick={() =>
                        assetFilter.hasVolksTotalPlanFilter && setAssetFilter({
                            ...assetFilter,
                            volksTotalPlan: assetFilter.volksTotalPlan === 'Max' ? undefined : "Max",
                        })
                    }
                />
                <StatsWidgetSpacer />
                <StatsWidgetNumber
                    className={`
                        ${getDisabledColor(
                                (assetFilter.hasVolksTotalPlanFilter === false || assetFilter.volksTotalPlan !== 'Plus') && !isRioPlanFilterDisabled(assetFilter.hasVolksTotalPlanFilter, assetFilter.volksTotalPlan),
                                ''
                            )} 
                        cursor-pointer
                        `}
                    value={bigNumberVolksTotal?.plus}
                    label="Plus"
                    onClick={() =>
                        assetFilter.hasVolksTotalPlanFilter && setAssetFilter({
                            ...assetFilter,
                            volksTotalPlan: assetFilter.volksTotalPlan === 'Plus' ? undefined : "Plus",
                        })
                    }
                />
            </StatsWidget.Body> */}
        </StatsWidget>
    )
}

export default VolksTotalPlanBigNumbers;