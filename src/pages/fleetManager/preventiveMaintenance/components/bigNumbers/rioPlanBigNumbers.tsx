import { useEffect, useState } from "react";
import StatsWidget from "@rio-cloud/rio-uikit/StatsWidget";
import StatsWidgetNumber from "@rio-cloud/rio-uikit/StatsWidgetNumber";
import StatsWidgetSpacer from "@rio-cloud/rio-uikit/StatsWidgetSpacer";
import { isRioPlanFilterDisabled } from "../../../../../services/fleetManager/maintenanceTableService";
import { fetchRioAssets } from "../../../../../api/fleetManager/fetchBigNumbers";

const RioPlanBigNumbers = ({ assetIds }: {assetIds: string[]}) => {

    const [withRioPlan, setWithRioPlan] = useState<number>(0);
    const [withRioPlanLoading, setWithRioPlanLoading] = useState<boolean>(true);

    const [withoutRioPlan, setWithoutRioPlan] = useState<number>(0);
    const [withoutRioPlanLoading, setWithoutRioPlanLoading] = useState<boolean>(true);
    
    useEffect(() => {
        const fetchData = async () => {
            setWithRioPlanLoading(true);
            setWithoutRioPlanLoading(true);

            const fetchWithRioPlanPromise = fetchRioAssets(assetIds);

            fetchWithRioPlanPromise.then((withRioPlan) => {
                setWithRioPlan(withRioPlan);
                setWithoutRioPlan(assetIds.length - withRioPlan);

                setWithRioPlanLoading(false);
                setWithoutRioPlanLoading(false);
            });
        }

        if(assetIds.length) fetchData();
    }, [assetIds]);

    return (
        <StatsWidget className="card">
            <StatsWidget.Header>RIO</StatsWidget.Header>
            <StatsWidget.Body className="mt-4">
                <StatsWidgetNumber
                    className={withRioPlanLoading ? `animate-pulse` : `cursor-pointer text-color-status-driving`}
                    value={withRioPlanLoading ?
                        <div className="width-30 height-40 bg-gray-300 rounded mb-8"></div> :
                        withRioPlan
                    }
                    label={withRioPlanLoading ?
                        <div className="width-70 h-8 bg-gray-300 rounded"></div> :
                        <span>Com RIO</span>
                    }
                    onClick={() => {
                        // setAssetFilter({
                        //     ...assetFilter,
                        //     hasRioPlanFilter: assetFilter.hasRioPlanFilter === true ? undefined : true,
                        // })
                    }}
                />
                <StatsWidgetSpacer />
                <StatsWidgetNumber
                    className={withoutRioPlanLoading ? `animate-pulse` : `cursor-pointer text-color-danger`}
                    value={withoutRioPlanLoading ?
                        <div className="width-30 height-40 bg-gray-300 rounded mb-8"></div> :
                        withoutRioPlan
                    }
                    label={withoutRioPlanLoading ?
                        <div className="width-70 h-8 bg-gray-300 rounded"></div> :
                        <span>Sem RIO</span>
                    }
                    onClick={() => {
                        // setAssetFilter({
                        //     ...assetFilter,
                        //     hasRioPlanFilter: assetFilter.hasRioPlanFilter === false ? undefined : false,
                        //     planId: undefined,
                        // })
                    }}
                />
            </StatsWidget.Body>
            {/* <StatsWidget.Body>
                {
                    bigNumberRioPlans?.map((rioPlan, index) => (
                        <>
                            <StatsWidgetNumber
                                className={`
                                    ${getDisabledColor(
                                            (assetFilter.hasRioPlanFilter === false || assetFilter.planId !== rioPlan.productId) && !isRioPlanFilterDisabled(assetFilter.hasRioPlanFilter, assetFilter.planId),
                                            ''
                                        )} 
                                    cursor-pointer
                                    `}
                                value={rioPlan.amount}
                                label={rioPlan.productName}
                                onClick={() =>
                                    assetFilter.hasRioPlanFilter && setAssetFilter({
                                        ...assetFilter,
                                        planId: assetFilter.planId === rioPlan.productId ? undefined : rioPlan.productId,
                                    })
                                }
                            />
                            {index !== (bigNumberRioPlans.length - 1) && <StatsWidgetSpacer />}
                        </>
                    ))
                }
            </StatsWidget.Body> */}
        </StatsWidget>
    )
}

export default RioPlanBigNumbers;