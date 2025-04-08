import { useEffect, useMemo, useState } from "react";
import { Scheduling } from "../models/schedule";
import { fetchConsultantSchedulings, fetchFleetSchedulings } from "../api/fetchScheduling";
import { debounce } from "lodash";

function useSchedulingList(userType: string) {
    const [page, setPage] = useState<number>(1);
    const [sortDirection, setSortDirection] = useState<string>("asc");
    const [queryChassis, setQueryChassis] = useState<string>("");
    const [date, setDate] = useState<moment.Moment | null>(null);
    const [datePickerKey, setDatePickerKey] = useState<number>(0);
    
    const [loading, setLoading] = useState<boolean>(false);
    const [hasMoreData, setHasMoreData] = useState<boolean>(true);

    const [schedulings, setSchedulings] = useState<Scheduling[]>([]);

    useEffect(() => {
        setPage(1);
        setSchedulings([]);
        getSchedulings(1, []);
    }, [sortDirection, queryChassis, date]);

    const searchByChassis = useMemo(() => debounce(async (searchTerm: string) => setQueryChassis(searchTerm), 500), []);

    const getSchedulings = async (localPage?: number, localSchedulings?: Scheduling[]) => {
        setLoading(true);
        const data = userType === 'dealership' ?
            await fetchConsultantSchedulings(localPage ?? page, sortDirection, queryChassis, date?.format("YYYY-MM-DD")) :
            await fetchFleetSchedulings(localPage ?? page, sortDirection, queryChassis, date?.format("YYYY-MM-DD"));

        setSchedulings([...(localSchedulings ?? schedulings), ...data]);
        setPage(page + 1);
        setHasMoreData(!(data.length < 20));
        setLoading(false);
    }

    const clearDateFilter = () => {
        setDate(null);
        setDatePickerKey((prevKey) => prevKey + 1);
    }

    return { 
        schedulings, getSchedulings,
        sortDirection, setSortDirection, 
        searchByChassis, 
        date, setDate, datePickerKey, clearDateFilter, 
        loading, hasMoreData 
    }
}

export default useSchedulingList;