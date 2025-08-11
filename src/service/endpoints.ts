import { apiClient } from "./setup";
import type { IGif, IPaginatedResponse } from "./types";

const wait = (time = 5000) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(null);
    }, time);
  });
};

export const getTrendingSearches = async () => {
  const res = await apiClient.get("v1/trending/searches");
  return res.data.data;
};

export const getTrendingGifs = async (params: { offset: number }) => {
  const res = await apiClient.get<IPaginatedResponse<IGif[]>>(
    "v1/gifs/trending",
    { params: { limit: 20, ...params } }
  );
  return res.data;
};

export const getGifsBySearch = async (params: {
  q: string;
  offset: number;
}) => {
  const res = await apiClient.get<IPaginatedResponse<IGif[]>>(
    "v1/gifs/search",
    { params: { limit: 20, ...params } }
  );
  return res.data;
};
