"use client";
import React, { useEffect, useState } from "react";
import "./styles.scss";
import AppLayout from "../../../layout/AppLayout";
import ClearableInput from "@rio-cloud/rio-uikit/ClearableInput";
import Select from "@rio-cloud/rio-uikit/Select";
import Switch from "@rio-cloud/rio-uikit/Switch";
import Popover from "@rio-cloud/rio-uikit/Popover";
import OverlayTrigger from "@rio-cloud/rio-uikit/OverlayTrigger";
import { fetchScheduleList } from "../../../api/dealership/fetchScheduleList";

const options = [
  {
    id: "1",
    label: <span>Últimos</span>,
    selected: true,
  },
  {
    id: "2",
    label: <span>Recentes</span>,
    selected: false,
  },
  {
    id: "3",
    label: <span>Concluídos</span>,
    selected: false,
  },
];

const placements = ["left"] as const;

export const MyAppointments = () => {
  const [scheduleList, setScheduleList] = useState<any[]>([]);
  const [switchStates, setSwitchStates] = useState<{
    [key: string]: boolean;
  }>({
    switch1: true,
    switch2: true,
    switch3: false,
    switch4: false,
    switch5: false,
    switch6: true,
  });

  const handleChange = (key: string) => {
    const newState = !switchStates[key];
    setSwitchStates({
      ...switchStates,
      [key]: newState,
    });
  };

  const { switch4 } = switchStates;

  useEffect(() => {
    const fetchAllSchedules = async () => {
      const schedules = await fetchScheduleList();
      setScheduleList(schedules);
      console.log("schedules", schedules);
    };

    fetchAllSchedules();
  }, []);

  return (
    <div className="mySchedule">
      <AppLayout>
        <div className="min-h-screen w-full flex flex-column">
          <h1 className="font-semibold">Meus agendamentos</h1>
          <div className="flex gap-6 margin-top-15 search-filter">
            <div className="form-group search-group">
              <div className="input-group">
                <span className="input-group-addon">
                  <span
                    className="rioglyph rioglyph-search"
                    aria-hidden="true"
                  />
                </span>
                <ClearableInput
                  id="5"
                  placeholder="Busque"
                  onChange={(value: string) => console.log(value)}
                />
              </div>
            </div>

            <div className="form-group select-group">
              <Select id="14" options={options} />
            </div>
          </div>

          <div className="flex gap-6 margin-top-15 change-mode">
            <span>Lista</span>
            <Switch
              onChange={() => handleChange("switch4")}
              checked={switch4}
              labelPosition="left"
            ></Switch>
            <span>Agenda</span>
          </div>

          <div className="bg-white p-6 w-full margin-top-25 full-schedule">
            <div className="flex padding-top-10 justify-between items-center mb-4">
              <div className="flex items-center space-x-2 w-10/12">
                <span className="text-size-18 font-semibold text-color-map-marker-asset w-3/12">
                  18 de Outubro de 2024
                </span>
                <div className="flex gap-6 schedule-tags w-9/12">
                  <div className="flex items-center justify-center gap-5 schedule-tags__card">
                    <span className="rioglyph rioglyph-time-alt"></span>
                    <span>12:00</span>
                  </div>

                  <div className="flex items-center justify-center gap-5 schedule-tags__card">
                    <span className="rioglyph rioglyph-workshop"></span>
                    <span>Maggi</span>
                  </div>

                  <div className="flex items-center justify-center gap-5 schedule-tags__card">
                    <span className="rioglyph rioglyph-pin"></span>
                    <span>Jundiaí, SP</span>
                  </div>
                </div>
              </div>
              <div className="w-2/12 flex items-center gap-6 justify-end">
                <span className="flex items-center justify-center rounded-full payment-info">
                  Pagamento na concessionária
                </span>
                {placements.map((placement) => (
                  <OverlayTrigger
                    trigger="click"
                    key={placement}
                    placement={placement}
                    overlay={
                      <Popover id={`popover-positioned-${placement}`}>
                        <div className="popover-item flex items-center">
                          <span className="text-color-darkest rioglyph rioglyph-calendar"></span>
                          <span className="text-color-darkest text-size-14 font-semibold">
                            Reagendar
                          </span>
                        </div>

                        <div className="popover-item flex items-center">
                          <span className="text-color-darkest text-size-h4 rioglyph rioglyph-eye-option"></span>
                          <span className="text-color-darkest text-size-14 font-semibold">
                            Ver detalhes
                          </span>
                        </div>

                        <div className="popover-item flex items-center">
                          <span className="text-color-darkest text-size-h4 rioglyph rioglyph-remove-circle"></span>
                          <span className="text-color-darkest text-size-14 font-semibold">
                            Cancelar
                          </span>
                        </div>
                      </Popover>
                    }
                  >
                    {/* Surrounding div is required for proper positioning of the Popover as the button uses a margin */}
                    <div>
                      <span className="rioglyph rioglyph-option-vertical cursor-pointer"></span>
                    </div>
                  </OverlayTrigger>
                ))}{" "}
              </div>
            </div>

            <hr className="border-gray-200 my-2" />

            <div className="flex items-start justify-between mb-4 padding-top-25">
              <div className="flex space-x-2 w-10/12">
                <div className="w-3/12 flex flex-col">
                  <div className="flex items-center justify-center gap-6 payment-method">
                    <span className="text-size-16 font-bold text-color-map-marker-asset">
                      Pagamento via PIX
                    </span>
                    <span className="text-size-14 font-bold flex items-center justify-around price-value">
                      R$4.250,00
                    </span>
                  </div>

                  <div className="flex flex-col padding-top-25">
                    <span className="text-size-14 font-semibold text-color-highlight-darkest">
                      Importante!
                    </span>
                    <span className="text-size-14 font-normal text-color-highlight-darkest">
                      As peças serão retiradas na concessionária
                    </span>
                  </div>
                </div>
                <div className="flex flex-col w-9/12">
                  <span className="text-size-14 font-semibold text-color-highlight-darkest">
                    Solicitante
                  </span>
                  <span className="text-size-14 font-normal text-color-highlight-darkest">
                    Henrique Dantas
                  </span>
                </div>
              </div>
              <div className="w-2/12 flex items-center justify-end">
                <div className="flex gap-6 items-center">
                  <img
                    src="/assets/images/vehicle-thumb.png"
                    alt="Veículo"
                    className="w-16 h-16 rounded-md"
                  />
                  <div className="flex flex-col">
                    <span className="text-size-14 font-semibold text-color-highlight-darkest">
                      Meteor VW29.530
                    </span>
                    <span className="text-size-14 font-normal text-text-color-darker">
                      Chassi - 9536G8241LR021210
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 w-full margin-top-25 full-schedule">
            <div className="flex padding-top-10 justify-between items-center mb-4">
              <div className="flex items-center space-x-2 w-10/12">
                <span className="text-size-18 font-semibold text-color-map-marker-asset w-3/12">
                  18 de Outubro de 2024
                </span>
                <div className="flex gap-6 schedule-tags w-9/12">
                  <div className="flex items-center justify-center gap-5 schedule-tags__card">
                    <span className="rioglyph rioglyph-time-alt"></span>
                    <span>12:00</span>
                  </div>

                  <div className="flex items-center justify-center gap-5 schedule-tags__card">
                    <span className="rioglyph rioglyph-workshop"></span>
                    <span>Maggi</span>
                  </div>

                  <div className="flex items-center justify-center gap-5 schedule-tags__card">
                    <span className="rioglyph rioglyph-pin"></span>
                    <span>Jundiaí, SP</span>
                  </div>
                </div>
              </div>
              <div className="w-2/12 flex items-center gap-6 justify-end">
                <span className="flex items-center justify-center rounded-full payment-info">
                  Pagamento na concessionária
                </span>
                {placements.map((placement) => (
                  <OverlayTrigger
                    trigger="click"
                    key={placement}
                    placement={placement}
                    overlay={
                      <Popover id={`popover-positioned-${placement}`}>
                        Lorem ipsum dolor sit amet, consetetur sadipscing elitr.
                      </Popover>
                    }
                  >
                    {/* Surrounding div is required for proper positioning of the Popover as the button uses a margin */}
                    <div>
                      <span className="rioglyph rioglyph-option-vertical cursor-pointer"></span>
                    </div>
                  </OverlayTrigger>
                ))}
              </div>
            </div>

            <hr className="border-gray-200 my-2" />

            <div className="flex items-start justify-between mb-4 padding-top-25">
              <div className="flex space-x-2 w-10/12">
                <div className="w-3/12 flex flex-col">
                  <div className="flex items-center justify-center gap-6 payment-method">
                    <span className="text-size-16 font-bold text-color-map-marker-asset">
                      Pagamento via PIX
                    </span>
                    <span className="text-size-14 font-bold flex items-center justify-around price-value">
                      R$4.250,00
                    </span>
                  </div>

                  <div className="flex flex-col padding-top-25">
                    <span className="text-size-14 font-semibold text-color-highlight-darkest">
                      Importante!
                    </span>
                    <span className="text-size-14 font-normal text-color-highlight-darkest">
                      As peças serão retiradas na concessionária
                    </span>
                  </div>
                </div>
                <div className="flex flex-col w-9/12">
                  <span className="text-size-14 font-semibold text-color-highlight-darkest">
                    Solicitante
                  </span>
                  <span className="text-size-14 font-normal text-color-highlight-darkest">
                    Henrique Dantas
                  </span>
                </div>
              </div>
              <div className="w-2/12 flex items-center justify-end">
                <div className="flex gap-6 items-center">
                  <img
                    src="/assets/images/vehicle-thumb.png"
                    alt="Veículo"
                    className="w-16 h-16 rounded-md"
                  />
                  <div className="flex flex-col">
                    <span className="text-size-14 font-semibold text-color-highlight-darkest">
                      Meteor VW29.530
                    </span>
                    <span className="text-size-14 font-normal text-text-color-darker">
                      Chassi - 9536G8241LR021210
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AppLayout>
    </div>
  );
};
