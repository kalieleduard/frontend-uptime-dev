import { useEffect, useMemo, useState } from "react";
import { debounce } from "lodash";
import { MechanicalService, MechanicalServiceStep } from "../models/mechanicalService";
import { fetchMechanicalServiceList } from "../api/fetchMechanicalService";
import { MechanicalServiceSteps } from "../enums/mechanicalServiceSteps";
import { createMechanicalService, updateMechanicalService } from "../api/mechanicalService";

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

function useMechanicalService() {
    const [lastKey, setLastKey] = useState<string | null>();

    const [sortDirection, setSortDirection] = useState<string>("asc");
    const [queryChassis, setQueryChassis] = useState<string>("");
    const [date, setDate] = useState<moment.Moment | null>(null);
    const [datePickerKey, setDatePickerKey] = useState<number>(0);

    const [loading, setLoading] = useState<boolean>(false);
    const [hasMoreData, setHasMoreData] = useState<boolean>(true);

    const [mechanicalServiceList, setMechanicalServiceList] = useState<MechanicalService[]>([]);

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

    const changeStep = async (service: MechanicalService, from: MechanicalServiceSteps, to: MechanicalServiceSteps): Promise<boolean> => {
        const hasToStep = !!service.steps?.find(s => s.step === to);
        const newService = {
            ...service,
            steps: hasToStep ? service.steps?.map(s => {
                if (s.step === from) {
                    s.checkHistory[s.checkHistory.length - 1].checkOutAt = new Date();
                } else if (s.step === to) {
                    s.checkHistory.push({
                        checkInAt: new Date(),
                        checkOutAt: null,
                    });
                }
                return s;
            }) : [
                ...(service.steps ?? []), {
                    step: to,
                    checkHistory: [{
                        checkInAt: new Date(),
                        checkOutAt: null,
                    }],
                }].map(s => {
                    if (s.step === from) {
                        s.checkHistory[s.checkHistory.length - 1].checkOutAt = new Date();
                    }
                    return s;
                })
        };
        // const success = await updateMechanicalService(newService);
        // if (!success) return false;
        setMechanicalServiceList(mechanicalServiceList.map(s => s.id === service.id ? newService : s));
        return true;
    }

    const setMechanicalServiceValue = (service: MechanicalService, attr: string, value: any) => {
        setMechanicalServiceList(mechanicalServiceList.map(s => s.id === service.id ? { ...s, [attr]: value } : s));
    }

    const setMechanicalServiceStepValue = (service: MechanicalService, mechanicalServiceStep: MechanicalServiceSteps, attr: string, value: any) => {
        const steps = service?.steps ?? [];
        const index = steps.findIndex(step => step.step === mechanicalServiceStep);
        if (index !== -1) {
            steps[index] = { ...steps[index], [attr]: value };
        }
        setMechanicalServiceList(mechanicalServiceList.map(s => s.id === service.id ? { ...s, steps } : s));
    }

    const isValidStep = (requiredFields: string[], service: MechanicalService): boolean => {
        if (!service) return false;
        return requiredFields.every(field => {
            const value = service[field as keyof MechanicalService];
            return value !== undefined && value !== null && value !== "";
        });
    }

    const save = async (service: MechanicalService): Promise<boolean> => {
        setLoading(true);
        try {
            let success = true;
            // success = await updateMechanicalService(service!);
            // success = await createMechanicalService(service!);
            setLoading(false);
            return !!success;
        } catch (error: any) {
            console.error("Erro ao salvar:", error);
            setLoading(false);
            return false;
        }
    }

    return {
        mechanicalServiceList,
        loading,
        isValidStep,
        save,
        setMechanicalServiceValue,
        setMechanicalServiceStepValue,
        changeStep,
    }
}

export default useMechanicalService; 