import { useEffect, useState } from "react";

import Dialog from "@rio-cloud/rio-uikit/Dialog";
import Button from "@rio-cloud/rio-uikit/Button";
import Select from "@rio-cloud/rio-uikit/Select";
import DatePicker from "@rio-cloud/rio-uikit/DatePicker";
import TimePicker from "@rio-cloud/rio-uikit/TimePicker";

import { fetchSchedulingByChassisList } from "../../../../../../../api/fetchScheduling";

import { Occurrence } from "../../../../../../../models/occurrence";
import { ServiceBay, ServiceBaySchedule } from "../../../../../../../models/serviceBay";

import ErrorDialog from "../../../../../../dialogs/ErrorDialog";
import ConfirmDialog from "../../../../../../dialogs/ConfirmDialog";
import moment from "moment";

export interface IServiceBayScheduleForm {
  serviceBay?: string;
  startDate?: string;
  startTime?: string;
  endDate?: string;
  endTime?: string;
  occurrence?: string;
}

interface IServiceBayScheduleModalProps {
  scheduleServiceBays: ServiceBaySchedule[];
  serviceBays: ServiceBay[];
  isOpen: boolean;
  onClose: () => void;
  onDelete: () => void;

  occurrence?: Occurrence;
  setServiceBaySchedule: (data: IServiceBayScheduleForm) => void;
}

