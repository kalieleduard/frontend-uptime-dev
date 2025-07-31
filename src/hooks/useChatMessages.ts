import { useEffect, useState } from "react";
import { API_REGIONS, Client } from '@amityco/ts-sdk';
import { createTextMessage, IChannel, listUserChannels } from "../services/amityService";
import { fetchRoutingUserProfileId, fetchUserId } from "../api/fetchUser";
import { useSelector } from "react-redux";
import { getUserProfile } from "../configuration/login/loginSlice";

export type ChatView = "list" | "chat" | "newChat" | "appointments" | "chameVolks";

function useChatMessages() {
  const [loadingChats, setLoadingChats] = useState<boolean>(false);
  const [amityChannels, setAmityChannels] = useState<IChannel[]>([]);
  const [channel, setChannel] = useState<IChannel | null>(null);
  const [showSidebar, setShowSidebar] = useState<boolean>(false);
  const [currentView, setCurrentView] = useState<ChatView>("list");
  const [userId, setUserId] = useState<string | undefined>();
  const userProfile = useSelector(getUserProfile);

  const sessionHandler: Amity.SessionHandler = {
    sessionWillRenewAccessToken(renewal: Amity.AccessTokenRenewal) {
      renewal.renew();
    },
  };

  useEffect(() => {
    const init = async () => {
      try {
        Client.getActiveClient()
      } catch (error) {
        Client.createClient(import.meta.env.VITE_AMITY_API_KEY, API_REGIONS.US);
      }

      setLoadingChats(true);

      const userId = await fetchUserId(userProfile);

      let profileId = await fetchRoutingUserProfileId();
      if (!profileId) {
        profileId = userId;
      }

      if (!profileId) {
        console.error('Failed to fetch user profile ID');
        setLoadingChats(false);
        return;
      }

      setUserId(profileId);

      try {
        const session = await Client.login(
          { userId: profileId, displayName: profileId },
          sessionHandler,
        );

        const token = Client.getActiveClient().token?.accessToken;

        if (token) {
          sessionStorage.setItem('amity_access_token', token);
        }

        // const userData =
        //   profileId === 'ec6e5df5-b523-4428-bacd-48d04b90a234' || !userId ?
        //     { name: 'John Doe', firstName: 'John', lastName: 'Doe', email: 'john.doe@test.com' } : // Mock user
        //     await fetchUser(userId);

        // await updateUserName(profileId, userData?.firstName, userData?.lastName, userData?.accountId);

        listUserChannels(
          profileId,
          (channels) => setAmityChannels(
            channels
              .filter((channel) => channel.displayName)
              .filter((channel, index, self) => index === self.findIndex((c) => c.id === channel.id))
          ),
          () => setLoadingChats(false),
        );
      } catch (error) {
        console.error(error);
        setLoadingChats(false);
      }
    }

    init();
  }, []);

  const handleOpenMessages = (channel: IChannel) => {
    setChannel(channel);
    setCurrentView("chat");
  };

  const handleBackToList = () => {
    setChannel(null);
    setCurrentView("list");
  };

  const handleNewChat = () => setCurrentView("newChat");

  const handleOpenScheduling = () => setCurrentView("appointments");

  const handleOpenChameVolks = () => setCurrentView("chameVolks");

  const toggleSidebar = () => setShowSidebar(!showSidebar);

  const sendMessageToChannel = (channelId: string, message: string, userIds?: string[]) => {
    const channel = amityChannels.find((channel) => channel.id === channelId);
    if (channel) {
      createTextMessage(message, channelId, userIds);
    }
  }

  return {
    loadingChats,
    amityChannels,
    channel,
    showSidebar,
    currentView,
    userId,
    handleOpenMessages,
    handleBackToList,
    handleNewChat,
    handleOpenScheduling,
    handleOpenChameVolks,
    toggleSidebar,
    sendMessageToChannel
  };
}

export default useChatMessages; 