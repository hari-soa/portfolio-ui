import { callOperation } from "./api";

export const createProject = async (projectData) => {
  const data = await callOperation("createProject", { body: projectData });
  return data.project;
};

export const updateProject = async (projectId, projectData) => {
  const data = await callOperation("updateProject", {
    pathParams: { id: projectId },
    body: projectData,
  });
  return data.project;
};

export const deleteProject = async (projectId) => {
  await callOperation("deleteProject", { pathParams: { id: projectId } });
};
