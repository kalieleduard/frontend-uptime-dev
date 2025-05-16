import { useEffect, useMemo, useState } from "react";
import { debounce } from "lodash";
import { MechanicalService, MechanicalServiceStep } from "../models/mechanicalService";
import { fetchMechanicalServiceList } from "../api/fetchMechanicalService";
import { MechanicalServiceSteps } from "../enums/mechanicalServiceSteps";

export const mechanicalServiceSteps = [
    {
        step: MechanicalServiceSteps.SUMMARY,
        label: "RESUMO",
    },
    {
        step: MechanicalServiceSteps.CALL,
        label: "CHAMADO",
    },
    {
        step: MechanicalServiceSteps.SCREENING,
        label: "TRIAGEM",
    },
    {
        step: MechanicalServiceSteps.DISPLACEMENT,
        label: "DESLOCAMENTO",
    },
    {
        step: MechanicalServiceSteps.SECOND_DIAGNOSIS,
        label: "2ª DIAGNOSE - MECÂNICO",
    },
    {
        step: MechanicalServiceSteps.REMOVAL,
        label: "REMOÇÃO",
    },
    {
        step: MechanicalServiceSteps.THIRD_DIAGNOSIS,
        label: "3ª DIAGNOSE - DN",
    },
    {
        step: MechanicalServiceSteps.FOURTH_DIAGNOSIS,
        label: "4ª DIAGNOSE - TAS",
    },
    {
        step: MechanicalServiceSteps.ANALYSIS_WARRANTY,
        label: "ANÁLISE E GARANTIA",
    },
    {
        step: MechanicalServiceSteps.CUSTOMER_OK,
        label: "OK DO CLIENTE",
    },
    {
        step: MechanicalServiceSteps.PARTS,
        label: "PEÇAS",
    },
    {
        step: MechanicalServiceSteps.PARTS_IN_TRANSIT,
        label: "PEÇAS EM TRANSITO",
    },
    {
        step: MechanicalServiceSteps.AWAITING_REPAIR,
        label: "AGUARDANDO REPARO",
    },
    {
        step: MechanicalServiceSteps.REPAIR,
        label: "REPARO",
    },
    {
        step: MechanicalServiceSteps.INSPECTION,
        label: "INSPEÇÃO",
    },
    {
        step: MechanicalServiceSteps.RELEASE,
        label: "LIBERAÇÃO",
    },
    {
        step: MechanicalServiceSteps.MECHANICAL_ASSISTANCE,
        label: "SOCORRO MECÂNICO",
    },
    {
        step: MechanicalServiceSteps.SHAREPOINT,
        label: "SHAREPOINT",
    },
]

function useMechanicalServiceList() {
    const [lastKey, setLastKey] = useState<string | null>();

    const [sortDirection, setSortDirection] = useState<string>("asc");
    const [queryChassis, setQueryChassis] = useState<string>("");
    const [date, setDate] = useState<moment.Moment | null>(null);
    const [datePickerKey, setDatePickerKey] = useState<number>(0);
    
    const [loading, setLoading] = useState<boolean>(false);
    const [hasMoreData, setHasMoreData] = useState<boolean>(true);

    const [mechanicalServiceList, setMechanicalServiceList] = useState<MechanicalService[]>([]);

    const [showFormDialog, setShowFormDialog] = useState<boolean>(false);
    const [selectedService, setSelectedService] = useState<MechanicalService | null>(null);
    const [selectedStep, setSelectedStep] = useState<MechanicalServiceStep | null>(null);

    useEffect(() => {
        setLastKey(null);
        setMechanicalServiceList([]);
        getMechanicalServiceList(null, []);
    }, [sortDirection, queryChassis, date]);

    const searchByChassis = useMemo(() => debounce(async (searchTerm: string) => setQueryChassis(searchTerm), 500), []);

    const getMechanicalServiceList = async (localLastKey?: string | null, localServices?: MechanicalService[]) => {
        setLoading(true);
        const data = await fetchMechanicalServiceList(localLastKey ?? lastKey, sortDirection, queryChassis, date?.format("YYYY-MM-DD"));
        setMechanicalServiceList([...(localServices ?? mechanicalServiceList), ...data.items]);
        setLastKey(data.lastKey);
        setHasMoreData(!(data.items.length < 20));
        setLoading(false);
    }

    const clearDateFilter = () => {
        setDate(null);
        setDatePickerKey((prevKey) => prevKey + 1);
    }

    return {
        mechanicalServiceList,
        getMechanicalServiceList,
        sortDirection,
        setSortDirection,
        searchByChassis,
        date,
        setDate,
        datePickerKey,
        clearDateFilter,
        loading,
        hasMoreData,
        showFormDialog,
        setShowFormDialog,
        selectedService,
        setSelectedService,
        selectedStep,
        setSelectedStep,
    }
}

export default useMechanicalServiceList; 