import { Select, Spinner } from "@rio-cloud/rio-uikit";
import Checkbox from "@rio-cloud/rio-uikit/Checkbox";
import Dialog from "@rio-cloud/rio-uikit/Dialog";

import { Asset, CampaignsDetails } from "../../../../../../models/asset";
import { CheckupService } from "../../../../../../models/checkup";

import { useConsultantSchedulingFormAssetDriverAndDate } from "../../../../../../hooks/useConsultantSchedulingForm";
import { IAppointmentForm } from "../../../../../../hooks/useSchedulingForm";

import "../styles.scss";

interface IAppointmentFormProps {
  goToSummary: () => void;
  form: IAppointmentForm | undefined;
  setForm: (form: IAppointmentForm) => void;
  assets: Asset[];
  appointmentId?: string;
}

const AppointmentForm = ({
  goToSummary,
  form,
  setForm,
  assets,
  appointmentId,
}: IAppointmentFormProps) => {
  const {
    assetId,
    firstWeekDay,
    weekDays,
    consultantScheduleDates,
    choosedDate,
    setChoosedDate,
    showDialog,
    setShowDialog,
    loading,
    setLoading,
    disableAssetGroup,
    previousWeek,
    nextWeek,
    selectDate,
    handleClose,
    chooseAsset,
    getCheckupByMetric,
    setCheckup,
    formIsValid,
    getConsultantAvailability,
  } = useConsultantSchedulingFormAssetDriverAndDate(assets, form!, setForm);

  return (
    <>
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
              <h6 className="text-bold text-size-16">Informações do veículo</h6>

              {!assetId && (
                <div className="flex justify-between w-full gap-6 mt-5">
                  <div className="form-group form-group-lg w-full">
                    <label htmlFor="placa">
                      Buscar veículo<span className="asterisk-color">*</span>
                    </label>
                    <Select
                      placeholder="Buscar veículo pelo chassi..."
                      options={assets
                        .filter((asset: Asset) => asset.chassis !== "-")
                        .map((asset: Asset) => ({
                          id: asset.id,
                          label: asset.name,
                          chassis: asset.chassis,
                        }))}
                      value={
                        form?.assetsAndDrivers?.asset
                          ? [form?.assetsAndDrivers?.asset.id]
                          : []
                      }
                      useFilter
                      noItemMessage="Nenhum veículo encontrado"
                      onChange={(e) =>
                        chooseAsset(
                          e?.id ?? "",
                          e?.chassis ?? "",
                          e?.label ?? ""
                        )
                      }
                      inputAddon="rioglyph rioglyph-search"
                      disabled={!!appointmentId}
                    />
                  </div>
                </div>
              )}

              {form?.assetsAndDrivers?.asset && assetId && (
                <div className="border rounded padding-15 margin-top-20 margin-bottom-20 scheduling-page__fieldset">
                  <div className="flex items-center gap-4">
                    <img
                      src="/assets/images/vehicle-thumb.png"
                      alt="Vehicle"
                      className="w-20 h-20 rounded"
                    />

                    <div className="flex-1 padding-left-10">
                      <p className="text-color-black text-size-16 font-medium m-0">
                        {form?.assetsAndDrivers?.asset.name}
                      </p>
                      <p className="text-color-status-resting text-size-14 m-0">
                        Chassi - {form?.assetsAndDrivers?.asset.chassis}
                      </p>
                    </div>

                    {(form?.assetsAndDrivers?.asset?.plans?.length ?? 0) >
                      0 && (
                      <div className="flex gap-6 margin-bottom-20">
                        <span className="px-2 py-1 green-tag">RIO</span>
                        <span className="px-2 py-1 green-tag">Em Garantia</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="flex justify-between w-full gap-6">
                <div className="form-group form-group-lg w-1/3">
                  <label htmlFor="placa">Placa do veículo</label>
                  <input
                    id="placa"
                    className="form-control"
                    type="text"
                    placeholder="Placa"
                    value={form?.assetsAndDrivers?.asset?.licensePlate}
                    disabled
                  />
                </div>

                <div className="form-group form-group-lg w-1/3">
                  <label htmlFor="model">Modelo do veículo</label>
                  <input
                    id="model"
                    className="form-control"
                    type="text"
                    value={form?.assetsAndDrivers?.asset?.model}
                    disabled
                  />
                </div>

                <div className="form-group form-group-lg w-1/3">
                  <label htmlFor="group">Grupo de manutenção*</label>
                  <Select
                    id="group"
                    placeholder="Buscar grupo de manutenção..."
                    options={[
                      { id: "1", label: "Rodoviário" },
                      { id: "2", label: "Misto" },
                      { id: "3", label: "Severo" },
                      { id: "4", label: "Especial" },
                    ].map((group: any) => ({
                      id: group.id,
                      label: group.label,
                    }))}
                    value={
                      form?.assetsAndDrivers?.asset?.group
                        ? [form?.assetsAndDrivers?.asset?.group]
                        : []
                    }
                    useFilter
                    noItemMessage="Nenhum grupo encontrado"
                    onChange={async (e) => {
                      setLoading(true);
                      const checkup = await getCheckupByMetric(
                        form?.assetsAndDrivers?.asset?.odometer ?? 0,
                        form?.assetsAndDrivers?.asset?.hourmeter ?? 0,
                        form?.assetsAndDrivers?.asset?.chassis ?? "",
                        e?.id ?? ""
                      );
                      setLoading(false);
                      setForm({
                        ...form,
                        assetsAndDrivers: {
                          ...form?.assetsAndDrivers,
                          checkup,
                          asset: form?.assetsAndDrivers?.asset
                            ? {
                                ...form?.assetsAndDrivers?.asset,
                                group: e?.id ?? "",
                              }
                            : undefined,
                        },
                      });
                    }}
                    disabled={disableAssetGroup}
                  />
                </div>
              </div>

              <div className="flex justify-between w-full gap-6">
                <div className="form-group form-group-lg w-1/3">
                  <label htmlFor="placa">Odômetro</label>
                  <div className="input-group">
                    <input
                      id="placa"
                      className="form-control"
                      type="text"
                      placeholder="Odômetro"
                      value={form?.assetsAndDrivers?.asset?.odometer}
                      disabled={loading || !!appointmentId}
                      onChange={(e) => {
                        setForm({
                          ...form,
                          assetsAndDrivers: {
                            ...form?.assetsAndDrivers,
                            asset: form?.assetsAndDrivers?.asset
                              ? {
                                  ...form?.assetsAndDrivers?.asset,
                                  odometer: Number(e.target.value),
                                  group: form?.assetsAndDrivers?.asset?.group,
                                }
                              : undefined,
                          },
                        });
                        setCheckup(
                          Number(e.target.value),
                          "odometer",
                          form?.assetsAndDrivers?.asset
                        );
                      }}
                    />
                  </div>
                </div>

                <div className="form-group form-group-lg w-1/3">
                  <label htmlFor="placa">Horímetro</label>
                  <input
                    id="placa"
                    className="form-control"
                    type="text"
                    placeholder="Horímetro"
                    disabled={loading || !!appointmentId}
                    value={form?.assetsAndDrivers?.asset?.hourmeter}
                    onChange={(e) => {
                      setForm({
                        ...form,
                        assetsAndDrivers: {
                          ...form?.assetsAndDrivers,
                          asset: form?.assetsAndDrivers?.asset
                            ? {
                                ...form?.assetsAndDrivers?.asset,
                                hourmeter: Number(e.target.value),
                                group: form?.assetsAndDrivers?.asset?.group,
                              }
                            : undefined,
                        },
                      });
                      setCheckup(
                        Number(e.target.value),
                        "hourmeter",
                        form?.assetsAndDrivers?.asset
                      );
                    }}
                  />
                </div>

                <div className="form-group form-group-lg w-1/3">
                  <label htmlFor="cnh">CNH do motorista</label>
                  <div className="input-group">
                    <input
                      id="cnh"
                      className="form-control"
                      type="text"
                      placeholder="00000000000"
                      maxLength={12}
                      disabled={loading || !!appointmentId}
                      value={form?.assetsAndDrivers?.driver?.license}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          assetsAndDrivers: {
                            ...form?.assetsAndDrivers,
                            driver: form?.assetsAndDrivers?.driver
                              ? {
                                  ...form?.assetsAndDrivers?.driver,
                                  license: e.target.value,
                                }
                              : undefined,
                          },
                        })
                      }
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
              {!appointmentId ? (
                <div className="info-group">
                  <p className="text-color-status-resting text-size-14 padding-top-10 padding-bottom-5">
                    Revisões disponíveis
                    <span className="asterisk-color">*</span>
                    <span className="rioglyph rioglyph-question question-icon"></span>
                  </p>
                  <div className="display-flex gap-10">
                    {[
                      { id: "preventive", label: "Preventiva" },
                      { id: "corrective", label: "Corretiva" },
                      { id: "workshopActions", label: "Campanhas de Campo" },
                    ].map((option) => {
                      if (
                        option.id === "preventive" &&
                        !form?.assetsAndDrivers?.checkup
                      )
                        return null;
                      if (
                        option.id === "workshopActions" &&
                        !form?.assetsAndDrivers?.asset?.campaigns?.list?.length
                      )
                        return null;
                      return (
                        <div className="avalilable-revisions border rounded">
                          <Checkbox
                            onChange={() => {
                              let schedulingTypes = form?.schedulingTypes;

                              // Remove preventive if corrective is selected
                              if (option.id === "corrective") {
                                schedulingTypes = schedulingTypes?.filter(
                                  (type) => type !== "preventive"
                                );
                              }

                              // Remove corrective if preventive is selected
                              if (option.id === "preventive") {
                                schedulingTypes = schedulingTypes?.filter(
                                  (type) => type !== "corrective"
                                );
                              }

                              schedulingTypes = schedulingTypes?.includes(
                                option.id
                              )
                                ? schedulingTypes?.filter(
                                    (type) => type !== option.id
                                  )
                                : [...(schedulingTypes ?? []), option.id];

                              setForm({
                                ...form,
                                schedulingTypes,
                              });
                            }}
                            checked={form?.schedulingTypes?.includes(option.id)}
                            custom
                            className="padding-y-5 padding-x-10"
                          >
                            <div className="checkbox-text-wrapper display-flex gap-10">
                              <div className="checkbox-text" />
                              <div className="flex-1-1">{option.label}</div>
                            </div>
                          </Checkbox>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              {form?.assetsAndDrivers?.asset?.chassis !== "-" &&
              form?.schedulingTypes?.length ? (
                <div
                  style={{
                    backgroundColor: "#ECFDF3",
                    color: "#067647",
                    borderColor: "#ABEFC6",
                  }}
                  className="border rounded padding-15 margin-top-20"
                >
                  {form?.schedulingTypes?.includes("preventive") &&
                    form?.assetsAndDrivers?.checkup && (
                      <div className="margin-bottom-20">
                        <div className="text-bold">
                          {form?.assetsAndDrivers?.checkup.description}
                        </div>
                        {(form?.assetsAndDrivers?.checkup.services ?? []).map(
                          (service: CheckupService) => (
                            <div className="padding-left-10 padding-top-10">
                              {service.name}
                            </div>
                          )
                        )}
                        {form?.assetsAndDrivers?.checkup?.parts?.length ? (
                          <>
                            <div className="text-bold padding-top-10">
                              Lista de peças a serem trocadas
                            </div>
                            {(form?.assetsAndDrivers?.checkup?.parts ?? []).map(
                              (part) => (
                                <div className="padding-left-10 padding-top-10">
                                  {part.qtd}x - {part.description}
                                </div>
                              )
                            )}
                          </>
                        ) : null}
                      </div>
                    )}

                  {form?.schedulingTypes?.includes("workshopActions") && (
                    <>
                      <div className="text-bold">Campanhas de campo</div>
                      {(
                        form?.assetsAndDrivers?.asset?.campaigns?.list ?? []
                      ).map((campaign: CampaignsDetails) => (
                        <div className="padding-left-10 padding-top-10">
                          {campaign.name}
                        </div>
                      ))}
                    </>
                  )}
                </div>
              ) : null}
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
                      value={form?.assetsAndDrivers?.obs}
                      disabled={!!appointmentId}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          assetsAndDrivers: {
                            ...form?.assetsAndDrivers,
                            obs: e.target.value,
                          },
                        })
                      }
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
                      className={`
                                                flex flex-col items-center gap-5 p-2 w-12 h-16 rounded-lg text-sm transition-all 
                                                ${
                                                  choosedDate?.getDay() ===
                                                    weekDay.date.getDay() &&
                                                  choosedDate?.getMonth() ===
                                                    weekDay.date.getMonth() &&
                                                  choosedDate?.getFullYear() ===
                                                    weekDay.date.getFullYear()
                                                    ? "active-date text-white"
                                                    : "hover:bg-gray-200"
                                                }
                                            `}
                      onClick={() => [
                        setChoosedDate(weekDay.date),
                        getConsultantAvailability(weekDay.date),
                      ]}
                      disabled={
                        (() => {
                          const prevDay = new Date(weekDay.date);
                          prevDay.setDate(prevDay.getDate() + 1);
                          prevDay.setHours(0, 0, 0, 0);
                          return prevDay < new Date();
                        })()
                      }
                    >
                      <span className="text-size-12 text-gray-600 text-lowercase">
                        {weekDay.weekDay}
                      </span>
                      <span
                        className={`
                                                    font-medium flex items-center justify-center text-size-14 day-card
                                                    ${
                                                      (() => {
                                                        const prevDay = new Date(weekDay.date);
                                                        prevDay.setDate(prevDay.getDate() + 1);
                                                        prevDay.setHours(0, 0, 0, 0);
                                                        return prevDay < new Date();
                                                      })()
                                                        ? "bg-lighter"
                                                        : "bg-white"
                                                    }
                                                `}
                      >
                        {weekDay.day}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {choosedDate && (
                <div className="select-date-row">
                  <h5>Selecione uma hora</h5>
                  <div className="hour-slots flex flex-col">
                    {(() => {
                      if (!choosedDate) return null;

                      const dayOfWeek = choosedDate.getDay(); // 0 = Domingo, 1 = Segunda, ..., 6 = Sábado
                      let timeSlots: { hour: number; minute: number }[] = [];

                      let startHour = 8;
                      if (
                        dayOfWeek === new Date().getDay() &&
                        choosedDate.toDateString() === new Date().toDateString()
                      ) {
                        const currentHour = new Date().getHours();
                        // Se já passou das 8h, começa na próxima hora cheia
                        startHour = Math.max(8, currentHour + 1);
                      }
                      const endHour = dayOfWeek >= 1 && dayOfWeek <= 5 ? 18 : 12;

                      for (let hour = startHour; hour <= endHour; hour++) {
                        timeSlots.push({ hour, minute: 0 });
                        if (hour !== endHour) {
                          timeSlots.push({ hour, minute: 30 });
                        }
                      }

                      return timeSlots.length === 0 ? (
                        <p className="text-center text-gray-500">
                          Indisponível para agendamento
                        </p>
                      ) : (
                        timeSlots.map(({ hour, minute }) => {
                          const slotDate = new Date(choosedDate);
                          slotDate.setHours(hour, minute, 0, 0);

                          const isUnavailable = consultantScheduleDates
                            .map((scheduleDate) =>
                              scheduleDate.toLocaleString("pt-Br")
                            )
                            .includes(slotDate.toLocaleString("pt-Br"));

                          const isSelected =
                            form?.dateAndConsultant?.scheduleDate?.getTime() ===
                            slotDate.getTime();

                          return (
                            <div
                              key={`${hour}-${minute}`}
                              className={`hour-row flex gap-6 ${
                                isSelected ? "active" : ""
                              }`}
                              onClick={() => {
                                if (!isUnavailable)
                                  selectDate(new Date(slotDate));
                              }}
                            >
                              <span className="hour-slot">
                                {`${hour.toString().padStart(2, "0")}:${minute
                                  .toString()
                                  .padStart(2, "0")}`}
                              </span>
                              <span
                                className={`hour-select ${
                                  isUnavailable ? "bg-lighter" : ""
                                }`}
                              >
                                {isUnavailable
                                  ? "Horário indisponível"
                                  : isSelected
                                  ? "Selecionado"
                                  : "Selecionar"}
                              </span>
                            </div>
                          );
                        })
                      );
                    })()}
                  </div>
                </div>
              )}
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
              <button
                className="px-4 py-2 btn btn-primary"
                disabled={!formIsValid()}
                onClick={goToSummary}
              >
                Finalizar agendamento
              </button>
            </div>
          </div>
        </div>
      </div>
      <Spinner show={loading} text="Buscando revisão..." isFullSized />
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
                  window.history.back();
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

export default AppointmentForm;
