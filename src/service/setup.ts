import { QueryClient } from "@tanstack/react-query";
import axios from "axios";

export const queryClient = new QueryClient();
export const apiClient = axios.create({
  baseURL: "http://api.giphy.com/",
  params: { api_key: "nacpKLJNy0HmqpImgzmGNgxFylard87W" },
});
