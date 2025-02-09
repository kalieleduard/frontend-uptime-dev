import { useEffect, useState } from "react";
import StatsWidget from "@rio-cloud/rio-uikit/StatsWidget";
import StatsWidgetNumber from "@rio-cloud/rio-uikit/StatsWidgetNumber";
import StatsWidgetSpacer from "@rio-cloud/rio-uikit/StatsWidgetSpacer";
import { IMaintenanceFilter } from "../../../../../services/fleetManager/maintenanceTableService";
import { fetchAvailableToSchedule, fetchInProgress, fetchPastDueMaintenance } from "../../../../../api/fleetManager/fetchBigNumbers";

const MaintenanceBigNumbers = ({ assetIds }: { assetIds: string[] }) => {

    const [toSchedule, setToSchedule] = useState<number>(0);
    const [toScheduleLoading, setToScheduleLoading] = useState<boolean>(true);

    const [overdue, setOverdue] = useState<number>(0);
    const [overdueLoading, setOverdueLoading] = useState<boolean>(true);

    const [scheduled, setScheduled] = useState<number>(0);
    const [scheduledLoading, setScheduledLoading] = useState<boolean>(true);

    const [underMaintenance, setUnderMaintenance] = useState<number>(0);
    const [underMaintenanceLoading, setUnderMaintenanceLoading] = useState<boolean>(true);

    useEffect(() => {
        const fetchData = async () => {
            setToScheduleLoading(true);
            setOverdueLoading(true);
            setScheduledLoading(true);
            setUnderMaintenanceLoading(true);
            
            const fetchToSchedulePromise = fetchAvailableToSchedule(assetIds);
            const fetchUndeMaintenancePromise = fetchInProgress(assetIds);
            const fetchOverduePromise = fetchPastDueMaintenance(assetIds);

            fetchToSchedulePromise.then((toSchedule) => {
                setToSchedule(toSchedule);
                setScheduled(0);

                setToScheduleLoading(false);
                setScheduledLoading(false);
            });

            fetchUndeMaintenancePromise.then((underMaintenance) => {
                setUnderMaintenance(underMaintenance);
                setUnderMaintenanceLoading(false);
            });

            fetchOverduePromise.then((overdue) => {
                setOverdue(overdue);
                setOverdueLoading(false);
            });
        }

        if(assetIds.length) fetchData();
    }, [assetIds]);

    const setMaintenanceFilter = (prop: string, value?: boolean): IMaintenanceFilter => ({
        toSchedule: prop === 'toSchedule' ? value : undefined,
        overdue: prop === 'overdue' ? value : undefined,
        scheduled: prop === 'scheduled' ? value : undefined,
        inProgress: prop === 'inProgress' ? value : undefined,
    });

    return (
        <StatsWidget className="card">
            <StatsWidget.Header>Manutenções</StatsWidget.Header>
            <StatsWidget.Body className="mt-4">
                <StatsWidgetNumber
                    className={`${toScheduleLoading ? `animate-pulse` : `cursor-pointer text-color-status-driving`}`}
                    value={toScheduleLoading ?
                        <div className="width-30 height-40 bg-gray-300 rounded mb-8"></div> :
                        toSchedule
                    }
                    label={toScheduleLoading ?
                        <div className="width-70 h-8 bg-gray-300 rounded"></div> :
                        <span>Agendar</span>
                    }
                    onClick={() => {
                        // setAssetFilter({
                        //     ...assetFilter,
                        //     maintenanceFilters: setMaintenanceFilter('toSchedule', assetFilter.maintenanceFilters?.toSchedule === true ? undefined : true),
                        // })
                    }}
                />
                <StatsWidgetSpacer />
                <StatsWidgetNumber
                    className={`${overdueLoading ? `animate-pulse` : `cursor-pointer text-color-danger`}`}
                    value={overdueLoading ?
                        <div className="width-30 height-40 bg-gray-300 rounded mb-8"></div> :
                        overdue
                    }
                    label={overdueLoading ?
                        <div className="width-70 h-8 bg-gray-300 rounded"></div> :
                        <span>Atrasadas</span>
                    }
                    onClick={() => {
                        // setAssetFilter({
                        //     ...assetFilter,
                        //     maintenanceFilters: setMaintenanceFilter('overdue', assetFilter.maintenanceFilters?.overdue === true ? undefined : true)
                        // })
                    }}
                />
            </StatsWidget.Body>
            <StatsWidget.Body>
                <StatsWidgetNumber
                    className={`${scheduledLoading ? `animate-pulse` : `cursor-pointer`}`}
                    value={scheduledLoading ?
                        <div className="width-30 height-40 bg-gray-300 rounded mb-8"></div> :
                        scheduled
                    }
                    label={scheduledLoading ?
                        <div className="width-100 h-8 bg-gray-300 rounded"></div> :
                        <span>Agendadas</span>
                    }
                    onClick={() => {
                        // setAssetFilter({
                        //     ...assetFilter,
                        //     maintenanceFilters: setMaintenanceFilter('scheduled', assetFilter.maintenanceFilters?.scheduled === true ? undefined : true)
                        // })
                    }}
                />
                <StatsWidgetSpacer />
                <StatsWidgetNumber
                    className={`${underMaintenanceLoading ? `animate-pulse` : `cursor-pointer`}`}
                    value={underMaintenanceLoading ?
                        <div className="width-30 height-40 bg-gray-300 rounded mb-8"></div> :
                        underMaintenance
                    }
                    label={underMaintenanceLoading ?
                        <div className="width-100 h-8 bg-gray-300 rounded"></div> :
                        <span>Em andamento</span>
                    }
                    onClick={() => {
                        // setAssetFilter({
                        //     ...assetFilter,
                        //     maintenanceFilters: setMaintenanceFilter('inProgress', assetFilter.maintenanceFilters?.inProgress === true ? undefined : true)
                        // })
                    }}
                />
            </StatsWidget.Body>
        </StatsWidget>
    )
}

export default MaintenanceBigNumbers;