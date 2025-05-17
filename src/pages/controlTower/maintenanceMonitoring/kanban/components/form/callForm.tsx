import { useState } from "react";
import { Button } from "@rio-cloud/rio-uikit";
import VehicleChildForm from "./components/vehicleChildForm";
import DriverChildForm from "./components/driverChildForm";
import DealershipChildForm from "./components/dealershipChildForm";
import { IForm } from "../../index";
import ActivationCard from "./components/activationCard";
import { callStepRequiredFields, dealershipRequiredFields, driverRequiredFields, vehicleRequiredFields } from "./utils/required-fields-by-step";
import ErrorDialog from "../../../../../../components/dialogs/ErrorDialog";
import ServiceChildForm from "./components/serviceChildForm";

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
        service={props.service}
        setService={props.setService}
        hiddenFields={[]}
        disabledFields={[]}
        requiredFields={driverRequiredFields}
        disabledAllFields={props.disabledAllFields}
        setMechanicalServiceStepValue={props.setMechanicalServiceStepValue}
      />

      <DealershipChildForm
        service={props.service}
        setService={props.setService}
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
          'serviceValidationChecklist',
          'repairSolution',
        ]}
        requiredFields={dealershipRequiredFields}
        disabledAllFields={props.disabledAllFields}
        setMechanicalServiceStepValue={props.setMechanicalServiceStepValue}
      />

      <ServiceChildForm
        service={props.service}
        setService={props.setService}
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
        ]}
        disabledFields={['createdBy', 'checkIn', 'checkOut']}
        requiredFields={callStepRequiredFields}
        step={props.step}
        disabledAllFields={props.disabledAllFields}
        setMechanicalServiceStepValue={props.setMechanicalServiceStepValue}
      />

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
          disabled={props.loading || !props.isValidStep(callStepRequiredFields) || props.disabledAllFields}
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