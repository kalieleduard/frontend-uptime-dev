import { useEffect, useMemo, useState } from "react";
import { debounce } from "lodash";
import { MechanicalAssistance } from "../models/mechanicalAssistance";
import { fetchMechanicalAssistanceList } from "../api/fetchMechanicalAssistance";

function useMechanicalAssistanceList() {
    const [lastKey, setLastKey] = useState<string | null>();
    const [sortDirection, setSortDirection] = useState<string>("asc");
    const [queryChassis, setQueryChassis] = useState<string>("");
    const [date, setDate] = useState<moment.Moment | null>(null);
    const [datePickerKey, setDatePickerKey] = useState<number>(0);
    
    const [loading, setLoading] = useState<boolean>(false);
    const [hasMoreData, setHasMoreData] = useState<boolean>(true);

    const [mechanicalAssistanceList, setMechanicalAssistanceList] = useState<MechanicalAssistance[]>([]);
    
    useEffect(() => {
        setLastKey(null);
        setMechanicalAssistanceList([]);
        getMechanicalAssistanceList(null, []);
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

    const clearDateFilter = () => {
        setDate(null);
        setDatePickerKey((prevKey) => prevKey + 1);
    }

    return {
        mechanicalAssistanceList, getMechanicalAssistanceList,
        sortDirection, setSortDirection, 
        searchByChassis, 
        date, setDate, datePickerKey, clearDateFilter, 
        loading, hasMoreData 
    }
}

export default useMechanicalAssistanceList;