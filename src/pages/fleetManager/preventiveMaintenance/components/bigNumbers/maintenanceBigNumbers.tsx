import { useEffect, useState } from "react";
import StatsWidget from "@rio-cloud/rio-uikit/StatsWidget";
import StatsWidgetNumber from "@rio-cloud/rio-uikit/StatsWidgetNumber";
import StatsWidgetSpacer from "@rio-cloud/rio-uikit/StatsWidgetSpacer";
import { fetchAvailableToSchedule, fetchInProgress, fetchDelayedMaintenance, fetchScheduled } from "../../../../../api/fetchBigNumbers";
import { Asset } from "../../../../../models/asset";
import { IAssetSummary } from "../../../../../api/fetchMaintenance";

const MaintenanceBigNumbers = (
    { 
        assets, 
        setAssetIds, 
        assetIds, 
        filter, 
        setFilter,
        toScheduleAssetIds,
        setToScheduleAssetIds,
        delayedMaintenanceAssetIds,
        setDelayedMaintenanceAssetIds,
        scheduledAssetIds,
        setScheduledAssetIds,
        underMaintenanceAssetIds,
        setUnderMaintenanceAssetIds,
    }: 
    { 
        assets: IAssetSummary[], 
        setAssetIds: (e: string[] | undefined) => void, 
        assetIds: string[], 
        filter: string, 
        setFilter: (e: string) => void,
        toScheduleAssetIds: string[],
        setToScheduleAssetIds: (e: string[]) => void,
        delayedMaintenanceAssetIds: string[],
        setDelayedMaintenanceAssetIds: (e: string[]) => void,
        scheduledAssetIds: string[],
        setScheduledAssetIds: (e: string[]) => void,
        underMaintenanceAssetIds: string[],
        setUnderMaintenanceAssetIds: (e: string[]) => void,
    }
) => {
    const [dataLoaded, setDataLoaded] = useState<boolean>(false);
    const [toScheduleLoading, setToScheduleLoading] = useState<boolean>(true);
    const [delayedMaintenanceLoading, setDelayedMaintenanceLoading] = useState<boolean>(true);
    const [scheduledLoading, setScheduledLoading] = useState<boolean>(true);
    const [underMaintenanceLoading, setUnderMaintenanceLoading] = useState<boolean>(true);

    useEffect(() => {
        const fetchData = async () => {
            const fetchScheduledPromise = fetchScheduled(assets);
            const fetchToSchedulePromise = fetchAvailableToSchedule(assets);
            const fetchUndeMaintenancePromise = fetchInProgress(assets);
            const fetchDelayedMaintenancePromise = fetchDelayedMaintenance(assets);

            fetchToSchedulePromise.then(([, toScheduleassetIds]) => {
                setToScheduleAssetIds(toScheduleassetIds);
                setToScheduleLoading(false);
            });

            fetchUndeMaintenancePromise.then(([, assetIds]) => {
                setUnderMaintenanceAssetIds(assetIds);
                setUnderMaintenanceLoading(false);
            });

            fetchDelayedMaintenancePromise.then(([, assetIds]) => {
                setDelayedMaintenanceAssetIds(assetIds);
                setDelayedMaintenanceLoading(false);
            });
            
            fetchScheduledPromise.then(([, assetIds]) => {
                setScheduledAssetIds(assetIds);
                setScheduledLoading(false);
            });
            
            setDataLoaded(true);
        }
        
        if(assetIds.length && !dataLoaded) fetchData();

    }, [assetIds]);

    return (
        <StatsWidget className="card">
            <StatsWidget.Header>Manutenções</StatsWidget.Header>
            <StatsWidget.Body className="mt-4">
                <StatsWidgetNumber
                    className={`${toScheduleLoading ? `animate-pulse` : ``} ${filter !== '' && filter !== 'toSchedule' ? `` : 'cursor-pointer'}`}
                    value={toScheduleLoading ?
                        <div className="width-30 height-40 bg-gray-300 rounded mb-8"></div> :
                        <span className={filter !== '' && filter !== 'toSchedule' ? `text-color-lighter` : 'text-color-status-driving'}>{toScheduleAssetIds.length}</span>
                    }
                    label={toScheduleLoading ?
                        <div className="width-70 h-8 bg-gray-300 rounded"></div> :
                        <span className={filter !== '' && filter !== 'toSchedule' ? `text-color-lighter` : ''}>Agendar</span>
                    }
                    onClick={() => {
                        if(filter !== 'toSchedule' && filter !== '') return;
                        if(filter !== 'toSchedule') [setFilter('toSchedule'), setAssetIds(toScheduleAssetIds)];
                        else [setFilter(''), setAssetIds(undefined)];
                    }}
                />
                <StatsWidgetSpacer />
                <StatsWidgetNumber
                    className={`${delayedMaintenanceLoading ? `animate-pulse` : ``} ${filter !== '' && filter !== 'delayedMaintenance' ? `` : 'cursor-pointer'}`}
                    value={delayedMaintenanceLoading ?
                        <div className="width-30 height-40 bg-gray-300 rounded mb-8"></div> :
                        <span className={filter !== '' && filter !== 'delayedMaintenance' ? `text-color-lighter` : 'text-color-danger'}>{delayedMaintenanceAssetIds.length}</span>
                    }
                    label={delayedMaintenanceLoading ?
                        <div className="width-70 h-8 bg-gray-300 rounded"></div> :
                        <span className={filter !== '' && filter !== 'delayedMaintenance' ? `text-color-lighter` : ''}>Atrasadas</span>
                    }
                    onClick={() => {
                        if(filter !== 'delayedMaintenance' && filter !== '') return;
                        if(filter !== 'delayedMaintenance') [setFilter('delayedMaintenance'), setAssetIds(delayedMaintenanceAssetIds)]
                        else [setFilter(''), setAssetIds(undefined)];
                    }}
                />
            </StatsWidget.Body>
            <StatsWidget.Body>
                <StatsWidgetNumber
                    className={`${scheduledLoading ? `animate-pulse` : ``} ${filter !== '' && filter !== 'scheduled' ? `` : 'cursor-pointer'}`}
                    value={scheduledLoading ?
                        <div className="width-30 height-40 bg-gray-300 rounded mb-8"></div> :
                        <span className={filter !== '' && filter !== 'scheduled' ? `text-color-lighter` : ''}>{scheduledAssetIds.length}</span>
                    }
                    label={scheduledLoading ?
                        <div className="width-100 h-8 bg-gray-300 rounded"></div> :
                        <span className={filter !== '' && filter !== 'scheduled' ? `text-color-lighter` : ''}>Agendadas</span>
                    }
                    onClick={() => {
                        if(filter !== 'scheduled' && filter !== '') return;
                        if(filter !== 'scheduled') [setFilter('scheduled'), setAssetIds(scheduledAssetIds)]
                        else [setFilter(''), setAssetIds(undefined)];
                    }}
                />
                <StatsWidgetSpacer />
                <StatsWidgetNumber
                    className={`${underMaintenanceLoading ? `animate-pulse` : ``} ${filter !== '' && filter !== 'underMaintenance' ? `` : 'cursor-pointer'}`}
                    value={underMaintenanceLoading ?
                        <div className="width-30 height-40 bg-gray-300 rounded mb-8"></div> :
                        <span className={filter !== '' && filter !== 'underMaintenance' ? `text-color-lighter` : ''}>{underMaintenanceAssetIds.length}</span>
                    }
                    label={underMaintenanceLoading ?
                        <div className="width-100 h-8 bg-gray-300 rounded"></div> :
                        <span className={filter !== '' && filter !== 'underMaintenance' ? `text-color-lighter` : ''}>Em manutenção</span>
                    }
                    onClick={() => {
                        if(filter !== 'underMaintenance' && filter !== '') return;
                        if(filter !== 'underMaintenance') [setFilter('underMaintenance'), setAssetIds(underMaintenanceAssetIds)]
                        else [setFilter(''), setAssetIds(undefined)];
                    }}
                />
            </StatsWidget.Body>
        </StatsWidget>
    )
}

export default MaintenanceBigNumbers;