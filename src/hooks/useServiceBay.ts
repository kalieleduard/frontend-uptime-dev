import { useEffect, useState } from "react";
import { ServiceBay, ServiceBaySchedule } from "../models/serviceBay";
import { fetchServiceBayList, fetchServiceBayScheduleList } from "../api/fetchServiceBay";
import { createServiceBay, createServiceBaySchedule, deleteServiceBay, deleteServiceBaySchedule, updateServiceBay, updateServiceBaySchedule } from "../api/serviceBay";

function useServiceBay() {
    const [loading, setLoading] = useState<boolean>(false);
    const [serviceBays, setServiceBays] = useState<ServiceBay[]>([]);
    const [serviceBayIdsSelected, setServiceBayIdsSelected] = useState<string[]>([]);
    const [scheduleServiceBays, setScheduleServiceBays] = useState<ServiceBaySchedule[]>([]);

    const [currentDate, setCurrentDate] = useState<Date>(new Date());
    const [month, setMonth] = useState<number>(new Date().getMonth());

    const [todaySchedule, setTodaySchedule] = useState<ServiceBaySchedule[]>([]);
    const [tomorrowSchedule, setTomorrowSchedule] = useState<ServiceBaySchedule[]>([]);

    useEffect(() => {
        getServiceBays();
    }, []);

    useEffect(() => {
        if(currentDate.getMonth() !== month) {
            getServiceBaySchedule(currentDate, serviceBays.map(serviceBay => serviceBay.id ?? ""));
            setMonth(currentDate.getMonth());
        }
    }, [currentDate]);

    const getServiceBays = async () => {
        setLoading(true);
        const data = await fetchServiceBayList();
        if(data) {
            setServiceBays(data);
            getServiceBaySchedule(currentDate, data.map(serviceBay => serviceBay.id ?? ""));    

            setTodaySchedule(await getDateSchedule(new Date(), data.map(serviceBay => serviceBay.id ?? "")));
            setTomorrowSchedule(await getDateSchedule(new Date(new Date().setDate(new Date().getDate() + 1)), data.map(serviceBay => serviceBay.id ?? "")));
        }
        setLoading(false);
    }

    const getServiceBaySchedule = async (localCurrentDate: Date, localServiceBayIds: string[]) => {
        const firstDayOfMonth = new Date(localCurrentDate.getFullYear(), localCurrentDate.getMonth(), 1);
        const lastDayOfMonth = new Date(localCurrentDate.getFullYear(), localCurrentDate.getMonth() + 1, 0);
        const data = await fetchServiceBayScheduleList(firstDayOfMonth, lastDayOfMonth, localServiceBayIds);
        if(data) {
            setScheduleServiceBays(data);
        }
    }

    const getDateSchedule = async (date: Date, localServiceBayIds: string[]): Promise<ServiceBaySchedule[]> => {
        const firstHour = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 0, 0, 0);
        const lastHour = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 23, 59, 59);
        const data = await fetchServiceBayScheduleList(firstHour, lastHour, localServiceBayIds);
        return data ?? [];
    }

    const save = async (box: ServiceBay) => {
        const {data, error} = await createServiceBay(box);
        if(data) {
            getServiceBays();
        } else {
            throw new Error(error || 'Erro ao criar box');
        }
    }

    const update = async (box: ServiceBay) => {
        const data = await updateServiceBay(box);
        if(data) {
            getServiceBays();
        }
    }

    const remove = async (boxId: string) => {
        const {result, error} = await deleteServiceBay(boxId);
        if(result) {
            getServiceBays();
        } else {
            throw new Error(error || 'Erro ao deletar box');
        }
    }

    const scheduleServiceBay = async (baySchedule: ServiceBaySchedule) => {
        const data = await createServiceBaySchedule(baySchedule);
        if(data) {
            getServiceBaySchedule(currentDate, serviceBays.map(serviceBay => serviceBay.id ?? ""));
        }
    }

    const unscheduleServiceBay = async (bayScheduleId: string) => {
        const data = await deleteServiceBaySchedule(bayScheduleId);
        if(data) {
            getServiceBaySchedule(currentDate, serviceBays.map(serviceBay => serviceBay.id ?? ""));
        }
    }

    const updateSchedule = async (baySchedule: ServiceBaySchedule) => {
        const data = await updateServiceBaySchedule(baySchedule);
        if(data) {
            getServiceBaySchedule(currentDate, serviceBays.map(serviceBay => serviceBay.id ?? ""));
        }
    }

    return { 
        loading,
        currentDate,
        setCurrentDate,
        todaySchedule,
        tomorrowSchedule,
        serviceBays,
        serviceBayIdsSelected,
        setServiceBayIdsSelected,
        scheduleServiceBays, 
        getServiceBays, 
        getServiceBaySchedule,
        save,
        update,
        remove,
        scheduleServiceBay,
        unscheduleServiceBay,
        updateSchedule,
    };
}

export default useServiceBay;