import Dialog from "@rio-cloud/rio-uikit/Dialog";
import Button from "@rio-cloud/rio-uikit/Button";
import Select from "@rio-cloud/rio-uikit/Select";
import DatePicker from "@rio-cloud/rio-uikit/DatePicker";
import TimePicker from "@rio-cloud/rio-uikit/TimePicker";
import { useState, useEffect } from "react";
import axios from "axios";
import { getConsultants, ConsultantInfo } from "../../../../../../services/consultantService";

const boxes = [
  { id: "box-1-id", label: "Box 1" },
  { id: "box-2-id", label: "Box 2" },
  { id: "box-3-id", label: "Box 3" },
];

interface BoxScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
  initialData?: any;
  occurrenceUuid: string;
  dn: string;
}

const BoxScheduleModal = ({
                            isOpen,
                            onClose,
                            onSave,
                            initialData,
                            occurrenceUuid,
                            dn,
                          }: BoxScheduleModalProps) => {
  const [form, setForm] = useState({
    box: initialData?.box || boxes[0].id,
    startDate: initialData?.startDate || "2025-05-10",
    startTime: initialData?.startTime || "12:00",
    endDate: initialData?.endDate || "2025-05-11",
    endTime: initialData?.endTime || "12:00",
  });

  const [consultants, setConsultants] = useState<ConsultantInfo[]>([]);
  const [consultantId, setConsultantId] = useState<string | undefined>(
      initialData?.consultantId
  );
  const [loadingConsultants, setLoadingConsultants] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setLoadingConsultants(true);
      getConsultants().then((data) => {
        setConsultants(data);
        setLoadingConsultants(false);
      });
    }
  }, [isOpen]);

  useEffect(() => {
    setForm({
      box: initialData?.box || boxes[0].id,
      startDate: initialData?.startDate || "2025-05-10",
      startTime: initialData?.startTime || "12:00",
      endDate: initialData?.endDate || "2025-05-11",
      endTime: initialData?.endTime || "12:00",
    });
    setConsultantId(initialData?.consultantId);
  }, [initialData, isOpen]);

  const handleChange = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  // Monta a data/hora em formato ISO para o backend
  const buildDateTimeISO = (date: string, time: string) => {
    const [year, month, day] = date.split("-");
    return new Date(
        Number(year),
        Number(month) - 1,
        Number(day),
        Number(time.split(":")[0]),
        Number(time.split(":")[1])
    ).toISOString();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const payload = {
        startDate: buildDateTimeISO(form.startDate, form.startTime),
        endDate: buildDateTimeISO(form.endDate, form.endTime),
        occurrenceUuid,
        serviceBayId: form.box,
        dn,
      };

      // Chamada direta ao backend (alteração necessária)
      await axios.post("/v1/service-bay-schedule", payload);

      onSave(payload);
      onClose();
    } catch (err: any) {
      setError("Erro ao criar o agendamento. Tente novamente.");
    } finally {
      setSaving(false);
    }
  };

  return (
      <Dialog show={isOpen} onClose={onClose} bsSize="md">
        <form onSubmit={handleSubmit}>
          <Dialog.Title title="Criar agenda de Box" />

          <Dialog.Body>
            <div>
              <div className="w-full border border-[#DADCE0] rounded p-8 flex items-center justify-between cursor-pointer">
                <div className="flex items-center gap-3 text-[16px]">
                  <span className="rioglyph rioglyph-truck text-[20px]" />
                  Clique para selecionar uma ocorrência na lista
                </div>
                <span className="rioglyph rioglyph-chevron-down" />
              </div>

              {/* Select Box */}
              <div className="pt-5">
                <label className="block text-size-16 mb-1 font-semibold">
                  Box
                </label>
                <Select
                    className="form-group-lg"
                    options={boxes}
                    value={[form.box]}
                    onChange={(item) => handleChange("box", item?.id || "")}
                />
              </div>

              {/* Select Consultor */}
              <div className="pt-5">
                <label className="block text-size-16 mb-1 font-semibold">
                  Consultor *
                </label>
                {loadingConsultants ? (
                    <span>Carregando consultores...</span>
                ) : (
                    <Select
                        className="form-group-lg"
                        options={consultants.map((c) => ({
                          id: c.consultant.id,
                          label: `${c.consultant.firstName} ${c.consultant.lastName} (${c.consultant.email})`,
                        }))}
                        value={consultantId ? [consultantId] : []}
                        onChange={(item) => setConsultantId(item?.id)}
                        placeholder="Selecione um consultor"
                    />
                )}
              </div>

              {/* Data e Hora Início */}
              <div className="grid grid-cols-2 gap-6 mt-[15px]">
                <div>
                  <label className="block text-size-16 mb-1 font-semibold">
                    Data Início *
                  </label>
                  <DatePicker
                      className="form-group-lg"
                      value={form.startDate}
                      onChange={(val) => handleChange("startDate", val as string)}
                      inputProps={{ placeholder: "Escolha a data" }}
                      dateFormat="YYYY-MM-DD"
                      timeFormat={false}
                      locale="pt-br"
                  />
                </div>
                <div>
                  <label className="block text-size-16 mb-1 font-semibold">
                    Hora início *
                  </label>
                  <TimePicker
                      inputProps={{ className: "timePicker" }}
                      className="form-group-lg"
                      value={form.startTime}
                      onChange={(val) => handleChange("startTime", val as string)}
                      showIcon
                  />
                </div>
              </div>

              {/* Data e Hora Fim */}
              <div className="grid grid-cols-2 gap-6 mt-[15px]">
                <div>
                  <label className="block text-size-16 mb-1 font-semibold">
                    Data Fim *
                  </label>
                  <DatePicker
                      className="form-group-lg"
                      value={form.endDate}
                      onChange={(val) => handleChange("endDate", val as string)}
                      inputProps={{ placeholder: "Escolha a data" }}
                      dateFormat="YYYY-MM-DD"
                      timeFormat={false}
                      locale="pt-br"
                  />
                </div>
                <div>
                  <label className="block text-size-16 mb-1 font-semibold">
                    Hora fim *
                  </label>
                  <TimePicker
                      inputProps={{ className: "timePicker" }}
                      className="form-group-lg"
                      value={form.endTime}
                      onChange={(val) => handleChange("endTime", val as string)}
                      showIcon
                  />
                </div>
              </div>

              {error && (
                  <div className="text-red-500 text-sm mt-2">{error}</div>
              )}

              <div className="flex justify-end">
                <div className="text-[14px] text-[#067647] bg-[#ECFDF3] border border-[#ABEFC6] px-3 py-1 inline-block rounded-full mt-3">
                  {saving ? "Salvando..." : "Agenda disponível"}
                </div>
              </div>
            </div>
          </Dialog.Body>

          <Dialog.Footer>
            <div className="flex justify-between w-full py-[5px]">
              <button
                  type="button"
                  className="text-[14px] text-[#98A2B3] mt-2"
                  onClick={onClose}
                  disabled={saving}
              >
                Excluir agenda
              </button>
              <Button type="submit" bsStyle="primary" disabled={saving}>
                {saving ? "Salvando..." : "Salvar"}
              </Button>
            </div>
          </Dialog.Footer>
        </form>
      </Dialog>
  );
};

export default BoxScheduleModal;
