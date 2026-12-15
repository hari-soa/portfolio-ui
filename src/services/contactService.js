import { callOperation } from "./api";

export const createContactMessage = async (messageData) => {
  const data = await callOperation("createContactMessage", {
    body: messageData,
  });
  return data.contactMessage;
};

export const getContactMessages = async () => {
  const data = await callOperation("listContactMessages");
  return data.messages;
};

export const deleteContactMessage = async (messageId) => {
  await callOperation("deleteContactMessage", {
    pathParams: { id: messageId },
  });
};
