import { Select, DatePicker, TimePicker } from "@rio-cloud/rio-uikit";

const options1 = [
  { id: "1", label: "Socorro Mecânico" },
  { id: "2", label: "SOS" },
];

const options2 = [
  { id: "1", label: "Voks | Total" },
  { id: "2", label: "Outro" },
];

const DriveForm = () => {
  return (
    <div className="flex justify-between w-full gap-6 items-end my-6 p-6 pb-0 border rounded">
      <div className="form-group form-group-lg w-full">
        <label className="truncate">Tipo de ocorrência*</label>
        <Select
          id="1"
          placeholder="Selecione o tipo de ocorrência   "
          options={options1}
          onChange={() => console.log("Selected option")}
        />
      </div>

      <div className="form-group form-group-lg w-full">
        <label className="truncate">Fonte pagadora*</label>
        <Select
          id="1"
          placeholder="Selecione"
          options={options2}
          onChange={() => console.log("Selected option")}
        />
      </div>

      <div className="form-group form-group-lg w-full">
        <label className="truncate">Liberar pagamento*</label>
        <Select
          id="1"
          placeholder="Selecione"
          options={[
            { id: "undefined", label: "Selecione" },
            { id: "true", label: "Sim" },
            { id: "false", label: "Não" },
          ]}
          onChange={() => console.log("Selected option")}
        />
      </div>

      <div className="form-group form-group-lg w-full">
        <button className="btn btn-lg btn-default w-full">
          Atribuir novo acionamento
        </button>
      </div>
    </div>
  );
};

export default DriveForm;
