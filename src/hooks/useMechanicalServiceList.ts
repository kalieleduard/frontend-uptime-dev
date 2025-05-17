import { useEffect, useMemo, useState } from "react";
import { debounce } from "lodash";
import { MechanicalService, MechanicalServiceStep } from "../models/mechanicalService";
import { fetchMechanicalServiceList } from "../api/fetchMechanicalService";
import { MechanicalServiceSteps } from "../enums/mechanicalServiceSteps";
import { updateMechanicalService } from "../api/mechanicalService";

export const mechanicalServiceSteps = [
    {
        step: null,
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
        step: MechanicalServiceSteps.RELEASE,
        label: "LIBERAÇÃO",
    },
]

function useMechanicalServiceList() {
    const [lastKey, setLastKey] = useState<string | null>();

    const [sortDirection, setSortDirection] = useState<string>("asc");
    const [queryChassis, setQueryChassis] = useState<string>("");
    const [date, setDate] = useState<moment.Moment | null>(null);
    const [datePickerKey, setDatePickerKey] = useState<number>(0);

    const [loading, setLoading] = useState<boolean>(false);
    const [loadingCheckIn, setLoadingCheckIn] = useState<boolean>(false);
    const [loadingCheckOut, setLoadingCheckOut] = useState<boolean>(false);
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

    const checkInService = async (service: MechanicalService, step: MechanicalServiceSteps): Promise<boolean> => {
        setLoadingCheckIn(true);
        const newService = {
            ...service,
            steps: service.steps?.map(s => {
                if (s.step === step) {
                    s.checkHistory.push({
                        checkInAt: new Date(),
                        checkOutAt: null,
                    });
                }
                return s;
            })
        };
        const success = await updateMechanicalService(newService);
        setLoadingCheckIn(false);
        if (!success) return false;
        setMechanicalServiceList(mechanicalServiceList.map(s => s.id === service.id ? newService : s));
        return true;
    }

    const checkOutService = async (service: MechanicalService, step: MechanicalServiceSteps): Promise<boolean> => {
        setLoadingCheckOut(true);
        const newService = {
            ...service,
            steps: service.steps?.map(s => {
                if (s.step === step) {
                    s.checkHistory[s.checkHistory.length - 1].checkOutAt = new Date();
                }
                return s;
            })
        };
        const success = await updateMechanicalService(newService);
        setLoadingCheckOut(false);
        if (!success) return false;
        setMechanicalServiceList(mechanicalServiceList.map(s => s.id === service.id ? newService : s));
        return true;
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
        loadingCheckIn,
        loadingCheckOut,
        hasMoreData,
        showFormDialog,
        setShowFormDialog,
        selectedService,
        setSelectedService,
        selectedStep,
        setSelectedStep,
        checkInService,
        checkOutService,
    }
}

export default useMechanicalServiceList; 