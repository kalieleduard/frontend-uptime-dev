import { useEffect, useState } from "react";
import StatsWidget from "@rio-cloud/rio-uikit/StatsWidget";
import StatsWidgetNumber from "@rio-cloud/rio-uikit/StatsWidgetNumber";
import StatsWidgetSpacer from "@rio-cloud/rio-uikit/StatsWidgetSpacer";
import { fetchAvailableToSchedule, fetchInProgress, fetchPastDueMaintenance, fetchScheduled } from "../../../../../api/fleetManager/fetchBigNumbers";
import { AssetSummary } from "../../../../../models/fleetManager/asset";

const MaintenanceBigNumbers = (
    { initialAssetIds, assets, assetIds, setAssetIds, filter, setFilter }: 
    { initialAssetIds: AssetSummary[], assets: AssetSummary[], assetIds: string[], setAssetIds: (e: string[]) => void, filter: string, setFilter: (e: string) => void }
) => {

    const [previousStateFlag, setPreviousStateFlag] = useState<boolean>(false);
    const [previousAssetIds, setPreviousAssetIds] = useState<string[]>([]);
    const [previousToScheduleAssetIds, setPreviousToScheduleAssetIds] = useState<string[]>([]);
    const [previousOverdueAssetIds, setPreviousOverdueAssetIds] = useState<string[]>([]);
    const [previousScheduledAssetIds, setPreviousScheduledAssetIds] = useState<string[]>([]);
    const [previousUnderMaintenanceAssetIds, setPreviousUnderMaintenanceAssetIds] = useState<string[]>([]);

    const [toScheduleLoading, setToScheduleLoading] = useState<boolean>(true);
    const [toScheduleAssetIds, setToScheduleAssetIds] = useState<string[]>([]);

    const [overdueLoading, setOverdueLoading] = useState<boolean>(true);
    const [overdueAssetIds, setOverdueAssetIds] = useState<string[]>([]);

    const [scheduledLoading, setScheduledLoading] = useState<boolean>(true);
    const [scheduledAssetIds, setScheduledAssetIds] = useState<string[]>([]);

    const [underMaintenanceLoading, setUnderMaintenanceLoading] = useState<boolean>(true);
    const [underMaintenanceAssetIds, setUnderMaintenanceAssetIds] = useState<string[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            if(filter !== 'toSchedule') setToScheduleLoading(true);
            if(filter !== 'overdue') setOverdueLoading(true);
            if(filter !== 'scheduled') setScheduledLoading(true);
            if(filter !== 'underMaintenance') setUnderMaintenanceLoading(true);
            
            const fetchScheduledPromise = fetchScheduled(assetIds, assets);
            const fetchToSchedulePromise = fetchAvailableToSchedule(assetIds, assets);
            const fetchUndeMaintenancePromise = fetchInProgress(assetIds, assets);
            const fetchOverduePromise = fetchPastDueMaintenance(assetIds, assets);

            if(filter !== 'toSchedule')
                fetchToSchedulePromise.then(([, toScheduleassetIds]) => {
                    setToScheduleAssetIds(toScheduleassetIds);
                    setToScheduleLoading(false);
                });

            if(filter !== 'underMaintenance')
            fetchUndeMaintenancePromise.then(([, assetIds]) => {
                setUnderMaintenanceAssetIds(assetIds);
                setUnderMaintenanceLoading(false);
            });

            if(filter !== 'overdue')
                fetchOverduePromise.then(([, assetIds]) => {
                    setOverdueAssetIds(assetIds);
                    setOverdueLoading(false);
                });
            
            if(filter !== 'underMaintenance')
                fetchScheduledPromise.then(([, assetIds]) => {
                    setScheduledAssetIds(assetIds);
                    setScheduledLoading(false);
                });
        }
        
        if(assetIds.length && !previousStateFlag) fetchData();

        setPreviousStateFlag(false);
    }, [assetIds, assets]);

    const setPreviousData = () => {
        setPreviousAssetIds(initialAssetIds.map(el => el.id));
        setPreviousToScheduleAssetIds(toScheduleAssetIds);
        setPreviousOverdueAssetIds(overdueAssetIds);
        setPreviousScheduledAssetIds(scheduledAssetIds);
        setPreviousUnderMaintenanceAssetIds(underMaintenanceAssetIds);
    }

    const setToPreviousData = () => {
        setPreviousStateFlag(true);
        setAssetIds(previousAssetIds);
        setToScheduleAssetIds(previousToScheduleAssetIds);
        setOverdueAssetIds(previousOverdueAssetIds);
        setScheduledAssetIds(previousScheduledAssetIds);
        setUnderMaintenanceAssetIds(previousUnderMaintenanceAssetIds);
    };

    return (
        <StatsWidget className="card">
            <StatsWidget.Header>Manutenções</StatsWidget.Header>
            <StatsWidget.Body className="mt-4">
                <StatsWidgetNumber
                    className={`${toScheduleLoading ? `animate-pulse` : ``} ${filter !== '' && filter !== 'toSchedule' ? `` : 'cursor-pointer'}`}
                    value={toScheduleLoading ?
                        <div className="width-30 height-40 bg-gray-300 rounded mb-8"></div> :
                        <span className={filter !== '' && filter !== 'toSchedule' ? `text-light` : 'text-color-status-driving'}>{toScheduleAssetIds.length}</span>
                    }
                    label={toScheduleLoading ?
                        <div className="width-70 h-8 bg-gray-300 rounded"></div> :
                        <span className={filter !== '' && filter !== 'toSchedule' ? `text-light` : ''}>Agendar</span>
                    }
                    onClick={() => {
                        if(filter !== 'toSchedule' && filter !== '') return;
                        if(filter !== 'toSchedule') [setFilter('toSchedule'), setPreviousData(), setAssetIds(toScheduleAssetIds)];
                        else setToPreviousData(), setFilter('');
                    }}
                />
                <StatsWidgetSpacer />
                <StatsWidgetNumber
                    className={`${overdueLoading ? `animate-pulse` : ``} ${filter !== '' && filter !== 'overdue' ? `` : 'cursor-pointer'}`}
                    value={overdueLoading ?
                        <div className="width-30 height-40 bg-gray-300 rounded mb-8"></div> :
                        <span className={filter !== '' && filter !== 'overdue' ? `text-light` : 'text-color-danger'}>{overdueAssetIds.length}</span>
                    }
                    label={overdueLoading ?
                        <div className="width-70 h-8 bg-gray-300 rounded"></div> :
                        <span className={filter !== '' && filter !== 'overdue' ? `text-light` : ''}>Atrasadas</span>
                    }
                    onClick={() => {
                        if(filter !== 'overdue' && filter !== '') return;
                        if(filter !== 'overdue') [setFilter('overdue'), setPreviousData(), setAssetIds(overdueAssetIds)]
                        else setToPreviousData(), setFilter('');
                    }}
                />
            </StatsWidget.Body>
            <StatsWidget.Body>
                <StatsWidgetNumber
                    className={`${scheduledLoading ? `animate-pulse` : ``} ${filter !== '' && filter !== 'scheduled' ? `` : 'cursor-pointer'}`}
                    value={scheduledLoading ?
                        <div className="width-30 height-40 bg-gray-300 rounded mb-8"></div> :
                        <span className={filter !== '' && filter !== 'scheduled' ? `text-light` : ''}>{scheduledAssetIds.length}</span>
                    }
                    label={scheduledLoading ?
                        <div className="width-100 h-8 bg-gray-300 rounded"></div> :
                        <span className={filter !== '' && filter !== 'scheduled' ? `text-light` : ''}>Agendadas</span>
                    }
                    onClick={() => {
                        if(filter !== 'scheduled' && filter !== '') return;
                        if(filter !== 'scheduled') [setFilter('scheduled'), setPreviousData(), setAssetIds(scheduledAssetIds)]
                        else setToPreviousData(), setFilter('');
                    }}
                />
                <StatsWidgetSpacer />
                <StatsWidgetNumber
                    className={`${underMaintenanceLoading ? `animate-pulse` : ``} ${filter !== '' && filter !== 'underMaintenance' ? `` : 'cursor-pointer'}`}
                    value={underMaintenanceLoading ?
                        <div className="width-30 height-40 bg-gray-300 rounded mb-8"></div> :
                        <span className={filter !== '' && filter !== 'underMaintenance' ? `text-light` : ''}>{underMaintenanceAssetIds.length}</span>
                    }
                    label={underMaintenanceLoading ?
                        <div className="width-100 h-8 bg-gray-300 rounded"></div> :
                        <span className={filter !== '' && filter !== 'underMaintenance' ? `text-light` : ''}>Em andamento</span>
                    }
                    onClick={() => {
                        if(filter !== 'underMaintenance' && filter !== '') return;
                        if(filter !== 'underMaintenance') [setFilter('underMaintenance'), setPreviousData(), setAssetIds(underMaintenanceAssetIds)]
                        else setToPreviousData(), setFilter('');
                    }}
                />
            </StatsWidget.Body>
        </StatsWidget>
    )
}

export default MaintenanceBigNumbers;