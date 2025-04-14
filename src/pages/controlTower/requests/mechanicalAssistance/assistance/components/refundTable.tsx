import classNames from "classnames";
import TableViewToggles, { type TableViewTogglesViewType } from "@rio-cloud/rio-uikit/TableViewToggles";
import { ActivationRefund } from "../../../../../../models/mechanicalAssistance";

export type IRefundProps = {
  viewType: TableViewTogglesViewType;
  refund: ActivationRefund | undefined;
};

const Refund = (props: IRefundProps) => {
  const columns = [
    { key: "protocol", label: "Nº Protocolo" },
    { key: "customerName", label: "Cliente (Ocorrência)" },,
    { key: "city", label: "Cidade SOS (Acionamento)" },,
    { key: "state", label: "Estado" },
    { key: "releasePayment", label: "Liberar pagamento" },,
    { key: "paidBy", label: "Pago por" },
  ];

  const tableClassNames = classNames(
    "table",
    "table-layout-fixed",
    "table-column-overflow-hidden",
    "table-bordered",
    "table-sticky",
    "table-head-filled",
    props.viewType === TableViewToggles.VIEW_TYPE_SINGLE_CARD &&
      "table-cards table-single-card",
    props.viewType === TableViewToggles.VIEW_TYPE_MULTI_CARDS &&
      "table-cards table-multi-cards"
  );

  return (
    <div style={{ marginTop: 40 }}>
      <div>
        <table className={tableClassNames}>
          <colgroup>
            {columns.map((column) => <col key={column?.key} style={{ width: 200, maxWidth: 350 }} />)}
          </colgroup>
          <thead>
            <tr>
              {columns.map((column) => 
                <th
                  key={column?.key}
                  className="user-select-none sort-column"
                  data-field={column?.key}
                  data-sortby={column?.key}
                  title={column?.label}
                >
                  <span>
                    <span>{column?.label}</span>
                  </span>
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            <tr>
              {columns.map((column) => (
                <td key={column?.key} data-field={column?.key}>
                  <span>{props.refund?.[column?.key as keyof ActivationRefund]}</span>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Refund;
