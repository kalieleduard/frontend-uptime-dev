import { ChannelRepository, MessageContentType, MessageRepository, UserRepository } from "@amityco/ts-sdk";

export interface IChannel {
    id: string;
    displayName: string;
    lastActivity: Date;
    hasUnreadMessage: boolean;
    members: IMember[];
    profileImage?: string;
}

export interface IMember {
    userId: string;
    displayName: string;
    profileImage?: string;
}

export const getAmityToken = (): string | null => {
    try {
        const storedToken = sessionStorage.getItem('amity_access_token');
        if (storedToken) {
            return storedToken;
        }
        
        return null;
    } catch (error) {
        console.error('Error getting Amity token:', error);
        return null;
    }
};

export const createChannel = async (members: IMember[], ownerId: string): Promise<IChannel> => {
    const createdChannel = await ChannelRepository.createChannel(
        {
            displayName: `${ownerId}-len-${members.length + 1}`,
            type: 'community',
            userIds: [...members.map((member) => member.userId), ownerId],
            metadata: {
                deletedUsers: [],
                group: false,
                users: [...members.map((member) => member.userId), ownerId],
            },
            tags: ["tag"],
        }
    );

    return {
        id: createdChannel.data._id,
        displayName: members.map((member) => member.displayName).join(', '),
        lastActivity: new Date(createdChannel.data.lastActivity ?? ''),
        hasUnreadMessage: false,
        members,
    };
}

export const listUserChannels = (
    userId: string,
    setChannels: (channels: IChannel[]) => void,
    finishFetch: () => void,
): void => {
    let channels: IChannel[] = [];

    ChannelRepository.getChannels(
        { membership: 'member', limit: 100 },
        (channelRes) => {
            if (channelRes.error || !channelRes.data.length) return finishFetch();
            for (const channel of channelRes.data.filter((channel: any) => channel.type === 'community' && channel.metadata.users?.length)) {
                ChannelRepository.Membership.getMembers(
                    { channelId: channel._id },
                    (memberRes) => {
                        if (memberRes.error || !memberRes.data.length) return finishFetch();
                        channels.push({
                            id: channel._id,
                            lastActivity: new Date(channel.lastActivity!),
                            displayName: memberRes.data
                                .filter((member: any) => member.userId !== userId)
                                .map((member: any) => member.user.metadata.givenName + ' ' + member.user.metadata.familyName)
                                .join(', '),
                            hasUnreadMessage: channel.subChannelsUnreadCount > 0,
                            members: memberRes.data.map((member: any) => ({
                                userId: member.userId,
                                displayName: member.user.metadata.givenName + ' ' + member.user.metadata.familyName,
                                profileImage: member.user.metadata.imageProfile?.fileUrl,
                            })),
                            profileImage: memberRes.data?.find((member: any) => member.userId !== userId)?.user?.metadata?.imageProfile?.fileUrl,
                        });
                        setChannels(channels);
                        finishFetch();
                    }
                );
            }
        }
    );
}

export const getMembers = (setMembers: (members: IMember[]) => void): void => {
    let members: IMember[] = [];

    UserRepository.getUsers(
        { limit: 100 },
        (userRes) => {
            if (userRes.error) return;
            members = userRes.data
                .filter((user: any) => user.metadata.givenName)
                .map((user: any) => ({
                    userId: user.userId,
                    displayName: user.metadata.givenName + ' ' + user.metadata.familyName,
                    profileImage: user.metadata.imageProfile?.fileUrl,
                }));
            setMembers(members);
        }
    );
}

export const createTextMessage = async (newMessage: string, channelId: string, userIds?: string[]) => {
    const textMessage = {
        subChannelId: channelId,
        dataType: MessageContentType.TEXT,
        data: {
            text: newMessage,
        },
        userIds: userIds?.length ? userIds : undefined,
    };

    const { data: message } = await MessageRepository.createMessage(textMessage);

    return message;
}

export const markAllMessageAsRead = async (channelId: string) => {
    await ChannelRepository.markAsRead(channelId);
}

export const updateUserName = async (userId: string, givenName?: string, familyName?: string, accountId?: string) => {
  try {
    UserRepository.getUser(userId, async response => {
        const user = response.data;
        const metadata = user?.metadata || {};
        if(metadata.givenName === givenName && metadata.familyName === familyName && metadata.rioId === accountId) return;
        if(!givenName || !familyName || !accountId || userId === 'ec6e5df5-b523-4428-bacd-48d04b90a234') return;
        await UserRepository.updateUser(
            userId, 
            {  
                metadata: { 
                    ...metadata, 
                    givenName, 
                    familyName, 
                    rioId: accountId, 
                    accountId, 
                    displayName: '',
                } 
            }
        );
    });
  } catch (error) {
    console.error('Erro ao atualizar metadata:', error);
  }
};