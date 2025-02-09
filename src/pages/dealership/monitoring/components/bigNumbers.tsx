import { useEffect, useState } from "react";
import { BigNumberFilterEnum } from "../../../../enums/controlTower/bigNumberFilter";
import { Asset, BigTableAsset } from "../../../../models/dealership/asset";
import { fetchAttentionScores, fetchAvailableToSchedule, fetchInProgress, fetchPastDueMaintenance } from "../../../../api/dealership/fetchBigNumbers";

export interface IBigNumberProps {
    assetIds: string[];
    assets: BigTableAsset[];
    setFilteredAssets: (assets: BigTableAsset[]) => void;
}

export const BigNumbers = ({ assetIds, assets, setFilteredAssets }: IBigNumberProps) => {
    const [bigNumberFilter, setBigNumberFilter] = useState<BigNumberFilterEnum | undefined>();

    const [attentionScores, setAttentionScores] = useState<number[]>([0, 0]);
        const [attencionScoresLoading, setAttentionScoresLoading] = useState<boolean>(true);
        
        const [inProgress, setInProgress] = useState<number>(0);
        const [inProgressLoading, setInProgressLoading] = useState<boolean>(true);
        
        const [dueMaintenance, setDueMaintenance] = useState<number>(0);
        const [dueMaintenanceLoading, setDueMaintenanceLoading] = useState<boolean>(true);
        
        const [toSchedule, setToSchedule] = useState<number>(0);
        const [toScheduleLoading, setToScheduleLoading] = useState<boolean>(true);
    
        const checkupScheduleInfo = (asset: Asset) => asset.nextCheckups[0];
    
        useEffect(() => {
            const fetchData = async () => {
                setAttentionScoresLoading(true);
                setInProgressLoading(true);
                setDueMaintenanceLoading(true);
                setToScheduleLoading(true);
    
                const fetchAttentionScoresPromise = fetchAttentionScores(assetIds);
                const fetchInProgressPromise = fetchInProgress(assetIds);
                const fetchPastDueMaintenancePromise = fetchPastDueMaintenance(assetIds);
                const fetchAvailableToSchedulePromise = fetchAvailableToSchedule(assetIds);
    
                fetchAttentionScoresPromise.then(attentionScores => {
                    setAttentionScores(attentionScores);
                    setAttentionScoresLoading(false);
                });
    
                fetchInProgressPromise.then(inProgress => {
                    setInProgress(inProgress);
                    setInProgressLoading(false);
                });
    
                fetchPastDueMaintenancePromise.then(dueMaintenance => {
                    setDueMaintenance(dueMaintenance);
                    setDueMaintenanceLoading(false);
                });
    
                fetchAvailableToSchedulePromise.then(toSchedule => {
                    setToSchedule(toSchedule);
                    setToScheduleLoading(false);
                });
            }
    
            if(assetIds.length) fetchData();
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
                                onFilter: () => {
                                    // if (bigNumberFilter === BigNumberFilterEnum.CRITICAL) {
                                    //     setFilteredAssets(assets);
                                    //     setBigNumberFilter(undefined);
                                    // } else {
                                    //     setBigNumberFilter(BigNumberFilterEnum.CRITICAL);
                                    //     setFilteredAssets([]);
                                    // }
                                }
                            },
                            {
                                title: 'VEÍCULOS EM ATENÇÃO BÁSICA',
                                value: attentionScores[1],
                                color: 'warning',
                                choosed: bigNumberFilter === BigNumberFilterEnum.PRIMARY,
                                isLoading: attencionScoresLoading,
                                onFilter: () => {
                                    // if (bigNumberFilter === BigNumberFilterEnum.PRIMARY) {
                                    //     setFilteredAssets(assets);
                                    //     setBigNumberFilter(undefined);
                                    // } else {
                                    //     setBigNumberFilter(BigNumberFilterEnum.PRIMARY);
                                    //     setFilteredAssets([]);
                                    // }
                                }
                            },
                            {
                                title: 'VEÍCULOS EM MANUTENÇÃO',
                                value: inProgress,
                                color: 'highlight',
                                choosed: bigNumberFilter === BigNumberFilterEnum.MAINTENANCE,
                                isLoading: inProgressLoading,
                                onFilter: () => {
                                    // if (bigNumberFilter === BigNumberFilterEnum.MAINTENANCE) {
                                    //     setFilteredAssets(assets);
                                    //     setBigNumberFilter(undefined);
                                    // } else {
                                    //     setBigNumberFilter(BigNumberFilterEnum.MAINTENANCE);
                                    //     setFilteredAssets(assets.filter(asset => checkupScheduleInfo(asset)?.status === "Em manutenção"));
                                    // }
                                }
                            },
                            {
                                title: 'VEÍCULOS COM MANUTENÇÃO VENCIDA',
                                value: dueMaintenance,
                                color: 'danger',
                                choosed: bigNumberFilter === BigNumberFilterEnum.MAINTENANCE_DUE,
                                isLoading: dueMaintenanceLoading,
                                onFilter: () => {
                                    // if (bigNumberFilter === BigNumberFilterEnum.MAINTENANCE_DUE) {
                                    //     setFilteredAssets(assets);
                                    //     setBigNumberFilter(undefined);
                                    // } else {
                                    //     setBigNumberFilter(BigNumberFilterEnum.MAINTENANCE_DUE)
                                    //     setFilteredAssets(assets.filter(asset => (checkupScheduleInfo(asset)?.date != null) && (checkupScheduleInfo(asset)?.date! < new Date()) && checkupScheduleInfo(asset)?.status !== "Em manutenção"));
                                    // }
                                }
                            },
                            {
                                title: 'VEÍCULOS EM SOS',
                                value: 0,
                                color: 'highlight',
                                choosed: bigNumberFilter === BigNumberFilterEnum.SOS,
                                isLoading: false,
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
                                onFilter: () => {
                                    // if (bigNumberFilter === BigNumberFilterEnum.SCHEDULING) {
                                    //     setFilteredAssets(assets);
                                    //     setBigNumberFilter(undefined);
                                    // } else {
                                    //     setBigNumberFilter(BigNumberFilterEnum.SCHEDULING);
                                    //     setFilteredAssets(assets.filter(asset => checkupScheduleInfo(asset)?.date == null));
                                    // }
                                }
                            },
                        ].map((bigNumber, index) => (
                            bigNumber.isLoading ?
                                <div
                                    key={index}
                                    style={{ width: '280px', height: '120px', paddingTop: '35px' }}
                                    className={`items-center justify-center shadow-smooth rounded bg-white`}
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
                                    className={`flex items-center justify-center shadow-smooth rounded bg-white cursor-pointer`}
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