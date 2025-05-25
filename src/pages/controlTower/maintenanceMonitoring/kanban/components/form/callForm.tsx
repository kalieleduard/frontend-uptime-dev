import { useState } from "react";
import VehicleChildForm from "./components/vehicleChildForm";
import DriverChildForm from "./components/driverChildForm";
import DealershipChildForm from "./components/dealershipChildForm";
import ActivationCard from "./components/activationCard";
import { requiredFieldsByStep } from "./utils/required-fields-by-step";
import ErrorDialog from "../../../../../../components/dialogs/ErrorDialog";
import ServiceChildForm from "./components/serviceChildForm";
import SuccessDialog from "../../../../../../components/dialogs/SuccessDialog";

import { IForm } from "../..";

const CallForm = (props: IForm) => {

  const [showErrorDialog, setShowErrorDialog] = useState(false);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);

  return (
    <div>
      <div className="text-size-h4 font-bold">Chamado</div>
      <div className="text-color-status-resting text-size-14">Atribua os dados para relacionar a etapa de chamado</div>

      <VehicleChildForm
        occurrence={props.occurrence}
        setOccurrenceValue={props.setOccurrenceValue}
        hiddenFields={[]}
        disabledFields={[
          'assetId',
          'vehicleModel',
          'vehiclePlate',
          'vehicleType',
          'vehicleName',
          'vehicleYear',
          'vehicleSaleDate',
          'vehicleOdometer',
          'vehicleHourmeter',
          'customer'
        ]}
        requiredFields={requiredFieldsByStep.VEHICLE}
        disabledAllFields={props.disabledAllFields}
        setOccurrenceStepValue={props.setOccurrenceStepValue}
      />

      <DriverChildForm
        occurrence={props.occurrence}
        setOccurrenceValue={props.setOccurrenceValue}
        hiddenFields={[]}
        disabledFields={[]}
        requiredFields={requiredFieldsByStep.DRIVER}
        disabledAllFields={props.disabledAllFields}
        setOccurrenceStepValue={props.setOccurrenceStepValue}
      />

      <DealershipChildForm
        occurrence={props.occurrence}
        setOccurrenceValue={props.setOccurrenceValue}
        hiddenFields={[]}
        disabledFields={[
          'dealershipId',
          'dealershipName',
          'dealershipDn',
          'dealershipUniqueId',
          'dealershipLocation',
          'dealershipRepresentative',
          'dealershipRegional',
          'dealershipPhone',
          'dealershipDemarcatedArea',
        ]}
        requiredFields={requiredFieldsByStep.DEALERSHIP}
        disabledAllFields={props.disabledAllFields}
        setOccurrenceStepValue={props.setOccurrenceStepValue}
      />

      <ServiceChildForm
        occurrence={props.occurrence}
        setOccurrenceValue={props.setOccurrenceValue}
        hiddenFields={[
          'estimatedTime',
          'partOrderStatus',
          'osNumber',
          'osDtOpenAt',
          'driverCheckInDriver',
          'mechanicLocation',
          'towTruckLocation',
          'literatureDiagnosis',
          'literatureTroubleshooting',
          'tasNumber',
          'tasStatus',
          'partOrderParts',
          'partOrderNumber',
          'partOrderStatusOrder',
          'partOrderDtOrder',
          'partOrderDtEstimate',
          'partOrderDtDeliveryEstimate',
          'checklist',
          'solutionProposed',
        ]}
        disabledFields={['createdBy', 'dtStart', 'dtEnd']}
        requiredFields={requiredFieldsByStep.CALL}
        step={props.step}
        disabledAllFields={props.disabledAllFields}
        setOccurrenceStepValue={props.setOccurrenceStepValue}
      />

      {props.occurrence?.activation && (
        <div className="mb-6 border rounded p-6">
          <ActivationCard occurrence={props.occurrence} />
        </div>
      )}

      <hr className="my-6" />

      <div className="flex justify-end">
        <button
          className={`btn btn-primary ${props.loading ? 'btn-loading disabled' : ''}`}
          type="button"
          onClick={async () => {
            if (!props.occurrence) return;
            const success = await props.save(props.occurrence);
            if (success) {
              setShowSuccessDialog(true);
            } else {
              setShowErrorDialog(true);
            }
          }}
          disabled={props.loading || !props.isValidStep(requiredFieldsByStep.CALL) || props.disabledAllFields}
        >Salvar</button>
      </div>

      <ErrorDialog
        show={showErrorDialog}
        onClose={() => setShowErrorDialog(false)}
        title="Erro ao salvar"
        body="Ocorreu um erro ao salvar o chamado. Por favor, tente novamente ou entre em contato com o suporte."
      />

      <SuccessDialog
        show={showSuccessDialog}
        onClose={() => setShowSuccessDialog(false)}
        title="Chamado salvo com sucesso"
        body="O chamado foi salvo com sucesso."
      />
    </div>
  );
};

export default CallForm;