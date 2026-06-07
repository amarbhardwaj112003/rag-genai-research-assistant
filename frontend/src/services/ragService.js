
import API from "./api";

export const uploadPDF = async (formData) => {
  const response = await API.post(
    "/rag/upload",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};

export const askQuestion = async (query) => {
  const response = await API.post(
    "/rag/query",
    {
      query,
    }
  );

  return response.data;
};

