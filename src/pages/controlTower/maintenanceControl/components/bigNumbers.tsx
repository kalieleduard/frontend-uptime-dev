import { useEffect, useState } from "react";
import { BigNumberFilterEnum } from "../../../../enums/controlTower/bigNumberFilter";
import { fetchAttentionScores, fetchAvailableToSchedule, fetchInProgress, fetchPastDueMaintenance } from "../../../../api/controlTower/fetchBigNumbers";
import { fetchAssets } from "../../../../api/fleetManager/fetchAssets";
import { AssetSummary } from "../../../../models/controlTower/asset";

export interface IBigNumberProps {
    assetIds: string[];
    setAssetIds: (e: string[]) => void;
}

export const BigNumbers = ({ assetIds, setAssetIds }: IBigNumberProps) => {
    const [initialAssetIds, setInitialAssetIds] = useState<AssetSummary[]>([]);

    const [bigNumberFilter, setBigNumberFilter] = useState<BigNumberFilterEnum | undefined>();

    const [attentionScores, setAttentionScores] = useState<number[]>([0, 0]);
    const [attencionScoresLoading, setAttentionScoresLoading] = useState<boolean>(true);
    const [attencionScoresAssetIds, setAttentionScoresAssetIds] = useState<string[][]>([[], []]);

    const [inProgress, setInProgress] = useState<number>(0);
    const [inProgressLoading, setInProgressLoading] = useState<boolean>(true);
    const [inProgressAssetIds, setInProgressAssetIds] = useState<string[]>([]);

    const [dueMaintenance, setDueMaintenance] = useState<number>(0);
    const [dueMaintenanceLoading, setDueMaintenanceLoading] = useState<boolean>(true);
    const [dueMaintenanceAssetIds, setDueMaintenanceAssetIds] = useState<string[]>([]);

    const [toSchedule, setToSchedule] = useState<number>(0);
    const [toScheduleLoading, setToScheduleLoading] = useState<boolean>(true);
    const [toScheduleAssetIds, setToScheduleAssetIds] = useState<string[]>([]);

    // const checkupScheduleInfo = (asset: Asset) => asset.nextCheckups[0];

    useEffect(() => {
        const fetchData = async () => {
            setAttentionScoresLoading(true);
            setInProgressLoading(true);
            setDueMaintenanceLoading(true);
            setToScheduleLoading(true);

            const initialAssetIds = await fetchAssets();
            setInitialAssetIds(initialAssetIds);

            const fetchAttentionScoresPromise = fetchAttentionScores(assetIds);
            const fetchInProgressPromise = fetchInProgress(assetIds, initialAssetIds);
            const fetchPastDueMaintenancePromise = fetchPastDueMaintenance(assetIds);
            const fetchAvailableToSchedulePromise = fetchAvailableToSchedule(assetIds, initialAssetIds);

            fetchAttentionScoresPromise.then(([attentionScores, criticalScores]) => {
                setAttentionScores([attentionScores[0], criticalScores[0]]);
                setAttentionScoresAssetIds([attentionScores[1], criticalScores[1]]);
                setAttentionScoresLoading(false);
            });

            fetchInProgressPromise.then(([inProgress, inProgressAssetIds]) => {
                setInProgress(inProgress);
                setInProgressAssetIds(inProgressAssetIds);
                setInProgressLoading(false);
            });

            fetchPastDueMaintenancePromise.then(([dueMaintenance, pastDueMaintenanceAssetIds]) => {
                setDueMaintenance(dueMaintenance);
                setDueMaintenanceAssetIds(pastDueMaintenanceAssetIds);
                setDueMaintenanceLoading(false);
            });

            fetchAvailableToSchedulePromise.then(([toSchedule, availableToScheduleAssetIds]) => {
                setToSchedule(toSchedule);
                setToScheduleAssetIds(availableToScheduleAssetIds);
                setToScheduleLoading(false);
            });
        }

        if (assetIds.length) fetchData();
    }, [assetIds]);

    return (
        <div className="overflow-x-auto padding-20 w-full">
            <div style={{ width: '1805px' }} className="flex gap-25">
                {
                    [
                        {
                            title: 'VEÍCULOS EM ATENÇÃO CRÍTICA',
                            value: attentionScores[0],
                            color: 'danger',
                            choosed: bigNumberFilter === BigNumberFilterEnum.CRITICAL,
                            isLoading: attencionScoresLoading,
                            enableToFilter: true,
                            onFilter: () => {
                                if (bigNumberFilter !== BigNumberFilterEnum.CRITICAL && bigNumberFilter !== undefined) return;
                                if (bigNumberFilter !== BigNumberFilterEnum.CRITICAL) [setBigNumberFilter(BigNumberFilterEnum.CRITICAL), setAssetIds(attencionScoresAssetIds[0])];
                                else setAssetIds(initialAssetIds.map(el => el.id)), setBigNumberFilter(undefined);
                            }
                        },
                        {
                            title: 'VEÍCULOS EM ATENÇÃO BÁSICA',
                            value: attentionScores[1],
                            color: 'warning',
                            choosed: bigNumberFilter === BigNumberFilterEnum.PRIMARY,
                            isLoading: attencionScoresLoading,
                            enableToFilter: true,
                            onFilter: () => {
                                if (bigNumberFilter !== BigNumberFilterEnum.PRIMARY && bigNumberFilter !== undefined) return;
                                if (bigNumberFilter !== BigNumberFilterEnum.PRIMARY) [setBigNumberFilter(BigNumberFilterEnum.PRIMARY), setAssetIds(attencionScoresAssetIds[1])];
                                else setAssetIds(initialAssetIds.map(el => el.id)), setBigNumberFilter(undefined);
                            }
                        },
                        {
                            title: 'VEÍCULOS EM MANUTENÇÃO',
                            value: inProgress,
                            color: 'highlight',
                            choosed: bigNumberFilter === BigNumberFilterEnum.MAINTENANCE,
                            isLoading: inProgressLoading,
                            enableToFilter: true,
                            onFilter: () => {
                                if (bigNumberFilter !== BigNumberFilterEnum.MAINTENANCE && bigNumberFilter !== undefined) return;
                                if (bigNumberFilter !== BigNumberFilterEnum.MAINTENANCE) [setBigNumberFilter(BigNumberFilterEnum.MAINTENANCE), setAssetIds(inProgressAssetIds)];
                                else setAssetIds(initialAssetIds.map(el => el.id)), setBigNumberFilter(undefined);
                            }
                        },
                        {
                            title: 'VEÍCULOS COM MANUTENÇÃO VENCIDA',
                            value: dueMaintenance,
                            color: 'danger',
                            choosed: bigNumberFilter === BigNumberFilterEnum.MAINTENANCE_DUE,
                            isLoading: dueMaintenanceLoading,
                            enableToFilter: true,
                            onFilter: () => {
                                if (bigNumberFilter !== BigNumberFilterEnum.MAINTENANCE_DUE && bigNumberFilter !== undefined) return;
                                if (bigNumberFilter !== BigNumberFilterEnum.MAINTENANCE_DUE) [setBigNumberFilter(BigNumberFilterEnum.MAINTENANCE_DUE), setAssetIds(dueMaintenanceAssetIds)];
                                else setAssetIds(initialAssetIds.map(el => el.id)), setBigNumberFilter(undefined);
                            }
                        },
                        {
                            title: 'VEÍCULOS EM SOS',
                            value: 0,
                            color: 'highlight',
                            choosed: bigNumberFilter === BigNumberFilterEnum.SOS,
                            isLoading: false,
                            enableToFilter: false,
                            onFilter: () => {
                                // if (bigNumberFilter === BigNumberFilterEnum.SOS) {
                                //     setFilteredAssets(assets);
                                //     setBigNumberFilter(undefined);
                                // } else {
                                //     setBigNumberFilter(BigNumberFilterEnum.SOS);
                                //     setFilteredAssets([]);
                                // }
                            }
                        },
                        {
                            title: 'VEÍCULOS COM AGENDAMENTO DISPONÍVEL',
                            value: toSchedule,
                            color: 'highlight',
                            choosed: bigNumberFilter === BigNumberFilterEnum.SCHEDULING,
                            isLoading: toScheduleLoading,
                            enableToFilter: true,
                            onFilter: () => {
                                if (bigNumberFilter !== BigNumberFilterEnum.SCHEDULING && bigNumberFilter !== undefined) return;
                                if (bigNumberFilter !== BigNumberFilterEnum.SCHEDULING) [setBigNumberFilter(BigNumberFilterEnum.SCHEDULING), setAssetIds(toScheduleAssetIds)];
                                else setAssetIds(initialAssetIds.map(el => el.id)), setBigNumberFilter(undefined);
                            }
                        },
                    ].map((bigNumber, index) => (
                        bigNumber.isLoading ?
                            <div
                                key={index}
                                style={{ width: '280px', height: '120px', paddingTop: '35px' }}
                                className={`items-center justify-center shadow-smooth rounded ${bigNumberFilter && !bigNumber.choosed ? 'bg-lighter' : `bg-white`}`}
                            >
                                <div className={`padding-left-15  flex flex-col animate-pulse border-color-${bigNumber.color} ${bigNumber.choosed === true ? 'border-l-8' : 'border-l-4'} `}>
                                    <div className="grid grid-cols-3">
                                        <div className="col-span-2">
                                            <div className="w-3/4 h-8 bg-gray-300 mb-2 rounded"></div>
                                            <div className="w-1/2 h-8 bg-gray-300 rounded"></div>
                                        </div>
                                        <div className="w-3/4 h-16 bg-gray-300 mb-2 rounded"></div>
                                    </div>
                                </div>
                            </div> :
                            <div
                                key={index}
                                style={{ width: '280px', height: '120px' }}
                                className={`flex items-center justify-center shadow-smooth rounded ${bigNumberFilter && !bigNumber.choosed ? 'bg-lighter' : `bg-white ${[4].includes(index) ? '' : 'cursor-pointer'}`}`}
                                onClick={bigNumber.onFilter}
                            >
                                <div className="flex w-full justify-between" style={{ height: '80px' }}>
                                    <div
                                        className={`border-color-${bigNumber.color} ${bigNumber.choosed === true ? 'border-l-8' : 'border-l-4'} text-size-h5 padding-left-25 text-color-dark flex items-center`}

                                    >
                                        {bigNumber.title}
                                    </div>
                                    <div className="text-size-h2 text-bold padding-right-25 text-color-highlight flex items-center">
                                        {bigNumber.value}
                                    </div>
                                </div>
                            </div>

                    ))
                }
            </div>
        </div>
    )
}