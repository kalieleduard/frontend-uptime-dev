import { BrowserRouter } from "react-router-dom";
import BigNumbers from "./components/bigNumbers";
import TableCommonDemo from "./components/maintenanceTable";
import Page from "./templates/Page";

export default function App() {
  return (
    <BrowserRouter>
      <Page>
        <div>
          <BigNumbers />
          <div style={{ marginTop: 50 }}>
            <TableCommonDemo />
          </div>
        </div>
      </Page>
    </BrowserRouter>
  );
}
