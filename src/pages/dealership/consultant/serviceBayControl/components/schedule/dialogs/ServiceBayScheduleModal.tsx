import Dialog from "@rio-cloud/rio-uikit/Dialog";
import Button from "@rio-cloud/rio-uikit/Button";
import Select from "@rio-cloud/rio-uikit/Select";
import DatePicker from "@rio-cloud/rio-uikit/DatePicker";
import TimePicker from "@rio-cloud/rio-uikit/TimePicker";
import { useEffect, useState } from "react";
import {
  ServiceBay,
  ServiceBaySchedule,
} from "../../../../../../../models/serviceBay";
import ErrorDialog from "../../../../../../../components/dialogs/ErrorDialog";
import { Occurrence } from "../../../../../../../models/occurrence";
import ConfirmDialog from "../../../../../../../components/dialogs/ConfirmDialog";
import { fetchSchedulingByChassisList } from "../../../../../../../api/fetchScheduling";
import moment from "moment";

interface IServiceBayScheduleForm {
  serviceBay?: string | null;
  startDate?: string | null;
  startTime?: string | null;
  endDate?: string | null;
  endTime?: string | null;
  occurrence?: string | null;
}

interface IServiceBayScheduleModalProps {
  scheduleServiceBays: ServiceBaySchedule[];
  serviceBays: ServiceBay[];
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => Promise<void>;
  onDelete: (data: any) => Promise<void>;
  initialData?: any;

  occurrences: Occurrence[];
  occurrencePage: number;
  occurrenceLoading: boolean;
  occurrenceHasMoreData: boolean;
  getOccurrences: (page: number) => void;
}

