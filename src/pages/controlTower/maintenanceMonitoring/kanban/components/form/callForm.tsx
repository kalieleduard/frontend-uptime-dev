import { useState } from "react";
import { Button, DatePicker, Select } from "@rio-cloud/rio-uikit";
import { MechanicalServiceSteps } from "../../../../../../enums/mechanicalServiceSteps";
import VehicleChildForm from "./components/vehicleChildForm";
import DriverChildForm from "./components/driverChildForm";
import DealershipChildForm from "./components/dealershipChildForm";
import { IForm } from "../../index";
import { Moment } from "moment";
import ActivationCard from "./components/activationCard";
import { callStepRequiredFields } from "./utils/required-fields-by-step";
import ErrorDialog from "../../../../../../components/dialogs/ErrorDialog";

const CallForm = (props: IForm) => {

  const [showErrorDialog, setShowErrorDialog] = useState(false);

  return (
    <div>
      <div className="text-size-h4 font-bold">Chamado</div>
      <div className="text-color-status-resting text-size-14">Atribua os dados para relacionar a etapa de chamado</div>

      <VehicleChildForm
        service={props.service}
        setService={props.setService}
        hiddenFields={[]}
        disabledFields={['vehicleModel', 'vehiclePlate', 'vehicleType', 'vehicleName', 'year', 'saleDate', 'odometer', 'hourmeter', 'customer']}
        requiredFields={callStepRequiredFields}
      />

      <DriverChildForm
        service={props.service}
        setService={props.setService}
        hiddenFields={[]}
        disabledFields={[]}
        requiredFields={callStepRequiredFields}
      />

      <DealershipChildForm
        service={props.service}
        setService={props.setService}
        hiddenFields={[]}
        disabledFields={['dealershipName', 'dealershipDn', 'dealershipUniqueId', 'dealershipLocation', 'dealershipRepresentative', 'dealershipRegional', 'dealershipPhone', 'dealershipDemarcatedArea']}
        requiredFields={callStepRequiredFields}
      />

      <div className="w-full my-6 p-6 pb-0 border rounded">

        <div className="flex justify-between w-full gap-6">
          <div className="form-group form-group-lg w-full">
            <label htmlFor="observations">Observações{callStepRequiredFields.includes('observations') ? ' *' : ''}</label>
            <textarea
              id="observations"
              className="form-control"
              style={{ height: 85 }}
              placeholder="Observações"
              rows={3}
              value={props.step?.observations}
              onChange={(e) => props.setMechanicalServiceStepValue(MechanicalServiceSteps.CALL, 'observations', e.target.value)}
            />
          </div>
        </div>

        <div className="flex justify-between w-full gap-6">
          <div className="form-group form-group-lg w-1/2">
            <label htmlFor="serviceCriticality">Criticidade de atendimento{callStepRequiredFields.includes('serviceCriticality') ? ' *' : ''}</label>
            <Select
              id="serviceCriticality"
              options={[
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
              value={props.service?.serviceCriticality ? [props.service?.serviceCriticality] : []}
              onChange={(e) => props.service && props.setService({ ...props.service, serviceCriticality: e?.id })}
            />
          </div>

          <div className="form-group form-group-lg w-1/2">
            <label htmlFor="createdBy">Criado por{callStepRequiredFields.includes('createdBy') ? ' *' : ''}</label>
            <input
              id="createdBy"
              className="form-control"
              value={props.service?.createdBy}
              disabled
              onChange={(e) => props.service && props.setService({ ...props.service, createdBy: e.target.value })}
            />
          </div>
        </div>

        <div className="flex justify-between w-full gap-6">
          <div className="form-group form-group-lg w-1/2">
            <label htmlFor="checkIn">Data/Hora de início da etapa{callStepRequiredFields.includes('checkIn') ? ' *' : ''}</label>
            <input
              id="checkIn"
              className="form-control"
              value={props.step?.checkHistory[0]?.checkInAt.toLocaleString('pt-BR', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
              disabled
            />
          </div>

          <div className="form-group form-group-lg w-1/2">
            <label htmlFor="checkOut">Data/Hora de término da etapa{callStepRequiredFields.includes('checkOut') ? ' *' : ''}</label>
            <input
              id="checkOut"
              className="form-control"
              value={props.step?.checkHistory[props.step?.checkHistory.length - 1]?.checkOutAt?.toLocaleString('pt-BR', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
              disabled
            />
          </div>
        </div>

        <div className="flex justify-between w-full gap-6">
          <div className="form-group form-group-lg w-1/3">
            <label htmlFor="module">Módulo{callStepRequiredFields.includes('module') ? ' *' : ''}</label>
            <input
              id="module"
              className="form-control"
              value={props.service?.module}
              onChange={(e) => props.service && props.setService({ ...props.service, module: e.target.value })}
            />
          </div>

          <div className="form-group form-group-lg w-1/3">
            <label htmlFor="spn">SPN{callStepRequiredFields.includes('spn') ? ' *' : ''}</label>
            <input
              id="spn"
              className="form-control"
              value={props.service?.spn}
              onChange={(e) => props.service && props.setService({ ...props.service, spn: e.target.value })}
            />
          </div>

          <div className="form-group form-group-lg w-1/3">
            <label htmlFor="fmi">FMI{callStepRequiredFields.includes('fmi') ? ' *' : ''}</label>
            <input
              id="fmi"
              className="form-control"
              value={props.service?.fmi}
              onChange={(e) => props.service && props.setService({ ...props.service, fmi: e.target.value })}
            />
          </div>
        </div>

        <div className="flex justify-between w-full gap-6">
          <div className="form-group form-group-lg w-full">
            <label htmlFor="estimatedCompletionTime">Previsão de Liberação</label>
            <DatePicker
              id="estimatedCompletionTime"
              inputProps={{ placeholder: "Previsão de Liberação" }}
              className="pb-0 mb-0"
              dateFormat="DD-MM-YYYY"
              timeFormat={false}
              onChange={(result: Moment | string) =>
                props.service && props.setService({ ...props.service, estimatedCompletionTime: result as string })
              }
            />
          </div>
        </div>

        <div className="flex justify-between w-full gap-6">
          <div className="form-group form-group-lg w-full">
            <label htmlFor="report">Relato{callStepRequiredFields.includes('report') ? ' *' : ''}</label>
            <textarea
              id="report"
              className="form-control"
              style={{ height: 85 }}
              placeholder="Relato"
              rows={3}
              value={props.service?.report}
              onChange={(e) => props.service && props.setService({ ...props.service, report: e.target.value })}
            />
          </div>
        </div>

        <div className="flex justify-between w-full gap-6">
          <div className="form-group form-group-lg w-full">
            <label htmlFor="visualInspection">Inspeção visual{callStepRequiredFields.includes('visualInspection') ? ' *' : ''}</label>
            <input
              id="visualInspection"
              className="form-control"
              value={props.service?.visualInspection}
              onChange={(e) => props.service && props.setService({ ...props.service, visualInspection: e.target.value })}
            />
          </div>
        </div>

        <div className="flex justify-between w-full gap-6">
          <div className="form-group form-group-lg w-1/4">
            <label htmlFor="isUnitStopped">Unidade parada{callStepRequiredFields.includes('isUnitStopped') ? ' *' : ''}</label>
            <Select
              id="isUnitStopped"
              options={[
                { id: "true", label: "Sim" },
                { id: "false", label: "Não" },
              ]}
              value={props.service?.isUnitStopped ? ["true"] : ["false"]}
              onChange={(e) => props.service && props.setService({ ...props.service, isUnitStopped: e?.id === "true" })}
            />
          </div>

          <div className="form-group form-group-lg w-1/4">
            <label htmlFor="occurrenceType">Tipo de ocorrência{callStepRequiredFields.includes('occurrenceType') ? ' *' : ''}</label>
            <Select
              id="occurrenceType"
              options={[
                { id: "assistance", label: "Socorro" },
                { id: "tow", label: "Guincho" },
              ]}
              value={props.service?.occurrenceType ? [props.service?.occurrenceType] : []}
              onChange={(e) => props.service && props.setService({ ...props.service, occurrenceType: e?.id })}
            />
          </div>

          <div className="form-group form-group-lg w-1/4">
            <label htmlFor="protocolOpenTime">Tempo para abertura do protocolo{callStepRequiredFields.includes('protocolOpenTime') ? ' *' : ''}</label>
            <input
              id="protocolOpenTime"
              className="form-control"
              value={props.service?.protocolOpenTime}
              onChange={(e) => props.service && props.setService({ ...props.service, protocolOpenTime: e.target.value })}
            />
          </div>

          <div className="form-group form-group-lg w-1/4">
            <label htmlFor="country">País solicitante{callStepRequiredFields.includes('country') ? ' *' : ''}</label>
            <input
              id="country"
              className="form-control"
              value={props.service?.country}
              onChange={(e) => props.service && props.setService({ ...props.service, country: e.target.value })}
            />
          </div>
        </div>

        <div className="flex justify-between w-full gap-6">
          <div className="form-group form-group-lg w-1/3">
            <label htmlFor="hasRelatedCall">Possui vínculo{callStepRequiredFields.includes('hasRelatedCall') ? ' *' : ''}</label>
            <Select
              id="hasRelatedCall"
              options={[
                { id: "true", label: "Sim" },
                { id: "false", label: "Não" },
              ]}
              value={props.service?.hasRelatedCall ? ["true"] : ["false"]}
              onChange={(e) => props.service && props.setService({ ...props.service, hasRelatedCall: e?.id === "true" })}
            />
          </div>

          <div className="form-group form-group-lg w-1/3">
            <label htmlFor="isMainOccurrence">Ocorrência principal{callStepRequiredFields.includes('isMainOccurrence') ? ' *' : ''}</label>
            <Select
              id="isMainOccurrence"
              options={[
                { id: "true", label: "Sim" },
                { id: "false", label: "Não" },
              ]}
              value={props.service?.isMainOccurrence ? ["true"] : ["false"]}
              onChange={(e) => props.service && props.setService({ ...props.service, isMainOccurrence: e?.id === "true" })}
            />
          </div>

          <div className="form-group form-group-lg w-1/3">
            <label htmlFor="origin">Origem{callStepRequiredFields.includes('origin') ? ' *' : ''}</label>
            <input
              id="origin"
              className="form-control"
              value={props.service?.origin}
              onChange={(e) => props.service && props.setService({ ...props.service, origin: e.target.value })}
            />
          </div>
        </div>

        <div className="flex justify-between w-full gap-6">
          <div className="form-group form-group-lg w-1/3">
            <label htmlFor="load">Carga{callStepRequiredFields.includes('load') ? ' *' : ''}</label>
            <input
              id="load"
              className="form-control"
              value={props.service?.load}
              onChange={(e) => props.service && props.setService({ ...props.service, load: e.target.value })}
            />
          </div>

          <div className="form-group form-group-lg w-1/3">
            <label htmlFor="loadWeight">Peso da carga{callStepRequiredFields.includes('loadWeight') ? ' *' : ''}</label>
            <input
              id="loadWeight"
              className="form-control"
              value={props.service?.loadWeight}
              onChange={(e) => props.service && props.setService({ ...props.service, loadWeight: e.target.value })}
            />
          </div>

          <div className="form-group form-group-lg w-1/3">
            <label htmlFor="isCriticalLoad">Carga crítica{callStepRequiredFields.includes('isCriticalLoad') ? ' *' : ''}</label>
            <Select
              id="isCriticalLoad"
              options={[
                { id: "true", label: "Sim" },
                { id: "false", label: "Não" },
              ]}
              value={props.service?.isCriticalLoad ? ["true"] : ["false"]}
              onChange={(e) => props.service && props.setService({ ...props.service, isCriticalLoad: e?.id === "true" })}
            />
          </div>
        </div>

      </div>
      
      {props.service?.activation && (
        <div className="mb-6 border rounded p-6">
          <ActivationCard mechanicalService={props.service} />
        </div>
      )}

      <hr className="my-6" />

      <div className="flex justify-end">
        <Button
          className={`btn btn-primary ${props.loading ? 'btn-loading' : ''}`}
          onClick={async () => {
            const success = await props.save();
            if (success) {
              props.onClose();
            } else {
              setShowErrorDialog(true);
            }
          }}
          disabled={props.loading || !props.isValidStep(callStepRequiredFields)}
        >Salvar</Button>
      </div>

      <ErrorDialog
        show={showErrorDialog}
        onClose={() => setShowErrorDialog(false)}
        title="Erro ao salvar"
        body="Ocorreu um erro ao salvar o chamado. Por favor, tente novamente ou entre em contato com o suporte."
      />
    </div>
  );
};

export default CallForm;