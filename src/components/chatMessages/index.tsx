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
  const [loadingChats, setLoadingChats] = useState<boolean>(false);
  const [amityChannels, setAmityChannels] = useState<IChannel[]>([]);
  const [channel, setChannel] = useState<IChannel | null>(null);

  const userProfile = useSelector(getUserProfile);
  
  const sessionHandler: Amity.SessionHandler = {
    sessionWillRenewAccessToken(renewal: Amity.AccessTokenRenewal) {
      renewal.renew();
    },
  };
  
  useEffect(() => {
    const init = async () => {
      setLoadingChats(true);
      const userId = `uptime_${userProfile?.sub?.split(':')[1]}`;

      await Client.login(
        { userId, displayName: userProfile?.name },
        sessionHandler,
      );

      listUserChannels(
        userId, 
        (channels) => setAmityChannels(
          channels
            .filter((channel) => channel.displayName)
            .filter((channel, index, self) => index === self.findIndex((c) => c.id === channel.id))
        ),
        () => setLoadingChats(false),
      );
    }
    
    init();
  }, []);

  const [currentView, setCurrentView] = useState<"list" | "chat" | "newChat" | "appointments">("list");

  const handleOpenMessages = (channel: IChannel) => [setChannel(channel), setCurrentView("chat")];

  const handleBackToList = () => [setChannel(null), setCurrentView("list")];

  const handleNewChat = () => setCurrentView("newChat");

  const handleOpenScheduling = () => setCurrentView("appointments");

  return (
    <div>
      <div className="bg-chat-sidebar" onClick={onClose} />
      <div className="chat-sidebar">
        {currentView === "list" && <Messages loadingChats={loadingChats} channels={amityChannels} handleNewChat={handleNewChat} handleOpenScheduling={handleOpenScheduling} handleOpenMessages={handleOpenMessages} />}

        {currentView === 'chat' && <Chat channel={channel} handleBackToList={handleBackToList} />}

        {currentView === "newChat" && <NewChat handleBackToList={handleBackToList} userId={`uptime_${userProfile?.sub?.split(':')[1]}`} handleOpenMessages={handleOpenMessages} />}

        {currentView === "appointments" && <Appointments handleBackToList={handleBackToList} />}
      </div>
    </div>
  );
};

export default ChatMessages;
