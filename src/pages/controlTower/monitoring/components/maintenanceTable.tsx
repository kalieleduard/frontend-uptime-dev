import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { TableToolbar, SimpleTooltip } from "@rio-cloud/rio-uikit";

import VehicleAlerts from "../../../../components/vehicleAlerts";
import PeriodicReviews from "../../../../components/periodicReviews";
import Inspections from "../../../../components/inspections";
import { fixedColumns, scrollableColumns } from "./tableConfigs";

import { Asset, AssetConnectStatus, AssetPlanList } from "../../../../models/asset";

import ToSchedule from "./toSchedule";
import NextScheduling from "./nextScheduling";

import { ManualDialog } from "../dialogs/manualDialog";
import { EditOrdometerHourmeterDialog } from "../dialogs/editOrdometerHourmeterDialog";

import {
  assetHasMetrics,
  assetHasOneMetric,
  getUptimeAsset,
} from "../../../../services/assetService";

import useTableScroll from "../../../../hooks/useTableScroll";
import useAssetAlert from "../../../../hooks/useAssetAlert";
import useAssetCampaign from "../../../../hooks/useAssetCampaign";
import useAssetManuals from "../../../../hooks/useAssetManuals";
import useAssetPeriodicReview from "../../../../hooks/useAssetPeriodicReviews";
import {
  renderTableCaption,
  renderTableHead,
} from "../../../../utils/tableUtils";

import "../styles.scss";

interface IMaintenanceTableProps {
  assets: Asset[];
  uptimeAssets: Asset[];
  assetsPlans: AssetPlanList[];
  assetsConnectionStatus: AssetConnectStatus[];
  availableToScheduleAssetIds: string[];
}

