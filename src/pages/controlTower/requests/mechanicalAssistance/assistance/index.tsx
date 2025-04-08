import { useState } from "react";
import { ClearableInput, Select } from "@rio-cloud/rio-uikit";
import DatePicker from "@rio-cloud/rio-uikit/DatePicker";
import Page from "../../../Page";
import { Loading } from "../../../../../utils/loading";
import "./styles.scss";
import moment from "../../../../../utils/momentConfig";
import OccurrenceCard from "./components/occurrenceCard";
import { BigNumbers } from "./components/bigNumbers";
import { useNavigate } from "react-router-dom";

const Assistance = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [selectedDate, setSelectedDate] = useState<moment.Moment | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [datePickerKey, setDatePickerKey] = useState<number>(0);
  const [sortType, setSortType] = useState<string | undefined>("asc");

  const handleDateChange = (date: moment.Moment | string) => {
    if (moment.isMoment(date)) {
      setSelectedDate(date);
    }
  };

  const clearDateFilter = () => {
    setSelectedDate(null);
    setDatePickerKey((prevKey) => prevKey + 1);
  };

  return (
    <div className="assistance">
      <Page>
        <div className="min-h-screen w-full flex justify-center">
          {loading ? (
            <Loading label="Carregando dados..." />
          ) : (
            <div className="flex flex-column w-full">
              <BigNumbers />
              <div className="flex flex-column w-full">
                <div className="w-full">
                  <h3 className="text-size-h4 insert-title">
                    Minhas Solicitações
                  </h3>
                </div>
                <div className="flex gap-6 margin-top-15 w-full search-filter">
                  <div className="form-group search-group">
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
                        onChange={(value: string) => setSearchTerm(value)}
                      />
                    </div>
                  </div>

                  <div className="form-group search-group relative">
                    <DatePicker
                      key={datePickerKey}
                      id="date-picker"
                      inputProps={{ placeholder: "Escolha a data" }}
                      dateFormat="DD-MM-YYYY"
                      timeFormat={false}
                      locale="pt-br"
                      onChange={handleDateChange}
                      value={selectedDate || undefined}
                    />

                    {selectedDate && (
                      <span
                        className="rioglyph rioglyph-remove-sign absolute right-10 top-10 cursor-pointer text-color-gray"
                        onClick={clearDateFilter}
                      />
                    )}
                  </div>

                  <div className="form-group select-group">
                    <Select
                      id="sort-type"
                      options={[
                        {
                          id: "desc",
                          label: <span>Decrescente</span>,
                          selected: true,
                        },
                        {
                          id: "asc",
                          label: <span>Crescente</span>,
                          selected: false,
                        },
                      ]}
                      onChange={(selected) => setSortType(selected?.id)}
                    />
                  </div>
                </div>
              </div>
              <OccurrenceCard />
              <div className="w-full margin-top-50 padding-top-30">
                <h3 className="text-size-h4 insert-title">Finalizados</h3>
              </div>
              <OccurrenceCard />
            </div>
          )}
          <button
            onClick={() =>
              navigate(
                "/control-tower/requests/mechanical-assistance/assistance/new"
              )
            }
          >
            Nova Solicitação
          </button>
        </div>
      </Page>
    </div>
  );
};

export default Assistance;
