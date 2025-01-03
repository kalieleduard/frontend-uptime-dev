import { ChannelRepository, UserRepository } from "@amityco/ts-sdk";

export interface IChannel {
    id: string;
    displayName: string;
    updatedAt: Date;
}

export interface IMember {
    userId: string;
    displayName: string;
}

export const listUserChannels = async (userId: string): Promise<IChannel[]> => {
    let channels: IChannel[] = [];

    ChannelRepository.getChannels(
        { membership: 'member' },
        (channelRes) => {
            if (channelRes.error) return;
            for (const channel of channelRes.data) {
                ChannelRepository.Membership.getMembers(
                    { channelId: channel._id },
                    (memberRes) => {
                        if (memberRes.error) return;
                        channels.push({
                            id: channel._id,
                            updatedAt: new Date(channel.updatedAt!),
                            displayName: memberRes.data
                                .filter((member: any) => member.userId !== userId)
                                .map((member: any) => member.displayName)
                                .join(', '),
                        });
                    }
                );
            }
        }
    );

    return channels;
}

export const getMembers = async (displayName: string): Promise<IMember[]> => {
    let members: IMember[] = [];

    UserRepository.searchUserByDisplayName(
        { displayName },
        (userRes) => {
            if (userRes.error) return;
            members = userRes.data.map((user: any) => ({
                userId: user.userId,
                displayName: user.displayName,
            }));
        }
    );

    return members;
}