export const ServiceBayScheduleDialog = ({
  scheduleServiceBays,
  serviceBays,
  isOpen,
  onClose,
  onDelete,

  occurrence,
  setServiceBaySchedule,
}: IServiceBayScheduleModalProps) => {
  const [isView, setIsView] = useState(false);

  const [isServiceBayAvailable, setIsServiceBayAvailable] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<IServiceBayScheduleForm>({});

  const getNextDate = () => {
    const now = new Date();
    now.setMinutes(0);
    now.setHours(now.getHours() + 1);
    return now;
  }

  useEffect(() => {
    setIsView(!!occurrence?.serviceBaySchedule);
    if (occurrence?.serviceBaySchedule) {
      setForm({
        serviceBay: occurrence?.serviceBaySchedule?.serviceBay?.id,
        startDate: occurrence?.serviceBaySchedule?.startDate ?
          (typeof occurrence?.serviceBaySchedule?.startDate === "string" ? occurrence?.serviceBaySchedule?.startDate : moment(occurrence?.serviceBaySchedule?.startDate).format("YYYY-MM-DD")) :
          getNextDate().toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" }),
        startTime: occurrence?.serviceBaySchedule?.startDate?.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) || getNextDate().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
        endDate: occurrence?.serviceBaySchedule?.endDate?.toISOString(),
        endTime: occurrence?.serviceBaySchedule?.endDate?.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
        occurrence: occurrence?.id,
      });
    } else {
      setForm({
        serviceBay: undefined,
        startDate: getNextDate().toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" }),
        startTime: getNextDate().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
        endDate: undefined,
        endTime: undefined,
        occurrence: occurrence?.id,
      });
    }

    // set initial start date to now + 1 hour
    const fetchSchedulingDateInfo = async () => {
      const schedulings = await fetchSchedulingByChassisList([occurrence?.vehicleChassis!]);
      const scheduling = schedulings.find((scheduling) => scheduling?.scheduleNumber === occurrence?.scheduleNumber);
      if (scheduling) {
        setForm((prev) => ({
          ...prev,
          startDate: scheduling?.date?.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" }),
          startTime: scheduling?.date?.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
        }));
      }
    }

    if (occurrence?.vehicleChassis && occurrence?.scheduleNumber) fetchSchedulingDateInfo();
  }, [isOpen]);

  const handleChange = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    checkServiceBayAvailability({ ...form, [key]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (!form.serviceBay || !form.startDate || !form.startTime || !form.endDate || !form.endTime) {
      setError("Preencha todos os campos obrigatórios");
      setIsLoading(false);
      return;
    }

    const startDateSplited = form.startDate && typeof form.startDate === "string" ? form.startDate.split("/") : moment(form.startDate).format("DD-MM-YYYY").split("-");
    try {
      setServiceBaySchedule({
        serviceBay: form.serviceBay,
        occurrence: form.occurrence,
        startDate: startDateSplited ? `${startDateSplited[2]}-${startDateSplited[0]}-${startDateSplited[1]}` : '',
        startTime: form.startTime,
        endDate: form.endDate,
        endTime: form.endTime,
      });
      onClose();
    } catch (error: any) {
      setError(error.message || "Erro ao criar agendamento");
    } finally {
      setIsLoading(false);
    }
  };

  const checkServiceBayAvailability = (formToCheck: IServiceBayScheduleForm) => {
    const dateSplited = formToCheck.startDate && typeof formToCheck.startDate === "string" ? formToCheck.startDate.split("/") : null;
    const startDateInMilliseconds = dateSplited ? new Date(`${parseInt(dateSplited[2]) + 1}-${dateSplited[1]}-${dateSplited[0]}`).setHours((formToCheck.startTime as any)?.split(":")[0], (formToCheck.startTime as any)?.split(":")[1], 0, 0) : 
      formToCheck.startDate && (moment.isMoment(formToCheck.startDate) || (formToCheck.startDate as any)?._isAMomentObject) ? moment(formToCheck.startDate).toDate().setHours((formToCheck.startTime as any)?.split(":")[0], (formToCheck.startTime as any)?.split(":")[1], 0, 0) : null;
    const endDateInMilliseconds = formToCheck.endDate ? new Date(formToCheck.endDate).setHours((formToCheck.endTime as any)?.split(":")[0], (formToCheck.endTime as any)?.split(":")[1], 0, 0) : null;
    const foundSchedule = scheduleServiceBays.find(schedule => {
      if (!startDateInMilliseconds || !endDateInMilliseconds || !schedule.startDate || !schedule.endDate) return false;
      return schedule.serviceBay?.id === formToCheck.serviceBay &&
        ((startDateInMilliseconds >= schedule.startDate?.getTime() && startDateInMilliseconds <= schedule.endDate?.getTime()) ||
          (endDateInMilliseconds >= schedule.startDate?.getTime() && endDateInMilliseconds <= schedule.endDate?.getTime()))
    });
    setIsServiceBayAvailable(!foundSchedule);
  }

  return (
    <>
      <Dialog show={isOpen} onClose={onClose} bsSize="md">
        <form onSubmit={handleSubmit}>
          <Dialog.Title title={isView ? "Agenda de Box" : "Criar agenda de Box"} />

          <Dialog.Body>
            <div>
              <div className={`w-full border border-[#DADCE0] rounded p-8 flex items-center justify-between cursor-default`}>
                <div className="flex items-center gap-6 text-[16px] w-full">
                  <img
                    src="/assets/images/vehicle-thumb.png"
                    alt="Veículo"
                    className="w-16 h-16 rounded-md"
                  />
                  <div className="flex flex-col w-full">
                    <span className="font-semibold text-size-14">
                      {occurrence?.vehicleModel || occurrence?.vehicleName || "Sem nome"}
                    </span>
                    <span className="flex justify-between w-full text-size-14">
                      <span>
                        Chassi: {occurrence?.vehicleChassis ?? "-"}
                      </span>
                      <div className="flex gap-8">
                        <span className="mt-[-8px]">
                          <strong>
                            Ocorrência: {occurrence?.scheduleNumber ?? "-"}
                          </strong>
                        </span>
                      </div>
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-5">
                <label className="block text-size-16 mb-1 font-semibold">
                  Box *
                </label>
                <Select
                  className="form-group-lg icon-right"
                  options={serviceBays.map((serviceBay) => ({
                    id: serviceBay.id!,
                    label: serviceBay.name,
                  }))}
                  value={form.serviceBay ? [form.serviceBay] : undefined}
                  onChange={(item) =>
                    handleChange("serviceBay", item?.id || "")
                  }
                  disabled={isView}
                />
              </div>

              <div className="grid grid-cols-2 gap-6 mt-[15px]">
                <div>
                  <label className="block text-size-16 mb-1 font-semibold">
                    Data Início *
                  </label>
                  {isView ? (
                    <div className="text-[14px] text-[#98A2B3] mt-2">
                      {occurrence?.serviceBaySchedule?.startDate?.toLocaleDateString("pt-BR", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                      })}
                    </div>
                  ) : (
                    <DatePicker
                      className="form-group-lg icon-right"
                      value={form.startDate || ""}
                      onChange={(val) =>
                        handleChange("startDate", val as string)
                      }
                      inputProps={{ placeholder: "Escolha a data" }}
                      dateFormat="DD/MM/YYYY"
                      timeFormat={false}
                      locale="pt-br"
                    />
                  )}
                </div>
                <div>
                  <label className="block text-size-16 mb-1 font-semibold">
                    Hora início *
                  </label>
                  {isView ? (
                    <div className="text-[14px] text-[#98A2B3] mt-2">
                      {occurrence?.serviceBaySchedule?.startDate?.toLocaleTimeString("pt-BR", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                  ) : (
                    <TimePicker
                      inputProps={{ className: "timePicker" }}
                      className="form-group-lg icon-right"
                      value={form.startTime || ""}
                      onChange={(val) =>
                        handleChange("startTime", val as string)
                      }
                      showIcon
                    />
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 mt-[15px]">
                <div>
                  <label className="block text-size-16 mb-1 font-semibold">
                    Data Fim *
                  </label>
                  {isView ? (
                    <div className="text-[14px] text-[#98A2B3] mt-2">
                      {occurrence?.serviceBaySchedule?.endDate?.toLocaleDateString("pt-BR", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                      })}
                    </div>
                  ) : (
                    <DatePicker
                      className="form-group-lg icon-right"
                      value={form.endDate || ""}
                      onChange={(val) =>
                        handleChange("endDate", val as string)
                      }
                      inputProps={{ placeholder: "Escolha a data" }}
                      dateFormat="DD/MM/YYYY"
                      timeFormat={false}
                      locale="pt-br"
                    />
                  )}
                </div>
                <div>
                  <label className="block text-size-16 mb-1 font-semibold">
                    Hora fim *
                  </label>
                  {isView ? (
                    <div className="text-[14px] text-[#98A2B3] mt-2">
                      {occurrence?.serviceBaySchedule?.endDate?.toLocaleTimeString("pt-BR", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                  ) : (
                    <TimePicker
                      inputProps={{ className: "timePicker" }}
                      className="form-group-lg icon-right"
                      value={form.endTime || ""}
                      onChange={(val) => handleChange("endTime", val as string)}
                      showIcon
                    />
                  )}
                </div>
              </div>

              {form.serviceBay &&
                (!isServiceBayAvailable ? (
                  <div className="flex justify-end mt-3">
                    <div className="text-[14px] text-[#DC2626] bg-[#FEF2F2] border border-[#FCA5A5] px-3 py-1 inline-block rounded-full mt-3">
                      Agenda indisponível
                    </div>
                  </div>
                ) : (
                  <div className="flex justify-end mt-3">
                    <div className="text-[14px] text-[#98A2B3] bg-[#ECFDF3] border border-[#ABEFC6] px-3 py-1 inline-block rounded-full mt-3">
                      Agenda disponível
                    </div>
                  </div>
                ))}
            </div>
          </Dialog.Body>

          <Dialog.Footer>
            <div className="flex justify-between w-full py-[5px]">
              <button
                type="button"
                className={`btn-link text-[14px] text-[#98A2B3] mt-2 ${isDeleting ? "btn btn-loading disabled" : ""} ${isView ? "btn btn-danger" : ""}`}
                onClick={() => setIsDeleting(true)}
                disabled={isDeleting || !isView}
              >
                Excluir agenda
              </button>
              {!isView ? (
                <Button
                  className={`btn btn-primary ${isLoading ? "btn-loading disabled" : ""}`}
                  type="submit"
                  disabled={
                    isLoading ||
                    !!scheduleServiceBays.find(
                      (schedule) => schedule.occurrence?.id === form.occurrence
                    ) || !isServiceBayAvailable
                  }
                >
                  Salvar
                </Button>
              ) : (
                <div />
              )}
            </div>
          </Dialog.Footer>
        </form>
      </Dialog>

      <ConfirmDialog
        show={isDeleting}
        title="Excluir agendamento"
        body="Tem certeza que deseja excluir o agendamento?"
        onClose={() => setIsDeleting(false)}
        onConfirm={async () => {
          setIsDeleting(true);
          try {
            onDelete();
            onClose();
          } catch (error: any) {
            setError(error.message || "Erro ao deletar agendamento");
          } finally {
            setIsDeleting(false);
          }
        }}
      />

      <ErrorDialog
        show={!!error}
        title="Erro no agendamento"
        body={error}
        onClose={() => setError(null)}
      />
    </>
  );
};
