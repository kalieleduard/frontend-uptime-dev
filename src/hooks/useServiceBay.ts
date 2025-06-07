import { useEffect, useState } from "react";
import { ServiceBay, ServiceBaySchedule } from "../models/serviceBay";
import { fetchServiceBayList, fetchServiceBayScheduleList } from "../api/fetchBay";
import { createServiceBay, createServiceBaySchedule, deleteServiceBay, deleteServiceBaySchedule, updateServiceBay, updateServiceBaySchedule } from "../api/bay";

function useServiceBay() {
    const [serviceBays, setServiceBays] = useState<ServiceBay[]>([]);
    const [serviceBayIdsSelected, setServiceBayIdsSelected] = useState<string[]>([]);
    const [scheduleServiceBays, setScheduleServiceBays] = useState<ServiceBaySchedule[]>([]);

    const [serviceBayIds, setServiceBayIds] = useState<string[]>([]);
    const [startDateFilter, setStartDateFilter] = useState<Date>(new Date());
    const [endDateFilter, setEndDateFilter] = useState<Date>(new Date());

    useEffect(() => {
        if(startDateFilter && endDateFilter) {
            getServiceBays();
            getServiceBaySchedule();
        }
    }, [startDateFilter, endDateFilter]);

    const getServiceBays = async () => {
        const data = await fetchServiceBayList();
        if(data) {
            setServiceBays(data);
        }
    }

    const getServiceBaySchedule = async () => {
        const data = await fetchServiceBayScheduleList(startDateFilter, endDateFilter, serviceBayIds);
        if(data) {
            setScheduleServiceBays(data);
        }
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
            getServiceBaySchedule();
        }
    }

    const unscheduleServiceBay = async (bayScheduleId: string) => {
        const data = await deleteServiceBaySchedule(bayScheduleId);
        if(data) {
            getServiceBaySchedule();
        }
    }

    const updateSchedule = async (baySchedule: ServiceBaySchedule) => {
        const data = await updateServiceBaySchedule(baySchedule);
        if(data) {
            getServiceBaySchedule();
        }
    }

    return { 
        serviceBayIds,
        setServiceBayIds,
        setStartDateFilter,
        setEndDateFilter,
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