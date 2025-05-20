import { useState } from "react";
import VehicleChildForm from "./components/vehicleChildForm";
import DriverChildForm from "./components/driverChildForm";
import DealershipChildForm from "./components/dealershipChildForm";
import ActivationCard from "./components/activationCard";
import { callStepRequiredFields, dealershipRequiredFields, driverRequiredFields, vehicleRequiredFields } from "./utils/required-fields-by-step";
import ErrorDialog from "../../../../../../components/dialogs/ErrorDialog";
import ServiceChildForm from "./components/serviceChildForm";

import { IForm } from "../..";
import SuccessDialog from "../../../../../../components/dialogs/SuccessDialog";

const CallForm = (props: IForm) => {

  const [showErrorDialog, setShowErrorDialog] = useState(false);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);

  return (
    <div>
      <div className="text-size-h4 font-bold">Chamado</div>
      <div className="text-color-status-resting text-size-14">Atribua os dados para relacionar a etapa de chamado</div>

      <VehicleChildForm
        mechanicalService={props.mechanicalService}
        setMechanicalServiceValue={props.setMechanicalServiceValue}
        hiddenFields={[]}
        disabledFields={[
          'vehicleModel',
          'vehiclePlate',
          'vehicleType',
          'vehicleName',
          'year',
          'saleDate',
          'odometer',
          'hourmeter',
          'customer'
        ]}
        requiredFields={vehicleRequiredFields}
        disabledAllFields={props.disabledAllFields}
        setMechanicalServiceStepValue={props.setMechanicalServiceStepValue}
      />

      <DriverChildForm
        mechanicalService={props.mechanicalService}
        setMechanicalServiceValue={props.setMechanicalServiceValue}
        hiddenFields={[]}
        disabledFields={[]}
        requiredFields={driverRequiredFields}
        disabledAllFields={props.disabledAllFields}
        setMechanicalServiceStepValue={props.setMechanicalServiceStepValue}
      />

      <DealershipChildForm
        mechanicalService={props.mechanicalService}
        setMechanicalServiceValue={props.setMechanicalServiceValue}
        hiddenFields={[]}
        disabledFields={[
          'dealershipName',
          'dealershipDn',
          'dealershipUniqueId',
          'dealershipLocation',
          'dealershipRepresentative',
          'dealershipRegional',
          'dealershipPhone',
          'dealershipDemarcatedArea',
        ]}
        requiredFields={dealershipRequiredFields}
        disabledAllFields={props.disabledAllFields}
        setMechanicalServiceStepValue={props.setMechanicalServiceStepValue}
      />

      <ServiceChildForm
        mechanicalService={props.mechanicalService}
        setMechanicalServiceValue={props.setMechanicalServiceValue}
        hiddenFields={[
          'estimatedCompletionTime',
          'partsStatus',
          'serviceOrderNumber',
          'serviceOrderOpenDateTime',
          'driverLocation',
          'mechanicLocation',
          'towTruckLocation',
          'secondDiagnosisReport',
          'secondTroubleshootingReport',
          'thirdDiagnosisReport',
          'thirdTroubleshootingReport',
          'fourthDiagnosisReport',
          'fourthTroubleshootingReport',
          'tasNumber',
          'tasStatus',
          'parts',
          'orderNumber',
          'orderStatus',
          'partsOrderDate',
          'partsEstimatedDate',
          'partsDeliveryDate',
          'serviceValidationChecklist',
          'repairSolution',
        ]}
        disabledFields={['createdBy', 'checkIn', 'checkOut']}
        requiredFields={callStepRequiredFields}
        step={props.step}
        disabledAllFields={props.disabledAllFields}
        setMechanicalServiceStepValue={props.setMechanicalServiceStepValue}
      />

      {props.mechanicalService?.activation && (
        <div className="mb-6 border rounded p-6">
          <ActivationCard mechanicalService={props.mechanicalService} />
        </div>
      )}

      <hr className="my-6" />

      <div className="flex justify-end">
        <button
          className={`btn btn-primary ${props.loading ? 'btn-loading disabled' : ''}`}
          type="button"
          onClick={async () => {
            const success = await props.save();
            if (success) {
              setShowSuccessDialog(true);
            } else {
              setShowErrorDialog(true);
            }
          }}
          disabled={props.loading || !props.isValidStep(callStepRequiredFields) || props.disabledAllFields}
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