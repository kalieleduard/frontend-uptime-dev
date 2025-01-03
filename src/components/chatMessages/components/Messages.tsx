import { IChannel } from "../../../services/amityService";
import { timeDifference } from "../../../utils/dateUtils";

interface IMessagesProps {
    handleNewChat: () => void;
    handleOpenScheduling: () => void;
    handleOpenMessages: (name: string) => void;
    channels: IChannel[];
}

const Messages = ({ handleNewChat, handleOpenScheduling, handleOpenMessages, channels }: IMessagesProps) => {
    return (
        <>
            <h3 className="flex justify-between items-center gap-6 chat-sidebar__title">
                Mensagens
                <button
                    type="button"
                    className="btn btn-primary btn-link p-0"
                    onClick={handleNewChat}
                >
                    <span className="rioglyph rioglyph-plus"></span>
                </button>
            </h3>

            <div className="search-field">
                <div className="form-group">
                    <label className="width-100pct">
                        <input
                            className="form-control margin-y-5"
                            type="text"
                            placeholder="Pesquisar"
                        />
                        <button className="btn btn-action padding-0">
                            <span className="rioglyph rioglyph-search text-color-primary"></span>
                        </button>
                    </label>
                </div>
            </div>

            <div className="chats-list">
                <div
                    className="flex items-center justify-between gap-6 travels-scheduling"
                    onClick={handleOpenScheduling}
                >
                    <span className="rioglyph rioglyph-calendar text-color-primary"></span>
                    <div className="flex flex-column travels-scheduling__info">
                        <span className="text-color-black text-size-18 text-medium">
                            Agendamentos
                        </span>
                        <span className="text-color-black text-size-14">
                            1 pendente
                        </span>
                    </div>
                    <span className="rioglyph rioglyph-chevron-right text-color-primary"></span>
                </div>

                {channels.map((channel) => (
                    <div
                        onClick={() => handleOpenMessages("Lays Silva")}
                        className="flex items-center justify-between card-info"
                    >
                        <div className="card-info__photo w-1/6">
                            <img src="assets/images/foto-1.png" alt="" />
                            <span className="card-info__alert"></span>
                        </div>
                        <div className="flex flex-column w-4/6 card-info__name">
                            <span className="text-color-black text-size-18 text-medium">
                                {channel.displayName}
                            </span>
                            <span className="text-color-black text-size-14 text-medium">
                                Consultor(a)
                            </span>
                        </div>
                        <div className="card-info__time w-1/6">
                            <span>{timeDifference(channel.updatedAt)}</span>
                        </div>
                    </div>
                ))}
            </div>
        </>
    )
}

export default Messages;