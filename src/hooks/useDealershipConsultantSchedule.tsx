import { useEffect, useState } from "react";
import { DaySchedule, Scheduling, WeekSchedule } from "../models/schedule";
import { fetchConsultantSchedulingsByMonthAndYear } from "../api/fetchScheduling";
import { getMaintenanceWeekSchedule } from "../services/consultantScheduleService";
import SchedulingCard from "../pages/dealership/consultant/maintenanceControl/components/schedule/SchedulingCard";
import { useNavigate } from "react-router-dom";

export const useDealershipConsultantSchedule = () => {
  const [loading, setLoading] = useState(true);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [scheduleSidebar, setScheduleSidebar] = useState(true);
  const [consultantMonthSchedule, setConsultantMonthSchedule] = useState<Scheduling[]>([]);
  const [scheduleViewType, setScheduleViewType] = useState("week");
  const [showNewConsultantSchedule, setShowNewConsultantSchedule] = useState(false);
  const [newConsultantScheduleData, setNewConsultantScheduleData] = useState<Scheduling[]>([]);

  useEffect(() => {
    const fetchNewsSchedules = async () => {
      try {
        const newConsultantSchedule = await fetchConsultantSchedulingsByMonthAndYear(
          currentDate.getMonth() + 1,
          currentDate.getFullYear()
        );
        const viewedIds = JSON.parse(localStorage.getItem("viewedScheduleIds") || "[]");
        const unviewedSchedules = newConsultantSchedule.filter((schedule) => !viewedIds.includes(schedule.id));

        if (unviewedSchedules.length > 0) {
          setShowNewConsultantSchedule(true);
          setNewConsultantScheduleData(unviewedSchedules);
        }
      } catch (error) {
        console.error("Erro ao buscar novos agendamentos:", error);
      }
    };

    const fetchSchedule = async () => {
      try {
        const consultantMonthSchedule = await fetchConsultantSchedulingsByMonthAndYear(
          currentDate.getMonth() + 1,
          currentDate.getFullYear()
        );
        setConsultantMonthSchedule(consultantMonthSchedule);
      } catch (error) {
        console.error("Erro ao buscar agendamentos:", error);
      }

      setLoading(false);
    };

    fetchSchedule();
    fetchNewsSchedules();
  }, [currentDate]);

  const handleDialogClose = () => {
    // Atualiza o localStorage com os IDs visualizados
    const viewedIds = JSON.parse(
      localStorage.getItem("viewedScheduleIds") || "[]"
    );
    const newIds = newConsultantScheduleData.map((schedule) => schedule.id);
    localStorage.setItem(
      "viewedScheduleIds",
      JSON.stringify([...viewedIds, ...newIds])
    );

    setShowNewConsultantSchedule(false);
  };

  return {
    loading,
    currentDate,
    scheduleSidebar,
    consultantMonthSchedule,
    scheduleViewType,
    showNewConsultantSchedule,
    newConsultantScheduleData,
    setCurrentDate,
    setScheduleSidebar,
    setScheduleViewType,
    handleDialogClose
  }
}

export const useDealershipConsultantDaySchedule = (firstWeekDay: Date, consultantMonthSchedule: Scheduling[], handleScheduling: (scheduling: Scheduling) => void) => {
  const navigate = useNavigate();
  const [weekSchedule, setWeekSchedule] = useState<WeekSchedule | undefined>(undefined);

  useEffect(() => {
    const fetchWeekSchedule = async () => {
      const weekSchedule = await getMaintenanceWeekSchedule(
        firstWeekDay,
        consultantMonthSchedule
      );
      setWeekSchedule(weekSchedule);
    };
    fetchWeekSchedule();
  }, [firstWeekDay, consultantMonthSchedule]);

  const getDaySchedule = (date: Date): DaySchedule | undefined =>
    weekSchedule?.days.find((daySchedule) => {
      const day = new Date(daySchedule.date);
      return (
        day.getFullYear() === date.getFullYear() &&
        day.getMonth() === date.getMonth() &&
        day.getDate() === date.getDate()
      );
    });

  const getScheduleTask = (
    date: Date,
    hour: number
  ): JSX.Element | undefined => {
    const daySchedule = getDaySchedule(date);
    if (!daySchedule) return undefined;

    const task = daySchedule.schedulings.find((task) => {
      const taskDate = new Date(task.date);
      return taskDate.getHours() === hour;
    });
    return task ? (
      <SchedulingCard
        task={task}
        handleScheduling={handleScheduling}
      />
    ) : (
      <div
        className="width-100pct height-100pct cursor-pointer"
        onClick={() => navigate(`/dealership/appointments/appointment?date=${new Date(date.setHours(hour - 3, 0, 0, 0)).toISOString()}`)}
      />
    );
  };

  return { getScheduleTask }
}

export const useDealershipConsultantWeekSchedule = (firstWeekDay: Date, consultantMonthSchedule: Scheduling[], handleScheduling: (scheduling: Scheduling) => void) => {
  const navigate = useNavigate();

  const [weekSchedule, setWeekSchedule] = useState<WeekSchedule | undefined>(undefined);

  useEffect(() => {
    const fetchWeekSchedule = async () => {
      const weekSchedule = await getMaintenanceWeekSchedule(
        firstWeekDay,
        consultantMonthSchedule
      );
      setWeekSchedule(weekSchedule);
    };
    fetchWeekSchedule();
  }, [firstWeekDay, consultantMonthSchedule]);

  const getDaySchedule = (date: Date): DaySchedule | undefined =>
    weekSchedule?.days.find((daySchedule) => {
      const day = new Date(daySchedule.date);
      return (
        day.getFullYear() === date.getFullYear() &&
        day.getMonth() === date.getMonth() &&
        day.getDate() === date.getDate()
      );
    });

  const getScheduleTask = (
    date: Date,
    hour: number
  ): JSX.Element | undefined => {
    const daySchedule = getDaySchedule(date);
    if (!daySchedule) return undefined;

    const task = daySchedule.schedulings.find((task) => {
      const taskDate = new Date(task.date);
      return taskDate.getHours() === hour;
    });
    return task ? (
      <SchedulingCard
        task={task}
        handleScheduling={handleScheduling}
      />
    ) : (
      <div
        className="width-100pct height-100pct cursor-pointer"
        onClick={() => navigate(`/dealership/appointments/appointment?date=${new Date(date.setHours(hour - 3, 0, 0, 0)).toISOString()}`)}
      />
    );
  };

  return { getScheduleTask }
}