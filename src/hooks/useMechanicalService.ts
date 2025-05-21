import { useEffect, useMemo, useState } from "react";
import { debounce } from "lodash";
import { MechanicalService } from "../models/mechanicalService";
import { fetchMechanicalServiceList } from "../api/fetchMechanicalService";
import { MechanicalServiceStepEnum } from "../enums/mechanicalServiceStep";
import { createMechanicalService, updateMechanicalService } from "../api/mechanicalService";
import { fetchParts } from "../api/fetchParts";
import { fetchDtcModules } from "../api/fetchDtcModules";

function useMechanicalService() {
    const [lastKey, setLastKey] = useState<string | null>();

    const [sortDirection, setSortDirection] = useState<string>("asc");
    const [queryChassis, setQueryChassis] = useState<string>("");
    const [date, setDate] = useState<moment.Moment | null>(null);
    const [datePickerKey, setDatePickerKey] = useState<number>(0);

    const [loading, setLoading] = useState<boolean>(false);
    const [hasMoreData, setHasMoreData] = useState<boolean>(true);

    const [mechanicalServiceList, setMechanicalServiceList] = useState<MechanicalService[]>([]);

    const [parts, setParts] = useState<{partNumber: string}[]>([]);
    const [dtcModules, setDtcModules] = useState<{module: string}[]>([]);

    useEffect(() => {
        setLastKey(null);
        setMechanicalServiceList([]);
        getMechanicalServiceList(null, []);

        const fetchPartsAndDtcModules = async () => {
            const parts = await fetchParts();
            const dtcModules = await fetchDtcModules();
            setParts(parts);
            setDtcModules(dtcModules);
        }

        fetchPartsAndDtcModules();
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

    const changeStep = async (service: MechanicalService, from: MechanicalServiceStepEnum, to: MechanicalServiceStepEnum): Promise<boolean> => {
        const hasToStep = !!service.steps?.find(s => s.step === to);
        const newService = {
            ...service,
            steps: hasToStep ? service.steps?.map(s => {
                if (s.step === from) {
                    const checkOutAt = new Date();
                    s.completionTime = ((checkOutAt.getTime() ?? 0) - (s.checkInAt?.getTime() ?? 0)).toString();
                    s.checkOutAt = checkOutAt;
                } else if (s.step === to) {
                    s.checkInAt = new Date();
                }
                return s;
            }) : [
                ...(service.steps ?? []), {
                    id: to,
                    step: to,
                    checkInAt: new Date(),
                    checkOutAt: null,
                }].map(s => {
                    if (s.step === from) {
                        const checkOutAt = new Date();
                        s.completionTime = ((checkOutAt.getTime() ?? 0) - (s.checkInAt?.getTime() ?? 0)).toString();
                        s.checkOutAt = checkOutAt;
                    }
                    return s;
                })
        };
        // const success = await updateMechanicalService(newService as MechanicalService);
        // if (!success) return false;
        setMechanicalServiceList(mechanicalServiceList.map(s => s.id === service.id ? newService as MechanicalService : s));
        return true;
    }

    const setMechanicalServiceValue = (service: MechanicalService, attr: string, value: any) => {
        setMechanicalServiceList(mechanicalServiceList.map(s => s.id === service.id ? { ...s, [attr]: value } : s));
    }

    const setMechanicalServiceStepValue = (service: MechanicalService, mechanicalServiceStep: MechanicalServiceStepEnum, attr: string, value: any) => {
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
        parts,
        dtcModules,
        loading,
        isValidStep,
        save,
        setMechanicalServiceValue,
        setMechanicalServiceStepValue,
        changeStep,
    }
}

export default useMechanicalService; 