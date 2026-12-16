import { callOperation } from "./api";

export const getPortfolio = async () => {
  const data = await callOperation("getPortfolio");
  return data.portfolio;
};

export const updateProfile = async (profileData) => {
  const data = await callOperation("updateProfile", { body: profileData });
  return data.profile;
};
