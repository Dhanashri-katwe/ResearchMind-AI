import API from "./api";

export const searchPapers = async (query) => {
  const response = await API.get(
    `/papers/search?query=${encodeURIComponent(query)}`
  );

  return response.data;
};