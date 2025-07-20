import { useNavigate } from "react-router";
import { TableToolbar } from "@rio-cloud/rio-uikit";

import { SkeletonData } from "./components/skeletonData";

import "../styles.scss";

interface ISkeletonTableProps {
  onlyRows?: boolean | undefined;
  fixedColumns: ('toSchedule' | 'vehicle' | 'chassis' | 'odometer' | 'hourmeter' | 'licensePlate' | 'account')[];
  scrollableColumns: ('campaigns' | 'periodicReviews' | 'score' | 'group' | 'warrantyStatus' | 'status' | 'rio' | 'volksTotal' | 'lastCheckup' | 'nextScheduling')[];
}

export const SkeletonTable = (props: ISkeletonTableProps) => {
  const navigate = useNavigate();

  return (
    <div id="TableCommonDemo">
      {!props.onlyRows && (
        <TableToolbar>
          <div className="table-toolbar-container">
            <div className="table-toolbar-group-right">
              <div className="table-toolbar-column table-toolbar-column-spacer">
                <button
                  type="button"
                  className="btn bg-highlight-darker padding-7"
                  onClick={() => navigate(`/control-tower/appointments/appointment`)}
                >
                  <span className="text-capitalize padding-right-5">
                    Criar agendamento
                  </span>
                  <span
                    className="rioglyph rioglyph-plus-sign"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>
        </TableToolbar>
      )}

      <div className="tables-row">
        <div className="tables-row__fixed">
          <table
            className="table table-layout-fixed table-bordered"
          >
            {!props.onlyRows && (
              <thead>
                <tr>
                  {props.fixedColumns.includes('toSchedule') && <th></th>}
                  {props.fixedColumns.includes('vehicle') && <th>Veículo</th>}
                  {props.fixedColumns.includes('chassis') && <th>Chassi</th>}
                  {props.fixedColumns.includes('odometer') && <th>Odômetro</th>}
                  {props.fixedColumns.includes('hourmeter') && <th>Horímetro</th>}
                  {props.fixedColumns.includes('licensePlate') && <th>Placa</th>}
                  {props.fixedColumns.includes('account') && <th>Conta</th>}
                </tr>
              </thead>
            )}
            <tbody>
              {new Array(50).fill(0).map((row: any, rowIndex: number) => (
                <tr key={rowIndex}>
                  {props.fixedColumns.map((column) => (
                    <td key={column} className="animate-pulse">
                      <SkeletonData />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="scrollabe-table">
          <table className="table table-layout-fixed table-column-overflow-hidden table-bordered table-head-filled" style={{ minWidth: '1650px' }}>
            {!props.onlyRows && <thead>
              <tr>
                {props.scrollableColumns.includes('campaigns') && <th>Campanhas de Campo</th>}
                {props.scrollableColumns.includes('periodicReviews') && <th>Revisões Periódicas</th>}
                {props.scrollableColumns.includes('score') && <th>Score</th>}
                {props.scrollableColumns.includes('group') && <th>Grupo de Manutenção</th>}
                {props.scrollableColumns.includes('warrantyStatus') && <th>Status Garantia</th>}
                {props.scrollableColumns.includes('status') && <th>Status</th>}
                {props.scrollableColumns.includes('rio') && <th>Rio</th>}
                {props.scrollableColumns.includes('volksTotal') && <th>Volks Total</th>}
                {props.scrollableColumns.includes('lastCheckup') && <th>Ultima Revisão</th>}
                {props.scrollableColumns.includes('nextScheduling') && <th>Próxima Revisão</th>}
              </tr>
            </thead>}
            <tbody>
              {new Array(50).fill(0).map((row: any, rowIndex: number) => (
                <tr key={rowIndex}>
                  {props.scrollableColumns.map((column) => (
                    <td key={column} className="animate-pulse">
                      <SkeletonData />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
