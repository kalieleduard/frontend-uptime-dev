import { useEffect, useState } from "react";
import { Client, API_REGIONS } from '@amityco/ts-sdk';
import { useSelector } from "react-redux";
import { getUserProfile } from "../../configuration/login/loginSlice";

import Messages from "./components/Messages";
import Chat from "./components/Chat";
import NewChat from "./components/NewChat";
import Appointments from "./components/Appointments";

import "./styles.scss";
import { IChannel, listUserChannels } from "../../services/amityService";

interface IChatMessagesProps {
  onClose: () => void;
}

const ChatMessages = ({ onClose }: IChatMessagesProps) => {
  const [amityClient, setAmityClient] = useState<Amity.Client | null>(null);
  const [amityChannels, setAmityChannels] = useState<IChannel[]>([]);

  const userProfile = useSelector(getUserProfile);
  
  const sessionHandler: Amity.SessionHandler = {
    sessionWillRenewAccessToken(renewal: Amity.AccessTokenRenewal) {
      renewal.renew();
    },
  };

  useEffect(() => {
    const init = async () => {
      const userId = `uptime_${userProfile?.sub?.split(':')[1]}`;

      Client.login(
        { userId, displayName: userProfile?.name },
        sessionHandler,
      );

      const channels = await listUserChannels(userId);
      setAmityChannels(channels);
    }
    
    if(!amityClient) setAmityClient(Client.createClient('API_KEY', API_REGIONS));
    
    init();
  }, []);

  const [currentView, setCurrentView] = useState<"list" | "chat" | "newChat" | "appointments">("list");
  const [, setCurrentChat] = useState<string | null>(null);

  const handleOpenMessages = (chatName: string) => [setCurrentChat(chatName), setCurrentView("chat")];

  const handleBackToList = () => [setCurrentChat(null), setCurrentView("list")];

  const handleNewChat = () => setCurrentView("newChat");

  const handleOpenScheduling = () => setCurrentView("appointments");

  return (
    <div>
      <div className="bg-chat-sidebar" onClick={onClose} />
      <div className="chat-sidebar">
        {currentView === "list" && <Messages channels={amityChannels} handleNewChat={handleNewChat} handleOpenScheduling={handleOpenScheduling} handleOpenMessages={handleOpenMessages} />}

        {currentView === 'chat' && <Chat handleBackToList={handleBackToList} />}

        {currentView === "newChat" && <NewChat handleBackToList={handleBackToList} />}

        {currentView === "appointments" && <Appointments handleBackToList={handleBackToList} />}
      </div>
    </div>
  );
};

export default ChatMessages;