const MaintenanceTable = (props: IMaintenanceTableProps) => {
  const navigate = useNavigate();
  const [, setStateUpdatedAt] = useState(new Date().getTime());

  const {
    hasAlert,
    handleAlertSidebar,
    handleCloseAlertSidebar,
    alertSidebar,
    assetAlerts,
  } = useAssetAlert(props.assets.map((asset) => asset.id));
  const {
    assetManuals,
    handleAssetManualsSidebar,
    handleCloseAssetManualsSidebar,
    assetManualsDialog,
    assetManualsLoading,
    assetManualsChassis,
  } = useAssetManuals();
  const {
    hasCampaign,
    handleCampaignsSidebar,
    handleCloseCampaignSidebar,
    campaignSidebar,
    campaigns,
    campaignsAssetId,
  } = useAssetCampaign();
  const {
    handlePeriodicReviewSidebar,
    handleClosePeriodicReviewSidebar,
    periodicReviewSidebar,
    assetPeriodicReviews,
  } = useAssetPeriodicReview();
  const { scrolledClass, scrollableTableRef } = useTableScroll();

  const renderSchedulingData = (columnValue: string, asset: Asset) => {
    return columnValue === "agendamento" && (
      <ToSchedule
        asset={asset}
        hasMetrics={assetHasOneMetric(
          asset,
          props.uptimeAssets
        ) && props.availableToScheduleAssetIds.includes(asset.id)}
      />
    )
  }

  const renderChassisData = (columnValue: string, asset: Asset) => {
    return columnValue === "chassi" && (
      <div className="chassi-info truncate">
        <button
          type="button"
          onClick={() =>
            handleAssetManualsSidebar(asset.chassis)
          }
        >
          <span className="chassi-info">{asset.chassis}</span>
        </button>
      </div>
    )
  }

  const renderOdometerData = (columnValue: string, asset: Asset) => {
    return columnValue === "odometro" && (
      <div className="text-center">
        {asset.odometer ? (
          <div className="truncate">
            {asset.odometer.toLocaleString("pt-BR") + " km"}
            <SimpleTooltip content={`Atualizado em ${asset?.lastOdometerUpdate?.toLocaleDateString("pt-BR")}`}>
              <div className="text-size-11 margin-top-5 text-color-highlight truncate">
                {asset?.lastOdometerUpdate ? `Atualizado em ${asset?.lastOdometerUpdate?.toLocaleDateString("pt-BR")}` : ""}
              </div>
            </SimpleTooltip>
          </div>
        ) : getUptimeAsset(asset, props.uptimeAssets)
          ?.odometer ? (
          <div className="truncate">
            {getUptimeAsset(
              asset,
              props.uptimeAssets
            )?.odometer?.toLocaleString("pt-BR") + " km"}
            {asset.chassis && <span className="margin-left-10">
              <EditOrdometerHourmeterDialog
                type="odometer"
                asset={asset}
                onClose={() =>
                  setStateUpdatedAt(new Date().getTime())
                }
              />
            </span>}
            {getUptimeAsset(asset, props.uptimeAssets)
              ?.lastOdometerUpdate ? (
              <SimpleTooltip content={`Atualizado em ${getUptimeAsset(asset, props.uptimeAssets)?.lastOdometerUpdate?.toLocaleDateString("pt-BR")}`}>
                <div className="text-size-11 margin-top-5 text-color-highlight truncate">
                  Atualizado em {getUptimeAsset(asset, props.uptimeAssets)?.lastOdometerUpdate?.toLocaleDateString("pt-BR")}
                </div>
              </SimpleTooltip>
            ) : null}
          </div>
        ) : (
          asset.chassis && <EditOrdometerHourmeterDialog
            type="odometer"
            asset={asset}
            onClose={() =>
              setStateUpdatedAt(new Date().getTime())
            }
          />
        )}
      </div>
    )
  }

  const renderHourmeterData = (columnValue: string, asset: Asset) => {
    return columnValue === "horimetro" && (
      <div className="text-center">
        {asset.hourmeter ? (
          <div className="truncate">
            {asset.hourmeter.toLocaleString("pt-BR") + " h"}
            <SimpleTooltip content={`Atualizado em ${asset?.lastHourmeterUpdate?.toLocaleDateString("pt-BR")}`}>
              <div className="text-size-11 margin-top-5 text-color-highlight truncate">
                {asset?.lastHourmeterUpdate ? `Atualizado em ${asset?.lastHourmeterUpdate?.toLocaleDateString("pt-BR")}` : ""}
              </div>
            </SimpleTooltip>
          </div>
        ) : getUptimeAsset(asset, props.uptimeAssets)
          ?.hourmeter ? (
          <div className="truncate">
            {getUptimeAsset(
              asset,
              props.uptimeAssets
            )?.hourmeter?.toLocaleString("pt-BR") + " h"}
            {asset.chassis && <span className="margin-left-10">
              <EditOrdometerHourmeterDialog
                type="hourmeter"
                asset={asset}
                onClose={() =>
                  setStateUpdatedAt(new Date().getTime())
                }
              />
            </span>}
            {getUptimeAsset(asset, props.uptimeAssets)
              ?.lastHourmeterUpdate ? (
              <SimpleTooltip content={`Atualizado em ${getUptimeAsset(asset, props.uptimeAssets)?.lastHourmeterUpdate?.toLocaleDateString("pt-BR")}`}>
                <div className="text-size-11 margin-top-5 text-color-highlight truncate">
                  Atualizado em {getUptimeAsset(asset, props.uptimeAssets)?.lastHourmeterUpdate?.toLocaleDateString("pt-BR")}
                </div>
              </SimpleTooltip>
            ) : null}
          </div>
        ) : (
          asset.chassis && <EditOrdometerHourmeterDialog
            type="hourmeter"
            asset={asset}
            onClose={() =>
              setStateUpdatedAt(new Date().getTime())
            }
          />
        )}
      </div>
    )
  }

  return (
    <div id="TableCommonDemo">
      <TableToolbar>
        <div className="table-toolbar-container">
          <div className="table-toolbar-group-right">
            <div className="table-toolbar-column table-toolbar-column-spacer">
              <button
                type="button"
                className="btn bg-highlight-darker padding-7"
                onClick={() =>
                  navigate(`/control-tower/appointments/appointment`)
                }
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

      <div className="tables-row">
        <div className="tables-row__fixed">
          <table className="table table-layout-fixed table-bordered">
            <colgroup>
              {fixedColumns.map((column) =>
                renderTableCaption(column.value, column.details)
              )}
            </colgroup>
            <thead>
              <tr>
                {fixedColumns.map((column) =>
                  renderTableHead(
                    column.value,
                    column.label,
                    "veiculo",
                    () => { }
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {props.assets.map((asset: Asset, assetIndex: number) => (
                <tr key={assetIndex}>
                  {fixedColumns.map((column, colIndex) => (
                    <td
                      key={`${column.value}-${assetIndex}-${colIndex}`}
                      data-field={column.label}
                      style={
                        column.value !== "veiculo"
                          ? { whiteSpace: "nowrap" }
                          : {}
                      }
                    >
                      {renderSchedulingData(column.value, asset)}

                      {column.value === "veiculo" && (
                        <div className="warning-vehicle">
                          <span className="vehicle-name" title={asset.name}>
                            {asset.name ?? asset.model}
                          </span>
                          {hasAlert(asset.id) ? (
                            <button
                              type="button"
                              className="btn btn-secondary btn-action text-size-h6"
                              onClick={() => handleAlertSidebar(asset.id)}
                            >
                              <span
                                className="rioglyph rioglyph-warning-sign"
                                aria-hidden="true"
                              ></span>
                            </button>
                          ) : null}
                        </div>
                      )}

                      {renderChassisData(column.value, asset)}
                      {renderOdometerData(column.value, asset)}
                      {renderHourmeterData(column.value, asset)}

                      {column.value === "licensePlate" && (
                        asset.licensePlate ? (
                          <SimpleTooltip content={asset.licensePlate} placement="top">
                            <div className="truncate">{asset.licensePlate}</div>
                          </SimpleTooltip>
                        ) : (
                          <div className="animate-pulse">
                            <div className="w-3/4 h-4 bg-gray-300 rounded" />
                          </div>
                        )
                      )}

                      {column.value === "accountName" && (
                        asset.accountName ? (
                          <SimpleTooltip content={asset.accountName} placement="top">
                            <div className="truncate">{asset.accountName}</div>
                          </SimpleTooltip>
                        ) : (
                          <div className="animate-pulse">
                            <div className="w-3/4 h-4 bg-gray-300 rounded" />
                          </div>
                        )
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div
          className={`scrollabe-table ${scrolledClass ? "scrolled-ativo" : ""}`}
          ref={scrollableTableRef}
          data-scrolled={scrolledClass}
        >
          <table
            className="table table-layout-fixed table-column-overflow-hidden table-bordered table-head-filled"
            style={{ minWidth: "1650px" }}
          >
            <colgroup>
              {scrollableColumns.map((column) =>
                renderTableCaption(column.value, column.details)
              )}
            </colgroup>
            <thead>
              <tr>
                {scrollableColumns.map((column) =>
                  renderTableHead(
                    column.value,
                    column.label,
                    "veiculo",
                    () => { }
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {props.assets.map((asset: Asset, assetIndex: number) => (
                <tr key={assetIndex}>
                  {scrollableColumns.map((column) => (
                    <td key={column.value}>
                      {renderChassisData(column.value, asset)}
                      {renderOdometerData(column.value, asset)}
                      {renderHourmeterData(column.value, asset)}

                      {column.value === "acoes" ? (
                        hasCampaign(asset) ? (
                          <div
                            className="acoes-oficina cursor-pointer"
                            onClick={() => handleCampaignsSidebar(asset)}
                          >
                            <span className="rioglyph rioglyph-calendar-today" />
                            {(asset?.campaigns?.number ?? 0) > 0 && (
                              <span className="alert-info">
                                {asset?.campaigns?.number}
                              </span>
                            )}
                          </div>
                        ) : (
                          <div className="acoes-oficina cursor-pointer">
                            <span className="rioglyph rioglyph-calendar-today" />
                          </div>
                        )
                      ) : null}

                      {column.value === "revisoes" && (
                        asset.schedulings?.previous ? (
                          <div className="revisoes-periodicas">
                            <button
                              type="button"
                              className="btn btn-primary btn-action text-size-22"
                              onClick={() => handlePeriodicReviewSidebar(asset)}
                            >
                              <span
                                className="rioglyph rioglyph-book"
                                aria-hidden="true"
                              ></span>
                            </button>
                          </div>
                        ) : (
                          <div className="animate-pulse">
                            <div className="w-3/4 h-4 bg-gray-300 rounded" />
                          </div>
                        )
                      )}

                      {column.value === "score" && (
                        <div className="text-center text-color-light">-</div>
                      )}

                      {column.value === "grupoManutencao" && (
                        <div className="text-center">{asset.groupName}</div>
                      )}

                      {column.value === "status" && (
                        <div className="truncate">
                          <span
                            className={
                              ["Online", "Conectado"].includes(
                                props.assetsConnectionStatus.find(
                                  (el) => el.assetId === asset.id
                                )?.connection ?? ""
                              )
                                ? "rioglyph rioglyph-wifi text-color-status-available padding-right-5"
                                : ["Offline", "Desconectado"].includes(
                                  props.assetsConnectionStatus.find(
                                    (el) => el.assetId === asset.id
                                  )?.connection ?? ""
                                )
                                  ? "rioglyph rioglyph-wifi-off padding-right-5"
                                  : undefined
                            }
                          ></span>
                          {["Online", "Conectado"].includes(
                            props.assetsConnectionStatus.find(
                              (el) => el.assetId === asset.id
                            )?.connection ?? ""
                          )
                            ? "Conectado"
                            : "Não conectado"}
                        </div>
                      )}

                      {column.value === "rio" && (
                        <div
                          className="rio text-center"
                          style={{ whiteSpace: "nowrap" }}
                        >
                          {(
                            props.assetsPlans.find(
                              (el) => el.assetId === asset.id
                            )?.plan ?? []
                          ).length > 0 ? (
                            <span className="text-color-gray">
                              {(
                                props.assetsPlans.find(
                                  (el) => el.assetId === asset.id
                                )?.plan ?? []
                              )
                                .map((plan) => plan.name)
                                .join(", ")}
                            </span>
                          ) : (
                            <button
                              type="button"
                              className="btn btn-primary"
                              disabled
                            // onClick={() => navigate("https://latam-marketplace.rio.cloud/customerCenter/services")}
                            >
                              <span
                                className="rioglyph rioglyph-shopping-cart"
                                aria-hidden="true"
                              ></span>
                            </button>
                          )}
                        </div>
                      )}

                      {column.value === "statusGarantia" && (
                        <div className="status-garantia display-grid place-items-center">
                          <span
                            className={
                              asset.warrantyStatus === "Em Garantia"
                                ? "text-color-garantia"
                                : "text-color-expirada"
                            }
                          >
                            {asset.warrantyStatus}
                          </span>
                        </div>
                      )}

                      {column.value === "volksTotal" && (
                        <div className="volks-total text-center">
                          {asset.volksTotalPlan !== "" ? (
                            <span className="text-color-gray">
                              {asset.volksTotalPlan}
                            </span>
                          ) : (
                            <button
                              type="button"
                              className="btn btn-primary"
                              disabled
                            >
                              <span
                                className="rioglyph rioglyph-shopping-cart"
                                aria-hidden="true"
                              ></span>
                            </button>
                          )}
                        </div>
                      )}

                      {column.value === "ultimaRevisao" && (
                        <div className="ultima-revisao">
                          {asset.schedulings?.previous?.[asset.schedulings?.previous?.length - 1] && (
                            <div
                              className="display-flex flex-column"
                              key={assetIndex}
                            >
                              <span className="flex items-center justify-between">
                                {asset.schedulings?.previous?.[asset.schedulings?.previous?.length - 1]?.checkup?.name}
                                <span
                                  className={
                                    asset.schedulings?.previous?.[asset.schedulings?.previous?.length - 1]?.date
                                      ? "rioglyph-ok-circle text-color-status-available"
                                      : ""
                                  }
                                ></span>
                              </span>
                              <span
                                className={
                                  `truncate ${asset.schedulings?.previous?.[asset.schedulings?.previous?.length - 1]?.date
                                    ? "text-color-info"
                                    : "text-color-secondary"
                                  }`
                                }
                              >
                                {!asset.schedulings?.previous?.[asset.schedulings?.previous?.length - 1]?.date
                                  ? ""
                                  : `Realizada em ${asset.schedulings?.previous?.[asset.schedulings?.previous?.length - 1]?.date.toLocaleDateString(
                                    "pt-BR"
                                  )}`}
                              </span>
                            </div>
                          )}
                        </div>
                      )}

                      {column.value === "proximaRevisao" && (
                        <div className="proxima-revisao">
                          <NextScheduling
                            asset={asset}
                            hasMetrics={assetHasMetrics(
                              asset,
                              props.uptimeAssets
                            )}
                          />
                        </div>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {alertSidebar && (
        <VehicleAlerts
          alerts={assetAlerts}
          closeSidebar={handleCloseAlertSidebar}
        />
      )}

      <ManualDialog
        show={assetManualsDialog}
        chassis={assetManualsChassis}
        close={handleCloseAssetManualsSidebar}
        manuals={assetManuals}
        loading={assetManualsLoading}
      />

      {campaignSidebar && (
        <Inspections
          inspectionsData={{ list: campaigns?.list }}
          closeSidebar={handleCloseCampaignSidebar}
          assetId={campaignsAssetId!}
          userRole="dealership"
        />
      )}
      {periodicReviewSidebar && (
        <PeriodicReviews
          dialog={periodicReviewSidebar}
          asset={assetPeriodicReviews}
          closeSidebar={handleClosePeriodicReviewSidebar}
          scheduleIds={[
            ...(assetPeriodicReviews?.schedulings?.next?.map((review) => review.id) ?? []),
            ...(assetPeriodicReviews?.schedulings?.previous?.map((review) => review.id) ?? []),
          ]}
          userRole="TOWER"
        />
      )}
    </div>
  );
};

export default MaintenanceTable;
