import { useEffect, useState } from "react";
import StatsWidget from "@rio-cloud/rio-uikit/StatsWidget";
import StatsWidgetNumber from "@rio-cloud/rio-uikit/StatsWidgetNumber";
import StatsWidgetSpacer from "@rio-cloud/rio-uikit/StatsWidgetSpacer";
import { fetchAssetsByRioPlans, fetchRioAssets } from "../../../../../api/fetchBigNumbers";
import { Asset } from "../../../../../models/asset";

const RioPlanBigNumbers = (
    { 
        assetIds, 
        setAssetIds, 
        filter, 
        setFilter,
        withRioPlanAssetIds,
        setWithRioPlanAssetIds,
        withoutRioPlanAssetIds,
        setWithoutRioPlanAssetIds,
        byRioPlan,
        setByRioPlan,
    }: 
    { 
        assetIds: string[], 
        setAssetIds: (e: string[] | undefined) => void, 
        filter: string, 
        setFilter: (e: string) => void,
        withRioPlanAssetIds: string[],
        setWithRioPlanAssetIds: (e: string[]) => void,
        withoutRioPlanAssetIds: string[],
        setWithoutRioPlanAssetIds: (e: string[]) => void,
        byRioPlan: { [key: string]: string[] },
        setByRioPlan: (e: { [key: string]: string[] }) => void,
    }
) => {
    const [dataLoaded, setDataLoaded] = useState<boolean>(false);
    const [withRioPlanLoading, setWithRioPlanLoading] = useState<boolean>(true);
    const [withoutRioPlanLoading, setWithoutRioPlanLoading] = useState<boolean>(true);
    const [byRioPlanLoading, setByRioPlanLoading] = useState<boolean>(true);
    
    useEffect(() => {
        const fetchData = async () => {
            const fetchWithRioPlanPromise = fetchRioAssets(assetIds);
            const fetchByRioPlanPromise = fetchAssetsByRioPlans(assetIds);

            fetchWithRioPlanPromise.then(([, rioAssetIds]) => {
                setWithRioPlanAssetIds(rioAssetIds);
                setWithoutRioPlanAssetIds(assetIds.filter(id => !rioAssetIds.includes(id)));

                setWithRioPlanLoading(false);
                setWithoutRioPlanLoading(false);
            });

            fetchByRioPlanPromise.then((byRioPlan) => {
                setByRioPlan(byRioPlan);
                setByRioPlanLoading(false);
            })
            
            setDataLoaded(true);
        }

        if(assetIds.length && !dataLoaded) fetchData();

    }, [assetIds]);

    return (
        <StatsWidget className="card">
            <StatsWidget.Header>RIO</StatsWidget.Header>
            <StatsWidget.Body className="mt-4">
                <StatsWidgetNumber
                    className={`${withRioPlanLoading ? `animate-pulse` : ``} ${filter !== '' && filter !== 'withRioPlan' ? `` : 'cursor-pointer'}`}
                    value={withRioPlanLoading ?
                        <div className="width-30 height-40 bg-gray-300 rounded mb-8"></div> :
                        <span className={filter !== '' && filter !== 'withRioPlan' ? `text-color-lighter` : 'text-color-status-driving'}>{withRioPlanAssetIds.length}</span>
                    }
                    label={withRioPlanLoading ?
                        <div className="width-70 h-8 bg-gray-300 rounded"></div> :
                        <span className={filter !== '' && filter !== 'withRioPlan' ? `text-color-lighter` : ''}>Com RIO</span>
                    }
                    onClick={() => {
                        if(filter !== 'withRioPlan' && filter !== '') return;
                        if(filter !== 'withRioPlan') [setFilter('withRioPlan'), setAssetIds(withRioPlanAssetIds)];
                        else [setFilter(''), setAssetIds(undefined)];
                    }}
                />
                <StatsWidgetSpacer />
                <StatsWidgetNumber
                    className={`${withoutRioPlanLoading ? `animate-pulse` : ``} ${filter !== '' && filter !== 'withoutRioPlan' ? `` : 'cursor-pointer'}`}
                    value={withoutRioPlanLoading ?
                        <div className="width-30 height-40 bg-gray-300 rounded mb-8"></div> :
                        <span className={filter !== '' && filter !== 'withoutRioPlan' ? `text-color-lighter` : 'text-color-danger'}>{withoutRioPlanAssetIds.length}</span>
                    }
                    label={withoutRioPlanLoading ?
                        <div className="width-70 h-8 bg-gray-300 rounded"></div> :
                        <span className={filter !== '' && filter !== 'withoutRioPlan' ? `text-color-lighter` : ''}>Sem RIO</span>
                    }
                    onClick={() => {
                        if(filter !== 'withoutRioPlan' && filter !== '') return;
                        if(filter !== 'withoutRioPlan') [setFilter('withoutRioPlan'), setAssetIds(withoutRioPlanAssetIds.slice(0,5))];
                        else [setFilter(''), setAssetIds(undefined)];
                    }}
                />
            </StatsWidget.Body>
            <StatsWidget.Body>
                {
                    Object.keys(byRioPlan).map((key, index) => (
                        <>
                            <StatsWidgetNumber
                                className={`${byRioPlanLoading ? `animate-pulse` : ``} ${filter !== '' && filter !== `rioPlan_${key}` ? `` : 'cursor-pointer'} margin-top-10`}
                                value={byRioPlanLoading ?
                                    <div className="width-30 height-40 bg-gray-300 rounded mb-8"></div> :
                                    <span className={filter !== '' && filter !== `rioPlan_${key}` ? `text-color-lighter` : ''}>{byRioPlan[key].length}</span>
                                }
                                label={byRioPlanLoading ?
                                    <div className="width-70 h-8 bg-gray-300 rounded"></div> :
                                    <span className={filter !== '' && filter !== `rioPlan_${key}` ? `text-color-lighter` : ''}>{key}</span>
                                }
                                onClick={() => {
                                    if(filter !== `rioPlan_${key}` && filter !== '') return;
                                    if(filter !== `rioPlan_${key}`) [setFilter(`rioPlan_${key}`), setAssetIds(byRioPlan[key])];
                                    else [setFilter(''), setAssetIds(undefined)];
                                }}
                            />
                            {index !== (Object.keys(byRioPlan).length - 1) && <StatsWidgetSpacer />}
                        </>
                    ))
                }
            </StatsWidget.Body>
        </StatsWidget>
    )
}

export default RioPlanBigNumbers;