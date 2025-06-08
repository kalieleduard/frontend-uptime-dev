import { useEffect, useState } from "react";
import { OccurrencesInProgressIndicators } from "../models/indicators";
import {
    fetchOccurrencesByCityIndicators,
    fetchOccurrencesByCustomerIndicators,
    fetchOccurrencesByEmissionStandardIndicators,
    fetchOccurrencesByGroupIndicators,
    fetchOccurrencesByModelIndicators,
    fetchOccurrencesByStateIndicators,
    fetchOccurrencesInProgressAverageTimeIndicators,
    fetchOccurrencesInProgressQtdIndicators
} from "../api/fetchIndicators";

function useIndicators(persona: 'TOWER' | 'MANAGER' | 'CONSULTANT') {
    const [loading, setLoading] = useState(true);

    const [selectedMetric, setSelectedMetric] = useState<"average" | "quantity">("average");

    const [inProgressIndicators, setInProgressIndicators] = useState<OccurrencesInProgressIndicators | null>(null);

    const [customer, setCustomer] = useState<string | undefined>(undefined);
    const [customerIndicators, setCustomerIndicators] = useState<{ name: string, qtd: number, averageTime: number }[]>([]);

    const [model, setModel] = useState<string | undefined>(undefined);
    const [modelIndicators, setModelIndicators] = useState<{ name: string, qtd: number }[]>([]);

    const [emissionStandard, setEmissionStandard] = useState<string | undefined>(undefined);
    const [emissionStandardIndicators, setEmissionStandardIndicators] = useState<{ name: string, qtd: number, averageTime: number }[]>([]);

    const [state, setState] = useState<string | undefined>(undefined);
    const [stateIndicators, setStateIndicators] = useState<{ name: string, qtd: number }[]>([]);

    const [city, setCity] = useState<string | undefined>(undefined);
    const [cityIndicators, setCityIndicators] = useState<{ name: string, qtd: number }[]>([]);

    const [groupIndicators, setGroupIndicators] = useState<{ group: string, items: { name: string, qtd: number }[] }[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);

            const inProgressIndicators = selectedMetric === "quantity" ?
                await fetchOccurrencesInProgressQtdIndicators({ customer, model, emissionStandard, state, city }) :
                await fetchOccurrencesInProgressAverageTimeIndicators({ customer, model, emissionStandard, state, city })

            setInProgressIndicators(inProgressIndicators);

            const customerIndicators = await fetchOccurrencesByCustomerIndicators(persona, { model, city, state, emissionStandard });
            setCustomerIndicators(customerIndicators);

            const modelIndicators = await fetchOccurrencesByModelIndicators();
            setModelIndicators(modelIndicators);

            const emissionStandardIndicators = await fetchOccurrencesByEmissionStandardIndicators(persona, { model, city, state, customer });
            console.log(emissionStandardIndicators);
            setEmissionStandardIndicators(emissionStandardIndicators);

            const stateIndicators = await fetchOccurrencesByStateIndicators();
            setStateIndicators(stateIndicators);

            const cityIndicators = await fetchOccurrencesByCityIndicators();
            setCityIndicators(cityIndicators);

            const groupIndicators = await fetchOccurrencesByGroupIndicators();
            setGroupIndicators(groupIndicators);

            setLoading(false);
        }

        fetchData();
    }, [selectedMetric, customer, model, emissionStandard, state, city]);

    const disableChart = (chart: "customer" | "model" | "emissionStandard" | "state" | "city"): boolean => {
        if (chart === "customer") {
            return !!(model || emissionStandard || state || city);
        }
        if (chart === "model") {
            return !!(emissionStandard || state || city || customer);
        }
        if (chart === "emissionStandard") {
            return !!(state || city || customer || model);
        }
        if (chart === "state") {
            return !!(city || customer || model || emissionStandard);
        }
        if (chart === "city") {
            return !!(customer || model || emissionStandard || state);
        }

        return false;
    }

    const filterCharts = (chart: "customer" | "model" | "emissionStandard" | "state" | "city", value: string) => {
        if (chart === "customer") {
            setCustomer(value === customer ? undefined : value);
            setModel(undefined);
            setEmissionStandard(undefined);
            setState(undefined);
            setCity(undefined);
        }
        if (chart === "model") {
            setModel(value === model ? undefined : value);
            setCustomer(undefined);
            setEmissionStandard(undefined);
            setState(undefined);
            setCity(undefined);
        }
        if (chart === "emissionStandard") {
            setEmissionStandard(value === emissionStandard ? undefined : value);
            setCustomer(undefined);
            setModel(undefined);
            setState(undefined);
            setCity(undefined);
        }
        if (chart === "state") {
            setState(value === state ? undefined : value);
            setCustomer(undefined);
            setModel(undefined);
            setEmissionStandard(undefined);
            setCity(undefined);
        }
        if (chart === "city") {
            setCity(value === city ? undefined : value);
            setCustomer(undefined);
            setModel(undefined);
            setEmissionStandard(undefined);
            setState(undefined);
        }
    }

    return {
        loading,
        inProgressIndicators,
        selectedMetric,
        setSelectedMetric,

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
        
        disableChart,
        filterCharts,
    }
}

export default useIndicators;