const ServiceBayScheduleModal = ({
  scheduleServiceBays,
  serviceBays,
  isOpen,
  onClose,
  onSave,
  onDelete,
  initialData,

  occurrences,
  occurrencePage,
  occurrenceLoading,
  occurrenceHasMoreData,
  getOccurrences,
}: IServiceBayScheduleModalProps) => {
  const [occurrenceOptions, setOccurrenceOptions] = useState<boolean>(false);

  const [isView, setIsView] = useState(false);

  const [isServiceBayAvailable, setIsServiceBayAvailable] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<IServiceBayScheduleForm>({});
  const [scheduleNumber, setScheduleNumber] = useState<string | null>(null);
  const [initialStartDate, setInitialStartDate] = useState<Date | null>(null);

  useEffect(() => {
    setOccurrenceOptions(false);
    setIsView(initialData?.serviceBay?.id && initialData?.occurrence?.id);
    setForm({
      serviceBay: initialData?.serviceBay?.id,
      startDate: initialData?.occurrence?.serviceBaySchedule?.startDate ?
        (typeof initialData?.occurrence?.serviceBaySchedule?.startDate === "string" ? initialData?.occurrence?.serviceBaySchedule?.startDate : moment(initialData?.occurrence?.serviceBaySchedule?.startDate).format("YYYY-MM-DD"))
        : undefined,
      startTime: initialData?.occurrence?.serviceBaySchedule?.startDate?.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) || undefined,
      endDate: initialData?.endDate,
      endTime: initialData?.endTime,
      occurrence: initialData?.occurrence?.id,
    });
    setScheduleNumber(initialData?.occurrence?.scheduleNumber);

    // set initial start date to now + 1 hour
    const fetchSchedulingDateInfo = async () => {
      const schedulings = await fetchSchedulingByChassisList([initialData?.occurrence?.vehicleChassis!]);
      const scheduling = schedulings.find((scheduling) => scheduling?.scheduleNumber === initialData?.occurrence?.scheduleNumber);
      if (scheduling) setInitialStartDate(scheduling?.date);
      else {
        const now = new Date();
        now.setMinutes(0);
        now.setHours(now.getHours() + 1);
        setInitialStartDate(now);
      }
    }

    if (initialData?.occurrence?.vehicleChassis && initialData?.occurrence?.scheduleNumber) fetchSchedulingDateInfo();
    else {
      const now = new Date();
      now.setMinutes(0);
      now.setHours(now.getHours() + 1);
      setInitialStartDate(now);
    }

  }, [isOpen]);

  const handleChange = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    checkServiceBayAvailability({ ...form, [key]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      let startDate: Date | null = null;
      const startDateSplited = form.startDate && form.startTime && typeof form.startDate === "string" ? form.startDate.split("/") : null;
      if (startDateSplited) {
        startDate = new Date(`${startDateSplited[2]}-${startDateSplited[1]}-${parseInt(startDateSplited[0]) + 1}`);
      } else if (form.startDate && (moment.isMoment(form.startDate) || (form.startDate as any)?._isAMomentObject)) {
        // Se for moment, transforma em Date
        startDate = moment(form.startDate).toDate();
      }
      
      await onSave({
        serviceBay: form.serviceBay,
        occurrence: form.occurrence,
        startDate:
          startDate ?
            new Date(startDate).setHours(
              (form.startTime as any)?.split(":")[0],
              (form.startTime as any)?.split(":")[1],
              0,
              0
            )
            : initialStartDate?.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" }),
        endDate:
          form.endDate && form.endTime
            ? new Date(form.endDate).setHours(
              (form.endTime as any)?.split(":")[0],
              (form.endTime as any)?.split(":")[1],
              0,
              0
            )
            : initialData?.endDate?.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" }),
      });
      onClose();
    } catch (error: any) {
      setError(error.message || "Erro ao criar agendamento");
    } finally {
      setIsLoading(false);
    }
  };

  const checkServiceBayAvailability = (formToCheck: IServiceBayScheduleForm) => {
    const startDateInMilliseconds = formToCheck.startDate ? new Date(formToCheck.startDate).setHours((formToCheck.startTime as any)?.split(":")[0], (formToCheck.startTime as any)?.split(":")[1], 0, 0) : null;
    const endDateInMilliseconds = formToCheck.endDate ? new Date(formToCheck.endDate).setHours((formToCheck.endTime as any)?.split(":")[0], (formToCheck.endTime as any)?.split(":")[1], 0, 0) : null;
    const foundSchedule = scheduleServiceBays.find(schedule => {
      if (!startDateInMilliseconds || !endDateInMilliseconds || !schedule.startDate || !schedule.endDate) return false;
      return schedule.serviceBay?.id === formToCheck.serviceBay &&
        ((startDateInMilliseconds >= schedule.startDate?.getTime() && startDateInMilliseconds <= schedule.endDate?.getTime()) ||
          (endDateInMilliseconds >= schedule.startDate?.getTime() && endDateInMilliseconds <= schedule.endDate?.getTime()))
    });
    setIsServiceBayAvailable(!foundSchedule);
  }

  const updateStartDate = async (chassis: string) => {
    const schedulings = await fetchSchedulingByChassisList([chassis]);
    const scheduling = schedulings.find((scheduling) => scheduling?.date?.getTime() > new Date().getTime());
    if (scheduling) {
      setForm((prev) => ({
        ...prev,
        startDate: scheduling?.date?.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" }),
        startTime: scheduling?.date?.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
      }));
      setScheduleNumber(scheduling?.scheduleNumber || null);
    }
    else {
      const now = new Date();
      now.setMinutes(0);
      now.setHours(now.getHours() + 1);
      setForm((prev) => ({
        ...prev,
        startDate: now.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" }),
        startTime: now.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
      }));
      setScheduleNumber(null);
    }
  }

  return (
    <>
      <Dialog show={isOpen} onClose={onClose} bsSize="md">
        <form onSubmit={handleSubmit}>
          <Dialog.Title title={isView ? "Agenda de Box" : "Criar agenda de Box"} />

          <Dialog.Body>
            <div>
              {form.occurrence || isView ? (
                <div className={`w-full border border-[#DADCE0] rounded p-8 flex items-center justify-between ${initialData?.id ? "cursor-default" : "cursor-pointer"}`}>
                  <div
                    onClick={() => initialData?.id ? null : setOccurrenceOptions(!occurrenceOptions)}
                    className="flex items-center gap-6 text-[16px] w-full"
                  >
                    <img
                      src="/assets/images/vehicle-thumb.png"
                      alt="Veículo"
                      className="w-16 h-16 rounded-md"
                    />
                    <div className="flex flex-col w-full">
                      <span className="font-semibold text-size-14">
                        {
                          initialData?.occurrence?.vehicleModel ||
                          initialData?.occurrence?.vehicleName ||
                          occurrences.find((occurrence) => occurrence.id === form.occurrence)?.vehicleModel ||
                          occurrences.find((occurrence) => occurrence.id === form.occurrence)?.vehicleName ||
                          "Sem nome"
                        }
                      </span>
                      <span className="flex justify-between w-full text-size-14">
                        <span>
                          Chassi:{" "}
                          {initialData?.occurrence?.vehicleChassis ?? occurrences.find((occurrence) => occurrence.id === form.occurrence)?.vehicleChassis ?? "-"}
                        </span>
                        <div className="flex gap-8">
                          <span className="mt-[-8px]">
                            <strong>
                              Ocorrência:{" "}
                              {occurrences.find(
                                (occurrence) =>
                                  occurrence.id === form.occurrence
                              )?.scheduleNumber || scheduleNumber || "-"}
                            </strong>
                          </span>
                          <span
                            className={`mt-[-4px] rioglyph rioglyph-chevron-down ${occurrenceOptions
                              ? "rioglyph-chevron-up"
                              : "rioglyph-chevron-down"
                              }`}
                          />
                        </div>
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div
                  className="w-full border border-[#DADCE0] rounded p-8 flex items-center justify-between cursor-pointer"
                  onClick={() => setOccurrenceOptions(!occurrenceOptions)}
                >
                  <div className="flex items-center gap-3 text-[16px]">
                    <span className="rioglyph rioglyph-truck text-[20px]" />
                    Clique para selecionar uma ocorrência na lista
                  </div>
                  <span
                    className={`rioglyph rioglyph-chevron-down ${occurrenceOptions
                      ? "rioglyph-chevron-up"
                      : "rioglyph-chevron-down"
                      }`}
                  />
                </div>
              )}

              {occurrenceOptions && (
                <div className="bg-white rounded shadow p-2 mt-2 z-10 w-full max-h-80 overflow-y-auto">
                  {occurrences
                    .filter((occurrence) => !scheduleServiceBays.find(schedule => schedule.occurrence?.id === occurrence.id))
                    .map((optionEl, index) => (
                      <div
                        key={index}
                        className="p-2 mb-2 cursor-pointer"
                        onClick={() => {
                          handleChange("occurrence", optionEl.id);
                          updateStartDate(optionEl.vehicleChassis);
                          setOccurrenceOptions(false);
                        }}
                      >
                        <strong>Chassi:</strong> {optionEl.vehicleChassis ?? "-"}{" "}
                        <strong>Modelo:</strong>{" "}
                        {optionEl.vehicleModel || optionEl.vehicleName || "-"}{" "}
                        <strong>Placa:</strong>{" "}
                        {optionEl.vehicleLicensePlate ?? "-"}
                      </div>
                    ))}
                  {occurrenceLoading && (
                    <div className="p-2 mb-2 cursor-block">Carregando...</div>
                  )}
                  {!occurrenceLoading && occurrenceHasMoreData && (
                    <div
                      className="p-2 mb-2 cursor-block"
                      onClick={() => getOccurrences(occurrencePage + 1)}
                    >
                      Carregar mais
                    </div>
                  )}
                  {!occurrenceLoading &&
                    !occurrenceHasMoreData &&
                    occurrences.length === 0 && (
                      <div className="p-2 mb-2 cursor-block">
                        Nenhum resultado encontrado
                      </div>
                    )}
                </div>
              )}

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
                      {form.startDate ||
                        initialData?.occurrence?.serviceBaySchedule?.startDate?.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" }) || ""}
                    </div>
                  ) : (
                    <DatePicker
                      className="form-group-lg icon-right"
                      value={form.startDate || initialStartDate?.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" }) || ""}
                      onChange={(val) => handleChange("startDate", val as string)}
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
                      {form.startTime ||
                        initialData?.occurrence?.serviceBaySchedule?.startDate?.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) || ""}
                    </div>
                  ) : (
                    <TimePicker
                      inputProps={{ className: "timePicker" }}
                      className="form-group-lg icon-right"
                      value={form.startTime || initialStartDate?.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) || ""}
                      onChange={(val) => handleChange("startTime", val as string)}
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
                      {initialData?.endDate?.toLocaleDateString("pt-BR", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                      })}
                    </div>
                  ) : (
                    <DatePicker
                      className="form-group-lg icon-right"
                      value={form.endDate || ""}
                      onChange={(val) => handleChange("endDate", val as string)}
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
                      {initialData?.endDate?.toLocaleTimeString("pt-BR", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                  ) : (
                    <TimePicker
                      inputProps={{ className: "timePicker border-1" }}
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
                className={`btn-link text-[14px] text-[#98A2B3] mt-2 ${isDeleting ? "btn btn-loading disabled" : ""
                  } ${initialData?.id ? "btn btn-danger" : ""}`}
                onClick={() => setIsDeleting(true)}
                disabled={isDeleting || !initialData?.id}
              >
                Excluir agenda
              </button>
              {!isView ? (
                <Button
                  className={`btn btn-primary ${isLoading ? "btn-loading disabled" : ""
                    }`}
                  type="submit"
                  disabled={
                    isLoading ||
                    !!scheduleServiceBays.find(
                      (schedule) => schedule.occurrence?.id === form.occurrence
                    )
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
            await onDelete(initialData?.id);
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

export default ServiceBayScheduleModal;
