import { useMemo, useState } from "react";
import { isMobile } from "@rio-cloud/rio-uikit/utils/deviceUtils";
import { Select, DatePicker, TimePicker } from "@rio-cloud/rio-uikit";
import { IChildForm } from "../../../";
import { Moment } from "moment";
import { OccurrenceStepLabelEnum } from "../../../../../enums/occurrenceStep";
import { convertTimeStringToMilliseconds } from "../../../../../utils/dateUtils";
import Upload from "../../../../../components/form/upload";
import AddressSearch from "../../../../form/AddressSearch";
import { OccurrenceDispatch } from "../../../../../models/occurrence";
import DispatchForm from "./dispatch/dispatchForm";
import DispatchCard from "./dispatch/dispatchCard";
import ServiceBayScheduleCard from "./serviceBaySchedule/serviceBaySchedule";
import { ServiceBaySchedule } from "../../../../../models/serviceBay";
import { useEffect } from "react";
import SearchAutocomplete from "../../../../form/searchAutocomplete";
import { fetchParts } from "../../../../../api/fetchParts";
import { FailureType } from "../../../../../enums/failureTypes";
import { failureTypeToModeMap } from "../../../../../enums/failureTypeToModeMap";

const ServiceChildForm = (props: IChildForm) => {
  const [newDispatches, setNewDispatches] = useState<OccurrenceDispatch[]>([]);

  console.log(props.occurrence?.occurrenceSteps);

  const addZ = (s?: string | null) =>
    s ? (s.endsWith("Z") ? s : s + "Z") : "";

  const rawSteps = props.occurrence?.occurrenceSteps ?? [];

  const rawCurrentStep = useMemo(() => {
    const idAtual = props.step?.step;
    if (!idAtual) return undefined;

    const doMesmoTipo = rawSteps.filter((s) => s.stepId === idAtual);
    if (!doMesmoTipo.length) return undefined;

    return doMesmoTipo.slice().sort((a, b) => {
      const da = a.dtStart ? new Date(addZ(a.dtStart)).getTime() : 0;
      const db = b.dtStart ? new Date(addZ(b.dtStart)).getTime() : 0;
      return db - da;
    })[0];
  }, [rawSteps, props.step?.step]);

  useEffect(() => {
    if (
      !props.hiddenFields.includes("country") &&
      (!props.occurrence?.country || props.occurrence.country === "")
    ) {
      props.setOccurrenceValue("country", "Brasil");
    }
    if (!props.occurrence?.occurrenceType) {
      props.setOccurrenceValue("occurrenceType", "undefined");
    }
    if (
      props.occurrence?.vehicleStopped === undefined ||
      props.occurrence?.vehicleStopped === null
    ) {
      props.setOccurrenceValue("vehicleStopped", false);
    }
    if (
      props.occurrence?.vehicleCriticalPayload === undefined ||
      props.occurrence?.vehicleCriticalPayload === null
    ) {
      props.setOccurrenceValue("vehicleCriticalPayload", false);
    }
  }, []);

  // TODO: Verificar se é necessário
  // const [manualLocation, setManualLocation] = useState(
  //   !!props.occurrence?.manualDriverLocation
  // );
  // useEffect(() => {
  //   setManualLocation(!!props.occurrence?.manualDriverLocation);
  // }, [props.occurrence?.manualDriverLocation]);

  const getUpdatedData = () => {
    const currentStep = props.occurrence?.steps?.find(
      (step) => step.step === props.step?.step
    );
    if (currentStep && currentStep.updatedBy && currentStep.updatedAt) {
      return (
        "Atualizado por " +
        currentStep.updatedBy +
        " em " +
        currentStep.updatedAt?.toLocaleDateString("pt-BR") +
        " as " +
        currentStep.updatedAt?.toLocaleTimeString("pt-BR")
      );
    }
    return "";
  };

  return (
    <>
      {props.hiddenFields.includes("serviceBaySchedule") ||
      (!["CONSULTANT"].includes(props.persona ?? "") &&
        !props.occurrence?.serviceBaySchedule) ? null : (
        <ServiceBayScheduleCard
          setServiceBaySchedule={(data?: ServiceBaySchedule | null) => {
            props.occurrence &&
              props.setOccurrenceValue("serviceBaySchedule", data ?? null);
            props.setServiceBayScheduleWasUpdated?.(true);
          }}
          occurrence={props.occurrence ?? undefined}
          disabled={
            props.disabledAllFields ||
            props.disabledFields.includes("serviceBaySchedule") ||
            !["CONSULTANT"].includes(props.persona ?? "")
          }
        />
      )}

      <div className="w-full my-6 p-6 pb-0 border rounded">
        {props.persona == "CONSULTANT" || props.persona == "TOWER" ? (
          <div
            className={`flex justify-between w-full gap-6 ${
              isMobile() ? "flex-wrap" : ""
            }`}
          >
            {props.hiddenFields.includes("observation") ? null : (
              <>
                <div
                  className={`form-group form-group-lg w-full ${
                    props.hasError &&
                    props.requiredFields.includes("observation") &&
                    !props.step?.observation
                      ? "has-error"
                      : ""
                  }`}
                >
                  <label htmlFor="observation" className="truncate">
                    Observações
                    {props.requiredFields.includes("observation") ? " *" : ""}
                  </label>
                  <textarea
                    id="observation"
                    className="form-control"
                    style={{ height: 85 }}
                    placeholder="Observações"
                    rows={3}
                    value={props.occurrence?.observation}
                    onChange={(e) =>
                      props.occurrence &&
                      props.setOccurrenceValue("observation", e.target.value)
                    }
                    disabled={
                      props.disabledAllFields ||
                      props.disabledFields.includes("observation")
                    }
                    maxLength={600}
                  />
                </div>
              </>
            )}
          </div>
        ) : null}

        {/* TODO: Verificar se é necessário */}
        {/* Checkbox para localização manual */}
        {/*!props.hiddenFields.includes('manualLocationCheckbox') && (
          <div className="form-group form-group-lg w-full mb-4">
            <input
              type="checkbox"
              id="manualLocation"
              checked={manualLocation}
              onChange={(e) => {
                setManualLocation(e.target.checked);
                if (e.target.checked) {
                  props.setOccurrenceValue('driverCheckInDriver', null);
                } else {
                  props.setOccurrenceValue('manualDriverLocation', '');
                }
              }}
              // Remova o disabled para teste, ou use uma condição para garantir que ele só desabilita quando realmente precisa
              disabled={props.disabledAllFields === true}
            />
            <label htmlFor="manualLocation" className="ml-2 cursor-pointer">
              Inserir local manualmente
            </label>
          </div>
        )}*/}

        {/* Campo de endereço do motorista (address search ou manual) */}
        {!props.hiddenFields.includes("driverCheckInDriver") &&
          props.occurrence?.occurrenceType !== "P" && (
            <div
              className={`form-group form-group-lg w-full ${
                props.hasError &&
                props.requiredFields.includes("driverCheckInDriver") &&
                !props.occurrence?.driverCheckInDriver &&
                !props.occurrence?.manualDriverLocation
                  ? "has-error"
                  : ""
              }`}
            >
              <label htmlFor="driverCheckInDriver" className="truncate">
                Localização do motorista
                {props.requiredFields.includes("driverCheckInDriver")
                  ? " *"
                  : ""}
              </label>
              {/*!!props.occurrence?.manualDriverLocation ? (
              <input
                type="text"
                id="manualDriverLocation"
                className="form-control"
                placeholder="Digite o endereço manualmente"
                value={props.occurrence?.manualDriverLocation ?? ''}
                onChange={(e) =>
                  props.setOccurrenceValue('manualDriverLocation', e.target.value)
                }
                disabled={props.disabledAllFields}
                maxLength={200}
              />
            ) : (
              <AddressSearch
                value={props.occurrence?.driverCheckInDriver}
                onAddressSelect={(address) =>
                  props.setOccurrenceValue('driverCheckInDriver', address ?? null)
                }
                disabled={
                  props.disabledAllFields ||
                  props.disabledFields.includes('driverCheckInDriver')
                }
              />
              )}*/}
              <AddressSearch
                value={props.occurrence?.driverCheckInDriver}
                onAddressSelect={(address) =>
                  props.setOccurrenceValue(
                    "driverCheckInDriver",
                    address ?? null
                  )
                }
                disabled={
                  props.disabledAllFields ||
                  props.disabledFields.includes("driverCheckInDriver")
                }
              />
            </div>
          )}

        <div className="flex justify-between w-full gap-6 flex-wrap">
          {props.hiddenFields.includes("mechanicLocation") ||
          props.occurrence?.occurrenceType === "P" ? null : (
            <div
              className={`form-group form-group-lg w-full ${
                props.hasError &&
                props.requiredFields.includes("mechanicLocation") &&
                !props.occurrence?.mechanicLocation
                  ? "has-error"
                  : ""
              }`}
            >
              <label htmlFor="mechanicLocation" className="truncate">
                Localização do mecânico
                {props.requiredFields.includes("mechanicLocation") ? " *" : ""}
              </label>
              <AddressSearch
                value={props.occurrence?.mechanicLocation}
                onAddressSelect={(address) =>
                  props.occurrence &&
                  props.setOccurrenceValue("mechanicLocation", address ?? null)
                }
                disabled={
                  props.disabledAllFields ||
                  props.disabledFields.includes("mechanicLocation")
                }
              />
            </div>
          )}
        </div>

        <div
          className={`flex justify-between w-full gap-6 ${
            isMobile() ? "flex-wrap" : ""
          }`}
        >
          {props.hiddenFields.includes("towTruckLocation") ||
          props.occurrence?.occurrenceType === "P" ? null : (
            <div
              className={`form-group form-group-lg w-full ${
                props.hasError &&
                props.requiredFields.includes("towTruckLocation") &&
                !props.occurrence?.towTruckLocation
                  ? "has-error"
                  : ""
              }`}
            >
              <label htmlFor="towTruckLocation" className="truncate">
                Localização do guincho
                {props.requiredFields.includes("towTruckLocation") ? " *" : ""}
              </label>
              <AddressSearch
                value={props.occurrence?.towTruckLocation}
                onAddressSelect={(address) =>
                  props.occurrence &&
                  props.setOccurrenceValue("towTruckLocation", address ?? null)
                }
                disabled={
                  props.disabledAllFields ||
                  props.disabledFields.includes("towTruckLocation")
                }
              />
            </div>
          )}
        </div>

        {props.hiddenFields.includes("failures") ? null : (
          <div>
            {props.occurrence?.failures?.map((failure, index) => (
              <div
                key={index}
                className={`flex justify-between w-full gap-6 ${
                  isMobile() ? "flex-wrap" : ""
                }`}
              >
                <div className="form-group form-group-lg w-full">
                  {index === 0 ? (
                    <label
                      htmlFor={`failureType-${index}`}
                      className="truncate"
                    >
                      Tipo de Falha
                    </label>
                  ) : null}
                  <Select
                    id={`failureType-${index}`}
                    value={[failure.failureType ?? "undefined"]}
                    options={[
                      { id: "undefined", label: "Selecione o tipo de falha" },
                      ...Object.values(FailureType).map((type) => ({
                        id: type,
                        label: type.replaceAll("_", " "),
                      })),
                    ]}
                    useFilter
                    onChange={(e) => {
                      const failureType = e?.id as FailureType | undefined;
                      const failureMode = failureType
                        ? failureTypeToModeMap[failureType]?.[0]
                        : undefined;

                      const updatedFailures = props.occurrence?.failures?.map(
                        (f) =>
                          index === index
                            ? {
                                ...f,
                                failureType,
                                failureMode,
                              }
                            : f
                      );
                      props.occurrence &&
                        props.setOccurrenceValue("failures", updatedFailures);
                    }}
                    disabled={props.disabledAllFields}
                  />
                </div>

                <div className="form-group form-group-lg w-full">
                  {index === 0 ? (
                    <label
                      htmlFor={`failureMode-${index}`}
                      className="truncate"
                    >
                      Modo de Falha
                    </label>
                  ) : null}
                  <input
                    id={`failureMode-${index}`}
                    className="form-control"
                    value={failure.failureMode ?? ""}
                    disabled
                  />
                </div>

                <div className="form-group form-group-lg">
                  <button
                    className="text-color-info bg-transparent border-none cursor-pointer text-size-18 w-full h-full"
                    onClick={() =>
                      props.occurrence &&
                      props.setOccurrenceValue(
                        "failures",
                        (props.occurrence?.failures ?? []).filter(
                          (f) => f.failureType !== failure.failureType
                        )
                      )
                    }
                  >
                    <span className="rioglyph rioglyph-trash text-color-info" />
                  </button>
                </div>
              </div>
            ))}

            {props.disabledAllFields ||
            props.disabledFields.includes("failures") ? null : (
              <span
                className="cursor-pointer flex items-center mt-[-5px] mb-[20px]"
                onClick={() => {
                  props.occurrence &&
                    props.setOccurrenceValue("failures", [
                      ...(props.occurrence?.failures ?? []),
                      { failureType: undefined, failureMode: undefined },
                    ]);
                }}
              >
                <span className="text-color-primary rioglyph rioglyph-plus-sign"></span>
                <span className="text-color-primary text-[600]">
                  Incluir Falha
                </span>
              </span>
            )}
          </div>
        )}

        <div
          className={`flex justify-between w-full gap-6 ${
            isMobile() ? "flex-wrap" : ""
          }`}
        >
          {props.hiddenFields.includes("criticality") ? null : (
            <div
              className={`form-group form-group-lg w-full ${
                props.hasError &&
                props.requiredFields.includes("criticality") &&
                !props.occurrence?.criticality
                  ? "has-error"
                  : ""
              }`}
            >
              <label htmlFor="criticality" className="truncate">
                Criticidade de atendimento
                {props.requiredFields.includes("criticality") ? " *" : ""}
              </label>
              <Select
                id="criticality"
                options={[
                  {
                    id: "undefined",
                    label: "Selecione a criticidade",
                  },
                  {
                    id: "5",
                    label: "Emergência",
                    icon: (
                      <span className="rioglyph rioglyph-sphere text-color-danger" />
                    ),
                  },
                  {
                    id: "4",
                    label: "Muito urgente",
                    icon: (
                      <span className="rioglyph rioglyph-sphere text-color-warning" />
                    ),
                  },
                  {
                    id: "3",
                    label: "Urgente",
                    icon: (
                      <span className="rioglyph rioglyph-sphere text-color-rating-3" />
                    ),
                  },
                  {
                    id: "2",
                    label: "Pouco urgente",
                    icon: (
                      <span className="rioglyph rioglyph-sphere text-color-rating-4" />
                    ),
                  },
                  {
                    id: "1",
                    label: "Não urgente",
                    icon: (
                      <span className="rioglyph rioglyph-sphere text-color-map-marker-route" />
                    ),
                  },
                ].map((group: any) => ({ id: group.id, label: group.label }))}
                value={[
                  props.occurrence?.criticality?.toString() ?? "undefined",
                ]}
                onChange={(e) => {
                  if (e && e.id !== "undefined") {
                    props.occurrence &&
                      props.setOccurrenceValue("criticality", Number(e.id));
                  } else {
                    props.occurrence &&
                      props.setOccurrenceValue("criticality", undefined);
                  }
                }}
                disabled={
                  props.disabledAllFields ||
                  props.disabledFields.includes("criticality")
                }
              />
            </div>
          )}

          {props.hiddenFields.includes("createdBy") ? null : (
            <div
              className={`form-group form-group-lg w-full ${
                props.hasError &&
                props.requiredFields.includes("createdBy") &&
                !props.occurrence?.createdBy
                  ? "has-error"
                  : ""
              }`}
            >
              <label htmlFor="createdBy" className="truncate">
                Criado por
                {props.requiredFields.includes("createdBy") ? " *" : ""}
              </label>
              <input
                id="createdBy"
                className="form-control"
                value={
                  props.scheduling
                    ? props.scheduling.scheduledBy
                    : props.occurrence?.createdBy
                }
                disabled={
                  props.disabledAllFields ||
                  props.disabledFields.includes("createdBy")
                }
                onChange={(e) =>
                  props.occurrence &&
                  props.setOccurrenceValue("createdBy", e.target.value)
                }
                maxLength={100}
              />
            </div>
          )}
        </div>

        <div
          className={`flex justify-between w-full gap-6 ${
            isMobile() ? "flex-wrap" : ""
          }`}
        >
          {props.hiddenFields.includes("dtStart") ? null : (
            <div
              className={`form-group form-group-lg w-full ${
                props.hasError &&
                props.requiredFields.includes("dtStart") &&
                !props.step?.dtStart
                  ? "has-error"
                  : ""
              }`}
            >
              <label htmlFor="dtStart" className="truncate">
                Data/Hora de início da etapa
                {props.requiredFields.includes("dtStart") ? " *" : ""}
              </label>
              <input
                id="dtStart"
                className="form-control"
                value={props.step?.logs?.[0]?.startDate?.toLocaleString(
                  "pt-BR",
                  {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  }
                )}
                disabled={true}
              />
            </div>
          )}

          {props.hiddenFields.includes("dtEnd") ? null : (
            <div
              className={`form-group form-group-lg w-full ${
                props.hasError &&
                props.requiredFields.includes("dtEnd") &&
                !props.step?.dtEnd
                  ? "has-error"
                  : ""
              }`}
            >
              <label htmlFor="dtEnd" className="truncate">
                Data/Hora de término da etapa
                {props.requiredFields.includes("dtEnd") ? " *" : ""}
              </label>
              <input
                id="dtEnd"
                className="form-control"
                value={
                  rawCurrentStep?.dtEnd
                    ? new Date(addZ(rawCurrentStep.dtEnd)).toLocaleString(
                        "pt-BR",
                        {
                          day: "2-digit",
                          month: "2-digit",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        }
                      )
                    : props.step?.dtEnd
                    ? props.step.dtEnd.toLocaleString("pt-BR", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })
                    : "-"
                }
                disabled={true}
              />
            </div>
          )}
        </div>

        <div
          className={`flex justify-between w-full gap-6 ${
            isMobile() ? "flex-wrap" : ""
          }`}
        >
          {props.hiddenFields.includes("osNumber") ? null : (
            <div
              className={`form-group form-group-lg w-full ${
                props.hasError &&
                props.requiredFields.includes("osNumber") &&
                !props.occurrence?.osNumber
                  ? "has-error"
                  : ""
              }`}
            >
              <label htmlFor="osNumber" className="truncate">
                Número da OS
                {props.requiredFields.includes("osNumber") ? " *" : ""}
              </label>
              <input
                id="osNumber"
                placeholder="Número da OS"
                className="form-control"
                value={props.occurrence?.osNumber}
                onChange={(e) =>
                  props.occurrence &&
                  props.setOccurrenceValue("osNumber", e.target.value)
                }
                disabled={
                  props.disabledAllFields ||
                  props.disabledFields.includes("osNumber")
                }
                maxLength={100}
              />
            </div>
          )}

          {props.hiddenFields.includes("osDtOpenAt") ? null : (
            <div
              className={`form-group form-group-lg w-full ${
                props.hasError &&
                props.requiredFields.includes("osDtOpenAt") &&
                !props.occurrence?.osDtOpenAt
                  ? "has-error"
                  : ""
              }`}
            >
              <label htmlFor="osDtOpenAt" className="truncate">
                Data/Hora de abertura da OS
                {props.requiredFields.includes("osDtOpenAt") ? " *" : ""}
              </label>
              {props.disabledAllFields ||
              props.disabledFields.includes("osDtOpenAt") ? (
                <input
                  id="osDtOpenAt"
                  className="form-control"
                  value={props.occurrence?.osDtOpenAt?.toLocaleString("pt-BR", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                  disabled={true}
                />
              ) : (
                <DatePicker
                  id="osDtOpenAt"
                  inputProps={{ placeholder: "Data/Hora de abertura da OS" }}
                  className="pb-0 mb-0"
                  dateFormat="DD-MM-YYYY"
                  timeFormat={true}
                  value={props.occurrence?.osDtOpenAt}
                  onChange={(result: Moment | string) =>
                    props.occurrence &&
                    props.setOccurrenceValue(
                      "osDtOpenAt",
                      new Date(result as string)
                    )
                  }
                />
              )}
            </div>
          )}
        </div>

        {props.hiddenFields.includes("modules") ? null : (
          <div>
            {props.occurrence?.modules?.map((module, index) => (
              <div key={index} className="flex justify-between w-full gap-6">
                <div
                  className={`form-group form-group-lg w-full ${
                    props.hasError &&
                    props.requiredFields.includes("modules") &&
                    !module.name
                      ? "has-error"
                      : ""
                  }`}
                >
                  {index === 0 ? <label htmlFor="module">Módulo</label> : null}
                  <input
                    id="module"
                    className="form-control"
                    value={module.name}
                    onChange={(e) => {
                      const newDtcModules = [
                        ...(props.occurrence?.modules ?? []),
                      ];
                      newDtcModules[index] = {
                        ...module,
                        name: e.target.value,
                        id: module.id,
                      };
                      props.occurrence &&
                        props.setOccurrenceValue("modules", newDtcModules);
                    }}
                    disabled={
                      props.disabledAllFields ||
                      props.disabledFields.includes("modules")
                    }
                  />
                  {/* <Select
                    id="module"
                    options={[
                      { id: "undefined", label: "Selecione o módulo" },
                      ...(props.dtcModules?.map((module: any) => ({ id: module.module, label: module.module })) ?? [])
                    ]}
                    value={[module.name]}
                    onChange={(e) => {
                      const newDtcModules = [...(props.occurrence?.modules ?? [])];
                      newDtcModules[index] = { ...module, name: e?.id, id: module.id };
                      props.occurrence && props.setOccurrenceValue('modules', newDtcModules);
                    }}
                    disabled={props.disabledAllFields || props.disabledFields.includes('modules')}
                  /> */}
                </div>

                <div
                  className={`form-group form-group-lg w-full ${
                    props.hasError &&
                    props.requiredFields.includes("modules") &&
                    !module.spn
                      ? "has-error"
                      : ""
                  }`}
                >
                  {index === 0 ? <label htmlFor="spn">SPN</label> : null}
                  <input
                    id="spn"
                    className="form-control"
                    value={module.spn}
                    onChange={(e) => {
                      const newDtcModules = [
                        ...(props.occurrence?.modules ?? []),
                      ];
                      newDtcModules[index] = {
                        ...module,
                        spn: e.target.value,
                        id: module.id,
                      };
                      props.occurrence &&
                        props.setOccurrenceValue("modules", newDtcModules);
                    }}
                    disabled={
                      props.disabledAllFields ||
                      props.disabledFields.includes("modules")
                    }
                  />
                </div>

                <div
                  className={`form-group form-group-lg w-full ${
                    props.hasError &&
                    props.requiredFields.includes("modules") &&
                    !module.fmi
                      ? "has-error"
                      : ""
                  }`}
                >
                  {index === 0 ? <label htmlFor="fmi">FMI</label> : null}
                  <input
                    id="fmi"
                    className="form-control"
                    value={module.fmi}
                    onChange={(e) => {
                      const newDtcModules = [
                        ...(props.occurrence?.modules ?? []),
                      ];
                      newDtcModules[index] = {
                        ...module,
                        fmi: e.target.value,
                        id: module.id,
                      };
                      props.occurrence &&
                        props.setOccurrenceValue("modules", newDtcModules);
                    }}
                    disabled={
                      props.disabledAllFields ||
                      props.disabledFields.includes("modules")
                    }
                  />
                </div>

                {props.disabledAllFields ||
                props.disabledFields.includes("modules") ? null : (
                  <div className="form-group form-group-lg">
                    <button
                      className="text-color-info bg-transparent border-none cursor-pointer text-size-18 w-full h-full"
                      onClick={() =>
                        props.occurrence &&
                        props.setOccurrenceValue(
                          "modules",
                          props.occurrence?.modules?.filter(
                            (m) => m.id !== module.id
                          )
                        )
                      }
                    >
                      <span className="rioglyph rioglyph-trash text-color-info" />
                    </button>
                  </div>
                )}
              </div>
            ))}

            {props.disabledAllFields ||
            props.disabledFields.includes("modules") ? null : (
              <div
                className="padding-top-10 flex items-center gap-2 cursor-pointer pb-12 ml-2"
                onClick={() =>
                  props.occurrence &&
                  props.setOccurrenceValue("modules", [
                    ...(props.occurrence?.modules ?? []),
                    {
                      id: new Date().getTime().toString(),
                      module: "",
                      spn: "",
                      fmi: "",
                    },
                  ])
                }
              >
                <span className="text-color-primary rioglyph rioglyph-plus-sign"></span>
                <span className="text-color-primary font-bold">
                  Adicionar DTC
                </span>
              </div>
            )}
          </div>
        )}

        <div
          className={`flex justify-between w-full gap-6 ${
            isMobile() ? "flex-wrap" : ""
          }`}
        >
          {props.hiddenFields.includes("literatureDiagnosis") ? null : (
            <div
              className={`form-group form-group-lg w-full ${
                props.hasError &&
                props.requiredFields.includes("literatureDiagnosis") &&
                !props.occurrence?.literatureDiagnosis
                  ? "has-error"
                  : ""
              }`}
            >
              <label htmlFor="literatureDiagnosis" className="truncate">
                Leitura de diagnose
                {props.requiredFields.includes("literatureDiagnosis")
                  ? " *"
                  : ""}
              </label>
              <input
                id="literatureDiagnosis"
                className="form-control"
                value={props.occurrence?.literatureDiagnosis}
                onChange={(e) =>
                  props.occurrence &&
                  props.setOccurrenceValue(
                    "literatureDiagnosis",
                    e.target.value
                  )
                }
                disabled={
                  props.disabledAllFields ||
                  props.disabledFields.includes("literatureDiagnosis")
                }
                maxLength={100}
              />
            </div>
          )}

          {props.hiddenFields.includes("literatureTroubleshooting") ? null : (
            <div
              className={`form-group form-group-lg w-full ${
                props.hasError &&
                props.requiredFields.includes("literatureTroubleshooting") &&
                !props.occurrence?.literatureTroubleshooting
                  ? "has-error"
                  : ""
              }`}
            >
              <label htmlFor="literatureTroubleshooting" className="truncate">
                Literatura para troubleshooting
                {props.requiredFields.includes("literatureTroubleshooting")
                  ? " *"
                  : ""}
              </label>
              <input
                id="literatureTroubleshooting"
                className="form-control"
                value={props.occurrence?.literatureTroubleshooting}
                onChange={(e) =>
                  props.occurrence &&
                  props.setOccurrenceValue(
                    "literatureTroubleshooting",
                    e.target.value
                  )
                }
                disabled={
                  props.disabledAllFields ||
                  props.disabledFields.includes("literatureTroubleshooting")
                }
                maxLength={100}
              />
            </div>
          )}
        </div>

        <div
          className={`flex justify-between w-full gap-6 ${
            isMobile() ? "flex-wrap" : ""
          }`}
        >
          {props.hiddenFields.includes("estimatedTime") ? null : (
            <div
              className={`form-group form-group-lg w-full ${
                props.hasError &&
                props.requiredFields.includes("estimatedTime") &&
                !props.step?.estimatedTime
                  ? "has-error"
                  : ""
              }`}
            >
              <label htmlFor="estimatedTime">
                Tempo Estimado para conclusão da Etapa
                {props.requiredFields.includes("estimatedTime") ? " *" : ""}
              </label>
              {props.disabledAllFields ||
              props.disabledFields.includes("estimatedTime") ? (
                <input
                  id="estimatedTime"
                  className="form-control"
                  value={props.step?.estimatedTime}
                  disabled={true}
                />
              ) : (
                <TimePicker
                  showIcon
                  inputProps={{
                    placeholder: "Tempo Estimado para conclusão da Etapa",
                    className: "timePicker",
                  }}
                  className="pb-0 mb-0"
                  value={
                    /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/.test(
                      props.step?.estimatedTime ?? ""
                    )
                      ? props.step?.estimatedTime
                      : "00:00"
                  }
                  onChange={(result: Moment | string) => {
                    if (typeof result === "string") {
                      const [hours, minutes] = result.split(":").map(Number);
                      if (hours < 24 && minutes < 60) {
                        props.step &&
                          props.setOccurrenceStepValue(
                            props.step.name as OccurrenceStepLabelEnum,
                            "estimatedTime",
                            result.length === 4 ? `0${result}` : result
                          );
                      }
                    }
                  }}
                />
              )}
            </div>
          )}

          {props.hiddenFields.includes("estimateTimeRepair") ? null : (
            <div
              className={`form-group form-group-lg w-full ${
                props.hasError &&
                props.requiredFields.includes("estimateTimeRepair")
                  ? "has-error"
                  : ""
              }`}
            >
              <label htmlFor="estimateTimeRepair">Previsão de Liberação</label>
              <input
                id="estimateTimeRepair"
                className="form-control"
                value={
                  props.step?.dtStart && props.step?.estimatedTime
                    ? new Date(
                        props.step.dtStart.getTime() +
                          (props.hiddenFields.includes("estimatedTime")
                            ? 0
                            : convertTimeStringToMilliseconds(
                                props.step.estimatedTime
                              ))
                      ).toLocaleString("pt-BR", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })
                    : "-"
                }
                disabled={true}
              />
            </div>
          )}
        </div>

        <div
          className={`flex justify-between w-full gap-6 ${
            isMobile() ? "flex-wrap" : ""
          }`}
        >
          <div
            className={`form-group form-group-lg w-full ${
              props.hasError &&
              props.requiredFields.includes("protocolNumber") &&
              !props.occurrence?.protocolNumber
                ? "has-error"
                : ""
            }`}
          >
            <label htmlFor="protocolNumber" className="truncate">
              Número da ocorrência
            </label>
            <input
              id="protocolNumber"
              className="form-control"
              value={props.occurrence?.protocolNumber ?? "-"}
              disabled={true}
            />
          </div>

          <div
            className={`form-group form-group-lg w-full ${
              props.hasError &&
              props.requiredFields.includes("scheduleNumber") &&
              !props.occurrence?.scheduleNumber
                ? "has-error"
                : ""
            }`}
          >
            <label htmlFor="scheduleNumber" className="truncate">
              Número do agendamento
            </label>
            <input
              id="scheduleNumber"
              className="form-control"
              value={props.occurrence?.scheduleNumber ?? "-"}
              disabled={true}
            />
          </div>
        </div>

        <div
          className={`flex justify-between w-full gap-6 ${
            isMobile() ? "flex-wrap" : ""
          }`}
        >
          {props.hiddenFields.includes("report") ? null : (
            <div
              className={`form-group form-group-lg w-full ${
                props.hasError &&
                props.requiredFields.includes("report") &&
                !props.step?.report
                  ? "has-error"
                  : ""
              }`}
            >
              <label htmlFor="report" className="truncate">
                Relato{props.requiredFields.includes("report") ? " *" : ""}
              </label>
              <textarea
                id="report"
                className="form-control"
                style={{ height: 85 }}
                placeholder="Relato"
                rows={3}
                value={props.step?.report}
                onChange={(e) =>
                  props.step &&
                  props.setOccurrenceStepValue(
                    props.step.name as OccurrenceStepLabelEnum,
                    "report",
                    e.target.value
                  )
                }
                disabled={
                  props.disabledAllFields ||
                  props.disabledFields.includes("report")
                }
                maxLength={600}
              />
            </div>
          )}
        </div>

        <div
          className={`flex justify-between w-full gap-6 ${
            isMobile() ? "flex-wrap" : ""
          }`}
        >
          {props.hiddenFields.includes("checklist") ? null : (
            <div
              className={`form-group form-group-lg w-full ${
                props.hasError &&
                props.requiredFields.includes("checklist") &&
                !props.occurrence?.checklist
                  ? "has-error"
                  : ""
              }`}
            >
              <label htmlFor="checklist" className="truncate">
                Checklist de Inspeção
                {props.requiredFields.includes("checklist") ? " *" : ""}
              </label>
              <input
                id="checklist"
                className="form-control"
                value={props.occurrence?.checklist}
                onChange={(e) =>
                  props.occurrence &&
                  props.setOccurrenceValue("checklist", e.target.value)
                }
                disabled={
                  props.disabledAllFields ||
                  props.disabledFields.includes("checklist")
                }
                maxLength={100}
              />
            </div>
          )}
        </div>

        {props.persona !== "MANAGER" ? (
          <div
            className={`flex justify-between w-full gap-6 ${
              isMobile() ? "flex-wrap" : ""
            }`}
          >
            {!props.occurrence?.id ||
            props.hiddenFields.includes("visualInspection") ? null : (
              <div
                className={`form-group form-group-lg w-full ${
                  props.hasError &&
                  props.requiredFields.includes("visualInspection") &&
                  !props.occurrence?.visualInspection
                    ? "has-error"
                    : ""
                }`}
              >
                <label htmlFor="visualInspection" className="truncate">
                  Inspeção visual
                  {props.requiredFields.includes("visualInspection")
                    ? " *"
                    : ""}
                </label>
                <Upload
                  id="visualInspection"
                  path={`kanban/${props.occurrence?.id}`}
                  disabled={
                    props.disabledAllFields ||
                    props.disabledFields.includes("visualInspection")
                  }
                />
              </div>
            )}
          </div>
        ) : null}

        <div
          className={`flex justify-between w-full gap-6 ${
            isMobile() ? "flex-wrap" : ""
          }`}
        >
          {props.hiddenFields.includes("partOrderStatus") ? null : (
            <div
              className={`form-group form-group-lg w-full ${
                props.hasError &&
                props.requiredFields.includes("partOrderStatus") &&
                !props.occurrence?.partOrderStatus
                  ? "has-error"
                  : ""
              }`}
            >
              <label htmlFor="partOrderStatus" className="truncate">
                Status Peças
                {props.requiredFields.includes("partOrderStatus") ? " *" : ""}
              </label>
              <input
                id="partOrderStatus"
                className="form-control"
                value={props.occurrence?.partOrderStatus}
                onChange={(e) =>
                  props.occurrence &&
                  props.setOccurrenceValue("partOrderStatus", e.target.value)
                }
                disabled={
                  props.disabledAllFields ||
                  props.disabledFields.includes("partOrderStatus")
                }
                maxLength={100}
              />
            </div>
          )}
        </div>

        {props.hiddenFields.includes("partOrderNumber") ? null : (
          <div>
            {(props.occurrence?.partOrders ?? []).map(
              (partOrder: any, index: number) => (
                <div
                  className={`flex justify-between w-full gap-6 ${
                    isMobile() ? "flex-wrap" : ""
                  }`}
                >
                  {props.hiddenFields.includes("partOrderNumber") ? null : (
                    <div
                      className={`form-group form-group-lg w-full ${
                        props.hasError && !partOrder.number ? "has-error" : ""
                      }`}
                    >
                      {index === 0 ? (
                        <label htmlFor="partOrderNumber" className="truncate">
                          Número do pedido *
                        </label>
                      ) : null}
                      <input
                        id="partOrderNumber"
                        className="form-control"
                        placeholder="Número do pedido"
                        value={partOrder.number}
                        onChange={(e) => {
                          const newPartOrders = [
                            ...(props.occurrence?.partOrders ?? []),
                          ];
                          newPartOrders[index] = {
                            ...partOrder,
                            number: e.target.value,
                          };
                          props.occurrence &&
                            props.setOccurrenceValue(
                              "partOrders",
                              newPartOrders
                            );
                        }}
                        disabled={
                          props.disabledAllFields ||
                          props.disabledFields.includes("partOrderNumber")
                        }
                        maxLength={100}
                      />
                    </div>
                  )}
                  {props.hiddenFields.includes(
                    "partOrderStatusOrder"
                  ) ? null : (
                    <div
                      className={`form-group form-group-lg w-full ${
                        props.hasError && !partOrder.status ? "has-error" : ""
                      }`}
                    >
                      {index === 0 ? (
                        <label
                          htmlFor="partOrderStatusOrder"
                          className="truncate"
                        >
                          Status do pedido
                        </label>
                      ) : null}
                      <input
                        id="partOrderStatusOrder"
                        placeholder="Status do pedido"
                        className="form-control"
                        value={partOrder.status}
                        onChange={(e) => {
                          const newPartOrders = [
                            ...(props.occurrence?.partOrders ?? []),
                          ];
                          newPartOrders[index] = {
                            ...partOrder,
                            status: e.target.value,
                          };
                          props.occurrence &&
                            props.setOccurrenceValue(
                              "partOrders",
                              newPartOrders
                            );
                        }}
                        disabled={
                          props.disabledAllFields ||
                          props.disabledFields.includes("partOrderStatusOrder")
                        }
                        maxLength={100}
                      />
                    </div>
                  )}

                  {props.hiddenFields.includes("partOrderDtOrder") ? null : (
                    <div
                      className={`form-group form-group-lg w-full ${
                        props.hasError && !partOrder.date ? "has-error" : ""
                      }`}
                    >
                      {index === 0 ? (
                        <label htmlFor="partOrderDtOrder" className="truncate">
                          Data do pedido de peça *
                        </label>
                      ) : null}
                      {props.disabledAllFields ||
                      props.disabledFields.includes("partOrderDtOrder") ? (
                        <input
                          id="partOrderDtOrder"
                          className="form-control"
                          value={partOrder.date?.toLocaleDateString()}
                          disabled={true}
                          placeholder="Data do pedido de peça"
                        />
                      ) : (
                        <DatePicker
                          id="partOrderDtOrder"
                          inputProps={{ placeholder: "Data do pedido de peça" }}
                          className="pb-0 mb-0"
                          dateFormat="DD-MM-YYYY"
                          timeFormat={false}
                          value={partOrder.date}
                          onChange={(result: Moment | string) => {
                            const newPartOrders = [
                              ...(props.occurrence?.partOrders ?? []),
                            ];
                            newPartOrders[index] = {
                              ...partOrder,
                              date: new Date(result as string),
                            };
                            props.occurrence &&
                              props.setOccurrenceValue(
                                "partOrders",
                                newPartOrders
                              );
                          }}
                        />
                      )}
                    </div>
                  )}

                  {props.disabledAllFields ||
                  props.disabledFields.includes("partOrders") ? null : (
                    <div className="form-group form-group-lg">
                      <button
                        className="text-color-info bg-transparent border-none cursor-pointer text-size-18 w-full h-full"
                        onClick={() =>
                          props.occurrence &&
                          props.setOccurrenceValue(
                            "partOrders",
                            (props.occurrence?.partOrders ?? []).filter(
                              (p) => p.number !== partOrder.number
                            )
                          )
                        }
                      >
                        <span className="rioglyph rioglyph-trash text-color-info" />
                      </button>
                    </div>
                  )}
                </div>
              )
            )}

            {props.disabledAllFields ||
            props.disabledFields.includes("partOrderNumber") ? null : (
              <div
                className="padding-top-10 flex items-center gap-2 cursor-pointer pb-12 ml-2"
                onClick={() => {
                  props.occurrence &&
                    props.setOccurrenceValue("partOrders", [
                      ...(props.occurrence?.partOrders ?? []),
                      {
                        number: "",
                        status: "",
                        date: null,
                      },
                    ]);
                }}
              >
                <span className="text-color-primary rioglyph rioglyph-plus-sign"></span>
                <span className="text-color-primary font-bold">
                  Adicionar Pedido de Peça
                </span>
              </div>
            )}
          </div>
        )}

        {props.hiddenFields.includes("partOrderParts") ? null : (
          <div>
            {(props.occurrence?.partOrderParts ?? []).map(
              (part: any, index: number) => (
                <div
                  key={index}
                  className={`flex justify-between w-full gap-6 ${
                    isMobile() ? "flex-wrap" : ""
                  }`}
                >
                  <div
                    className={`form-group form-group-lg w-full ${
                      props.hasError && !part.partNumber ? "has-error" : ""
                    }`}
                  >
                    {index === 0 ? (
                      <label htmlFor="partNumber" className="truncate">
                        Peça
                        {props.requiredFields.includes("partNumber")
                          ? " *"
                          : ""}
                      </label>
                    ) : null}
                    <SearchAutocomplete
                      id="partNumber"
                      defaultValue={part.partNumber}
                      placeholder="Peça"
                      fetchOptions={fetchParts}
                      optionLabel={{
                        code: "Código",
                        description: "Descrição",
                      }}
                      onSelectedOption={(e: any) => {
                        const newParts = [
                          ...(props.occurrence?.partOrderParts ?? []),
                        ];
                        newParts[index] = {
                          ...part,
                          id: e?.code,
                          partNumber: e,
                        };
                        props.occurrence &&
                          props.setOccurrenceValue("partOrderParts", newParts);
                      }}
                      disabled={
                        props.disabledAllFields ||
                        props.disabledFields.includes("partOrderParts")
                      }
                    />
                  </div>

                  <div
                    className={`form-group form-group-lg w-full ${
                      props.hasError && !part.quantity ? "has-error" : ""
                    }`}
                  >
                    {index === 0 ? (
                      <label htmlFor="quantity" className="truncate">
                        Quantidade*
                      </label>
                    ) : null}
                    <input
                      id="quantity"
                      className="form-control"
                      value={part.quantity}
                      onChange={(e) => {
                        const newParts = [
                          ...(props.occurrence?.partOrderParts ?? []),
                        ];
                        newParts[index] = {
                          ...part,
                          quantity: e.target.value,
                        };
                        props.occurrence &&
                          props.setOccurrenceValue("partOrderParts", newParts);
                      }}
                      disabled={
                        props.disabledAllFields ||
                        props.disabledFields.includes("partOrderParts")
                      }
                      placeholder="Quantidade"
                      maxLength={100}
                    />
                  </div>

                  {props.disabledAllFields ||
                  props.disabledFields.includes("partOrderParts") ? null : (
                    <div className="form-group form-group-lg">
                      <button
                        className="text-color-info bg-transparent border-none cursor-pointer text-size-18 w-full h-full"
                        onClick={() =>
                          props.occurrence &&
                          props.setOccurrenceValue(
                            "partOrderParts",
                            (props.occurrence?.partOrderParts ?? []).filter(
                              (p) => p.partNumber !== part.partNumber
                            )
                          )
                        }
                      >
                        <span className="rioglyph rioglyph-trash text-color-info" />
                      </button>
                    </div>
                  )}
                </div>
              )
            )}

            {props.disabledAllFields ||
            props.disabledFields.includes("partOrderParts") ? null : (
              <div
                className="padding-top-10 flex items-center gap-2 cursor-pointer pb-12 ml-2"
                onClick={() =>
                  props.occurrence &&
                  props.setOccurrenceValue("partOrderParts", [
                    ...(props.occurrence?.partOrderParts ?? []),
                    {
                      partNumber: "",
                      quantity: "",
                    },
                  ])
                }
              >
                <span className="text-color-primary rioglyph rioglyph-plus-sign"></span>
                <span className="text-color-primary font-bold">
                  Adicionar Peça
                </span>
              </div>
            )}
          </div>
        )}

        <div
          className={`flex justify-between w-full gap-6 ${
            isMobile() ? "flex-wrap" : ""
          }`}
        >
          {props.hiddenFields.includes("partOrderDtEstimate") ? null : (
            <div
              className={`form-group form-group-lg w-1/2 ${
                props.hasError &&
                props.requiredFields.includes("partOrderDtEstimate") &&
                !props.occurrence?.partOrderDtEstimate
                  ? "has-error"
                  : ""
              }`}
            >
              <label htmlFor="partOrderDtEstimate" className="truncate">
                Data da previsão de entrega da peça
                {props.requiredFields.includes("partOrderDtEstimate")
                  ? " *"
                  : ""}
              </label>
              {props.disabledAllFields ||
              props.disabledFields.includes("partOrderDtEstimate") ? (
                <input
                  id="partOrderDtEstimate"
                  className="form-control"
                  value={props.occurrence?.partOrderDtEstimate?.toLocaleDateString()}
                  disabled={true}
                />
              ) : (
                <DatePicker
                  id="partOrderDtEstimate"
                  inputProps={{
                    placeholder: "Data da previsão de entrega da peça",
                  }}
                  className="pb-0 mb-0"
                  dateFormat="DD-MM-YYYY"
                  timeFormat={false}
                  value={props.occurrence?.partOrderDtEstimate}
                  onChange={(result: Moment | string) =>
                    props.occurrence &&
                    props.setOccurrenceValue(
                      "partOrderDtEstimate",
                      new Date(result as string)
                    )
                  }
                />
              )}
            </div>
          )}

          {props.hiddenFields.includes("partOrderDtDeliveryEstimate") ? null : (
            <div
              className={`form-group form-group-lg w-1/2 ${
                props.hasError &&
                props.requiredFields.includes("partOrderDtDeliveryEstimate") &&
                !props.occurrence?.partOrderDtDeliveryEstimate
                  ? "has-error"
                  : ""
              }`}
            >
              <label htmlFor="partOrderDtDeliveryEstimate" className="truncate">
                Data de entrega da peça
                {props.requiredFields.includes("partOrderDtDeliveryEstimate")
                  ? " *"
                  : ""}
              </label>
              {props.disabledAllFields ||
              props.disabledFields.includes("partOrderDtDeliveryEstimate") ? (
                <input
                  id="partOrderDtDeliveryEstimate"
                  className="form-control"
                  value={props.occurrence?.partOrderDtDeliveryEstimate?.toLocaleDateString()}
                  disabled={true}
                />
              ) : (
                <DatePicker
                  id="partOrderDtDeliveryEstimate"
                  inputProps={{ placeholder: "Data de entrega da peça" }}
                  className="pb-0 mb-0"
                  dateFormat="DD-MM-YYYY"
                  timeFormat={false}
                  value={props.occurrence?.partOrderDtDeliveryEstimate}
                  onChange={(result: Moment | string) =>
                    props.occurrence &&
                    props.setOccurrenceValue(
                      "partOrderDtDeliveryEstimate",
                      new Date(result as string)
                    )
                  }
                />
              )}
            </div>
          )}
        </div>

        <div
          className={`flex justify-between w-full gap-6 ${
            isMobile() ? "flex-wrap" : ""
          }`}
        >
          {props.hiddenFields.includes("vehicleStopped") ||
          props.persona === "MANAGER" ||
          props.occurrence?.occurrenceType === "P" ? null : (
            <div
              className={`form-group form-group-lg w-full ${
                props.hasError &&
                props.requiredFields.includes("vehicleStopped") &&
                props.occurrence?.vehicleStopped === undefined
                  ? "has-error"
                  : ""
              }`}
            >
              <label htmlFor="vehicleStopped" className="truncate">
                Unidade parada
                {props.requiredFields.includes("vehicleStopped") ? " *" : ""}
              </label>
              <Select
                id="vehicleStopped"
                options={[
                  {
                    id: "undefined",
                    label: "Selecione se a unidade está parada",
                  },
                  { id: "true", label: "Sim" },
                  { id: "false", label: "Não" },
                ]}
                value={[
                  props.occurrence?.vehicleStopped === undefined
                    ? "undefined"
                    : props.occurrence?.vehicleStopped
                    ? "true"
                    : "false",
                ]}
                onChange={(e) => {
                  if (e?.id === "true") {
                    props.occurrence &&
                      props.setOccurrenceValue("vehicleStopped", true);
                  } else if (e?.id === "false") {
                    props.occurrence &&
                      props.setOccurrenceValue("vehicleStopped", false);
                  } else {
                    props.occurrence &&
                      props.setOccurrenceValue("vehicleStopped", undefined);
                  }
                }}
                disabled={
                  props.disabledAllFields ||
                  props.disabledFields.includes("vehicleStopped")
                }
              />
            </div>
          )}

          {props.hiddenFields.includes("occurrenceType") ||
          props.persona === "MANAGER" ||
          props.occurrence?.occurrenceType === "P" ? null : (
            <div
              className={`form-group form-group-lg w-full ${
                props.hasError &&
                props.requiredFields.includes("occurrenceType") &&
                !props.occurrence?.occurrenceType
                  ? "has-error"
                  : ""
              }`}
            >
              <label htmlFor="occurrenceType" className="truncate">
                Tipo de ocorrência
                {props.requiredFields.includes("occurrenceType") ? " *" : ""}
              </label>
              <Select
                id="occurrenceType"
                className="w-full"
                options={[
                  { id: "undefined", label: "Selecione o tipo de ocorrência" },
                  { id: "P", label: "Preventiva" },
                  { id: "C", label: "Corretiva" },
                  { id: "A", label: "Socorro" },
                  { id: "W", label: "Guincho" },
                  { id: "D", label: "Veículo na Concessionária" },
                ]
                  // Filtra opções conforme sua regra de negócio
                  .filter((option) => {
                    // Se não tem agendamento, esconde Preventiva
                    if (!props.occurrence?.scheduleNumber)
                      return option.id !== "P";
                    // Se tem agendamento, só mostra Preventiva
                    else return option.id === "P";
                  })}
                value={[
                  // Se tem agendamento, sempre 'P'
                  props.occurrence?.scheduleNumber
                    ? "P"
                    : props.occurrence?.occurrenceType ?? "undefined",
                ]}
                onChange={(e) => {
                  if (e && e.id !== "undefined") {
                    props.occurrence &&
                      props.setOccurrenceValue("occurrenceType", e.id);
                  } else {
                    props.occurrence &&
                      props.setOccurrenceValue("occurrenceType", undefined);
                  }
                }}
                disabled={
                  !!props.occurrence?.scheduleNumber ||
                  props.disabledAllFields ||
                  props.disabledFields.includes("occurrenceType")
                }
              />
            </div>
          )}

          {props.occurrence?.occurrenceType === "W" && (
            <div
              className={`form-group form-group-lg w-full ${
                props.hasError &&
                props.requiredFields.includes("partner") &&
                !props.occurrence?.partnerId
                  ? "has-error"
                  : ""
              }`}
            >
              <label htmlFor="partner" className="truncate">
                Guincho{props.requiredFields.includes("partner") ? " *" : ""}
              </label>
              <Select
                id="partner"
                className="w-full"
                options={[
                  { id: "undefined", label: "Selecione o guincho" },
                  ...(props.partners?.map((partner) => ({
                    id: partner.id,
                    label: partner.name,
                  })) ?? []),
                ]}
                value={[props.occurrence?.partnerId ?? "undefined"]}
                onChange={(e) => {
                  props.occurrence &&
                    props.setOccurrenceValue("partnerId", e?.id);
                }}
                disabled={
                  props.disabledAllFields ||
                  props.disabledFields.includes("partner")
                }
              />
            </div>
          )}

          {props.hiddenFields.includes("timeOpenProtocol") ||
          props.persona === "MANAGER" ||
          props.occurrence?.occurrenceType === "P" ? null : (
            <div
              className={`form-group form-group-lg w-full ${
                props.hasError &&
                props.requiredFields.includes("timeOpenProtocol") &&
                !props.occurrence?.timeOpenProtocol
                  ? "has-error"
                  : ""
              }`}
            >
              <label htmlFor="timeOpenProtocol" className="truncate">
                Tempo para abertura do protocolo
                {props.requiredFields.includes("timeOpenProtocol") ? " *" : ""}
              </label>
              {props.disabledAllFields ||
              props.disabledFields.includes("timeOpenProtocol") ? (
                <input
                  id="timeOpenProtocol"
                  className="form-control"
                  value={props.occurrence?.timeOpenProtocol}
                  disabled={true}
                />
              ) : (
                <TimePicker
                  inputProps={{
                    placeholder: "Tempo para abertura do protocolo",
                    className: "timePicker",
                  }}
                  className="pb-0 mb-0"
                  value={props.occurrence?.timeOpenProtocol ?? "00:00"}
                  onChange={(result: Moment | string) => {
                    if (typeof result === "string" && result !== "00:00") {
                      const [hours, minutes] = result.split(":").map(Number);
                      if (hours < 24 && minutes < 60) {
                        props.occurrence &&
                          props.setOccurrenceValue(
                            "timeOpenProtocol",
                            result.length === 4 ? `0${result}` : result
                          );
                      }
                    }
                  }}
                />
              )}
            </div>
          )}

          {props.hiddenFields.includes("country") ||
          props.persona === "MANAGER" ||
          props.occurrence?.occurrenceType === "P" ? null : (
            <div
              className={`form-group form-group-lg w-full ${
                props.hasError &&
                props.requiredFields.includes("country") &&
                !props.occurrence?.country
                  ? "has-error"
                  : ""
              }`}
            >
              <label htmlFor="country" className="truncate">
                País solicitante
                {props.requiredFields.includes("country") ? " *" : ""}
              </label>
              <input
                id="country"
                className="form-control"
                value={props.occurrence?.country}
                onChange={(e) =>
                  props.occurrence &&
                  props.setOccurrenceValue("country", e.target.value)
                }
                disabled={
                  props.disabledAllFields ||
                  props.disabledFields.includes("country")
                }
                maxLength={100}
              />
            </div>
          )}
        </div>

        <div
          className={`flex justify-between w-full gap-6 ${
            isMobile() ? "flex-wrap" : ""
          }`}
        >
          {props.hiddenFields.includes("tasNumber") ? null : (
            <div
              className={`form-group form-group-lg w-full ${
                props.hasError &&
                props.requiredFields.includes("tasNumber") &&
                !props.occurrence?.tasNumber
                  ? "has-error"
                  : ""
              }`}
            >
              <label htmlFor="tasNumber" className="truncate">
                Número TAS
                {props.requiredFields.includes("tasNumber") ? " *" : ""}
              </label>
              <input
                id="tasNumber"
                className="form-control"
                value={props.occurrence?.tasNumber}
                onChange={(e) =>
                  props.occurrence &&
                  props.setOccurrenceValue("tasNumber", e.target.value)
                }
                disabled={
                  props.disabledAllFields ||
                  props.disabledFields.includes("tasNumber")
                }
                maxLength={100}
              />
            </div>
          )}

          {props.hiddenFields.includes("tasStatus") ? null : (
            <div
              className={`form-group form-group-lg w-full ${
                props.hasError &&
                props.requiredFields.includes("tasStatus") &&
                !props.occurrence?.tasStatus
                  ? "has-error"
                  : ""
              }`}
            >
              <label htmlFor="tasStatus" className="truncate">
                Status TAS
                {props.requiredFields.includes("tasStatus") ? " *" : ""}
              </label>
              <input
                id="tasStatus"
                className="form-control"
                value={props.occurrence?.tasStatus}
                onChange={(e) =>
                  props.occurrence &&
                  props.setOccurrenceValue("tasStatus", e.target.value)
                }
                disabled={
                  props.disabledAllFields ||
                  props.disabledFields.includes("tasStatus")
                }
                maxLength={100}
              />
            </div>
          )}
        </div>

        <div
          className={`flex justify-between w-full gap-6 ${
            isMobile() ? "flex-wrap" : ""
          }`}
        >
          {props.hiddenFields.includes("hasLink") ||
          props.persona === "MANAGER" ||
          props.occurrence?.occurrenceType === "P" ? null : (
            <div
              className={`form-group form-group-lg w-full ${
                props.hasError &&
                props.requiredFields.includes("hasLink") &&
                props.occurrence?.hasLink === undefined
                  ? "has-error"
                  : ""
              }`}
            >
              <label htmlFor="hasLink" className="truncate">
                Possui vínculo
                {props.requiredFields.includes("hasLink") ? " *" : ""}
              </label>
              <Select
                id="hasLink"
                options={[
                  { id: "undefined", label: "Selecione se possui vínculo" },
                  { id: "true", label: "Sim" },
                  { id: "false", label: "Não" },
                ]}
                value={[
                  props.occurrence?.hasLink === undefined
                    ? "undefined"
                    : props.occurrence?.hasLink
                    ? "true"
                    : "false",
                ]}
                onChange={(e) => {
                  if (e?.id === "true") {
                    props.occurrence &&
                      props.setOccurrenceValue("hasLink", true);
                  } else if (e?.id === "false") {
                    props.occurrence &&
                      props.setOccurrenceValue("hasLink", false);
                  } else {
                    props.occurrence &&
                      props.setOccurrenceValue("hasLink", undefined);
                  }
                }}
                disabled={
                  props.disabledAllFields ||
                  props.disabledFields.includes("hasLink")
                }
              />
            </div>
          )}

          {props.hiddenFields.includes("mainOccurrence") ||
          props.persona === "MANAGER" ||
          props.occurrence?.occurrenceType === "P" ? null : (
            <div
              className={`form-group form-group-lg w-full ${
                props.hasError &&
                props.requiredFields.includes("mainOccurrence") &&
                props.occurrence?.mainOccurrence === undefined
                  ? "has-error"
                  : ""
              }`}
            >
              <label htmlFor="mainOccurrence" className="truncate">
                Ocorrência principal
                {props.requiredFields.includes("mainOccurrence") ? " *" : ""}
              </label>
              <Select
                id="mainOccurrence"
                options={[
                  {
                    id: "undefined",
                    label: "Selecione se é uma ocorrência principal",
                  },
                  { id: "true", label: "Sim" },
                  { id: "false", label: "Não" },
                ]}
                value={[
                  props.occurrence?.mainOccurrence === undefined
                    ? "undefined"
                    : props.occurrence?.mainOccurrence
                    ? "true"
                    : "false",
                ]}
                onChange={(e) => {
                  if (e?.id === "true") {
                    props.occurrence &&
                      props.setOccurrenceValue("mainOccurrence", true);
                  } else if (e?.id === "false") {
                    props.occurrence &&
                      props.setOccurrenceValue("mainOccurrence", false);
                  } else {
                    props.occurrence &&
                      props.setOccurrenceValue("mainOccurrence", undefined);
                  }
                }}
                disabled={
                  props.disabledAllFields ||
                  props.disabledFields.includes("mainOccurrence")
                }
              />
            </div>
          )}

          {props.hiddenFields.includes("source") ||
          props.persona === "MANAGER" ||
          props.occurrence?.occurrenceType === "P" ? null : (
            <div
              className={`form-group form-group-lg w-full ${
                props.hasError &&
                props.requiredFields.includes("source") &&
                !props.occurrence?.source
                  ? "has-error"
                  : ""
              }`}
            >
              <label htmlFor="source" className="truncate">
                Origem{props.requiredFields.includes("source") ? " *" : ""}
              </label>
              <input
                id="source"
                className="form-control"
                value={props.occurrence?.source}
                onChange={(e) =>
                  props.occurrence &&
                  props.setOccurrenceValue("source", e.target.value)
                }
                disabled={
                  props.disabledAllFields ||
                  props.disabledFields.includes("source")
                }
                maxLength={100}
              />
            </div>
          )}
        </div>

        <div
          className={`flex justify-between w-full gap-6 ${
            isMobile() ? "flex-wrap" : ""
          }`}
        >
          {props.hiddenFields.includes("vehiclePayloadType") ||
          props.persona === "MANAGER" ||
          props.occurrence?.occurrenceType === "P" ? null : (
            <div
              className={`form-group form-group-lg w-full ${
                props.hasError &&
                props.requiredFields.includes("vehiclePayloadType") &&
                !props.occurrence?.vehiclePayloadType
                  ? "has-error"
                  : ""
              }`}
            >
              <label htmlFor="vehiclePayloadType" className="truncate">
                Carga
                {props.requiredFields.includes("vehiclePayloadType")
                  ? " *"
                  : ""}
              </label>
              <input
                id="vehiclePayloadType"
                className="form-control"
                value={props.occurrence?.vehiclePayloadType ?? ""}
                onChange={(e) =>
                  props.occurrence &&
                  props.setOccurrenceValue("vehiclePayloadType", e.target.value)
                }
                disabled={
                  props.disabledAllFields ||
                  props.disabledFields.includes("vehiclePayloadType")
                }
                maxLength={100}
              />
            </div>
          )}

          {props.hiddenFields.includes("vehicleMaximumPayload") ||
          props.persona === "MANAGER" ||
          props.occurrence?.occurrenceType === "P" ? null : (
            <div
              className={`form-group form-group-lg w-full ${
                props.hasError &&
                props.requiredFields.includes("vehicleMaximumPayload") &&
                !props.occurrence?.vehicleMaximumPayload
                  ? "has-error"
                  : ""
              }`}
            >
              <label htmlFor="vehicleMaximumPayload" className="truncate">
                Peso da carga
                {props.requiredFields.includes("vehicleMaximumPayload")
                  ? " *"
                  : ""}
              </label>
              <input
                id="vehicleMaximumPayload"
                className="form-control"
                value={
                  props.occurrence?.vehicleMaximumPayload?.toString() ?? ""
                }
                onChange={(e) => {
                  if (
                    /^\d*$/.test(e.target.value) &&
                    !isNaN(parseInt(e.target.value))
                  ) {
                    props.occurrence &&
                      props.setOccurrenceValue(
                        "vehicleMaximumPayload",
                        parseInt(e.target.value)
                      );
                  } else if (e.target.value === "") {
                    props.occurrence &&
                      props.setOccurrenceValue(
                        "vehicleMaximumPayload",
                        undefined
                      );
                  }
                }}
                disabled={
                  props.disabledAllFields ||
                  props.disabledFields.includes("vehicleMaximumPayload")
                }
                maxLength={100}
              />
            </div>
          )}

          {props.hiddenFields.includes("vehicleCriticalPayload") ||
          props.persona === "MANAGER" ||
          props.occurrence?.occurrenceType === "P" ? null : (
            <div
              className={`form-group form-group-lg w-full ${
                props.hasError &&
                props.requiredFields.includes("vehicleCriticalPayload") &&
                props.occurrence?.vehicleCriticalPayload === undefined
                  ? "has-error"
                  : ""
              }`}
            >
              <label htmlFor="vehicleCriticalPayload" className="truncate">
                Carga crítica
                {props.requiredFields.includes("vehicleCriticalPayload")
                  ? " *"
                  : ""}
              </label>
              <Select
                id="vehicleCriticalPayload"
                options={[
                  { id: "undefined", label: "Selecione se a carga é crítica" },
                  { id: "true", label: "Sim" },
                  { id: "false", label: "Não" },
                ]}
                value={[
                  props.occurrence?.vehicleCriticalPayload === undefined
                    ? "undefined"
                    : props.occurrence?.vehicleCriticalPayload
                    ? "true"
                    : "false",
                ]}
                onChange={(e) => {
                  if (e?.id === "true") {
                    props.occurrence &&
                      props.setOccurrenceValue("vehicleCriticalPayload", true);
                  } else if (e?.id === "false") {
                    props.occurrence &&
                      props.setOccurrenceValue("vehicleCriticalPayload", false);
                  } else {
                    props.occurrence &&
                      props.setOccurrenceValue(
                        "vehicleCriticalPayload",
                        undefined
                      );
                  }
                }}
                disabled={
                  props.disabledAllFields ||
                  props.disabledFields.includes("vehicleCriticalPayload")
                }
              />
            </div>
          )}
        </div>

        <div
          className={`flex justify-between w-full gap-6 ${
            isMobile() ? "flex-wrap" : ""
          }`}
        >
          {props.hiddenFields.includes("solutionProposed") ? null : (
            <div
              className={`form-group form-group-lg w-full ${
                props.hasError &&
                props.requiredFields.includes("solutionProposed") &&
                !props.occurrence?.solutionProposed
                  ? "has-error"
                  : ""
              }`}
            >
              <label htmlFor="solutionProposed" className="truncate">
                Reparo/solução dada
                {props.requiredFields.includes("solutionProposed") ? " *" : ""}
              </label>
              <textarea
                id="solutionProposed"
                className="form-control"
                style={{ height: 85 }}
                value={props.occurrence?.solutionProposed}
                onChange={(e) =>
                  props.occurrence &&
                  props.setOccurrenceValue("solutionProposed", e.target.value)
                }
                disabled={
                  props.disabledAllFields ||
                  props.disabledFields.includes("solutionProposed")
                }
                maxLength={600}
              />
            </div>
          )}
        </div>

        {props.addDispatch && props.cancelDispatch && (
          <>
            {[...(props.occurrence?.dispatches ?? []), ...newDispatches]?.map(
              (dispatch) => (
                <div
                  key={dispatch.id}
                  className="flex justify-between w-full gap-6 items-end my-6 p-6 pb-0 border rounded"
                >
                  <div className="form-group form-group-lg w-full">
                    <span className="text-color-dark">
                      Dados do acionamento
                    </span>

                    <DispatchCard
                      status={dispatch.status}
                      occurrence={props.occurrence}
                      occurrenceDispatch={dispatch}
                      cancelDispatch={props.cancelDispatch}
                      persona={props.persona}
                    />
                  </div>
                </div>
              )
            )}

            {props.disabledAllFields ||
            !["TOWER"].includes(props.persona ?? "") ||
            ["V", "P"].includes(
              props.occurrence?.occurrenceType ?? ""
            ) ? null : (
              <DispatchForm
                occurrence={props.occurrence}
                addDispatch={props.addDispatch}
                updateDispatchList={(dispatch: OccurrenceDispatch) =>
                  setNewDispatches([...newDispatches, dispatch])
                }
                dispatches={props.occurrence?.dispatches ?? []}
                persona={props.persona}
                clickedChassis={props.occurrence?.vehicleChassis}
              />
            )}
          </>
        )}

        <div className="text-color-dark py-4 px-2 italic">
          {getUpdatedData()}
        </div>
      </div>
    </>
  );
};

export default ServiceChildForm;
