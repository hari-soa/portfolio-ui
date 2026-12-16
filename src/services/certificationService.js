import { callOperation } from "./api";

export const createCertification = async (certificationData) => {
  const data = await callOperation("createCertification", {
    body: certificationData,
  });
  return data.certification;
};

export const updateCertification = async (
  certificationId,
  certificationData,
) => {
  const data = await callOperation("updateCertification", {
    pathParams: { id: certificationId },
    body: certificationData,
  });
  return data.certification;
};

export const deleteCertification = async (certificationId) => {
  await callOperation("deleteCertification", {
    pathParams: { id: certificationId },
  });
};
