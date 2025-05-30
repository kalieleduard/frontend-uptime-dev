import { useEffect, useMemo, useState } from "react";
import { debounce } from "lodash";
import { AverageTimeOccurrenceAnalytics, BigNumberOccurrence, Occurrence, OccurrenceStep, QuantityOccurrenceAnalytics } from "../models/occurrence";
import { fetchAverageTimeOccurrenceAnalytics, fetchBigNumberOccurrenceAnalytics, fetchOccurenceList, fetchQuantityOccurrenceChartAnalytics } from "../api/fetchOccurence";
import { OccurrenceStepEnum, OccurrenceStepLabelEnum } from "../enums/occurrenceStep";
import { changeOccurrenceStep, createOccurrence, finishOccurrence, updateOccurrence } from "../api/occurrence";
import { fetchParts } from "../api/fetchParts";
import { fetchDtcModules } from "../api/fetchDtcModules";

function useOccurrence(userRole: 'TOWER' | 'CONSULTANT' | 'MANAGER') {
    const limit = 20;

    const [viewType, setViewType] = useState<"card" | "list">("card");

    const [criticalityFilter, setCriticalityFilter] = useState<string>("");
    const [chassisFilter, setChassisFilter] = useState<string>("");
    const [startDateFilter, setStartDateFilter] = useState<{ start?: string, end?: string } | null>(null);
    const [updateDateFilter, setUpdateDateFilter] = useState<{ start?: string, end?: string } | null>(null);

    const [loading, setLoading] = useState<boolean>(false);

    const [hasMoreData, setHasMoreData] = useState<boolean>(true);
    const [loadingMoreData, setLoadingMoreData] = useState<boolean>(false);
    const [page, setPage] = useState<number>(0);

    const [occurrenceList, setOccurrenceList] = useState<Occurrence[]>([]);

    const [parts, setParts] = useState<{ partNumber: string }[]>([]);
    const [dtcModules, setDtcModules] = useState<{ module: string }[]>([]);

    useEffect(() => {
        setOccurrenceList([]);
        setChartQuantityAnalytics({
            monthly: {},
            daily: {},
        });

        getOccurrenceList({});
        getChartAnalytics();
        getAverageTimeAnalytics();
        getBigNumberAnalytics();

        const fetchPartsAndDtcModules = async () => {
            const parts = await fetchParts();
            const dtcModules = await fetchDtcModules();
            setParts(parts);
            setDtcModules(dtcModules);
        }

        fetchPartsAndDtcModules();
    }, []);

    useEffect(() => {
        getOccurrenceList({localPage: 0});
        getChartAnalytics();
        getAverageTimeAnalytics();
        getBigNumberAnalytics();
    }, [chassisFilter, criticalityFilter]);

    useEffect(() => {
        if (
            startDateFilter?.start && startDateFilter?.end ||
            !startDateFilter?.start && !startDateFilter?.end
        ) {
            getOccurrenceList({localPage: 0});
            getChartAnalytics();
            getAverageTimeAnalytics();
            getBigNumberAnalytics();
        }
    }, [startDateFilter]);

    useEffect(() => {
        if (
            updateDateFilter?.start && updateDateFilter?.end ||
            !updateDateFilter?.start && !updateDateFilter?.end
        ) {
            getOccurrenceList({localPage: 0});
            getChartAnalytics();
            getAverageTimeAnalytics();
            getBigNumberAnalytics();
        }
    }, [updateDateFilter]);

    const searchByChassis = useMemo(() => debounce(async (searchTerm: string) => setChassisFilter(prev => prev = searchTerm), 500), []);

    const getOccurrenceList = async ({localPage}: {localPage?: number}) => {
        if(localPage === 0 || page === 0) setLoading(true);
        else setLoadingMoreData(true);

        const data = await fetchOccurenceList({
            criticalityFilter: criticalityFilter === "undefined" ? undefined : criticalityFilter,
            chassisFilter,
            startDateFilter: startDateFilter?.start,
            endDateFilter: startDateFilter?.end,
            updateDateFilter: updateDateFilter?.start,
            updateDateFilterEnd: updateDateFilter?.end,
        }, userRole, localPage ?? page, limit);
        setOccurrenceList([...(localPage === 0 || page === 0 ? [] : occurrenceList), ...data]);
        setHasMoreData(!(data.length < limit));
        setPage(localPage ? localPage + 1 : page + 1);
        setLoading(false);
        setLoadingMoreData(false);
    }

    const reloadOccurrenceList = async () => {
        setLoading(true);
        const fetchData = async (page: number) => {
            const data = await fetchOccurenceList({
                criticalityFilter: criticalityFilter === "undefined" ? undefined : criticalityFilter,
                chassisFilter,
                startDateFilter: startDateFilter?.start,
                endDateFilter: startDateFilter?.end,
                updateDateFilter: updateDateFilter?.start,
                updateDateFilterEnd: updateDateFilter?.end,
            }, userRole, page, limit);

            return data;
        }

        const updatedOccurrenceList: Occurrence[] = [];
        for (let i = 0; i < page; i++) {
            const data = await fetchData(i);
            updatedOccurrenceList.push(...data);
        }

        setOccurrenceList([
            ...occurrenceList.map(occurrenceEl => updatedOccurrenceList.find(updatedOccurrenceEl => updatedOccurrenceEl.id === occurrenceEl.id) ?? occurrenceEl),
        ]);

        getChartAnalytics();
        getAverageTimeAnalytics();
        getBigNumberAnalytics();

        setLoading(false);
    }

    const changeStep = async (occurrence: Occurrence, from: OccurrenceStepEnum, to: OccurrenceStepEnum): Promise<Occurrence | null> => {
        const toStepEnum = Object.keys(OccurrenceStepEnum).find(key => OccurrenceStepEnum[key as keyof typeof OccurrenceStepEnum] === to) as keyof typeof OccurrenceStepEnum;
        
        setLoading(true);
        try {
            await changeOccurrenceStep(occurrence, to);
            const latest = occurrence.steps?.filter(occurrenceStep => occurrenceStep.step === to).length;
            const newOccurrence = {
                ...occurrence,
                steps: [
                    ...(occurrence.steps ?? []), {
                        id: to,
                        step: to,
                        name: OccurrenceStepLabelEnum[toStepEnum] ?? '',
                        dtStart: new Date(),
                        dtEnd: null,
                        latest,
                    }].map(occurrenceStep => {
                        if (from === to) return occurrenceStep;
                        if (occurrenceStep.step === from) {
                            occurrenceStep.dtEnd = new Date();
                        }
                        return occurrenceStep;
                    })
            };

            const uniqueSteps = newOccurrence.steps
                ?.reduce((acc, curr) => {
                    if (!curr.step) return acc;
                    if (!acc[curr.step] || (acc[curr.step] as OccurrenceStep).latest < (curr as OccurrenceStep).latest) {
                        acc[curr.step] = curr as OccurrenceStep;
                    }
                    return acc;
                }, {} as Record<string, OccurrenceStep>);

            newOccurrence.steps = Object.values(uniqueSteps ?? {});

            // setOccurrenceList(occurrenceList.map(occurrenceEl => occurrenceEl.id === occurrence.id ? newOccurrence as Occurrence : occurrenceEl));
            await reloadOccurrenceList();
            setLoading(false);
            return newOccurrence as Occurrence;
        } catch (error: any) {
            console.error("Erro ao atualizar:", error);
            setLoading(false);
            return null;
        }
    }

    const isValidStep = (requiredFields: string[], occurrence: Occurrence): boolean => {
        if (!occurrence) return false;
        return requiredFields.every(field => {
            const value = occurrence[field as keyof Occurrence];
            return value !== undefined && value !== null && value !== "";
        });
    }

    const getNotFilledRequiredFields = (requiredFields: string[], occurrence: Occurrence): string[] => {
        return requiredFields.filter(field => {
            const value = occurrence[field as keyof Occurrence];
            return value === undefined || value === null || value === "";
        });
    }

    const create = async (occurrence: Occurrence): Promise<boolean> => {
        setLoading(true);
        try {
            occurrence.steps = [
                {
                    name: OccurrenceStepLabelEnum.CALL,
                    step: OccurrenceStepEnum.CALL,
                    dtStart: new Date(),
                    dtEnd: null,
                    latest: 0,
                }
            ]
            const success = await createOccurrence(occurrence);
            // setOccurrenceList([...occurrenceList, occurrence]);
            await reloadOccurrenceList();
            setLoading(false);
            return !!success;
        } catch (error: any) {
            console.error("Erro ao criar:", error);
            setLoading(false);
            return false;
        }
    }

    const save = async (occurrence: Occurrence): Promise<boolean> => {
        try {
            const success = await updateOccurrence(occurrence);
            // setOccurrenceList(occurrenceList.map(occurrenceEl => occurrenceEl.id === occurrence.id ? occurrence : occurrenceEl));
            await reloadOccurrenceList();
            return !!success;
        } catch (error: any) {
            console.error("Erro ao salvar:", error);
            return false;
        }
    }

    const finish = async (occurrence: Occurrence): Promise<boolean> => {
        try {
            await finishOccurrence(occurrence);
            
            const latest = occurrence.steps?.filter(occurrenceStep => occurrenceStep.step === OccurrenceStepEnum.RELEASE).length;
            const newOccurrence = {
                ...occurrence,
                steps: [
                    ...(occurrence.steps ?? []).map(occurrenceStep => {
                        if (occurrenceStep.step === OccurrenceStepEnum.RELEASE) {
                            occurrenceStep.dtEnd = new Date();
                            occurrenceStep.latest = latest ?? 0;
                        }
                        return occurrenceStep;
                    })
                ]
            };

            const uniqueSteps = newOccurrence.steps
                ?.reduce((acc, curr) => {
                    if (!curr.step) return acc;
                    if (!acc[curr.step] || (acc[curr.step] as OccurrenceStep).latest < (curr as OccurrenceStep).latest) {
                        acc[curr.step] = curr as OccurrenceStep;
                    }
                    return acc;
                }, {} as Record<string, OccurrenceStep>);

            newOccurrence.steps = Object.values(uniqueSteps ?? {});

            // setOccurrenceList(occurrenceList.filter(occurrenceEl => occurrenceEl.id !== occurrence.id));
            await reloadOccurrenceList();
            return true;
        } catch (error: any) {
            console.error("Erro ao concluir ocorrência:", error);
            return false;
        }
    }

    /**
     * Analytics
     */
    const [chartQuantityAnalytics, setChartQuantityAnalytics] = useState<QuantityOccurrenceAnalytics>({
        monthly: {},
        daily: {},
    });
    const [averageTimeAnalytics, setAverageTimeAnalytics] = useState<AverageTimeOccurrenceAnalytics>({});
    const [bigNumberAnalytics, setBigNumberAnalytics] = useState<BigNumberOccurrence>({
        totalOfOccurrence: 0,
        totalOfVehicle: 0,
        totalInService: '',
        averageInService: '',
    });

    const getChartAnalytics = async () => {
        const response = await fetchQuantityOccurrenceChartAnalytics({
            criticalityFilter: criticalityFilter === "undefined" ? undefined : criticalityFilter,
            chassisFilter,
            startDateFilter: startDateFilter?.start,
            endDateFilter: startDateFilter?.end,
            updateDateFilter: updateDateFilter?.start,
            updateDateFilterEnd: updateDateFilter?.end,
        }, userRole);
        setChartQuantityAnalytics(prev => prev = response);
    }

    const getAverageTimeAnalytics = async () => {
        const response = await fetchAverageTimeOccurrenceAnalytics({
            criticalityFilter: criticalityFilter === "undefined" ? undefined : criticalityFilter,
            chassisFilter,
            startDateFilter: startDateFilter?.start,
            endDateFilter: startDateFilter?.end,
            updateDateFilter: updateDateFilter?.start,
            updateDateFilterEnd: updateDateFilter?.end,
        }, userRole);
        setAverageTimeAnalytics(prev => prev = response);
    }

    const getBigNumberAnalytics = async () => {
        const response = await fetchBigNumberOccurrenceAnalytics({
            criticalityFilter: criticalityFilter === "undefined" ? undefined : criticalityFilter,
            chassisFilter,
            startDateFilter: startDateFilter?.start,
            endDateFilter: startDateFilter?.end,
            updateDateFilter: updateDateFilter?.start,
            updateDateFilterEnd: updateDateFilter?.end,
        }, userRole);
        setBigNumberAnalytics(prev => prev = response);
    }

    return {
        viewType,
        setViewType,
        searchByChassis,
        setCriticalityFilter,
        setStartDateFilter,
        setUpdateDateFilter,
        occurrenceList,
        parts,
        dtcModules,
        loading,
        isValidStep,
        getNotFilledRequiredFields,
        create,
        save,
        changeStep,
        chartQuantityAnalytics,
        averageTimeAnalytics,
        finish,
        hasMoreData,
        loadingMoreData,
        getOccurrenceList,
        bigNumberAnalytics,
    }
}

export default useOccurrence; 