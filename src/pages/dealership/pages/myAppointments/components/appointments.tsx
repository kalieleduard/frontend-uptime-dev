import { useState } from "react";
import { ClearableInput, Select } from "@rio-cloud/rio-uikit";

import { Scheduling } from "../../../../../models/dealership/schedule";
import AppointmentCard from "./appointmentCard";

import '../styles.scss';

const Appointmens = () => {
    const [sortType, setSortType] = useState<string | undefined>('desc');
    const [appointmens, setAppointmens] = useState<Scheduling[]>([]);

    return (
        <>
            <div className="flex gap-6 margin-top-15 search-filter">
                <div className="form-group search-group">
                    <div className="input-group">
                        <span className="input-group-addon">
                            <span className="rioglyph rioglyph-search" aria-hidden="true" />
                        </span>
                        <ClearableInput
                            id="search-button"
                            placeholder="Busque"
                            onChange={(value: string) => console.log(value)}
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
                appointmens
                    .sort((a, b) => (
                        sortType === 'asc' 
                            ? a.scheduleTime.getTime() - b.scheduleTime.getTime() 
                            : b.scheduleTime.getTime() - a.scheduleTime.getTime()
                    ))
                    .map((appointment) => (
                        <AppointmentCard key={appointment.asset.id} appointment={appointment} />
                    ))
            }
        </>
    )
}

export default Appointmens;