import { useEffect, useState } from "react";
import StatsWidget from "@rio-cloud/rio-uikit/StatsWidget";
import StatsWidgetNumber from "@rio-cloud/rio-uikit/StatsWidgetNumber";
import StatsWidgetSpacer from "@rio-cloud/rio-uikit/StatsWidgetSpacer";
import { fetchRioAssets } from "../../../../../api/fleetManager/fetchBigNumbers";
import { AssetSummary } from "../../../../../models/fleetManager/asset";

const RioPlanBigNumbers = (
    { initialAssetIds, assetIds, setAssetIds, filter, setFilter }: 
    { initialAssetIds: AssetSummary[], assetIds: string[], setAssetIds: (e: string[]) => void, filter: string, setFilter: (e: string) => void }
) => {

    const [withRioPlan, setWithRioPlan] = useState<number>(0);
    const [withRioPlanLoading, setWithRioPlanLoading] = useState<boolean>(true);
    const [withRioPlanAssetIds, setWithRioPlanAssetIds] = useState<string[]>([]);

    const [withoutRioPlan, setWithoutRioPlan] = useState<number>(0);
    const [withoutRioPlanLoading, setWithoutRioPlanLoading] = useState<boolean>(true);
    const [withoutRioPlanAssetIds, setWithoutRioPlanAssetIds] = useState<string[]>([]);
    
    useEffect(() => {
        const fetchData = async () => {
            setWithRioPlanLoading(true);
            setWithoutRioPlanLoading(true);

            const fetchWithRioPlanPromise = fetchRioAssets(assetIds);

            fetchWithRioPlanPromise.then(([withRioPlan, rioAssetIds]) => {
                setWithRioPlan(withRioPlan);
                setWithRioPlanAssetIds(rioAssetIds);
                setWithoutRioPlan(assetIds.length - withRioPlan);
                setWithoutRioPlanAssetIds(assetIds.filter(id => !rioAssetIds.includes(id)));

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
                    className={`${withRioPlanLoading ? `animate-pulse` : ``} ${filter !== '' && filter !== 'withRioPlan' ? `` : 'cursor-pointer'}`}
                    value={withRioPlanLoading ?
                        <div className="width-30 height-40 bg-gray-300 rounded mb-8"></div> :
                        <span className={filter !== '' && filter !== 'withRioPlan' ? `text-light` : 'text-color-status-driving'}>{withRioPlan}</span>
                    }
                    label={withRioPlanLoading ?
                        <div className="width-70 h-8 bg-gray-300 rounded"></div> :
                        <span className={filter !== '' && filter !== 'withRioPlan' ? `text-light` : ''}>Com RIO</span>
                    }
                    onClick={() => {
                        if(filter !== 'withRioPlan' && filter !== '') return;
                        if(filter !== 'withRioPlan') [setFilter('withRioPlan'), setAssetIds(withRioPlanAssetIds)];
                        else setAssetIds(initialAssetIds.map(el => el.id)), setFilter('');
                    }}
                />
                <StatsWidgetSpacer />
                <StatsWidgetNumber
                    className={`${withoutRioPlanLoading ? `animate-pulse` : ``} ${filter !== '' && filter !== 'withoutRioPlan' ? `` : 'cursor-pointer'}`}
                    value={withoutRioPlanLoading ?
                        <div className="width-30 height-40 bg-gray-300 rounded mb-8"></div> :
                        <span className={filter !== '' && filter !== 'withoutRioPlan' ? `text-light` : 'text-color-danger'}>{withoutRioPlan}</span>
                    }
                    label={withoutRioPlanLoading ?
                        <div className="width-70 h-8 bg-gray-300 rounded"></div> :
                        <span className={filter !== '' && filter !== 'withoutRioPlan' ? `text-light` : ''}>Sem RIO</span>
                    }
                    onClick={() => {
                        if(filter !== 'withoutRioPlan' && filter !== '') return;
                        if(filter !== 'withoutRioPlan') [setFilter('withoutRioPlan'), setAssetIds(withoutRioPlanAssetIds)];
                        else setAssetIds(initialAssetIds.map(el => el.id)), setFilter('');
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