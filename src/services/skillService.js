import { callOperation } from "./api";

export const createSkillCategory = async (categoryData) => {
  const data = await callOperation("createSkillCategory", {
    body: categoryData,
  });
  return data.skillCategory;
};

export const updateSkillCategory = async (categoryId, categoryData) => {
  const data = await callOperation("updateSkillCategory", {
    pathParams: { id: categoryId },
    body: categoryData,
  });
  return data.skillCategory;
};

export const deleteSkillCategory = async (categoryId) => {
  await callOperation("deleteSkillCategory", {
    pathParams: { id: categoryId },
  });
};

export const createSkill = async (categoryId, skillData) => {
  const data = await callOperation("createSkill", {
    pathParams: { id: categoryId },
    body: skillData,
  });
  return data.skill;
};

export const updateSkill = async (skillId, skillData) => {
  const data = await callOperation("updateSkill", {
    pathParams: { id: skillId },
    body: skillData,
  });
  return data.skill;
};

export const deleteSkill = async (skillId) => {
  await callOperation("deleteSkill", { pathParams: { id: skillId } });
};
