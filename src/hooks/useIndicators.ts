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

function useIndicators(persona: 'TOWER' | 'MANAGER' | 'CONSULTANT' | 'PARTNERSHIP') {
    const [showIndicators, setShowIndicators] = useState(false);

    const [loading, setLoading] = useState(true);

    const [selectedMetric, setSelectedMetric] = useState<"average" | "quantity">("average");

    const [inProgress, setInProgress] = useState<string | undefined>(undefined);
    const [inProgressIndicators, setInProgressIndicators] = useState<{ name: string, qtd: number, averageTime: number }[]>([]);
    const [inProgressTotals, setInProgressTotals] = useState<IInProgressIndicators>({
        finishedQtd: 0,
        finishedAverageTime: 0,
        inProgressQtd: 0,
        inProgressAverageTime: 0,
    });

    const [customer, setCustomer] = useState<string | undefined>(undefined);
    const [customerIndicators, setCustomerIndicators] = useState<{ name: string, qtd: number, averageTime: number }[]>([]);

    const [model, setModel] = useState<string | undefined>(undefined);
    const [modelIndicators, setModelIndicators] = useState<{ name: string, qtd: number, averageTime: number }[]>([]);

    const [emissionStandard, setEmissionStandard] = useState<string | undefined>(undefined);
    const [emissionStandardIndicators, setEmissionStandardIndicators] = useState<{ name: string, qtd: number, averageTime: number }[]>([]);

    const [state, setState] = useState<string | undefined>(undefined);
    const [stateIndicators, setStateIndicators] = useState<{ name: string, qtd: number, averageTime: number }[]>([]);

    const [city, setCity] = useState<string | undefined>(undefined);
    const [cityIndicators, setCityIndicators] = useState<{ name: string, qtd: number, averageTime: number }[]>([]);

    const [groupIndicators, setGroupIndicators] = useState<{ group: string, items: { name: string, qtd: number }[], total: number, averageTime: number }[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);

            let stepType = undefined;
            if(inProgress) {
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
            
            setLoading(false);
        }

        fetchData();
    }, [inProgress, selectedMetric, customer, model, emissionStandard, state, city]);

    const filterCharts = (chart: "inProgress" | "customer" | "model" | "emissionStandard" | "state" | "city", value: string) => {
        if (chart === "inProgress") {
            setInProgress(value === inProgress ? undefined : value);
            setCustomer(undefined);
            setModel(undefined);
            setEmissionStandard(undefined);
            setState(undefined);
            setCity(undefined);
        }
        if (chart === "customer") {
            setInProgress(undefined);
            setCustomer(value === customer ? undefined : value);
            setModel(undefined);
            setEmissionStandard(undefined);
            setState(undefined);
            setCity(undefined);
        }
        if (chart === "model") {
            setInProgress(undefined);
            setModel(value === model ? undefined : value);
            setCustomer(undefined);
            setEmissionStandard(undefined);
            setState(undefined);
            setCity(undefined);
        }
        if (chart === "emissionStandard") {
            setInProgress(undefined);
            setEmissionStandard(value === emissionStandard ? undefined : value);
            setCustomer(undefined);
            setModel(undefined);
            setState(undefined);
            setCity(undefined);
        }
        if (chart === "state") {
            setInProgress(undefined);
            setState(value === state ? undefined : value);
            setCustomer(undefined);
            setModel(undefined);
            setEmissionStandard(undefined);
            setCity(undefined);
        }
        if (chart === "city") {
            setInProgress(undefined);
            setCity(value === city ? undefined : value);
            setCustomer(undefined);
            setModel(undefined);
            setEmissionStandard(undefined);
            setState(undefined);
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
    }
}

export default useIndicators;