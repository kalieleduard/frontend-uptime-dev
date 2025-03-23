import { useEffect, useState } from "react";

import DatePicker from "@rio-cloud/rio-uikit/DatePicker";
import ClearableInput from "@rio-cloud/rio-uikit/ClearableInput";
import Select from "@rio-cloud/rio-uikit/Select";

import AppLayout from "../../../../layout/AppLayout";

import { Scheduling } from "../../../../models/schedule";

import { fetchAssets } from "../../../../api/fetchAssets";
import { fetchSchedulingByChassisList } from "../../../../api/fetchScheduleList";

import Appointment from "./appointment";
import AppointmentCard from "../../../../components/appointmentCard";

import moment from "../../../../utils/momentConfig";

import "./styles.scss";
import AppointmentCardSkeleton from "../../../../components/appointmentCard/appointmentCardSkeleton";

const AppointmentListContent = (props: any) => {
  const [sortType, setSortType] = useState<string | undefined>("asc");
  const [scheduleList, setScheduleList] = useState<Scheduling[]>([]);
  const [filteredAppointmens, setFilteredAppointmens] = useState<Scheduling[]>([]);
  const [loading, setLoading] = useState(true);
  const [appointment, setAppointment] = useState<Scheduling | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDate, setSelectedDate] = useState<moment.Moment | null>(null);
  const [datePickerKey, setDatePickerKey] = useState<number>(0);

  const handleDateChange = (date: moment.Moment | string) => {
    if (moment.isMoment(date)) {
      setSelectedDate(date);
    }
  };

  useEffect(() => {
    const fetchAllSchedules = async () => {
      setLoading(true);
      const assets = await fetchAssets();
      let appointments: Scheduling[] = [];

      const chunkSize = 5000;
      const chunks = [];
      for (let i = 0; i < props.assetIds.length; i += chunkSize) {
        const chunk = props.assetIds.slice(i, i + chunkSize);
        chunks.push(chunk);
      }

      const promisesLength = chunks.length / 10;
      let promises = [];
      for (let i = 0; i < promisesLength; i++) {
        promises.push([]);
        promises[i] = chunks
          .slice(i * 10, (i + 1) * 10)
          .map((chunk) =>
            fetchSchedulingByChassisList(
              assets
                .filter((asset) => chunk.includes(asset.id))
                .map((asset) => asset.chassis)
            )
          );
      }

      for (const promise of promises) {
        const responses = await Promise.all(promise);
        if (responses.length === 0) setLoading(false);
        responses.forEach((response, index) => {
          appointments = [...appointments, ...response];
          if (index === responses.length - 1) setLoading(false);
        });
      }

      setScheduleList(appointments);
      setFilteredAppointmens(appointments);
    };

    fetchAllSchedules();
  }, [props.assetIds]);

  useEffect(() => {
    const sorted = [...filteredAppointmens].sort((a, b) => {
      if (sortType === "desc") {
        return b.scheduleTime.getTime() - a.scheduleTime.getTime();
      } else {
        return a.scheduleTime.getTime() - b.scheduleTime.getTime();
      }
    });

    setFilteredAppointmens(sorted);
  }, [sortType, scheduleList, selectedDate]);

  const filterAppointment = (search: string) => {
    if (search === "") {
      setFilteredAppointmens(scheduleList);
      return;
    }

    const filtered = scheduleList.filter((appointment) =>
      appointment.asset.chassis.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredAppointmens(filtered);
  };

  useEffect(() => {
    const timeout = setTimeout(() => {
      filterAppointment(searchTerm);
    }, 300);

    return () => clearTimeout(timeout);
  }, [searchTerm]);

  useEffect(() => {
    if (!selectedDate) {
      setFilteredAppointmens(scheduleList);
      return;
    }

    const filtered = scheduleList.filter((appointment) => {
      const appointmentDate = moment(appointment.scheduleTime).format(
        "DD-MM-YYYY"
      );
      const selectedFormattedDate = selectedDate.format("DD-MM-YYYY");

      return appointmentDate === selectedFormattedDate;
    });

    setFilteredAppointmens(filtered);
  }, [selectedDate, scheduleList]);

  const clearDateFilter = () => {
    setSelectedDate(null);
    setFilteredAppointmens(scheduleList);
    setDatePickerKey((prevKey) => prevKey + 1);
  };

  return (
    <div className="appointment-list">
      <div>
        {appointment ? 
          <Appointment
            appointment={appointment}
            goBack={() => setAppointment(null)}
          /> : 
          <div className="min-h-screen w-full flex flex-column">
            <div className="flex gap-6 margin-top-15 search-filter">
              <div className="form-group search-group">
                <div className="input-group">
                  <span className="input-group-addon">
                    <span
                      className="rioglyph rioglyph-search"
                      aria-hidden="true"
                    />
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
                    {
                      id: "desc",
                      label: <span>Decrescente</span>,
                      selected: true,
                    },
                    {
                      id: "asc",
                      label: <span>Crescente</span>,
                      selected: false,
                    },
                  ]}
                  onChange={(selected) => setSortType(selected?.id)}
                />
              </div>
            </div>

            {loading ? 
              Array.from({ length: 10 }).map((_, index) => <AppointmentCardSkeleton id={index.toString()} />) :
              null
            }

            {!loading && filteredAppointmens.length === 0 ? (
              <div className="flex justify-center padding-top-10">
                <span className="text-color-gray">
                  Não existem agendamentos realizados.
                </span>
              </div>
            ) : null}

            {!loading ? filteredAppointmens
              .sort((a, b) =>
                sortType === "asc"
                  ? a.scheduleTime.getTime() - b.scheduleTime.getTime()
                  : b.scheduleTime.getTime() - a.scheduleTime.getTime()
              )
              .map((schedule) => (
                <AppointmentCard 
                  schedule={schedule} 
                  setAppointment={(appointment: Scheduling | undefined) => setAppointment(appointment || null)}  
                  deleteAppointment={(scheduleId: string) => setScheduleList((prev) => prev.filter((schedule) => schedule.id !== scheduleId))}
                  userType="fleet-manager"
                />
              )) : null}
          </div>
        }
      </div>
    </div>
  );
};

const AppointmentList = () => {
  return (
    <AppLayout>
      <AppointmentListContent />
    </AppLayout>
  );
};

export default AppointmentList;
