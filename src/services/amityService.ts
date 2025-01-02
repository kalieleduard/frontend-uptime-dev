import { ChannelRepository } from "@amityco/ts-sdk";

export interface IChannel {
    displayName: string;
}

export const listUserChannels = async (userId: string): Promise<IChannel[]> => {
    let channels: IChannel[] = [];
    ChannelRepository.getChannels(
        { membership: 'member' }, 
        (res) => {
            if(!res.error)
                channels = res.data
                    .filter((channel) => channel.displayName)
                    .map<IChannel>((channel) => ({
                        displayName: channel.displayName!,
                    }));
        });
    return channels;
  }