import { useEffect, useState } from "react";
import { ServiceBay, ServiceBaySchedule } from "../models/serviceBay";
import { fetchServiceBayList, fetchServiceBayScheduleList } from "../api/fetchBay";
import { createServiceBay, createServiceBaySchedule, deleteServiceBay, deleteServiceBaySchedule, updateServiceBay, updateServiceBaySchedule } from "../api/bay";

function useBay() {
    const [serviceBays, setServiceBays] = useState<ServiceBay[]>([]);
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
        const data = await createServiceBay(box);
        if(data) {
            getServiceBays();
        }
    }

    const update = async (box: ServiceBay) => {
        const data = await updateServiceBay(box);
        if(data) {
            getServiceBays();
        }
    }

    const remove = async (boxId: string) => {
        const data = await deleteServiceBay(boxId);
        if(data) {
            getServiceBays();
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

export default useBay;