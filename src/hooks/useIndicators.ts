import { useEffect, useState } from "react";
import {
    fetchOccurrencesByCityIndicators,
    fetchOccurrencesByCustomerIndicators,
    fetchOccurrencesByEmissionStandardIndicators,
    fetchOccurrencesByGroupIndicators,
    fetchOccurrencesByModelIndicators,
    fetchOccurrencesByStateIndicators,
    fetchOccurrencesInProgressIndicators,
    fetchOccurrencesInProgressTotaisIndicators,
    IInProgressIndicators
} from "../api/fetchIndicators";
import { OccurrenceStepEnum, OccurrenceStepLabelEnum } from "../enums/occurrenceStep";
import useAssets from "./useAssets";

function useIndicators(persona: 'TOWER' | 'MANAGER' | 'CONSULTANT' | 'PARTNERSHIP', setChassisList: (chassisList: string[]) => void) {
    const [showIndicators, setShowIndicators] = useState(false);
    const [loading, setLoading] = useState(true);

    const [selectedMetric, setSelectedMetric] = useState<"average" | "quantity">("average");

    const [allChassisList, setAllChassisList] = useState<string[]>([]);
    const [filteredChassisList, setFilteredChassisList] = useState<string[]>([]);

    const [inProgress, setInProgress] = useState<string | undefined>(undefined);
    const [inProgressIndicators, setInProgressIndicators] = useState<{ name: string, qtd: number, averageTime: number, chassisList: [] }[]>([]);
    const [inProgressTotals, setInProgressTotals] = useState<IInProgressIndicators>({ finishedQtd: 0, finishedAverageTime: 0, inProgressQtd: 0, inProgressAverageTime: 0, chassisList: [] });

    const [customer, setCustomer] = useState<string | undefined>(undefined);
    const [customerIndicators, setCustomerIndicators] = useState<{ name: string, qtd: number, averageTime: number, chassisList: [] }[]>([]);

    const [model, setModel] = useState<string | undefined>(undefined);
    const [modelIndicators, setModelIndicators] = useState<{ name: string, qtd: number, averageTime: number, chassisList: [] }[]>([]);

    const [emissionStandard, setEmissionStandard] = useState<string | undefined>(undefined);
    const [emissionStandardIndicators, setEmissionStandardIndicators] = useState<{ name: string, qtd: number, averageTime: number, chassisList: [] }[]>([]);

    const [state, setState] = useState<string | undefined>(undefined);
    const [stateIndicators, setStateIndicators] = useState<{ name: string, qtd: number, averageTime: number, chassisList: [] }[]>([]);

    const [city, setCity] = useState<string | undefined>(undefined);
    const [cityIndicators, setCityIndicators] = useState<{ name: string, qtd: number, averageTime: number, chassisList: [] }[]>([]);

    const [groupIndicators, setGroupIndicators] = useState<{ group: string, items: { name: string, qtd: number, averageTime: number, chassisList: [] }[], total: number, averageTime: number }[]>([]);

    const { allAssets } = useAssets();

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);

            let stepType = undefined;
            if (inProgress) {
                const stepKey = Object.keys(OccurrenceStepLabelEnum).find(key => OccurrenceStepLabelEnum[key as keyof typeof OccurrenceStepLabelEnum] === inProgress);
                stepType = stepKey ? OccurrenceStepEnum[stepKey as keyof typeof OccurrenceStepLabelEnum] : undefined;
            }

            const [inProgressIndicators, inProgressTotals, customerIndicators, modelIndicators, emissionStandardIndicators, stateIndicators, cityIndicators, groupIndicators] = await Promise.all([
                fetchOccurrencesInProgressIndicators(persona, { customer, model, emissionStandard, state, city, stepType }),
                fetchOccurrencesInProgressTotaisIndicators(persona, { customer, model, emissionStandard, state, city, stepType }),
                fetchOccurrencesByCustomerIndicators(persona, { model, city, state, emissionStandard, stepType }),
                fetchOccurrencesByModelIndicators(persona, { city, state, emissionStandard, customer, stepType }),
                fetchOccurrencesByEmissionStandardIndicators(persona, { model, city, state, customer, stepType }),
                fetchOccurrencesByStateIndicators(persona, { model, city, emissionStandard, customer, stepType }),
                fetchOccurrencesByCityIndicators(persona, { model, state, emissionStandard, customer, stepType }),
                fetchOccurrencesByGroupIndicators(persona, { model, city, state, emissionStandard, customer, stepType }),
            ]);

            setInProgressIndicators(inProgressIndicators);
            setInProgressTotals(inProgressTotals);
            setCustomerIndicators(customerIndicators);
            setModelIndicators(modelIndicators);
            setEmissionStandardIndicators(emissionStandardIndicators);
            setStateIndicators(stateIndicators);
            setCityIndicators(cityIndicators);
            setGroupIndicators(groupIndicators);

            setAllChassisList(inProgressTotals.chassisList);
            setFilteredChassisList(inProgressTotals.chassisList);

            setLoading(false);
        }

        fetchData();
    }, [/*inProgress, selectedMetric, customer, model, emissionStandard, state, city*/]);

    const filterCharts = (chart: "inProgress" | "customer" | "model" | "emissionStandard" | "state" | "city", value: string) => {
        let localFilteredChassisList: string[] = [];
        if (chart === "inProgress") {
            setInProgress(value === inProgress ? undefined : value);
            localFilteredChassisList = value === inProgress ? allChassisList : ((inProgressIndicators.find(el => el.name === value)?.chassisList) || []);
            setCustomer(undefined);
            setModel(undefined);
            setEmissionStandard(undefined);
            setState(undefined);
            setCity(undefined);
        }
        if (chart === "customer") {
            setInProgress(undefined);
            setCustomer(value === customer ? undefined : value);
            localFilteredChassisList = value === customer ? allChassisList : (customerIndicators.find(el => el.name === value)?.chassisList || []);
            setModel(undefined);
            setEmissionStandard(undefined);
            setState(undefined);
            setCity(undefined);
        }
        if (chart === "model") {
            setInProgress(undefined);
            setModel(value === model ? undefined : value);
            localFilteredChassisList = value === model ? allChassisList : (modelIndicators.find(el => el.name === value)?.chassisList || []);
            setCustomer(undefined);
            setEmissionStandard(undefined);
            setState(undefined);
            setCity(undefined);
        }
        if (chart === "emissionStandard") {
            setInProgress(undefined);
            setEmissionStandard(value === emissionStandard ? undefined : value);
            localFilteredChassisList = value === emissionStandard ? allChassisList : (emissionStandardIndicators.find(el => el.name === value)?.chassisList || []);
            setCustomer(undefined);
            setModel(undefined);
            setState(undefined);
            setCity(undefined);
        }
        if (chart === "state") {
            setInProgress(undefined);
            setState(value === state ? undefined : value);
            localFilteredChassisList = value === state ? allChassisList : (stateIndicators.find(el => el.name === value)?.chassisList || []);
            setCustomer(undefined);
            setModel(undefined);
            setEmissionStandard(undefined);
            setCity(undefined);
        }
        if (chart === "city") {
            setInProgress(undefined);
            setCity(value === city ? undefined : value);
            localFilteredChassisList = value === city ? allChassisList : (cityIndicators.find(el => el.name === value)?.chassisList || []);
            setCustomer(undefined);
            setModel(undefined);
            setEmissionStandard(undefined);
            setState(undefined);
        }

        setFilteredChassisList(localFilteredChassisList);
        setChassisList(localFilteredChassisList);
    }

    const getInProgressTotals = (): { totals: number, averageTime: number } => {
        // Utilizando cityIndicators (indicadores de chamados por cidade) para obter os dados de chamados em andamento
        const inProgressItems = cityIndicators
            .map((el) => {
                const chassisSet = new Set(filteredChassisList);
                const filteredCount = el.chassisList.filter((chassis) => chassisSet.has(chassis))?.length;
                return {
                    name: el.name,
                    averageTime: el.averageTime > 0 ? el.averageTime / (filteredCount || 1) : 0,
                    qtd: filteredCount,
                }
            })
            .filter(Boolean);

        const averageTime = inProgressItems.reduce((acc, el) => acc + el.averageTime, 0) / (inProgressItems.length || 1);
        const totals = inProgressItems.reduce((acc, el) => acc + el.qtd, 0);

        return {
            totals,
            averageTime,
        }
    }

    return {
        loading,
        showIndicators,
        setShowIndicators,

        inProgressIndicators,
        inProgressTotals,

        selectedMetric,
        setSelectedMetric,

        inProgress,
        customer,
        model,
        emissionStandard,
        state,
        city,

        customerIndicators,
        modelIndicators,
        emissionStandardIndicators,
        stateIndicators,
        cityIndicators,
        groupIndicators,

        filterCharts,
        filteredChassisList,

        getInProgressTotals,
    }
}

export default useIndicators;