import { useEffect, useState } from "react";
import { Box, ScheduleBox } from "../models/box";
import { fetchBoxList, fetchScheduleBoxList } from "../api/fetchBox";
import { createBox, createScheduleBox, deleteBox, deleteScheduleBox, updateBox, updateScheduleBox } from "../api/box";

function useBox() {
    const [boxes, setBoxes] = useState<Box[]>([]);
    const [scheduleBoxes, setScheduleBoxes] = useState<ScheduleBox[]>([]);

    const [startDateFilter, setStartDateFilter] = useState<Date>(new Date());
    const [endDateFilter, setEndDateFilter] = useState<Date>(new Date());

    useEffect(() => {
        if(startDateFilter && endDateFilter) {
            getBoxes();
            getScheduleBoxes();
        }
    }, [startDateFilter, endDateFilter]);

    const getBoxes = async () => {
        const data = await fetchBoxList();
        if(data) {
            setBoxes(data);
        }
    }

    const getScheduleBoxes = async () => {
        const data = await fetchScheduleBoxList(startDateFilter, endDateFilter);
        if(data) {
            setScheduleBoxes(data);
        }
    }

    const save = async (box: Box) => {
        const data = await createBox(box);
        if(data) {
            getBoxes();
        }
    }

    const update = async (box: Box) => {
        const data = await updateBox(box);
        if(data) {
            getBoxes();
        }
    }

    const remove = async (boxId: string) => {
        const data = await deleteBox(boxId);
        if(data) {
            getBoxes();
        }
    }

    const scheduleBox = async (scheduleBox: ScheduleBox) => {
        const data = await createScheduleBox(scheduleBox);
        if(data) {
            getScheduleBoxes();
        }
    }

    const unscheduleBox = async (scheduleBoxId: string) => {
        const data = await deleteScheduleBox(scheduleBoxId);
        if(data) {
            getScheduleBoxes();
        }
    }

    const updateBoxSchedule = async (scheduleBox: ScheduleBox) => {
        const data = await updateScheduleBox(scheduleBox);
        if(data) {
            getScheduleBoxes();
        }
    }

    return { 
        setStartDateFilter,
        setEndDateFilter,
        boxes, 
        scheduleBoxes, 
        getBoxes, 
        getScheduleBoxes,
        save,
        update,
        remove,
        scheduleBox,
        unscheduleBox,
        updateBoxSchedule,
    };
}

export default useBox;