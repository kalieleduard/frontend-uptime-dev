import { useEffect, useState } from "react";
import { ClearableInput, Select } from "@rio-cloud/rio-uikit";

import { Scheduling } from "../../../../models/controlTower/schedule";
import AppointmentCard from "./appointmentCard";

import { fetchAllConsultantSchedule } from "../../../../api/controlTower/fetchConsultantSchedule";
import { fetchSchedulingByChassisList } from "../../../../api/controlTower/fetchScheduleList";
import { fetchAssets } from "../../../../api/fleetManager/fetchAssets";

import { Loading } from "../../../../utils/loading";
import Appointment from "./appointment";

import '../styles.scss';

const Appointmens = (props: any) => {
    const [sortType, setSortType] = useState<string | undefined>('desc');
    const [appointmens, setAppointmens] = useState<Scheduling[]>([]);
    const [filteredAppointmens, setFilteredAppointmens] = useState<Scheduling[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [scheduling, setScheduling] = useState<Scheduling | null>(null);

    const fetchAppointmens = async () => {
        setLoading(true);
        const assets = await fetchAssets();
        let appointments: Scheduling[] = [];

        const chunkSize = 50;
        const chunks = [];
        for (let i = 0; i < props.assetIds.length; i += chunkSize) {
            const chunk = props.assetIds.slice(i, i + chunkSize);
            chunks.push(chunk);
        }
        
        const promisesLength = chunks.length / 10;
        let promises = [];
        for (let i = 0; i < promisesLength; i++) {
            promises.push([]);
            promises[i] = chunks.slice(i * 10, (i + 1) * 10).map((chunk) => fetchSchedulingByChassisList(
                assets.filter((asset) => chunk.includes(asset.id)).map((asset) => asset.chassis)
            ));
        }

        for (const promise of promises) {
            const responses = await Promise.all(promise);
            responses.forEach(response => {
                appointments = [...appointments, ...response];
            });
        }
        setLoading(false);

        setAppointmens(appointments);
        setFilteredAppointmens(appointments);
        setLoading(false);
    }

    useEffect(() => {
        fetchAppointmens();
    }, [props.assetIds]);

    const filterAppointment = (search: string) => {
        if (search === '') {
            setFilteredAppointmens(appointmens);
            return;
        }

        const filtered = appointmens.filter((appointment) => (
            appointment.asset.chassis.includes(search)
        ));
        setFilteredAppointmens(filtered);
    }

    return (
        loading ?
            <Loading label="Carregando agendamentos..." /> :
            scheduling ?
                <Appointment appointment={scheduling} goBack={() => setScheduling(null)} /> :
                <>
                    <div className="flex gap-6 margin-top-15 search-filter">
                        <div className="form-group search-group">
                            <div className="input-group">
                                <span className="input-group-addon">
                                    <span className="rioglyph rioglyph-search" aria-hidden="true" />
                                </span>
                                <ClearableInput
                                    id="search-button"
                                    placeholder="Busque por chassi"
                                    onChange={(value: string) => filterAppointment(value)}
                                />
                            </div>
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

                    {
                        filteredAppointmens.length === 0 && (
                            <div className="flex justify-center padding-top-10">
                                <span className="text-color-gray">
                                    Não existem agendamentos realizados.
                                </span>
                            </div>
                        )
                    }

                    {
                        filteredAppointmens
                            .sort((a, b) => (
                                sortType === 'asc'
                                    ? a.scheduleTime.getTime() - b.scheduleTime.getTime()
                                    : b.scheduleTime.getTime() - a.scheduleTime.getTime()
                            ))
                            .map((appointment) => (
                                <AppointmentCard
                                    key={appointment.asset.id}
                                    appointment={appointment}
                                    chooseScheduling={(schedulingChoosed) => setScheduling(schedulingChoosed)}
                                    fetchAppointmens={fetchAppointmens}
                                />
                            ))
                    }
                </>
    )
}

export default Appointmens;