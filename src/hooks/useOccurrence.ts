import { useEffect, useMemo, useState } from "react";
import { debounce } from "lodash";
import { AverageTimeOccurrenceAnalytics, BigNumberOccurrence, Occurrence, OccurrenceDispatch, OccurrenceReview, OccurrenceStep, QuantityOccurrenceAnalytics } from "../models/occurrence";
import { fetchAverageTimeOccurrenceAnalytics, fetchBigNumberOccurrenceAnalytics, fetchOccurenceList, fetchOccurrenceStepAvailable, fetchQuantityOccurrenceChartAnalytics } from "../api/fetchOccurence";
import { getOccurrenceStepKeyOfValue, OccurrenceStepEnum, OccurrenceStepLabelEnum } from "../enums/occurrenceStep";
import { cancelOccurrenceDispatch, changeOccurrenceStep, createOccurrence, createOccurrenceDispatch, finishOccurrence, getOccurrenceReview, reviewOccurrenceStep, updateOccurrence } from "../api/occurrence";
import { getAssetIdByChassis, getChassisListFromAssetIds } from "../utils/assetUtils";
import useAssets from "./useAssets";
import { signRevision } from "../api/signedRevision";
import { useSelector } from "react-redux";
import { getUserProfile } from "../configuration/login/loginSlice";
import { fetchComplementaryAssetsDetails } from "../api/fetchAssets";
import { fetchUser } from "../api/fetchUser";
import { sendBotMessage } from "../services/amityService";

