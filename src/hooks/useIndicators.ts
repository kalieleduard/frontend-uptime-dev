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
    const [modelIndicators, setModelIndicators] = useState<{ name: string, qtd: number, averageTime: number }[]>([]);

    const [emissionStandard, setEmissionStandard] = useState<string | undefined>(undefined);
    const [emissionStandardIndicators, setEmissionStandardIndicators] = useState<{ name: string, qtd: number, averageTime: number }[]>([]);

    const [state, setState] = useState<string | undefined>(undefined);
    const [stateIndicators, setStateIndicators] = useState<{ name: string, qtd: number, averageTime: number }[]>([]);

    const [city, setCity] = useState<string | undefined>(undefined);
    const [cityIndicators, setCityIndicators] = useState<{ name: string, qtd: number, averageTime: number }[]>([]);

    const [groupIndicators, setGroupIndicators] = useState<{ group: string, items: { name: string, qtd: number }[] }[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);

            selectedMetric === "quantity" ?
                fetchOccurrencesInProgressQtdIndicators({ customer, model, emissionStandard, state, city }).then(setInProgressIndicators) :
                fetchOccurrencesInProgressAverageTimeIndicators({ customer, model, emissionStandard, state, city }).then(setInProgressIndicators)

            const [customerIndicators, modelIndicators, emissionStandardIndicators, stateIndicators, cityIndicators, groupIndicators] = await Promise.all([
                fetchOccurrencesByCustomerIndicators(persona, { model, city, state, emissionStandard }),
                fetchOccurrencesByModelIndicators(persona, { city, state, emissionStandard, customer }),
                fetchOccurrencesByEmissionStandardIndicators(persona, { model, city, state, customer }),
                fetchOccurrencesByStateIndicators(persona, { model, city, emissionStandard, customer }),
                fetchOccurrencesByCityIndicators(persona, { model, state, emissionStandard, customer }),
                fetchOccurrencesByGroupIndicators(persona, { model, city, state, emissionStandard, customer }),
            ]);

            setCustomerIndicators(customerIndicators);
            setModelIndicators(modelIndicators);
            setEmissionStandardIndicators(emissionStandardIndicators);
            setStateIndicators(stateIndicators);
            setCityIndicators(cityIndicators);
            setGroupIndicators(groupIndicators);
            
            setLoading(false);
        }

        fetchData();
    }, [selectedMetric, customer, model, emissionStandard, state, city]);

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
        
        filterCharts,
    }
}

export default useIndicators;