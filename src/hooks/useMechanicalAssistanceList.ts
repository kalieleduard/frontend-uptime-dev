import { useEffect, useMemo, useState } from "react";
import { debounce } from "lodash";
import { MechanicalAssistance } from "../models/mechanicalAssistance";
import { fetchMechanicalAssistanceList } from "../api/fetchMechanicalAssistance";
import { finishAssistance } from "../api/mechanicalAssistance";

function useMechanicalAssistanceList() {
    const [lastKey, setLastKey] = useState<string | null>();
    const [finishedLastKey, setFinishedLastKey] = useState<string | null>();

    const [sortDirection, setSortDirection] = useState<string>("asc");
    const [queryChassis, setQueryChassis] = useState<string>("");
    const [date, setDate] = useState<moment.Moment | null>(null);
    const [datePickerKey, setDatePickerKey] = useState<number>(0);
    
    const [loading, setLoading] = useState<boolean>(false);
    const [finishedLoading, setFinishedLoading] = useState<boolean>(false);
    const [hasMoreData, setHasMoreData] = useState<boolean>(true);
    const [finishedHasMoreData, setFinishedHasMoreData] = useState<boolean>(true);

    const [mechanicalAssistanceList, setMechanicalAssistanceList] = useState<MechanicalAssistance[]>([]);
    const [finishedMechanicalAssistanceList, setFinishedMechanicalAssistanceList] = useState<MechanicalAssistance[]>([]);
    
    useEffect(() => {
        setLastKey(null);
        setFinishedLastKey(null);
        
        setMechanicalAssistanceList([]);
        setFinishedMechanicalAssistanceList([]);

        getMechanicalAssistanceList(null, []);
        getFinishedMechanicalAssistanceList(null, []);
    }, [sortDirection, queryChassis, date]);

    const searchByChassis = useMemo(() => debounce(async (searchTerm: string) => setQueryChassis(searchTerm), 500), []);

    const getMechanicalAssistanceList = async (localLastKey?: string | null, localSchedulings?: MechanicalAssistance[]) => {
        setLoading(true);
        const data = await fetchMechanicalAssistanceList(localLastKey ?? lastKey, sortDirection, queryChassis, date?.format("YYYY-MM-DD"));
        setMechanicalAssistanceList([...(localSchedulings ?? mechanicalAssistanceList), ...data.items]);
        setLastKey(data.lastKey);
        setHasMoreData(!(data.items.length < 20));
        setLoading(false);
    }
    
    const getFinishedMechanicalAssistanceList = async (localLastKey?: string | null, localSchedulings?: MechanicalAssistance[]) => {
        setFinishedLoading(true);
        const data = await fetchMechanicalAssistanceList(localLastKey ?? finishedLastKey, sortDirection, queryChassis, date?.format("YYYY-MM-DD"), true);
        setFinishedMechanicalAssistanceList([...(localSchedulings ?? finishedMechanicalAssistanceList), ...data.items]);
        setFinishedLastKey(data.lastKey);
        setFinishedHasMoreData(!(data.items.length < 20));
        setFinishedLoading(false);
    }

    const clearDateFilter = () => {
        setDate(null);
        setDatePickerKey((prevKey) => prevKey + 1);
    }

    const finishMechanincalAssistance = async (id: string) => {
        console.log("Finishing assistance with ID:", id);
        try {
            await finishAssistance(id);
            const mechanicalAssistance = mechanicalAssistanceList.find(item => item.id === id);
            setMechanicalAssistanceList((prevList) => prevList.filter(item => item.id !== id));
            setFinishedMechanicalAssistanceList((prevList) => [...prevList, mechanicalAssistance!]);
        } catch (error) {
            console.error("Error finishing assistance:", error);
        }
    }


    return {
        mechanicalAssistanceList, getMechanicalAssistanceList,
        finishedMechanicalAssistanceList, getFinishedMechanicalAssistanceList,
        sortDirection, setSortDirection, 
        searchByChassis, 
        date, setDate, datePickerKey, clearDateFilter, 
        loading, hasMoreData,
        finishedLoading, finishedHasMoreData,
        finishMechanincalAssistance,
    }
}

export default useMechanicalAssistanceList;