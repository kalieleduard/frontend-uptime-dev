import { MechanicalService } from "../../../../../../models/mechanicalService";

import VehicleChildForm from "./components/vehicleChildForm";
import DriverChildForm from "./components/driverChildForm";
import DealershipChildForm from "./components/dealershipChildForm";

const CallForm = ({ service, setService }: { service: MechanicalService | null, setService: (service: MechanicalService | null) => void }) => {

  return (
    <div>
      <div className="text-size-h4 font-bold">Chamado</div>
      <div className="text-color-status-resting text-size-14">Atribua os dados para relacionar a etapa de chamado</div>

      <VehicleChildForm 
        service={service} 
        setService={setService} 
        hiddenFields={[]} 
        disabledFields={['vehicleModel', 'vehiclePlate', 'vehicleType', 'vehicleName', 'year', 'saleDate', 'odometer', 'hourmeter', 'customer']} 
      />

      <DriverChildForm
        service={service}
        setService={setService}
        hiddenFields={[]}
        disabledFields={[]}
      />

      <DealershipChildForm
        service={service}
        setService={setService}
        hiddenFields={[]}
        disabledFields={['dealershipName', 'dn', 'cnpj', 'location', 'representative', 'regional', 'cellNumber', 'demarcatedArea']}
      />
    </div>
  );
};

export default CallForm;