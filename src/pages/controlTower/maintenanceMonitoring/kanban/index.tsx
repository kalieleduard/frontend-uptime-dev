import Page from "../../Page";
import { GenericCards } from "./components/genericCards";
import { VehicleCard } from "./components/vehicleCards";
import "./styles.scss";

const KanbanPage = () => {
  const columnTitles = [
    "Chamado",
    "Triagem",
    "Deslocamento",
    "Remoção",
    "Diagnose 2° Nível",
    "Diagnose 3° Nível",
    "Diagnose 4° Nível",
    "Análise Garantia",
    "Ok do Cliente",
    "Peças",
    "Peças em Trânsito",
    "Aguardando Reparo",
    "Reparo",
    "Inpeção",
    "liberação",
  ];
  return (
    <Page>
      <div className="bg-white p-[12px] pt-[6px] kanban-cards">
        <div style={{ backgroundColor: "#C7D1D9" }} className="flex">
          <div className="gap-4 kanban-cards__vehicles">
            <div
              style={{ backgroundColor: "#C7D1D9", padding: "8px 8px 0px 8px" }}
            >
              <span className="text-size-16 font-semibold flex items-center bg-white card-title">
                Veículo
              </span>
            </div>
            <VehicleCard />
          </div>

          <div className="bg-white kanban-cards__generics">
            <div className="rotate">
              <div className="rotate-back">
                <div
                  style={{
                    backgroundColor: "#C7D1D9",
                    padding: "8px 8px 0px 8px",
                    minWidth: "4800px",
                  }}
                  className="flex"
                >
                  {columnTitles.map((title, index) => (
                    <div
                      className="width-300"
                      style={{ minWidth: "300px", marginRight: "20px" }}
                      key={index}
                    >
                      <div style={{ backgroundColor: "#C7D1D9" }}>
                        <span className="text-size-16 font-semibold flex items-center bg-white card-title">
                          {title}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <GenericCards />
                <GenericCards />
                <GenericCards />
                <GenericCards />
                <GenericCards />
                <GenericCards />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Page>
  );
};

export default KanbanPage;
