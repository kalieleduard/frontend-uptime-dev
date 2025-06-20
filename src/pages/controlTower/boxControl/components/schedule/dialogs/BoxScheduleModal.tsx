import Dialog from "@rio-cloud/rio-uikit/Dialog";
import Button from "@rio-cloud/rio-uikit/Button";
import Select from "@rio-cloud/rio-uikit/Select";
import DatePicker from "@rio-cloud/rio-uikit/DatePicker";
import TimePicker from "@rio-cloud/rio-uikit/TimePicker";
import { useState, useEffect } from "react";

const boxes = [
  { id: "Box 1", label: "Box 1" },
  { id: "Box 2", label: "Box 2" },
  { id: "Box 3", label: "Box 3" },
];

interface BoxScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
  initialData?: any;
}

const BoxScheduleModal = ({
                            isOpen,
                            onClose,
                            onSave,
                            initialData,
                          }: BoxScheduleModalProps) => {
  const [form, setForm] = useState({
    box: initialData?.box || "Box 1",
    startDate: initialData?.startDate || "2025-05-10",
    startTime: initialData?.startTime || "12:00",
    endDate: initialData?.endDate || "2025-05-11",
    endTime: initialData?.endTime || "12:00",
  });

  // **Este useEffect mantém o formulário sempre sincronizado**
  useEffect(() => {
    setForm({
      box: initialData?.box || "Box 1",
      startDate: initialData?.startDate || "2025-05-10",
      startTime: initialData?.startTime || "12:00",
      endDate: initialData?.endDate || "2025-05-11",
      endTime: initialData?.endTime || "12:00",
    });
  }, [initialData, isOpen]);

  const handleChange = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(form);
    onClose();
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
                  dateFormat="DD-MM-YYYY"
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
                  dateFormat="DD-MM-YYYY"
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

            <div className="flex justify-end">
              <div className="text-[14px] text-[#067647] bg-[#ECFDF3] border border-[#ABEFC6] px-3 py-1 inline-block rounded-full mt-3">
                Agenda disponível
              </div>
            </div>
          </div>
        </Dialog.Body>

        <Dialog.Footer>
          <div className="flex justify-between w-full py-[5px]">
            <button type="button" className="text-[14px] text-[#98A2B3] mt-2">
              Excluir agenda
            </button>
            <Button type="submit" bsStyle="primary">
              Salvar
            </Button>
          </div>
        </Dialog.Footer>
      </form>
    </Dialog>
  );
};

export default BoxScheduleModal;
