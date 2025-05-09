import { useEffect, useMemo, useState } from "react";
import { Scheduling } from "../models/schedule";
import { debounce } from "lodash";
import { Ticket } from "../models/ticket";
import { fetchConsultantTickets, fetchFleetTickets } from "../api/fetchTickets";
import { fetchSchedulingByChassisList } from "../api/fetchScheduling";

interface TicketWithScheduling {
  scheduling?: Scheduling;
  ticket?: Ticket;
}

function useTickets(userType: string) {
    const [lastKey, setLastKey] = useState<string | null>(null);
    const [sortDirection, setSortDirection] = useState<string>("asc");
    const [queryChassis, setQueryChassis] = useState<string>("");
    const [date, setDate] = useState<moment.Moment | null>(null);
    const [datePickerKey, setDatePickerKey] = useState<number>(0);
    
    const [loading, setLoading] = useState<boolean>(false);
    const [hasMoreData, setHasMoreData] = useState<boolean>(true);
  const [page, setPage] = useState<number>(1);
  const [sortDirection, setSortDirection] = useState<string>("asc");
  const [queryChassis, setQueryChassis] = useState<string>("");
  const [date, setDate] = useState<moment.Moment | null>(null);
  const [datePickerKey, setDatePickerKey] = useState<number>(0);

  const [loading, setLoading] = useState<boolean>(false);
  const [hasMoreData, setHasMoreData] = useState<boolean>(true);

    useEffect(() => {
        setLastKey(null);
        setTickets([]);
        getTickets(null, []);
    }, [sortDirection, queryChassis, date]);
  const [tickets, setTickets] = useState<TicketWithScheduling[]>([]);
  const [criticalityFilter, setCriticalityFilter] = useState<string | null>(
    null
  );

  useEffect(() => {
    setPage(1);
    setTickets([]);
    getTickets(1, []);
  }, [sortDirection, queryChassis, date]);

    const getTickets = async (localLastKey?: string | null, localTickets?: TicketWithScheduling[]) => {
        setLoading(true);
        const data = userType === 'dealership' ?
            await fetchConsultantTickets(localLastKey ?? lastKey, sortDirection, queryChassis, date?.format("YYYY-MM-DD")) :
            await fetchFleetTickets(localLastKey ?? lastKey, sortDirection, queryChassis, date?.format("YYYY-MM-DD"));

        const schedulings = await fetchSchedulingByChassisList(
            data.items.map(ticket => ticket.asset?.chassis)
                .filter(chassis => chassis != null)
        );
        const ticketsWithScheduling = data.items.map(ticket => ({
            ticket: ticket,
            scheduling: schedulings.find(scheduling => scheduling.asset?.chassis === ticket.asset?.chassis)
        })).filter(ticket => ticket.scheduling !== undefined);

        setTickets([...(localTickets ?? tickets), ...ticketsWithScheduling]);
        
        setLastKey(data.lastKey);
        setHasMoreData(data.lastKey !== null);
        setLoading(false);
    }
  const filteredTickets = useMemo(() => {
    if (!criticalityFilter) return tickets;
    return tickets.filter(
      (ticket) => ticket.ticket?.criticality?.toString() === criticalityFilter
    );
  }, [tickets, criticalityFilter]);

  const searchByChassis = useMemo(
    () =>
      debounce(async (searchTerm: string) => setQueryChassis(searchTerm), 500),
    []
  );

  const getTickets = async (
    localPage?: number,
    localTickets?: TicketWithScheduling[]
  ) => {
    setLoading(true);
    const data =
      userType === "dealership"
        ? await fetchConsultantTickets(
            localPage ?? page,
            sortDirection,
            queryChassis,
            date?.format("YYYY-MM-DD")
          )
        : await fetchFleetTickets(
            localPage ?? page,
            sortDirection,
            queryChassis,
            date?.format("YYYY-MM-DD")
          );

    const schedulings = await fetchSchedulingByChassisList(
      data
        .map((ticket) => ticket.asset?.chassis)
        .filter((chassis) => chassis != null)
    );
    const ticketsWithScheduling = data
      .map((ticket) => ({
        ticket: ticket,
        scheduling: schedulings.find(
          (scheduling) => scheduling.asset?.chassis === ticket.asset?.chassis
        ),
      }))
      .filter((ticket) => ticket.scheduling !== undefined);

    setTickets([...(localTickets ?? tickets), ...ticketsWithScheduling]);

    setPage(page + 1);
    setHasMoreData(!(data.length < 20));
    setLoading(false);
  };

  const clearDateFilter = () => {
    setDate(null);
    setDatePickerKey((prevKey) => prevKey + 1);
  };

  return {
    tickets,
    getTickets,
    sortDirection,
    setSortDirection,
    searchByChassis,
    date,
    setDate,
    datePickerKey,
    clearDateFilter,
    loading,
    hasMoreData,
    filteredTickets,
    criticalityFilter,
    setCriticalityFilter,
  };
}

export default useTickets;
