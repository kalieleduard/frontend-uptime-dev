import { Routes, Route } from 'react-router-dom';
import { PreventiveMaintenance, MyAppointments } from '../pages'

export const Routers = () => {
    return (
        <Routes>
            <Route path="/" index element={<PreventiveMaintenance />} />
            <Route path="/meus-agendamentos" element={<MyAppointments />} />
        </Routes>
    )
}