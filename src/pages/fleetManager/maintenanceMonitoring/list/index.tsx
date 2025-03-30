import { useEffect, useMemo, useState } from "react";
import AppLayout from "../../../../layout/AppLayout";
import { fetchSchedulingByChassisList } from "../../../../api/fetchScheduling";
import { Scheduling } from "../../../../models/schedule";
import { Ticket } from "../../../../models/ticket";
import { fetchFleetTickets } from "../../../../api/fetchTickets";
import { Button, ClearableInput, DatePicker, Select } from "@rio-cloud/rio-uikit";
import moment from "moment";

import MaintenanceMonitoringCard from "../../../../components/maintenanceMonitoringCard";
import MaintenanceMonitoringCardSkeleton from "../../../../components/maintenanceMonitoringCard/maintenanceMonitoringCardSkeleton";

import "./styles.scss";
import { debounce } from "lodash";

export const MonitoringListContent = (props: any) => {
  const [loading, setLoading] = useState<boolean>(true);
  const [showLoadMore, setShowLoadMore] = useState<boolean>(false);
  const [page, setPage] = useState(1);
  const [appointments, setAppointments] = useState<Scheduling[] | null>();
  const [tickets, setTickets] = useState<Ticket[] | null>(null);

  const [searchTerm, setSearchTerm] = useState<string>("");
  const [sortDirection, setSortDirection] = useState<string>("asc");
  const [selectedDate, setSelectedDate] = useState<moment.Moment | null>(null);
  const [datePickerKey, setDatePickerKey] = useState<number>(0);

  useEffect(() => {
    setAppointments(null);
    setPage(1);
    fetchAppointments(1, [], sortDirection, searchTerm, selectedDate?.format("YYYY-MM-DD"));
  }, []);

  const fetchAppointments = async (page: number, appointments: Scheduling[], sortDirection: string, queryChassis: string, date?: string) => {
    setLoading(true);
    const ticketsFetched: Ticket[] = await fetchFleetTickets(
      page,
      sortDirection,
      queryChassis,
      date,
    );
    setTickets([...(tickets ?? []), ...ticketsFetched]);

    let appointmentsFetched: Scheduling[] = await fetchSchedulingByChassisList(
      ticketsFetched
        .map(ticket => ticket.asset?.chassis)
        .filter(chassis => chassis != null)
    );
    setAppointments(
      [...appointments, ...appointmentsFetched]
        .sort((a, b) =>
          sortDirection === "asc"
            ? moment(a.scheduleTime).diff(moment(b.scheduleTime))
            : moment(b.scheduleTime).diff(moment(a.scheduleTime))
        )
    );
    setShowLoadMore(!(appointmentsFetched.length < 20));
    setLoading(false);
  };

  const searchByChassis = useMemo(() => debounce(async (searchTerm: string) => fetchAppointments(1, [], sortDirection, searchTerm, selectedDate?.format("YYYY-MM-DD")), 500), []);

  const handleDateChange = (date: moment.Moment | string) => {
    if (moment.isMoment(date)) {
      setSelectedDate(date);
      console.log(date);
      setAppointments(null);
      setPage(1);
      fetchAppointments(1, [], sortDirection, searchTerm, date.format("YYYY-MM-DD"));
    }
  };

  const clearDateFilter = () => {
    setSelectedDate(null);
    setAppointments(null);
    setPage(1);
    fetchAppointments(1, [], sortDirection, searchTerm);
    setDatePickerKey((prevKey) => prevKey + 1);
  };

  return (
    <div className="maintenance-monitoring-list">
      <div className="flex gap-6 margin-top-15 search-filter">
        <div className="form-group search-group">
          <div className="input-group">
            <span className="input-group-addon">
              <span className="rioglyph rioglyph-search" aria-hidden="true" />
            </span>
            <ClearableInput
              id="5"
              placeholder="Busque por chassi"
              onChange={(value: string) => {
                setAppointments(null);
                setPage(1);
                searchByChassis(value);
                setSearchTerm(value);
              }}
            />
          </div>
        </div>

        <div className="form-group search-group relative">
          <DatePicker
            key={datePickerKey}
            id="date-picker"
            inputProps={{ placeholder: "Escolha a data" }}
            dateFormat="DD-MM-YYYY"
            timeFormat={false}
            locale="pt-br"
            onChange={handleDateChange}
            value={selectedDate || undefined}
          />

          {selectedDate && (
            <span
              className="rioglyph rioglyph-remove-sign absolute right-10 top-10 cursor-pointer text-color-gray"
              onClick={clearDateFilter}
            />
          )}
        </div>

        <div className="form-group select-group">
          <Select
            id="sort-type"
            options={[
              { id: "asc", label: <span>Crescente</span>, selected: true },
              { id: "desc", label: <span>Decrescente</span>, selected: false },
            ]}
            value={[sortDirection]}
            onChange={(selected) => {
              setSortDirection(selected?.id ?? 'asc');
              setAppointments(null);
              setPage(1);
              fetchAppointments(1, [], selected?.id ?? 'asc', searchTerm, selectedDate?.format("YYYY-MM-DD"));
            }}
          />
        </div>
      </div>

      {appointments && appointments.length === 0 ?
        <div className="flex justify-center padding-top-10">
          <span className="text-color-gray">
            Sem manutenções no momento.
          </span>
        </div> : null}

      {appointments && appointments
        .map((appointment) => (
          <MaintenanceMonitoringCard
            schedule={appointment}
            userType="fleet-manager"
            ticket={tickets?.find(ticket => ticket.maintenanceScheduleId === appointment.id)}
          />
        ))}

      {loading ? Array.from({ length: 10 }).map((_, index) => <MaintenanceMonitoringCardSkeleton id={index.toString()} />) : null}

      {showLoadMore && !loading ?
        <div className="flex justify-center padding-top-20">
          <Button
            bsStyle={Button.PRIMARY}
            variant={Button.VARIANT_LINK}
            iconName='rioglyph-arrow-down'
            onClick={() => {
              setPage((prevPage) => prevPage + 1);
              fetchAppointments(page + 1, appointments || [], sortDirection, searchTerm, selectedDate?.format("YYYY-MM-DD"));
            }}
          >
            Carregar mais
          </Button>
        </div> : null}
    </div>
  );
};

const MonitoringList = () => {
  return (
    <AppLayout>
      <MonitoringListContent />
    </AppLayout>
  );
};

export default MonitoringList;
