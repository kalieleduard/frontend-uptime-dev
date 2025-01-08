import { Multiselect, Select } from "@rio-cloud/rio-uikit";
import Page from "../Page";
import "./styles.scss";
import { useEffect, useState } from "react";
import Dialog from "@rio-cloud/rio-uikit/Dialog";
import {
  Dealership,
  DealershipConsultant,
} from "../../../../models/fleetManager/dealership";
import {
  addDays,
  getFirstDayOfWeek,
  getLastDayOfWeek,
  getStringWeekDaysStartingFromDate,
} from "../../../../utils/dateUtils";

export interface IDateAndConsultantForm {
  scheduleDate?: Date;
  consultant?: DealershipConsultant;
}

export interface IDateAndConsultantFormProps {
  dealership?: Dealership;
  setStep: (step: number) => void;
  form?: IDateAndConsultantForm;
  setAppointmentForm: (form: IDateAndConsultantForm) => void;
}

const ScheduleContainer = () => {
  const [form, setForm] = useState<IDateAndConsultantForm>({});
  const [firstWeekDay, setFirstWeekDay] = useState<Date>(
    getFirstDayOfWeek(new Date())
  );
  const [weekDays, setWeekDays] = useState<any[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [showDialog, setShowDialog] = useState(false);
  const [dialogContent, setDialogContent] = useState("");
  const [closeDialog, setCloseDialog] = useState(false);

  useEffect(() => {
    setWeekDays(
      getStringWeekDaysStartingFromDate(firstWeekDay).map((date, index) => ({
        date: addDays(firstWeekDay, index),
        weekDay: date.split(" ")[0],
        day: date.split(" ")[1],
      }))
    );
  }, [firstWeekDay]);

  const previousWeek = () => {
    const lastDayOfPreviousWeek = addDays(firstWeekDay, -1);
    const firstWeekDayOfPreviousWeek = getFirstDayOfWeek(lastDayOfPreviousWeek);
    setWeekDays(
      getStringWeekDaysStartingFromDate(firstWeekDayOfPreviousWeek).map(
        (date, index) => ({
          date: addDays(firstWeekDayOfPreviousWeek, index),
          weekDay: date.split(" ")[0],
          day: date.split(" ")[1],
        })
      )
    );
    setFirstWeekDay(firstWeekDayOfPreviousWeek);
  };

  const nextWeek = () => {
    const lastWeekDay = getLastDayOfWeek(firstWeekDay);
    const firstDayOfNextWeek = addDays(lastWeekDay, +1);
    setWeekDays(
      getStringWeekDaysStartingFromDate(firstDayOfNextWeek).map(
        (date, index) => ({
          date: addDays(firstDayOfNextWeek, index),
          weekDay: date.split(" ")[0],
          day: date.split(" ")[1],
        })
      )
    );
    setFirstWeekDay(firstDayOfNextWeek);
  };

  const handleSelect = (index: any) => {
    setSelectedIndex(index);
  };

  const selectDate = (selectedDate: Date) => {
    setForm((prevForm) => ({ ...prevForm, scheduleDate: selectedDate }));
  };

  const handleClose = () => {
    setShowDialog(false);
  };

  const options = [
    {
      id: "1",
      label: "Inspeção visual do veículo",
    },
    {
      id: "2",
      label: "Ajustes básicos (ex: regulagem de luzes e espelhos)",
    },
    {
      id: "3",
      label: "Verificação de torque de porcas de roda",
    },
    {
      id: "4",
      label: "Checagem de níveis de fluidos",
    },
  ];

  const hours = [
    "09:00",
    "09:30",
    "10:00",
    "10:30",
    "11:00",
    "11:30",
    "12:00",
    "12:30",
    "13:00",
    "13:30",
    "14:00",
    "14:30",
    "15:00",
    "15:30",
    "16:00",
    "16:30",
    "17:00",
    "17:30",
    "18:00",
  ];

  return (
    <>
      <Page>
        <div className="schedule-consultant">
          <div className="schedule-consultant overflow-auto bg-white flex">
            <div className="w-2/3">
              <div className="schedule-consultant__header">
                <h2 className="text-color-black font-semibold">
                  Agendamento de revisão preventiva
                </h2>
                <p className="text-color-status-resting text-size-16">
                  Preencha abaixo os dados para criar o agendamento
                </p>
              </div>

              <div className="border rounded padding-15 margin-top-20 scheduling-page__fieldset">
                <h6 className="text-bold text-size-16">
                  Informações do veículo
                </h6>

                <div className="flex justify-between w-full gap-6 mt-5">
                  <div className="form-group form-group-lg w-full">
                    <label htmlFor="placa">
                      Buscar veículo<span className="asterisk-color">*</span>
                    </label>
                    <div className="input-group">
                      <span className="input-group-addon">
                        <span className="rioglyph rioglyph-search"></span>
                      </span>
                      <input
                        id="chassi"
                        className="form-control"
                        type="text"
                        placeholder="Buscar veículo pelo chassi..."
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-between w-full gap-6">
                  <div className="form-group form-group-lg w-1/3">
                    <label htmlFor="placa">Placa do veículo</label>
                    <input
                      id="placa"
                      className="form-control"
                      type="text"
                      placeholder="Digite..."
                    />
                  </div>

                  <div className="form-group form-group-lg w-1/3">
                    <label htmlFor="placa">Modelo do veículo</label>
                    <div className="input-group">
                      <input
                        id="placa"
                        className="form-control"
                        type="text"
                        placeholder="Modelo"
                        disabled
                      />
                    </div>
                  </div>

                  <div className="form-group form-group-lg w-1/3">
                    <label htmlFor="placa">Ano do veículo</label>
                    <div className="input-group">
                      <input
                        id="placa"
                        className="form-control"
                        type="text"
                        placeholder="0000"
                        disabled
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-between w-full gap-6">
                  <div className="form-group form-group-lg w-1/2">
                    <label htmlFor="placa">Horímetro</label>
                    <input
                      id="placa"
                      className="form-control"
                      type="text"
                      placeholder="00:00:00"
                      disabled
                    />
                  </div>

                  <div className="form-group form-group-lg w-1/2">
                    <label htmlFor="placa">Odômetro</label>
                    <div className="input-group">
                      <input
                        id="placa"
                        className="form-control"
                        type="text"
                        placeholder="0 km"
                        disabled
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-between w-full gap-6 mt-5">
                  <div className="form-group form-group-lg w-1/2">
                    <label htmlFor="motorista">
                      Nome do motorista
                      <span className="asterisk-color">*</span>
                    </label>
                    <Select
                      placeholder="Buscar ou inserir nome"
                      inputAddon="rioglyph rioglyph-search"
                    />
                  </div>

                  <div className="form-group form-group-lg w-1/2">
                    <label htmlFor="cnh">
                      CNH do motorista
                      <span className="asterisk-color">*</span>
                    </label>
                    <div className="input-group">
                      <input
                        id="cnh"
                        className="form-control"
                        type="text"
                        placeholder="00000000000"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-between w-full gap-6">
                  <div className="form-group form-group-lg w-1/2">
                    <label htmlFor="emailMotorista">
                      E-mail do motorista
                      <span className="asterisk-color">*</span>
                    </label>
                    <div className="input-group">
                      <span className="input-group-addon">
                        <span className="rioglyph rioglyph-envelope text-color-black"></span>
                      </span>
                      <input
                        id="emailMotorista"
                        className="form-control"
                        type="text"
                        placeholder="Inserir email"
                      />
                    </div>
                  </div>

                  <div className="form-group form-group-lg w-1/2">
                    <label htmlFor="telefoneMotorista">
                      Telefone do motorista
                      <span className="asterisk-color">*</span>
                    </label>
                    <div className="input-group">
                      <span className="input-group-addon">
                        <span className="rioglyph rioglyph-earphone text-color-black"></span>
                      </span>
                      <input
                        id="telefoneMotorista"
                        className="form-control"
                        type="text"
                        placeholder="Inserir telefone"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="border rounded padding-15 margin-top-20 scheduling-page__fieldset">
                <h6 className="text-bold text-size-16">
                  Revisões com base no intervalo de km e/ou tempo do veículo e
                  ações de oficina (se houver)
                </h6>
                <div className="info-group">
                  <p className="text-color-status-resting text-size-14 padding-top-10 padding-bottom-5">
                    Revisões disponíveis
                    <span className="asterisk-color">*</span>
                    <span className="rioglyph rioglyph-question question-icon"></span>
                  </p>
                  <Multiselect
                    placeholder="Busque um veículo para carregar..."
                    options={options}
                    onChange={(response) =>
                      console.log(JSON.stringify(response))
                    }
                  />
                </div>
              </div>

              <div className="border rounded padding-15 margin-top-20 scheduling-page__fieldset">
                <div className="flex justify-between">
                  <h6 className="text-bold text-size-16">Observações gerais</h6>
                </div>

                <div className="info-group">
                  <div className="add-services">
                    <div className="text-comments margin-top-10">
                      <textarea
                        style={{ height: "100px" }}
                        className="form-control"
                        placeholder="Detalhe o que está acontecendo com o veículo..."
                      ></textarea>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-1/3 calendar-col">
              <h3>Calendário</h3>

              <div className="mb-4">
                <div className="calendar-row margin-top-10">
                  <div className="flex items-center justify-between mb-2 calendar-row__month">
                    <button onClick={previousWeek}>
                      <span className="rioglyph rioglyph-chevron-left text-color-status-available"></span>
                    </button>
                    <span className="text-size-16 text-color-status-resting font-semibold capitalize">
                      {firstWeekDay
                        .toLocaleDateString("pt-BR", {
                          month: "long",
                          year: "numeric",
                        })
                        .replace(" de ", "/")}
                    </span>
                    <button onClick={nextWeek}>
                      <span className="rioglyph rioglyph-chevron-right text-color-status-available"></span>
                    </button>
                  </div>
                  <div className="flex justify-between text-center p-2 calendar-row__days">
                    {(weekDays ?? []).map((weekDay: any) => (
                      <button
                        key={`${weekDay.weekDay}_${weekDay.day}`}
                        className={`flex flex-col items-center gap-5 p-2 w-12 h-16 rounded-lg text-sm transition-all 
                      ${
                        form.scheduleDate?.getDate() === weekDay.date.getDate()
                          ? "active-date text-white"
                          : "hover:bg-gray-200"
                      }`}
                        onClick={() => selectDate(weekDay.date)}
                        disabled={
                          weekDay.date.setHours(0, 0, 0, 0) <
                          new Date().setHours(0, 0, 0, 0)
                        }
                      >
                        <span className="text-size-12 text-gray-600 text-lowercase">
                          {weekDay.weekDay}
                        </span>
                        <span
                          className={`
                        font-medium flex items-center justify-center text-size-14 day-card
                        ${
                          weekDay.date.setHours(0, 0, 0, 0) <
                          new Date().setHours(0, 0, 0, 0)
                            ? "bg-lighter"
                            : ""
                        }
                      `}
                        >
                          {weekDay.day}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="select-date-row">
                  <h5>Selecione uma data</h5>
                  <div className="hour-slots flex flex-col">
                    {hours.map((hour, index) => (
                      <div
                        key={index}
                        className={`hour-row flex gap-6 ${
                          selectedIndex === index ? "active" : ""
                        }`}
                        onClick={() => handleSelect(index)}
                      >
                        <span className="hour-slot">{hour}</span>
                        <span className="hour-select">
                          {selectedIndex === index
                            ? "Selecionado"
                            : "Selecionar"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="fixed-footer">
              <div className="page-info flex justify-end">
                <span className="text-color-status-resting text-size-16 text-right">
                  Informações do veículo e serviços
                </span>
              </div>
              <div className="flex justify-between navigation-buttons step-1">
                <button
                  className="px-4 py-2 rounded-lg font-semibold button-color"
                  onClick={() => setShowDialog(true)}
                >
                  <span className="rioglyph rioglyph-arrow-left text-size-16"></span>{" "}
                  Voltar
                </button>
                <button disabled className="px-4 py-2 btn btn-primary">
                  Finalizar agendamento
                </button>
              </div>
            </div>
          </div>
        </div>
      </Page>
      <Dialog
        show={showDialog}
        onClose={handleClose}
        showCloseButton
        bsSize={Dialog.SIZE_SM}
      >
        <Dialog.Title title={"Sair do agendamento"} />
        <Dialog.Body>
          <div className="cancel-content flex flex-col">
            <span className="text-color-darker text-size-16 text-normal">
              Você está prestes a sair do agendamento, se continuar, todos os
              dados serão perdidos.
              <br />
              <br />
              Deseja continuar mesmo assim?
            </span>
          </div>
        </Dialog.Body>
        <Dialog.Footer>
          <div className="flex items-center justify-end">
            <div className="flex items-center gap-6">
              <span
                className="text-medium text-size-14 cursor-pointer text-color-primary"
                onClick={handleClose}
              >
                Voltar
              </span>

              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setShowDialog(false);
                }}
              >
                Continuar
              </button>
            </div>
          </div>
        </Dialog.Footer>
      </Dialog>
    </>
  );
};

export default ScheduleContainer;
