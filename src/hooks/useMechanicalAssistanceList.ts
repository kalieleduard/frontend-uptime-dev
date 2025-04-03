import { useEffect, useState } from "react";
import { MechanicalAssistance } from "../models/mechanicalAssistance";
import { fetchMechanicalAssistanceList } from "../api/fetchMechanicalAssistance";

function useMechanicalAssistanceList() {
    const [page, setPage] = useState<number>(1);
    const [sortDirection, setSortDirection] = useState<string>("asc");
    const [queryChassis, setQueryChassis] = useState<string>("");
    const [date, setDate] = useState<string>("");
    
    const [loading, setLoading] = useState<boolean>(false);
    const [hasMoreData, setHasMoreData] = useState<boolean>(true);

    const [mechanicalAssistanceList, setMechanicalAssistanceList] = useState<MechanicalAssistance[]>([]);

    useEffect(() => {
        setPage(page + 0);
        getMechanicalAssistanceList()
    }, [sortDirection, queryChassis, date]);

    const getMechanicalAssistanceList = async () => {
        setLoading(true);
        const data = await fetchMechanicalAssistanceList(page, sortDirection, queryChassis, date);
        setMechanicalAssistanceList([...mechanicalAssistanceList, ...data]);
        setPage(page + 1);
        setHasMoreData(data.length < 20);
        setLoading(false);
    }

    return {
        mechanicalAssistanceList, getMechanicalAssistanceList,
        sortDirection, setSortDirection, 
        setQueryChassis, 
        date, setDate, 
        loading, hasMoreData
    }
}

export default useMechanicalAssistanceList;