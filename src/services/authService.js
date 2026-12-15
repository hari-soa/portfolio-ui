import { callOperation, setAuthToken } from "./api";

export const loginOwner = async (email, password) => {
  const result = await callOperation("login", { body: { email, password } });
  setAuthToken(result.token);
  return result.owner;
};

export const getAuthenticatedOwner = async () => {
  const data = await callOperation("getAuthenticatedOwner");
  return data.owner;
};

export const updateOwnerCredentials = async (credentials) => {
  const result = await callOperation("updateOwnerCredentials", {
    body: credentials,
  });
  setAuthToken(result.token);
  return result.owner;
};

export const logoutOwner = () => {
  setAuthToken(null);
};
