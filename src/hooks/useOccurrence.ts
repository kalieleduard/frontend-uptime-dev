import { useEffect, useMemo, useState } from "react";
import { debounce } from "lodash";
import { Occurrence } from "../models/occurrence";
import { fetchOccurenceList } from "../api/fetchOccurence";
import { OccurrenceStepEnum } from "../enums/occurrenceStep";
import { createOccurrence, updateOccurrence } from "../api/occurrence";
import { fetchParts } from "../api/fetchParts";
import { fetchDtcModules } from "../api/fetchDtcModules";

function useOccurrence() {
    const [lastKey, setLastKey] = useState<string | null>();

    const [sortDirection, setSortDirection] = useState<string>("asc");
    const [queryChassis, setQueryChassis] = useState<string>("");
    const [date, setDate] = useState<moment.Moment | null>(null);
    const [datePickerKey, setDatePickerKey] = useState<number>(0);

    const [loading, setLoading] = useState<boolean>(false);
    const [hasMoreData, setHasMoreData] = useState<boolean>(true);

    const [occurrenceList, setOccurrenceList] = useState<Occurrence[]>([]);

    const [parts, setParts] = useState<{partNumber: string}[]>([]);
    const [dtcModules, setDtcModules] = useState<{module: string}[]>([]);

    useEffect(() => {
        setLastKey(null);
        setOccurrenceList([]);
        getOccurrenceList(null, []);

        const fetchPartsAndDtcModules = async () => {
            const parts = await fetchParts();
            const dtcModules = await fetchDtcModules();
            setParts(parts);
            setDtcModules(dtcModules);
        }

        fetchPartsAndDtcModules();
    }, [sortDirection, queryChassis, date]);

    const searchByChassis = useMemo(() => debounce(async (searchTerm: string) => setQueryChassis(searchTerm), 500), []);

    const getOccurrenceList = async (localLastKey?: string | null, localOccurrences?: Occurrence[]) => {
        setLoading(true);
        const data = await fetchOccurenceList(localLastKey ?? lastKey, sortDirection, queryChassis, date?.format("YYYY-MM-DD"));
        setOccurrenceList([...(localOccurrences ?? occurrenceList), ...data.items]);
        setLastKey(data.lastKey);
        setHasMoreData(!(data.items.length < 20));
        setLoading(false);
    }

    const clearDateFilter = () => {
        setDate(null);
        setDatePickerKey((prevKey) => prevKey + 1);
    }

    const changeStep = async (occurrence: Occurrence, from: OccurrenceStepEnum, to: OccurrenceStepEnum): Promise<boolean> => {
        const hasToStep = !!occurrence.steps?.find(occurrenceStep => occurrenceStep.name === to);
        const newOccurrence = {
            ...occurrence,
            steps: hasToStep ? occurrence.steps?.map(occurrenceStep => {
                if (occurrenceStep.name === from) {
                    occurrenceStep.dtEnd = new Date();
                } else if (occurrenceStep.name === to) {
                    occurrenceStep.dtStart = new Date();
                }
                return occurrenceStep;
            }) : [
                ...(occurrence.steps ?? []), {
                    id: to,
                    name: to,
                    dtStart: new Date(),
                    dtEnd: null,
                }].map(occurrenceStep => {
                    if (occurrenceStep.name === from) {
                        occurrenceStep.dtEnd = new Date();
                    }
                    return occurrenceStep;
                })
        };
        // const success = await updateOccurrence(newOccurrence as Occurrence);
        // if (!success) return false;
        setOccurrenceList(occurrenceList.map(occurrenceEl => occurrenceEl.id === occurrence.id ? newOccurrence as Occurrence : occurrenceEl));
        return true;
    }

    const setOccurrenceValue = (occurrence: Occurrence, attr: string, value: any) => {
        setOccurrenceList(occurrenceList.map(occurrenceEl => occurrenceEl.id === occurrence.id ? { ...occurrenceEl, [attr]: value } : occurrenceEl));
    }

    const setOccurrenceStepValue = (occurrence: Occurrence, occurrenceStep: OccurrenceStepEnum, attr: string, value: any) => {
        const steps = occurrence?.steps ?? [];
        const index = steps.findIndex(occurrenceStepEl => occurrenceStepEl.name === occurrenceStep);
        if (index !== -1) {
            steps[index] = { ...steps[index], [attr]: value };
        }
        setOccurrenceList(occurrenceList.map(occurrenceEl => occurrenceEl.id === occurrence.id ? { ...occurrenceEl, steps } : occurrenceEl));
    }

    const isValidStep = (requiredFields: string[], occurrence: Occurrence): boolean => {
        if (!occurrence) return false;
        return requiredFields.every(field => {
            const value = occurrence[field as keyof Occurrence];
            return value !== undefined && value !== null && value !== "";
        });
    }

    const save = async (occurrence: Occurrence): Promise<boolean> => {
        setLoading(true);
        try {
            let success = true;
            // success = await updateOccurrence(service!);
            // success = await createOccurrence(service!);
            setLoading(false);
            return !!success;
        } catch (error: any) {
            console.error("Erro ao salvar:", error);
            setLoading(false);
            return false;
        }
    }

    return {
        occurrenceList,
        parts,
        dtcModules,
        loading,
        isValidStep,
        save,
        setOccurrenceValue,
        setOccurrenceStepValue,
        changeStep,
    }
}

export default useOccurrence; 