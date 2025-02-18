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

    const [toSchedule, setToSchedule] = useState<number>(0);
    const [toScheduleLoading, setToScheduleLoading] = useState<boolean>(true);
    const [toScheduleAssetIds, setToScheduleAssetIds] = useState<string[]>([]);

    const [overdue, setOverdue] = useState<number>(0);
    const [overdueLoading, setOverdueLoading] = useState<boolean>(true);
    const [overdueAssetIds, setOverdueAssetIds] = useState<string[]>([]);

    const [scheduled, setScheduled] = useState<number>(0);
    const [scheduledLoading, setScheduledLoading] = useState<boolean>(true);
    const [scheduledAssetIds, setScheduledAssetIds] = useState<string[]>([]);

    const [underMaintenance, setUnderMaintenance] = useState<number>(0);
    const [underMaintenanceLoading, setUnderMaintenanceLoading] = useState<boolean>(true);
    const [underMaintenanceAssetIds, setUnderMaintenanceAssetIds] = useState<string[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            setToScheduleLoading(true);
            setOverdueLoading(true);
            setScheduledLoading(true);
            setUnderMaintenanceLoading(true);
            
            const fetchScheduledPromise = fetchScheduled(assetIds, assets);
            const fetchToSchedulePromise = fetchAvailableToSchedule(assetIds, assets);
            const fetchUndeMaintenancePromise = fetchInProgress(assetIds, assets);
            const fetchOverduePromise = fetchPastDueMaintenance(assetIds, assets);

            fetchToSchedulePromise.then(([toSchedule, toScheduleassetIds]) => {
                setToSchedule(toSchedule);
                setToScheduleAssetIds(toScheduleassetIds);
                setScheduled(0);
                setScheduledAssetIds(assetIds.filter(id => !toScheduleassetIds.includes(id)));

                setToScheduleLoading(false);
                setScheduledLoading(false);
            });

            fetchUndeMaintenancePromise.then(([underMaintenance, assetIds]) => {
                setUnderMaintenance(underMaintenance);
                setUnderMaintenanceAssetIds(assetIds);
                setUnderMaintenanceLoading(false);
            });

            fetchOverduePromise.then(([overdue, assetIds]) => {
                setOverdue(overdue);
                setOverdueAssetIds(assetIds);
                setOverdueLoading(false);
            });
            
            fetchScheduledPromise.then(([scheduled, assetIds]) => {
                setScheduled(scheduled);
                setScheduledAssetIds(assetIds);
                setScheduledLoading(false);
            });
        }
        
        if(assetIds.length) fetchData();
    }, [assetIds, assets]);

    return (
        <StatsWidget className="card">
            <StatsWidget.Header>Manutenções</StatsWidget.Header>
            <StatsWidget.Body className="mt-4">
                <StatsWidgetNumber
                    className={`${toScheduleLoading ? `animate-pulse` : ``} ${filter !== '' && filter !== 'toSchedule' ? `` : 'cursor-pointer'}`}
                    value={toScheduleLoading ?
                        <div className="width-30 height-40 bg-gray-300 rounded mb-8"></div> :
                        <span className={filter !== '' && filter !== 'toSchedule' ? `text-light` : 'text-color-status-driving'}>{toSchedule}</span>
                    }
                    label={toScheduleLoading ?
                        <div className="width-70 h-8 bg-gray-300 rounded"></div> :
                        <span className={filter !== '' && filter !== 'toSchedule' ? `text-light` : ''}>Agendar</span>
                    }
                    onClick={() => {
                        if(filter !== 'toSchedule' && filter !== '') return;
                        if(filter !== 'toSchedule') [setFilter('toSchedule'), setAssetIds(toScheduleAssetIds)];
                        else setAssetIds(initialAssetIds.map(el => el.id)), setFilter('');
                    }}
                />
                <StatsWidgetSpacer />
                <StatsWidgetNumber
                    className={`${overdueLoading ? `animate-pulse` : ``} ${filter !== '' && filter !== 'overdue' ? `` : 'cursor-pointer'}`}
                    value={overdueLoading ?
                        <div className="width-30 height-40 bg-gray-300 rounded mb-8"></div> :
                        <span className={filter !== '' && filter !== 'overdue' ? `text-light` : 'text-color-danger'}>{overdue}</span>
                    }
                    label={overdueLoading ?
                        <div className="width-70 h-8 bg-gray-300 rounded"></div> :
                        <span className={filter !== '' && filter !== 'overdue' ? `text-light` : ''}>Atrasadas</span>
                    }
                    onClick={() => {
                        if(filter !== 'overdue' && filter !== '') return;
                        if(filter !== 'overdue') [setFilter('overdue'), setAssetIds(overdueAssetIds)]
                        else setAssetIds(initialAssetIds.map(el => el.id)), setFilter('');
                    }}
                />
            </StatsWidget.Body>
            <StatsWidget.Body>
                <StatsWidgetNumber
                    className={`${scheduledLoading ? `animate-pulse` : ``} ${filter !== '' && filter !== 'scheduled' ? `` : 'cursor-pointer'}`}
                    value={scheduledLoading ?
                        <div className="width-30 height-40 bg-gray-300 rounded mb-8"></div> :
                        <span className={filter !== '' && filter !== 'scheduled' ? `text-light` : ''}>{scheduled}</span>
                    }
                    label={scheduledLoading ?
                        <div className="width-100 h-8 bg-gray-300 rounded"></div> :
                        <span className={filter !== '' && filter !== 'scheduled' ? `text-light` : ''}>Agendadas</span>
                    }
                    onClick={() => {
                        if(filter !== 'scheduled' && filter !== '') return;
                        if(filter !== 'scheduled') [setFilter('scheduled'), setAssetIds(scheduledAssetIds)]
                        else setAssetIds(initialAssetIds.map(el => el.id)), setFilter('');
                    }}
                />
                <StatsWidgetSpacer />
                <StatsWidgetNumber
                    className={`${underMaintenanceLoading ? `animate-pulse` : ``} ${filter !== '' && filter !== 'underMaintenance' ? `` : 'cursor-pointer'}`}
                    value={underMaintenanceLoading ?
                        <div className="width-30 height-40 bg-gray-300 rounded mb-8"></div> :
                        <span className={filter !== '' && filter !== 'underMaintenance' ? `text-light` : ''}>{underMaintenance}</span>
                    }
                    label={underMaintenanceLoading ?
                        <div className="width-100 h-8 bg-gray-300 rounded"></div> :
                        <span className={filter !== '' && filter !== 'underMaintenance' ? `text-light` : ''}>Em andamento</span>
                    }
                    onClick={() => {
                        if(filter !== 'underMaintenance' && filter !== '') return;
                        if(filter !== 'underMaintenance') [setFilter('underMaintenance'), setAssetIds(underMaintenanceAssetIds)]
                        else setAssetIds(initialAssetIds.map(el => el.id)), setFilter('');
                    }}
                />
            </StatsWidget.Body>
        </StatsWidget>
    )
}

export default MaintenanceBigNumbers;