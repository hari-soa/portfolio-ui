import { callOperation } from "./api";

export const createEducation = async (educationData) => {
  const data = await callOperation("createEducation", { body: educationData });
  return data.education;
};

export const updateEducation = async (educationId, educationData) => {
  const data = await callOperation("updateEducation", {
    pathParams: { id: educationId },
    body: educationData,
  });
  return data.education;
};

export const deleteEducation = async (educationId) => {
  await callOperation("deleteEducation", { pathParams: { id: educationId } });
};