function useOccurrence(userRole: 'TOWER' | 'CONSULTANT' | 'MANAGER' | 'PARTNERSHIP', finalizedFilter?: boolean, assetIds?: string[], chassisList?: string[]) {
    const { allAssets } = useAssets();

    const limit = 20;

    const [viewType, setViewType] = useState<"card" | "list">("card");

    const [criticalityFilter, setCriticalityFilter] = useState<string>("");
    const [typeFilter, setTypeFilter] = useState<string[]>([]);
    const [chassisFilter, setChassisFilter] = useState<string>("");
    const [chassisListFilter, setChassisListFilter] = useState<string[]>([]);
    const [startDateFilter, setStartDateFilter] = useState<{ start?: string, end?: string } | null>(null);
    const [updateDateFilter, setUpdateDateFilter] = useState<{ start?: string, end?: string } | null>(null);
    const [finishedFilter, setFinishedFilter] = useState<boolean>(false);
    const [dealershipFilter, setDealershipFilter] = useState<string>("");

    const [loading, setLoading] = useState<boolean>(false);

    const [hasMoreData, setHasMoreData] = useState<boolean>(true);
    const [loadingMoreData, setLoadingMoreData] = useState<boolean>(false);
    const [page, setPage] = useState<number>(0);

    const [occurrenceList, setOccurrenceList] = useState<Occurrence[]>([]);

    const [occurrenceStepAvailable, setOccurrenceStepAvailable] = useState<string[]>([]);

    const [uniqueAssetIds, setUniqueAssetIds] = useState<string[]>([]);

    const userProfile = useSelector(getUserProfile);

    useEffect(() => {

        const fetchStepsAvailable = async () => {
            const steps = await fetchOccurrenceStepAvailable();
            setOccurrenceStepAvailable(steps.map(step => getOccurrenceStepKeyOfValue(step)));
        }

        fetchStepsAvailable();
    }, []);

    const getChassisList = (assetIds: string[]) => {
        if (assetIds.length === allAssets.length) return [];
        return getChassisListFromAssetIds(allAssets, assetIds);
    }

    useEffect(() => {
        if (assetIds) {
            const uniqueAssetIds = Array.from(new Set(assetIds));
            setUniqueAssetIds(uniqueAssetIds);
            if (chassisList?.length) {
                getOccurrenceList({ localPage: 0, localChassisListFilter: chassisList });
                getChartAnalytics({ localChassisListFilter: chassisList });
                getAverageTimeAnalytics({ localChassisListFilter: chassisList });
                getBigNumberAnalytics({ localChassisListFilter: chassisList });
                // setChassisListFilter(chassisList);
            } else {
                getOccurrenceList({ localPage: 0, localChassisListFilter: getChassisList(uniqueAssetIds) });
                getChartAnalytics({ localChassisListFilter: getChassisList(uniqueAssetIds) });
                getAverageTimeAnalytics({ localChassisListFilter: getChassisList(uniqueAssetIds) });
                getBigNumberAnalytics({ localChassisListFilter: getChassisList(uniqueAssetIds) });
                setChassisListFilter(getChassisList(uniqueAssetIds));
            }
        }
    }, [assetIds, chassisList]);

    const getChassisListFilter = (chassisFilter: string) => {
        return chassisFilter === '' && uniqueAssetIds ?
            getChassisList(uniqueAssetIds) :
            chassisFilter ?
                [chassisFilter] :
                undefined
    }

    useEffect(() => {
        if (chassisFilter || chassisFilter === "") {
            getOccurrenceList({
                localPage: 0,
                localChassisListFilter: getChassisListFilter(chassisFilter)
            });
            getChartAnalytics({ localChassisListFilter: getChassisListFilter(chassisFilter) });
            getAverageTimeAnalytics({ localChassisListFilter: getChassisListFilter(chassisFilter) });
            getBigNumberAnalytics({ localChassisListFilter: getChassisListFilter(chassisFilter) });
        }
    }, [chassisFilter]);

    useEffect(() => {
        if (criticalityFilter) {
            getOccurrenceList({
                localPage: 0,
                localChassisListFilter: getChassisListFilter(chassisFilter)
            });
            getChartAnalytics({ localChassisListFilter: getChassisListFilter(chassisFilter) });
            getAverageTimeAnalytics({ localChassisListFilter: getChassisListFilter(chassisFilter) });
            getBigNumberAnalytics({ localChassisListFilter: getChassisListFilter(chassisFilter) });
        }
    }, [criticalityFilter]);

    useEffect(() => {
        if (typeFilter) {
            getOccurrenceList({
                localPage: 0,
                localChassisListFilter: getChassisListFilter(chassisFilter)
            });
            getChartAnalytics({ localChassisListFilter: getChassisListFilter(chassisFilter) });
            getAverageTimeAnalytics({ localChassisListFilter: getChassisListFilter(chassisFilter) });
            getBigNumberAnalytics({ localChassisListFilter: getChassisListFilter(chassisFilter) });
        }
    }, [typeFilter]);

    useEffect(() => {
        if (finishedFilter === true || finishedFilter === false) {
            getOccurrenceList({
                localPage: 0,
                localChassisListFilter: getChassisListFilter(chassisFilter)
            });
            getChartAnalytics({ localChassisListFilter: getChassisListFilter(chassisFilter) });
            getAverageTimeAnalytics({ localChassisListFilter: getChassisListFilter(chassisFilter) });
            getBigNumberAnalytics({ localChassisListFilter: getChassisListFilter(chassisFilter) });
        }
    }, [finishedFilter]);

    useEffect(() => {
        if (dealershipFilter || dealershipFilter === '') {
            getOccurrenceList({
                localPage: 0,
                localChassisListFilter: getChassisListFilter(chassisFilter)
            });
            getChartAnalytics({ localChassisListFilter: getChassisListFilter(chassisFilter) });
            getAverageTimeAnalytics({ localChassisListFilter: getChassisListFilter(chassisFilter) });
            getBigNumberAnalytics({ localChassisListFilter: getChassisListFilter(chassisFilter) });
        }
    }, [dealershipFilter]);

    useEffect(() => {
        if (
            startDateFilter && (
                startDateFilter?.start && startDateFilter?.end ||
                !startDateFilter?.start && !startDateFilter?.end)
        ) {
            getOccurrenceList({
                localPage: 0,
                localChassisListFilter: getChassisListFilter(chassisFilter)
            });
            getChartAnalytics({ localChassisListFilter: getChassisListFilter(chassisFilter) });
            getAverageTimeAnalytics({ localChassisListFilter: getChassisListFilter(chassisFilter) });
            getBigNumberAnalytics({});
        }
    }, [startDateFilter]);

    useEffect(() => {
        if (
            updateDateFilter && (
                updateDateFilter?.start && updateDateFilter?.end ||
                !updateDateFilter?.start && !updateDateFilter?.end)
        ) {
            getOccurrenceList({
                localPage: 0,
                localChassisListFilter: getChassisListFilter(chassisFilter)
            });
            getChartAnalytics({ localChassisListFilter: getChassisListFilter(chassisFilter) });
            getAverageTimeAnalytics({ localChassisListFilter: getChassisListFilter(chassisFilter) });
            getBigNumberAnalytics({ localChassisListFilter: getChassisListFilter(chassisFilter) });
        }
    }, [updateDateFilter]);

    const searchByChassis = useMemo(() => debounce(async (searchTerm: string) => setChassisFilter(prev => prev = searchTerm), 500), []);

    // ---------- Helpers p/ exportação (não afetam a UI) ----------
    const buildFilters = (override?: { chassisListFilter?: string[] }) => ({
        criticalityFilter:
            criticalityFilter === "undefined" ? undefined : criticalityFilter,
        typeFilter: typeFilter.length > 0 ? typeFilter : undefined,
        chassisListFilter:
            override?.chassisListFilter ??
            (chassisFilter === "" && uniqueAssetIds
                ? getChassisList(uniqueAssetIds)
                : chassisFilter
                    ? [chassisFilter]
                    : undefined),
        startDateFilter: startDateFilter?.start,
        endDateFilter: startDateFilter?.end,
        updateDateFilter: updateDateFilter?.start,
        updateDateFilterEnd: updateDateFilter?.end,
        dealershipFilter: dealershipFilter,
    });

    /** Busca página “crua” para o exportador */
    const fetchOccurrencePage = async ({
        page,
        size = limit,
    }: {
        page: number;
        size?: number;
    }): Promise<Occurrence[]> => {
        const data = await fetchOccurenceList(
            buildFilters(),
            userRole,
            page,
            size,
            finalizedFilter || finishedFilter
        );
        return data;
    };

    /** Reseta paginação da UI quando necessário (ex.: antes de novo carregamento total) */
    const resetPaging = () => {
        setPage(0);
        setHasMoreData(true);
    };

    const getOccurrenceList = async ({ localPage, localChassisListFilter }: { localPage?: number, localChassisListFilter?: string[] }) => {
        if (localPage === 0 || page === 0) setLoading(true);
        else setLoadingMoreData(true);

        const data = await fetchOccurenceList({
            criticalityFilter: criticalityFilter === "undefined" ? undefined : criticalityFilter,
            typeFilter: typeFilter.length > 0 ? typeFilter : undefined,
            chassisListFilter: localChassisListFilter ??
                (chassisFilter === '' && uniqueAssetIds ?
                    getChassisList(uniqueAssetIds) :
                    chassisFilter ?
                        [chassisFilter] :
                        undefined),
            startDateFilter: startDateFilter?.start,
            endDateFilter: startDateFilter?.end,
            updateDateFilter: updateDateFilter?.start,
            updateDateFilterEnd: updateDateFilter?.end,
            dealershipFilter: dealershipFilter,
        }, userRole, localPage ?? page, limit, finalizedFilter || finishedFilter);

        setOccurrenceList([...(localPage === 0 || page === 0 ? [] : occurrenceList), ...data]);
        setHasMoreData(!(data.length < limit));
        setPage(localPage || localPage === 0 ? localPage + 1 : page + 1);
        setLoading(false);
        setLoadingMoreData(false);

        addAccountName([...(localPage === 0 || page === 0 ? [] : occurrenceList), ...data]);
    }

    const reloadOccurrenceList = async (occurrenceIdToRemove?: string, occurrenceIdToAdd?: string) => {
        setLoading(true);
        const fetchData = async (page: number) => {
            const data = await fetchOccurenceList({
                criticalityFilter: criticalityFilter === "undefined" ? undefined : criticalityFilter,
                chassisFilter,
                chassisListFilter: chassisFilter === '' && uniqueAssetIds ?
                    getChassisList(uniqueAssetIds) :
                    chassisFilter ?
                        [chassisFilter] :
                        undefined,
                startDateFilter: startDateFilter?.start,
                endDateFilter: startDateFilter?.end,
                updateDateFilter: updateDateFilter?.start,
                updateDateFilterEnd: updateDateFilter?.end,
            }, userRole, page, limit, finalizedFilter || finishedFilter);

            return data;
        }

        const updatedOccurrenceList: Occurrence[] = [];
        for (let i = 0; i < page; i++) {
            const data = await fetchData(i);
            updatedOccurrenceList.push(...data);
        }

        let newOccurrenceList = [...occurrenceList];

        const occurrenceToAdd = occurrenceIdToAdd ? updatedOccurrenceList.find(occurrenceEl => occurrenceEl.id === occurrenceIdToAdd) : null;
        if (occurrenceToAdd) {
            newOccurrenceList.push(occurrenceToAdd);
        }

        setOccurrenceList([
            ...newOccurrenceList
                .filter(occurrenceEl => occurrenceEl.id !== occurrenceIdToRemove)
                .map(occurrenceEl => updatedOccurrenceList.find(updatedOccurrenceEl => updatedOccurrenceEl.id === occurrenceEl.id) ?? occurrenceEl),
        ]);

        getChartAnalytics({});
        getAverageTimeAnalytics({});
        getBigNumberAnalytics({});

        setLoading(false);

        addAccountName([
            ...newOccurrenceList
                .filter(occurrenceEl => occurrenceEl.id !== occurrenceIdToRemove)
                .map(occurrenceEl => updatedOccurrenceList.find(updatedOccurrenceEl => updatedOccurrenceEl.id === occurrenceEl.id) ?? occurrenceEl),
        ]);
    }

    const addAccountName = async (data: Occurrence[]) => {
        const assetIds = data.map(occurrence => getAssetIdByChassis(allAssets, occurrence.vehicleChassis)).filter(el => el !== undefined && el !== null);
        const complementaryAssetsDetails = await fetchComplementaryAssetsDetails(assetIds);

        setOccurrenceList(prev => prev.map(occurrence => {
            const accountName = complementaryAssetsDetails.find(el => el.id === getAssetIdByChassis(allAssets, occurrence.vehicleChassis))?.accountName || '-';
            return {
                ...occurrence,
                accountName,
            };
        }));
    }

    const changeStep = async (occurrence: Occurrence, from: OccurrenceStepEnum, to: OccurrenceStepEnum): Promise<Occurrence | null> => {
        const toStepEnum = Object.keys(OccurrenceStepEnum).find(key => OccurrenceStepEnum[key as keyof typeof OccurrenceStepEnum] === to) as keyof typeof OccurrenceStepEnum;
        const fromStepEnum = Object.keys(OccurrenceStepEnum).find(key => key === from) as keyof typeof OccurrenceStepEnum;

        try {
            await changeOccurrenceStep(occurrence, to);

            const newToStep: OccurrenceStep = {
                id: '',
                step: to,
                name: OccurrenceStepLabelEnum[toStepEnum] ?? '',
                dtStart: new Date(),
                dtEnd: null,
                latest: 1,
                logs: [
                    {
                        startDate: new Date(),
                        endDate: new Date(),
                        checkInBy: undefined,
                        checkInByUuid: undefined,
                        checkOutBy: undefined,
                        checkOutByUuid: undefined,
                    },
                    ...(occurrence.steps?.find(occurrenceStep => occurrenceStep.step === to)?.logs ?? []),
                ]
            };

            const newFromStep: OccurrenceStep = {
                id: '',
                step: OccurrenceStepEnum[from as keyof typeof OccurrenceStepEnum],
                name: OccurrenceStepLabelEnum[fromStepEnum] ?? '',
                dtStart: occurrence.steps?.find(occurrenceStep => occurrenceStep.step === OccurrenceStepEnum[from as keyof typeof OccurrenceStepEnum])?.dtStart ?? new Date(),
                dtEnd: new Date(),
                latest: 0,
                logs: occurrence.steps?.find(occurrenceStep => occurrenceStep.step === OccurrenceStepEnum[from as keyof typeof OccurrenceStepEnum])?.logs ?? [],
            };

            const updatedSteps = (occurrence.steps ?? []).map(occurrenceStep => {
                if (occurrenceStep.step === OccurrenceStepEnum[from as keyof typeof OccurrenceStepEnum]) return newFromStep;
                return occurrenceStep;
            }).filter(occurrenceStep => occurrenceStep.step !== to);

            const newOccurrence = {
                ...occurrence,
                steps: [
                    ...updatedSteps,
                    newToStep,
                ]
            };

            setOccurrenceList([
                ...occurrenceList
                    .map(occurrenceEl => occurrenceEl.id === occurrence.id ? newOccurrence : occurrenceEl),
            ]);

            if (occurrence.createdByUserProfileId) {
                try {
                    sendBotMessage(
                        `O chamado do veículo ${occurrence.vehicleName ?? ''} com chassi ${occurrence.vehicleChassis ?? ''} está na etapa: ${OccurrenceStepLabelEnum[toStepEnum] ?? to}`,
                        occurrence.createdByUserProfileId
                    );
                } catch (error) {
                    console.error("Erro ao enviar mensagem:", error);
                }
            }

            return newOccurrence as Occurrence;
        } catch (error: any) {
            console.error("Erro ao atualizar:", error);
            return null;
        }
    }

    const isValidStep = (requiredFields: string[], occurrence: Occurrence): boolean => {
        if (!occurrence) return false;

        // Validate part orders
        if (occurrence.partOrders && occurrence.partOrders.length > 0) {
            const missingPartOrders = occurrence.partOrders.filter(partOrder =>
                partOrder.number === undefined || partOrder.number === null || partOrder.number === "" ||
                partOrder.date === undefined || partOrder.date === null
            );
            if (missingPartOrders.length > 0) return false;
        }

        // Validate parts order list
        if (occurrence.partOrderParts && occurrence.partOrderParts.length > 0) {
            const missingParts = occurrence.partOrderParts.filter(part => part.partNumber === undefined || part.partNumber === null || part.partNumber === "");
            if (missingParts.length > 0) return false;
        }

        return requiredFields.every(field => {
            // Validate array attributes
            if (field === 'failures') return occurrence.failures && occurrence.failures?.length > 0;
            if (field === 'modules') return occurrence.modules && occurrence.modules?.length > 0;
            if (field === 'partOrders') return occurrence.partOrders && occurrence.partOrders?.length > 0;
            if (field === 'partOrderParts') return occurrence.partOrderParts && occurrence.partOrderParts?.length > 0;
            if (field === 'partOrderDeliveryDates') return occurrence.partOrderDeliveryDates && occurrence.partOrderDeliveryDates?.length > 0;

            const value = occurrence[field as keyof Occurrence];
            return value !== undefined && value !== null && value !== "";
        });
    }

    const getNotFilledRequiredFields = (requiredFields: string[], occurrence: Occurrence): string[] => {
        let missingFields: string[] = [];

        // Validate part orders list
        if (occurrence.partOrders && occurrence.partOrders.length > 0) {
            const missingPartOrders = occurrence.partOrders.filter(partOrder =>
                partOrder.number === undefined || partOrder.number === null || partOrder.number === "" ||
                partOrder.date === undefined || partOrder.date === null
            );
            if (missingPartOrders.length > 0) missingFields.push("partOrders");
        }

        // Validate parts order list
        if (occurrence.partOrderParts && occurrence.partOrderParts.length > 0) {
            const missingParts = occurrence.partOrderParts.filter(part => part.partNumber === undefined || part.partNumber === null || part.partNumber === "");
            if (missingParts.length > 0) missingFields.push("partOrderParts");
        }

        missingFields.push(...requiredFields.filter(field => {
            // Validate array attributes
            if (field === 'failures') return !(occurrence.failures && occurrence.failures?.length > 0);
            if (field === 'modules') return !(occurrence.modules && occurrence.modules?.length > 0);
            if (field === 'partOrders') return !(occurrence.partOrders && occurrence.partOrders?.length > 0);
            if (field === 'partOrderParts') return !(occurrence.partOrderParts && occurrence.partOrderParts?.length > 0);
            if (field === 'partOrderDeliveryDates') return !(occurrence.partOrderDeliveryDates && occurrence.partOrderDeliveryDates?.length > 0);

            const value = occurrence[field as keyof Occurrence];
            return value === undefined || value === null || value === "";
        }));

        return missingFields;
    }

    const addDispatch = async (occurrence: Occurrence, dispatch: OccurrenceDispatch): Promise<{ wasCreated: boolean, error?: string, dispatch?: OccurrenceDispatch }> => {
        setLoading(true);
        try {
            const dispatchCreated = await createOccurrenceDispatch(occurrence.id, dispatch);
            if (dispatchCreated) {
                return { wasCreated: true, dispatch: dispatchCreated };
            } else {
                setLoading(false);
                return { wasCreated: false, error: "Erro ao criar acionamento" };
            }
        } catch (error: any) {
            console.error("Erro ao criar acionamento:", error);
            setLoading(false);
            return { wasCreated: false, error: error };
        }
    }

    const cancelDispatch = async (occurrence: Occurrence, dispatch: OccurrenceDispatch, reason: string, description: string): Promise<{ wasCanceled: boolean, error?: string, dispatch?: OccurrenceDispatch }> => {
        setLoading(true);
        try {
            const dispatchCanceled = await cancelOccurrenceDispatch(occurrence.id, dispatch.id!, { reason, description });
            if (dispatchCanceled) {
                return { wasCanceled: true, dispatch: dispatchCanceled };
            } else {
                setLoading(false);
                return { wasCanceled: false, error: "Erro ao cancelar acionamento" };
            }
        } catch (error: any) {
            console.error("Erro ao cancelar acionamento:", error);
            setLoading(false);
            return { wasCanceled: false, error: error };
        }
    }

    const create = async (occurrence: Occurrence): Promise<{ wasCreated: boolean, error?: string }> => {
        setLoading(true);
        try {
            occurrence.steps = occurrence.steps?.map(step => {
                if (step.step === OccurrenceStepEnum.CALL) {
                    return {
                        ...step,
                        dtStart: new Date(),
                    };
                }
                return step;
            });

            let user;
            const userId = userProfile?.sub?.split(":")[1];
            if (userId) user = await fetchUser(userId);

            occurrence.createdBy = user?.name;

            const { data, error } = await createOccurrence(occurrence);
            if (error) throw error;
            await reloadOccurrenceList(undefined, occurrence.id);
            setLoading(false);
            return { wasCreated: !!data };
        } catch (error: any) {
            console.error("Erro ao criar:", error);
            setLoading(false);
            return { wasCreated: false, error: error };
        }
    }

    const save = async (occurrence: Occurrence): Promise<boolean> => {
        try {
            const success = await updateOccurrence(occurrence);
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

            // Blockchain - Sign occurrence
            await signRevision({
                id: occurrence.id,
                reviewDate: new Date(),
                reviewName: occurrence.scheduleNumber ?? '',
                chassis: occurrence.vehicleChassis ?? '',
                dealerId: occurrence.dealershipDn ?? '',
                dealerName: occurrence.dealershipName ?? '',
                odometer: occurrence.vehicleOdometer ?? 0,
                accountId: userProfile?.account ?? ''
            });

            await reloadOccurrenceList(occurrence.id);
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

    const getChartAnalytics = async ({ localChassisFilter, localChassisListFilter }: { localChassisFilter?: string, localChassisListFilter?: string[] }) => {
        const response = await fetchQuantityOccurrenceChartAnalytics({
            criticalityFilter: criticalityFilter === "undefined" ? undefined : criticalityFilter,
            chassisListFilter: localChassisFilter ? [localChassisFilter] : localChassisListFilter ?? chassisListFilter,
            startDateFilter: startDateFilter?.start,
            endDateFilter: startDateFilter?.end,
            updateDateFilter: updateDateFilter?.start,
            updateDateFilterEnd: updateDateFilter?.end,
            typeFilter: typeFilter.length > 0 ? typeFilter : undefined,
            dealershipFilter: dealershipFilter,
        }, userRole, finalizedFilter || finishedFilter);
        setChartQuantityAnalytics(prev => prev = response);
    }

    const getAverageTimeAnalytics = async ({ localChassisFilter, localChassisListFilter }: { localChassisFilter?: string, localChassisListFilter?: string[] }) => {
        const response = await fetchAverageTimeOccurrenceAnalytics({
            criticalityFilter: criticalityFilter === "undefined" ? undefined : criticalityFilter,
            chassisListFilter: localChassisFilter ? [localChassisFilter] : localChassisListFilter ?? chassisListFilter,
            startDateFilter: startDateFilter?.start,
            endDateFilter: startDateFilter?.end,
            updateDateFilter: updateDateFilter?.start,
            updateDateFilterEnd: updateDateFilter?.end,
            typeFilter: typeFilter.length > 0 ? typeFilter : undefined,
            dealershipFilter: dealershipFilter,
        }, userRole, finalizedFilter || finishedFilter);
        setAverageTimeAnalytics(prev => prev = response);
    }

    const getBigNumberAnalytics = async ({ localChassisFilter, localChassisListFilter }: { localChassisFilter?: string, localChassisListFilter?: string[] }) => {
        const response = await fetchBigNumberOccurrenceAnalytics({
            criticalityFilter: criticalityFilter === "undefined" ? undefined : criticalityFilter,
            chassisListFilter: localChassisFilter ? [localChassisFilter] : localChassisListFilter ?? chassisListFilter,
            startDateFilter: startDateFilter?.start,
            endDateFilter: startDateFilter?.end,
            updateDateFilter: updateDateFilter?.start,
            updateDateFilterEnd: updateDateFilter?.end,
            typeFilter: typeFilter.length > 0 ? typeFilter : undefined,
            dealershipFilter: dealershipFilter,
        }, userRole, finalizedFilter || finishedFilter);
        setBigNumberAnalytics(prev => prev = response);
    }

    /**
     * Review
     */
    const [review, setReview] = useState<OccurrenceReview[]>([]);

    const getReview = async (occurrenceId: string) => {
        const response = await getOccurrenceReview(occurrenceId);
        setReview(response);
    }

    const reviewStep = async (occurrenceId: string, step: OccurrenceStepEnum, rate: number, comment?: string) => {
        await reviewOccurrenceStep(occurrenceId, { step, rate, comment });
        await getReview(occurrenceId);
    }

    return {
        viewType,
        setViewType,
        searchByChassis,
        setCriticalityFilter,
        typeFilter,
        setTypeFilter,
        setStartDateFilter,
        setUpdateDateFilter,
        setFinishedFilter,
        setDealershipFilter,
        occurrenceList,
        loading,
        isValidStep,
        getNotFilledRequiredFields,
        addDispatch,
        cancelDispatch,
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
        review,
        getReview,
        reviewStep,
        occurrenceStepAvailable,
        fetchOccurrencePage,
        resetPaging,
    }
}

export default useOccurrence; 