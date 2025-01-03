import { useState } from "react";
import { Checkbox } from "@rio-cloud/rio-uikit";
import { getMembers, IMember } from "../../../services/amityService";

interface INewChatProps {
    handleBackToList: () => void;
}

const NewChat = ({ handleBackToList }: INewChatProps) => {
    const [searchTerm, setSearchTerm] = useState<string>('');
    const [users, setUsers] = useState<IMember[]>([]);
    const [selectedUser, setSelectedUser] = useState<IMember | null>(null);
    
    return (
        <div className="chat-view new-chat flex flex-col h-full">
            <div className="chat-header flex justify-between items-center bg-black text-white px-4 py-2">
                <button
                    onClick={handleBackToList}
                    className="text-white focus:outline-none"
                >
                    <span className="rioglyph rioglyph-arrow-left text-color-primary"></span>
                </button>
                <h3 className="text-size-h4 font-bold insert-title">
                    Nova Mensagem
                </h3>
            </div>

            <div className="search-field mt-10">
                <div className="form-group margin-bottom-0">
                    <label className="width-100pct text-color-black text-medium">
                        Convidar pessoas
                        <input
                            className="form-control margin-y-5"
                            type="text"
                            placeholder="Pesquisar"
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <button 
                            className="btn btn-action padding-0"
                            onClick={async () => {
                                const users = await getMembers(searchTerm);
                                setUsers(users);
                            }}
                        >
                            <span className="rioglyph rioglyph-search text-color-primary"></span>
                        </button>
                    </label>
                </div>
            </div>

            <div className="new-chat-body p-4">
                {
                    users.map((user) => (
                        <div className="flex items-center justify-between card-info">
                            <div className="w-1/6 padding-5">
                                <img src="assets/images/profile.png" alt="" className="rounded-full" />
                            </div>
                            <div className="flex flex-column w-4/6 card-info__name">
                                <span className="text-color-black text-size-18">
                                    {user.displayName}
                                </span>
                                <span className="text-color-black text-size-14">Consultor</span>
                            </div>
                            <div className="card-info__time w-1/6 flex justify-end">
                                <Checkbox
                                    checked={selectedUser?.userId === user.userId}
                                    onChange={() => setSelectedUser(user)}
                                />
                            </div>
                        </div>
                    ))
                }
            </div>

            {
                selectedUser && (
                    <div className="new-chat-footer flex justify-center gap-5">
                        <button type="button" className="btn">
                            <span className="text-capitalize text-color-primary">
                                Cancelar
                            </span>
                        </button>
                        <button type="button" className="btn btn-primary">
                            <span className="text-capitalize">Criar conversa</span>
                        </button>
                    </div>
                )
            }
        </div>
    )
}

export default NewChat;