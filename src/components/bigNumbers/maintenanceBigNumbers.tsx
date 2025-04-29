import { useEffect, useState } from "react";
import StatsWidget from "@rio-cloud/rio-uikit/StatsWidget";
import StatsWidgetNumber from "@rio-cloud/rio-uikit/StatsWidgetNumber";
import StatsWidgetSpacer from "@rio-cloud/rio-uikit/StatsWidgetSpacer";

import { fetchAvailableToSchedule, fetchInProgress, fetchDelayedMaintenance, fetchScheduled } from "../../api/fetchBigNumbers";
import { IAssetSummary } from "../../api/fetchMaintenance";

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
        disabled,
        bigTableLoading,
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
            disabled?: boolean,
            bigTableLoading?: boolean,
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

        if (assetIds.length && !dataLoaded) fetchData();
    }, [assetIds]);

    const getBigNumberValue = (bigNumberAssetIds: string[]): number => {
        if (!disabled) return bigNumberAssetIds.length;
        return bigNumberAssetIds.filter((id: string) => assetIds.includes(id)).length;
    }

    return (
        <StatsWidget className="card">
            <StatsWidget.Header>Manutenções</StatsWidget.Header>
            <StatsWidget.Body className="mt-4">
                <StatsWidgetNumber
                    className={`${toScheduleLoading || bigTableLoading ? `animate-pulse` : ``} ${filter !== '' && filter !== 'toSchedule' ? `` : 'cursor-pointer'}`}
                    value={toScheduleLoading || bigTableLoading ?
                        <div className="width-30 height-40 bg-gray-300 rounded mb-8"></div> :
                        <span className={(filter !== '' && filter !== 'toSchedule') || disabled ? `text-color-lighter` : 'text-color-status-driving'}>{getBigNumberValue(toScheduleAssetIds)}</span>
                    }
                    label={toScheduleLoading || bigTableLoading ?
                        <div className="width-70 h-8 bg-gray-300 rounded"></div> :
                        <span className={(filter !== '' && filter !== 'toSchedule') || disabled ? `text-color-lighter` : ''}>Agendar</span>
                    }
                    onClick={() => {
                        if ((filter !== 'toSchedule' && filter !== '') || disabled) return;
                        if (filter !== 'toSchedule') [setFilter('toSchedule'), setAssetIds(toScheduleAssetIds)];
                        else[setFilter(''), setAssetIds(undefined)];
                    }}
                />
                <StatsWidgetSpacer />
                <StatsWidgetNumber
                    className={`${delayedMaintenanceLoading || bigTableLoading ? `animate-pulse` : ``} ${filter !== '' && filter !== 'delayedMaintenance' ? `` : 'cursor-pointer'}`}
                    value={delayedMaintenanceLoading || bigTableLoading ?
                        <div className="width-30 height-40 bg-gray-300 rounded mb-8"></div> :
                        <span className={(filter !== '' && filter !== 'delayedMaintenance') || disabled ? `text-color-lighter` : 'text-color-danger'}>{getBigNumberValue(delayedMaintenanceAssetIds)}</span>
                    }
                    label={delayedMaintenanceLoading || bigTableLoading ?
                        <div className="width-70 h-8 bg-gray-300 rounded"></div> :
                        <span className={(filter !== '' && filter !== 'delayedMaintenance') || disabled ? `text-color-lighter` : ''}>Atrasadas</span>
                    }
                    onClick={() => {
                        if ((filter !== 'delayedMaintenance' && filter !== '') || disabled) return;
                        if (filter !== 'delayedMaintenance') [setFilter('delayedMaintenance'), setAssetIds(delayedMaintenanceAssetIds)]
                        else[setFilter(''), setAssetIds(undefined)];
                    }}
                />
            </StatsWidget.Body>
            <StatsWidget.Body>
                <StatsWidgetNumber
                    className={`${scheduledLoading || bigTableLoading ? `animate-pulse` : ``} ${filter !== '' && filter !== 'scheduled' ? `` : 'cursor-pointer'}`}
                    value={scheduledLoading || bigTableLoading ?
                        <div className="width-30 height-40 bg-gray-300 rounded mb-8"></div> :
                        <span className={(filter !== '' && filter !== 'scheduled') || disabled ? `text-color-lighter` : ''}>{getBigNumberValue(scheduledAssetIds)}</span>
                    }
                    label={scheduledLoading || bigTableLoading ?
                        <div className="width-100 h-8 bg-gray-300 rounded"></div> :
                        <span className={(filter !== '' && filter !== 'scheduled') || disabled ? `text-color-lighter` : ''}>Agendadas</span>
                    }
                    onClick={() => {
                        if ((filter !== 'scheduled' && filter !== '') || disabled) return;
                        if (filter !== 'scheduled') [setFilter('scheduled'), setAssetIds(scheduledAssetIds)]
                        else[setFilter(''), setAssetIds(undefined)];
                    }}
                />
                <StatsWidgetSpacer />
                <StatsWidgetNumber
                    className={`${underMaintenanceLoading || bigTableLoading ? `animate-pulse` : ``} ${filter !== '' && filter !== 'underMaintenance' ? `` : 'cursor-pointer'}`}
                    value={underMaintenanceLoading || bigTableLoading ?
                        <div className="width-30 height-40 bg-gray-300 rounded mb-8"></div> :
                        <span className={(filter !== '' && filter !== 'underMaintenance') || disabled ? `text-color-lighter` : ''}>{getBigNumberValue(underMaintenanceAssetIds)}</span>
                    }
                    label={underMaintenanceLoading || bigTableLoading ?
                        <div className="width-100 h-8 bg-gray-300 rounded"></div> :
                        <span className={(filter !== '' && filter !== 'underMaintenance') || disabled ? `text-color-lighter` : ''}>Em manutenção</span>
                    }
                    onClick={() => {
                        if ((filter !== 'underMaintenance' && filter !== '') || disabled) return;
                        if (filter !== 'underMaintenance') [setFilter('underMaintenance'), setAssetIds(underMaintenanceAssetIds)]
                        else[setFilter(''), setAssetIds(undefined)];
                    }}
                />
            </StatsWidget.Body>
        </StatsWidget>
    )
}

export default MaintenanceBigNumbers;