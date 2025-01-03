import { IChannel } from "../../../services/amityService";

interface IChatProps {
    handleBackToList: () => void;
    channel?: IChannel | null;
}

const Chat = ({ handleBackToList, channel }: IChatProps) => {
    return (
        <div className="chat-view flex flex-col h-full">
            <div className="chat-header flex justify-between items-center bg-black text-white px-4 py-2">
                <button
                    onClick={handleBackToList}
                    className="text-white focus:outline-none"
                >
                    <span className="rioglyph rioglyph-arrow-left text-color-primary"></span>
                </button>
                <h3 className="text-size-h4 font-bold insert-title">Mensagens</h3>
            </div>

            <div className="chat-body">
                <div className="flex items-center open-call">
                    <span className="rioglyph rioglyph-pencil-square text-color-primary text-size-h4"></span>
                    <span className="text-size-14 text-medium open-call__text">
                        Abertura de chamado para Meteor
                    </span>
                </div>

                <div className="chat-details flex items-center gap-6 px-4 py-3">
                    <img
                        src="assets/images/profile.png"
                        alt="Foto de Usuário"
                        className="w-20 h-20 rounded-full w-1/6"
                    />
                    <div className="flex flex-col w-4/6">
                        {/* <span className="text-size-12 text-color-status-resting">
                            Consultora
                        </span> */}
                        <span className="text-size-18 text-color-black font-medium">
                            {channel?.displayName}
                        </span>
                    </div>
                    {/* <span className="flex justify-end w-1/6">
                        <img src="assets/images/more.svg" alt="" />
                    </span> */}
                </div>

                <div className="chat-messages flex flex-col-reverse gap-4 p-4 overflow-y-auto">
                    {/* <p className="message received mb-4">
                        <span className="block message-text text-white px-3 py-2 max-w-max">
                            Pode fazer?
                            <span className="block text-xs mt-1">14:09</span>
                        </span>
                    </p>
                    <p className="message received mb-4">
                        <span className="block message-text text-white px-3 py-2 max-w-max">
                            Vi que precisa trocar a palheta do limpador de para-brisa,
                            fica R$60 com a mão de obra.
                            <span className="block text-xs mt-1">14:21</span>
                        </span>
                    </p>
                    <p className="message sent mb-4 text-right">
                        <span className="block message-text text-white px-3 py-2 max-w-max ml-auto">
                            Opa, boa tarde
                            <span className="block text-xs mt-1">14:10</span>
                        </span>
                    </p>
                    <p className="message received mb-4">
                        <span className="block message-text text-white px-3 py-2 max-w-max">
                            Oi Henrique!
                            <span className="block text-xs mt-1">14:09</span>
                        </span>
                    </p> */}
                </div>

                <div className="chat-input flex items-center gap-5 p-4 border-t bg-white">
                    <input
                        type="text"
                        className="flex-grow px-4 py-2 border rounded-full text-size-14 focus:outline-none focus:ring-2 focus:ring-teal-600"
                        placeholder="Mensagem"
                    />

                    <button type="button" className="btn btn-action padding-0">
                        <img src="assets/images/button-voice.svg" alt="" />
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Chat;