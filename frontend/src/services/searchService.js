import API from "./api";

export const searchPapers = async (query) => {
  const response = await API.get(
    `/search/papers?query=${encodeURIComponent(query)}`
  );

  return response.data;
};