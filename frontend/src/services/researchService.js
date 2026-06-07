import API from "./api";

export const runResearch = async (topic) => {
  const response = await API.post("/nexus/research", {
    topic,
  });

  return response.data;
};