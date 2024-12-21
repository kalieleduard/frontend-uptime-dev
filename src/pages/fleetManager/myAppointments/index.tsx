"use client";
import React, { useState } from "react";
import "./styles.scss";
import AppLayout from "../../../layout/AppLayout";
import ClearableInput from "@rio-cloud/rio-uikit/ClearableInput";
import Select from "@rio-cloud/rio-uikit/Select";
import Switch from "@rio-cloud/rio-uikit/Switch";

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

export const MyAppointments = () => {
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

  const { switch1, switch2, switch3, switch4, switch5, switch6 } = switchStates;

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
        </div>
      </AppLayout>
    </div>
  );
};

export default MyAppointments;