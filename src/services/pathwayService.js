import { callOperation } from "./api";

export const createPathway = async (pathwayData) => {
  const data = await callOperation("createPathway", { body: pathwayData });
  return data.pathway;
};

export const updatePathway = async (pathwayId, pathwayData) => {
  const data = await callOperation("updatePathway", {
    pathParams: { id: pathwayId },
    body: pathwayData,
  });
  return data.pathway;
};

export const deletePathway = async (pathwayId) => {
  await callOperation("deletePathway", { pathParams: { id: pathwayId } });
};
