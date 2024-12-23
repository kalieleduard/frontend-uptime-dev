"use client";
import { useEffect, useState } from "react";
import Checkbox from "@rio-cloud/rio-uikit/Checkbox";
import RadioButton from "@rio-cloud/rio-uikit/RadioButton";
import {
  format,
  startOfWeek,
  endOfWeek,
  addDays,
  subWeeks,
  addWeeks,
} from "date-fns";
import "./styles.scss";
import AppLayout from "../../../layout/AppLayout";
import AssetsAndDriversForm, { IAssetAndDriverForm } from "./components/assetsAndDriversForm";
import DealershipForm from "./components/dealershipForm";
import { Asset } from "../../../models/fleetManager/asset";
import { Driver } from "../../../models/fleetManager/driver";
import { fetchMaintenance } from "../../../api/fleetManager/fetchMaintenance";
import { fetchDrivers } from "../../../api/fleetManager/fetchDrivers";
import { Loading } from "../../../utils/loading";

export interface IAppointmentForm {
  assetsAndDrivers: IAssetAndDriverForm;
}

export const NewAppointments = () => {
  const [currentStep, setCurrentStep] = useState(1);

  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [currentWeek, setCurrentWeek] = useState(new Date());

  const consultants = [
    { id: "none", name: "Sem preferência" },
    { id: "lays-silva", name: "Lays Silva" },
    { id: "samuel-santos", name: "Samuel Santos" },
    { id: "leonardo-fagundes", name: "Leonardo Fagundes" },
  ];

  const timeSlots = [
    "7:00",
    "7:30",
    "8:00",
    "8:30",
    "9:00",
    "9:30",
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

  const handleDateSelect = (date: string) => {
    setSelectedDate(date);
  };

  const handlePreviousWeek = () => {
    setCurrentWeek((prev) => subWeeks(prev, 1));
  };

  const handleNextWeek = () => {
    setCurrentWeek((prev) => addWeeks(prev, 1));
  };

  const generateWeekDays = () => {
    const start = startOfWeek(currentWeek, { weekStartsOn: 0 }); // Start on Sunday
    const end = endOfWeek(currentWeek, { weekStartsOn: 0 });
    const days = [];
    let day = start;

    while (day <= end) {
      days.push({
        date: day,
        formatted: format(day, "d"),
        dayName: format(day, "EEE"),
      });
      day = addDays(day, 1);
    }

    return days;
  };

  const weekDays = generateWeekDays();

  const handleSlotSelect = (slot: string) => {
    setSelectedSlot(slot);
  };

  const nextStep = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const [loading, setLoading] = useState(true);

  const [step, setStep] = useState(1);
  const [appointmentForm, setAppointmentForm] = useState<IAppointmentForm>();

  const [assets, setAssets] = useState<Asset[]>([]);
  const [drivers, setDrivers] = useState<Driver[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      const [
        [assets,],
        drivers
      ] = await Promise.all([fetchMaintenance(), fetchDrivers()]);

      setAssets(assets);
      setDrivers(drivers);

      setLoading(false);
    }

    fetchData()
  }, []);

  return (
    <div className="mySchedule">
      <AppLayout>
        <div className="min-h-screen w-full flex justify-center">
          {
            loading ?
              <Loading label="Carregando dados..." /> :
              <div className="w-full h-full bg-white">
                <div className="stepsSchedule">

                  {step === 1 &&
                    <AssetsAndDriversForm
                      setStep={setStep}
                      assets={assets}
                      drivers={drivers}
                      setAppointmentForm={
                        (assetsAndDriversForm: IAssetAndDriverForm) =>
                          setAppointmentForm({ ...appointmentForm, assetsAndDrivers: assetsAndDriversForm })
                      }
                    />
                  }

                  {step === 2 &&
                    <DealershipForm
                      asset={appointmentForm?.assetsAndDrivers.asset}
                      setAsset={(asset: Asset) => {
                        if (appointmentForm) {
                          setAppointmentForm({ 
                            ...appointmentForm, 
                            assetsAndDrivers: { 
                              ...appointmentForm.assetsAndDrivers, asset 
                            }
                          });
                        }
                      }}
                      setStep={setStep}
                    />
                  }

                  {currentStep === 3 && (
                    <>
                      <div className="scheduling-page calendar-section p-10">
                        <div className="scheduling-page__header">
                          <h2 className="text-size-h2 text-color-black font-semibold text-uppercase">
                            3. Agendamento
                          </h2>
                          <p className="text-color-status-resting text-size-16 padding-top-10 font-semibold">
                            Concessionária:
                          </p>
                        </div>

                        <div className="flex items-center justify-between border card-concessionaria selected margin-top-10 margin-bottom-20">
                          <div className="flex flex-column w-full">
                            <div className="flex justify-between items-center gap-6 w-full border-top-none border-right-none border-left-none border-width-2">
                              <h3 className="flex items-center gap-6 font-semibold text-size-18 p-5">
                                <img
                                  src="assets/images/icon-concessionaria.svg"
                                  alt=""
                                />
                                Maggi
                              </h3>
                              <button className="padding-right-20">
                                <span className="rioglyph rioglyph-heart text-size-16"></span>
                              </button>
                            </div>
                            <p className="text-size-14 p-6">
                              Rodovia BR 116 - Km 439,5 - Arapongal, Registro - SP,
                              04135-000
                            </p>
                          </div>
                        </div>

                        <div className="mb-4">
                          <p className="text-color-status-resting text-size-16 padding-top-10 font-semibold">
                            Selecionar a data: *
                          </p>
                          <div className="calendar-row margin-top-10">
                            <div className="flex items-center justify-between mb-2 calendar-row__month">
                              <button onClick={handlePreviousWeek}>
                                <span className="rioglyph rioglyph-chevron-left text-color-status-available"></span>
                              </button>
                              <span className="text-size-16 text-color-status-resting font-semibold">
                                {format(currentWeek, "MMMM/yyyy")}
                              </span>
                              <button onClick={handleNextWeek}>
                                <span className="rioglyph rioglyph-chevron-right text-color-status-available"></span>
                              </button>
                            </div>
                            <div className="flex justify-between text-center p-2 calendar-row__days">
                              {weekDays.map(({ formatted, dayName }) => (
                                <button
                                  key={formatted}
                                  className={`flex flex-col items-center gap-5 p-2 w-12 h-16 rounded-lg text-sm transition-all ${selectedDate === formatted
                                      ? "active-date text-white"
                                      : "hover:bg-gray-200"
                                    }`}
                                  onClick={() => handleDateSelect(formatted)}
                                >
                                  <span className="text-size-12 text-gray-600 text-lowercase">
                                    {dayName}
                                  </span>
                                  <span className="font-medium flex items-center justify-center text-size-14 day-card">
                                    {formatted}
                                  </span>
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="mb-6">
                          <p className="text-color-status-resting text-size-16 padding-top-10 font-semibold">
                            Selecionar o consultor: *
                          </p>
                          <div className="overflow-x-auto margin-top-20 consult-table">
                            <table className="w-full table-fixed border-collapse">
                              <thead>
                                <tr>
                                  <th className="w-1/6 text-left p-2 border-b text-size-14">
                                    Consultor(a)
                                  </th>
                                  {timeSlots.map((slot) => (
                                    <th
                                      key={slot}
                                      className="w-1/24 text-center p-2 border-b text-size-14"
                                    >
                                      {slot}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                {consultants.map((consultant) => (
                                  <tr key={consultant.id}>
                                    <td className="p-2 border-b text-size-14 font-medium">
                                      {consultant.name}
                                    </td>
                                    {timeSlots.map((slot) => (
                                      <td
                                        key={slot}
                                        className="p-1 border-b text-center"
                                      >
                                        <RadioButton
                                          className="form-radio"
                                          name="time-slot"
                                          disabled={!selectedDate}
                                          checked={
                                            selectedSlot ===
                                            `${consultant.id}-${slot}`
                                          }
                                          onChange={() =>
                                            handleSlotSelect(
                                              `${consultant.id}-${slot}`
                                            )
                                          }
                                        />
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                      <div className="page-info flex justify-between padding-15">
                        <span className="text-color-status-resting font-size-14">
                          Passo{" "}
                          <strong className="text-color-danger">
                            {currentStep}
                          </strong>{" "}
                          de 4
                        </span>
                        <span className="text-color-status-resting font-size-14">
                          Agendamento
                        </span>
                      </div>
                      <div className="flex justify-between navigation-buttons step-1">
                        <button onClick={prevStep}>
                          <span className="rioglyph rioglyph-arrow-left text-size-16"></span>{" "}
                          Voltar
                        </button>
                        {currentStep < 4 ? (
                          <button
                            onClick={nextStep}
                            className="px-4 py-2 btn btn-primary"
                          >
                            Finalizar agendamento
                          </button>
                        ) : (
                          <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600">
                            Enviar
                          </button>
                        )}
                      </div>
                    </>
                  )}
                  {currentStep === 4 && (
                    <div className="scheduling-page resume-section p-10">
                      <h2 className="text-size-h2 text-center text-color-black font-semibold padding-top-20 padding-bottom-20">
                        Resumo do agendamento
                      </h2>
                      <div className="resume-container">
                        <h5 className="text-size-20 text-color-black font-bold margin-bottom-20">
                          AGD 001574
                        </h5>

                        <div className="row schedule-data">
                          <div className="col-4">
                            <label className="block text-sm text-size-20 text-color-black font-bold margin-bottom-10">
                              Motorista
                            </label>
                            <div className="mt-1 p-2 border schedule-data__info">
                              Henrique de Sá
                            </div>
                          </div>
                          <div className="col-2">
                            <label className="block text-sm text-size-20 text-color-black font-bold margin-bottom-10">
                              CNH
                            </label>
                            <div className="mt-1 p-2 border schedule-data__info">
                              00123456789
                            </div>
                          </div>
                          <div className="col-3">
                            <label className="block text-sm text-size-20 text-color-black font-bold margin-bottom-10">
                              Telefone
                            </label>
                            <div className="mt-1 p-2 border schedule-data__info margin-bottom-10">
                              (11) 91234-5678
                            </div>
                          </div>
                          <div className="col-3">
                            <label className="block text-sm text-size-20 text-color-black font-bold margin-bottom-10">
                              E-mail
                            </label>
                            <div className="mt-1 p-2 border schedule-data__info">
                              h.sa@volkswagen.com.br
                            </div>
                          </div>
                        </div>

                        <div className="p-4 bg-lighter margin-top-20 vehicle-detais">
                          <div className="flex items-start gap-4">
                            <img
                              src="/assets/images/vehicle-thumb.png"
                              alt="Vehicle"
                              className="w-20 h-20 rounded"
                            />

                            <div className="flex-1 padding-left-10">
                              <p className="text-color-black text-size-16 font-medium m-0">
                                Meteor VW29.530 2024 | Placa: LSN4I49
                              </p>
                              <p className="text-color-status-resting text-size-14 m-0">
                                Chassi - 9536G8241LR021010
                                <br />
                                Odômetro: 5.032 km | Horímetro: 147:26:59
                              </p>
                            </div>

                            <div className="flex gap-6 margin-bottom-20">
                              <span className="px-2 py-1 green-tag">RIO</span>
                              <span className="px-2 py-1 green-tag">
                                Em Garantia
                              </span>
                              <span className="px-2 py-1 bg-white white-tag">
                                Volkstotal Prev
                              </span>
                            </div>
                          </div>

                          <div className="padding-top-10">
                            <div className="car-workshop">
                              <ul className="flex flex-column gap-5 m-0">
                                <li className="flex justify-between">
                                  <div className="text-color-black">
                                    Ação de oficina
                                  </div>
                                  <div className="text-color-black font-bold">
                                    Grátis
                                  </div>
                                </li>

                                <li className="flex justify-between">
                                  <div className="text-color-black">
                                    Revisão Assentamento (5.000 km ou 6 meses)
                                  </div>
                                  <div className="text-color-black font-bold">
                                    Grátis
                                  </div>
                                </li>

                                <li className="flex justify-between">
                                  <div className="text-color-black">
                                    Total em peças
                                  </div>
                                  <div className="text-color-black">R$4.628,00</div>
                                </li>

                                <li className="flex justify-between">
                                  <div className="text-color-black">
                                    Total em serviços
                                  </div>
                                  <div className="text-color-black">R$50,00</div>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>

                        <div className="revision-itens">
                          <h5 className="text-size-20 text-color-black font-bold margin-bottom-10">
                            Itens cobertos na revisão
                          </h5>
                          <div className="p-4 bg-white border">
                            <ul className="space-y-5 text-size-14 text-color-black m-0 padding-left-10">
                              <li className="flex justify-between">
                                Inspeção visual do veículo
                              </li>
                              <li className="flex justify-between">
                                Ajustes básicos (ex: regulagem de luzes e espelhos)
                              </li>
                              <li className="flex justify-between">
                                Verificação de torque de porcas de roda
                              </li>
                              <li className="flex justify-between">
                                Checagem de níveis de fluidos
                              </li>
                            </ul>
                          </div>
                        </div>

                        <div className="revision-itens">
                          <h5 className="text-size-20 text-color-black font-bold margin-bottom-10">
                            Descrição dos serviços
                          </h5>
                          <div className="p-4 bg-white border">
                            <ul className="space-y-5 text-size-14 text-color-black m-0 padding-left-10">
                              <li className="flex justify-between">
                                <span>Análise de fluido</span>
                                <span>Predic</span>
                              </li>
                            </ul>
                          </div>
                        </div>

                        <div className="revision-itens observation">
                          <h5 className="text-size-20 text-color-black font-bold margin-bottom-10">
                            Observações
                          </h5>
                          <div className="p-4 bg-white border">
                            <ul className="space-y-5 text-size-14 text-color-black m-0 padding-left-10">
                              <li className="flex justify-between">
                                <span>
                                  As peças serão retiradas na concessionária
                                </span>
                              </li>
                            </ul>
                          </div>
                        </div>

                        <div className="revision-itens flex justify-between gap-6">
                          <div className="w-1/3">
                            <h5 className="text-size-20 text-color-black font-bold margin-bottom-10">
                              Concessionária
                            </h5>
                            <div className="p-4 bg-white border card">
                              <p className="m-0 text-size-h5">Maggi Oficina</p>
                              <p className="m-0">
                                Rodovia Br 116 - Km 439,5 - Arapongal, Registro -
                                SP, 04135-000
                              </p>
                            </div>
                          </div>

                          <div className="w-1/3">
                            <h5 className="text-size-20 text-color-black font-bold margin-bottom-10">
                              Data e horário:
                            </h5>
                            <div className="p-4 bg-white border card">
                              <p className="m-0 text-size-h5">
                                18 de outubro de 2024
                              </p>
                              <p className="m-0">12:00</p>
                            </div>
                          </div>

                          <div className="w-1/3">
                            <h5 className="text-size-20 text-color-black font-bold margin-bottom-10">
                              Consultor:
                            </h5>
                            <div className="p-4 bg-white border card">
                              <p className="m-0 text-size-h5">Lays Silva</p>
                            </div>
                          </div>
                        </div>

                        <div className="warning-row">
                          <h5 className="text-color-status-resting">Atenção!</h5>
                          <p className="text-color-warning text-size-18 font-semibold">
                            Os itens de cobertura do seu plano de contrato de
                            manutenção estão sujeitas a análise técnica de garantia,
                            podendo a garantia ser indeferida por violação e ou mau
                            uso.
                          </p>
                          <p className="margin-top-20">
                            <Checkbox indeterminate>
                              Estou ciente sobre as regras da garantia
                            </Checkbox>
                          </p>
                        </div>
                        <div className="flex justify-between navigation-buttons step-4">
                          <button className="back-btn" onClick={prevStep}>
                            Voltar
                          </button>
                          {currentStep < 4 ? (
                            <button
                              onClick={nextStep}
                              className="px-4 py-2 btn btn-primary"
                            >
                              Finalizar agendamento
                            </button>
                          ) : (
                            <button className="px-4 py-2 btn btn-primary">
                              Confirmar
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
          }
        </div>
      </AppLayout>
    </div>
  );
};
