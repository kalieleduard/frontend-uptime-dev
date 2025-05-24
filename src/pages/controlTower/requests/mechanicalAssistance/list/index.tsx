import { useNavigate } from "react-router-dom";
import { isMobile } from "@rio-cloud/rio-uikit/utils/deviceUtils";
import { Button, ClearableInput, Select } from "@rio-cloud/rio-uikit";
import DatePicker from "@rio-cloud/rio-uikit/DatePicker";
import moment from "moment";
import Page from "../../../Page";

import { BigNumbers } from "./components/bigNumbers";
import MechanicalAssistanceCard from "./components/mechanicalAssistanceCard";
import MechanicalAssistanceCardSkeleton from "./components/mechanicalAssistanceCardSkeleton";

import useMechanicalAssistanceList from "../../../../../hooks/useMechanicalAssistanceList";

import "./styles.scss";

const MechanicalAssistanceList = () => {

  const navigate = useNavigate();

  const {
    mechanicalAssistanceList, getMechanicalAssistanceList,
    finishedMechanicalAssistanceList, getFinishedMechanicalAssistanceList,
    sortDirection, setSortDirection, 
    searchByChassis, 
    date, setDate, datePickerKey, clearDateFilter, 
    loading, hasMoreData,
    finishedLoading, finishedHasMoreData,
    finishMechanincalAssistance,
  } = useMechanicalAssistanceList();

  return (
    <div className="assistance">
      <Page>
        <div className="min-h-screen w-full flex justify-center">
          <div className="flex flex-column w-full">
            <BigNumbers />
            <div className="flex flex-column w-full">
              <div className="w-full">
                <h3 className="text-size-h4 insert-title">
                  Minhas Solicitações
                </h3>
              </div>
              <div className={`flex gap-6 margin-top-15 w-full search-filter ${isMobile() ? "flex-wrap" : ""}`}>
                <div className={`form-group search-group ${isMobile() ? "!w-full !mb-0" : ""}`}>
                  <div className="input-group">
                    <span className="input-group-addon">
                      <span
                        className="rioglyph rioglyph-search"
                        aria-hidden="true"
                      />
                    </span>
                    <ClearableInput
                      id="5"
                      placeholder="Busque por chassi"
                      onChange={(value: string) => searchByChassis(value)}
                    />
                  </div>
                </div>

                <div className={`form-group search-group relative ${isMobile() ? "!w-full !mb-0" : ""}`}>
                  <DatePicker
                    key={datePickerKey}
                    id="date-picker"
                    inputProps={{ placeholder: "Escolha a data" }}
                    dateFormat="DD-MM-YYYY"
                    timeFormat={false}
                    locale="pt-br"
                    onChange={value => moment.isMoment(value) ? setDate(value) : setDate(null)}
                    value={date ?? undefined}
                  />

                  {date && (
                    <span
                      className="rioglyph rioglyph-remove-sign absolute right-10 top-10 cursor-pointer text-color-gray"
                      onClick={clearDateFilter}
                    />
                  )}
                </div>

                <div className={`form-group select-group ${isMobile() ? "!w-full !mb-2" : ""}`}>
                  <Select
                    id="sort-type"
                    options={[
                      { id: "asc", label: <span>Crescente</span>, selected: true },
                      { id: "desc", label: <span>Decrescente</span>, selected: false },
                    ]}
                    value={[sortDirection]}
                    onChange={(selected) => setSortDirection(selected?.id ?? 'asc')}
                  />
                </div>
              </div>
            </div>

            <div className={`${isMobile() ? "mt-8" : "ml-auto"}`}>
              <button
                type="button"
                className={`btn bg-highlight-darker padding-7 ${isMobile() ? 'w-full': ''}`}
                onClick={() => navigate(`/control-tower/requests/mechanical-assistance/assistance`)}
              >
                <span className="text-capitalize padding-right-5">
                  Nova ocorrência
                </span>
                <span className="rioglyph rioglyph-plus-sign" aria-hidden="true" />
              </button>
            </div>

            {!loading && mechanicalAssistanceList && mechanicalAssistanceList.length === 0 ?
              <div className="flex justify-center padding-top-10">
                <span className="text-color-gray">
                  Não existem socorro mecanico solicitado.
                </span>
              </div> : null}

            {mechanicalAssistanceList && mechanicalAssistanceList
              .map((mechanicalAssistance) => (
                <MechanicalAssistanceCard mechanicalAssistance={mechanicalAssistance} finishAssistance={(id: string) => finishMechanincalAssistance(id)} />
              ))}

            {loading ? Array.from({ length: 10 }).map((_, index) => <MechanicalAssistanceCardSkeleton id={index.toString()} />) : null}

            {hasMoreData && !loading ?
              <div className="flex justify-center padding-top-20">
                <Button
                  bsStyle={Button.PRIMARY}
                  variant={Button.VARIANT_LINK}
                  iconName='rioglyph-arrow-down'
                  onClick={() => getMechanicalAssistanceList()}
                >
                  Carregar mais
                </Button>
              </div> : null}
            
            <hr className="border-gray-300 mt-[25px]" />
            <div className="w-full mt-[25px] padding-top-30">
              <h3 className="text-size-h4 insert-title">Finalizados</h3>
            </div>
            
            {!finishedLoading && finishedMechanicalAssistanceList && finishedMechanicalAssistanceList.length === 0 ?
              <div className="flex justify-center padding-top-10">
                <span className="text-color-gray">
                  Não existem socorro mecanico solicitado.
                </span>
              </div> : null}

            {finishedMechanicalAssistanceList && finishedMechanicalAssistanceList
              .map((mechanicalAssistance) => (
                <MechanicalAssistanceCard mechanicalAssistance={mechanicalAssistance} finished />
              ))}

            {finishedLoading ? Array.from({ length: 10 }).map((_, index) => <MechanicalAssistanceCardSkeleton id={index.toString()} />) : null}

            {finishedHasMoreData && !finishedLoading ?
              <div className="flex justify-center padding-top-20">
                <Button
                  bsStyle={Button.PRIMARY}
                  variant={Button.VARIANT_LINK}
                  iconName='rioglyph-arrow-down'
                  onClick={() => getFinishedMechanicalAssistanceList()}
                >
                  Carregar mais
                </Button>
              </div> : null}
          </div>
        </div>
      </Page>
    </div>
  );
};

export default MechanicalAssistanceList;
