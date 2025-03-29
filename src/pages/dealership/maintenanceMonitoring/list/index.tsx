import { useEffect, useState } from "react";
import Page from "../../Page";
import { fetchConsultantSchedulings } from "../../../../api/fetchScheduleList";
import { fetchTickets } from "../../../../api/fetchTickets";
import { ClearableInput, DatePicker, Select } from "@rio-cloud/rio-uikit";
import MaintenanceMonitoringCard from "../../../../components/maintenanceMonitoringCard";
import MaintenanceMonitoringCardSkeleton from "../../../../components/maintenanceMonitoringCard/maintenanceMonitoringCardSkeleton";
import { Scheduling } from "../../../../models/schedule";
import moment from "moment";

import "./styles.scss";

const MonitoringListContent = () => {
  const [scheduleList, setScheduleList] = useState<Scheduling[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDate, setSelectedDate] = useState<moment.Moment | null>(null);
  const [sortType, setSortType] = useState<string | undefined>("asc");
  const [datePickerKey, setDatePickerKey] = useState<number>(0);
  const [allTickets, setAllTickets] = useState<any[]>([]);

  useEffect(() => {
    setLoading(true);
    const fetchAllSchedules = async () => {
      const schedules = await fetchConsultantSchedulings();
      setScheduleList(schedules);
      setLoading(false);
    };
    fetchAllSchedules();
  }, []);

  useEffect(() => {
    const fetchAllTickets = async () => {
      const consultantUser = true;
      try {
        const tickets = await fetchTickets({ consultantUser });
        setAllTickets(tickets);
      } catch (error) {
        console.error("Erro ao buscar tickets:", error);
      }
    };

    fetchAllTickets();
  }, []);

  const handleDateChange = (date: moment.Moment | string) => {
    if (moment.isMoment(date)) {
      setSelectedDate(date);
    }
  };

  const clearDateFilter = () => {
    setSelectedDate(null);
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
              onChange={(value: string) => setSearchTerm(value)}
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
              { id: "desc", label: <span>Decrescente</span>, selected: true },
              { id: "asc", label: <span>Crescente</span>, selected: false },
            ]}
            onChange={(selected) => setSortType(selected?.id)}
          />
        </div>
      </div>

      {!loading && scheduleList.length === 0 ?
        <div className="flex justify-center padding-top-10">
          <span className="text-color-gray">
            Sem manutenções no momento.
          </span>
        </div> : null}

      {!loading && scheduleList.length > 0 ?
        scheduleList
          .sort((a, b) =>
            sortType === "asc"
              ? a.scheduleTime.getTime() - b.scheduleTime.getTime()
              : b.scheduleTime.getTime() - a.scheduleTime.getTime()
          )
          .filter((appointment) =>
            appointment.asset.chassis
              .toLowerCase()
              .includes(searchTerm.toLowerCase())
          )
          .filter((appointment) => {
            if (!selectedDate) return true;
            const appointmentDate = moment(appointment.scheduleTime).format("DD-MM-YYYY");
            const selectedFormattedDate = selectedDate.format("DD-MM-YYYY");
            return appointmentDate === selectedFormattedDate;
          })
          .map((appointment) => (
            <MaintenanceMonitoringCard
              schedule={appointment}
              userType="dealership"
              allTickets={allTickets}
            />
          )) : null}

      {loading ? Array.from({ length: 10 }).map((_, index) => <MaintenanceMonitoringCardSkeleton id={index.toString()} />) : null}
    </div>
  );
};

const MonitoringList = () => {
  return (
    <Page>
      <MonitoringListContent />
    </Page>
  );
};

export default MonitoringList;
