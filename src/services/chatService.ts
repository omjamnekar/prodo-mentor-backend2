import { Chat } from "../models/Chat";

const chats: Chat[] = [];

export const addChat = (chat: Chat): void => {
  chats.push(chat);
};

export const getChats = (): Chat[] => {
  return chats;
};
