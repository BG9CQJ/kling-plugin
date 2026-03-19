import axios from "axios";
import { config } from "../config";
import { createKlingJwt } from "./auth";

export const http = axios.create({
  baseURL: config.baseUrl,
  timeout: 30000
});

http.interceptors.request.use((req) => {
  const token = createKlingJwt();
  req.headers = req.headers || {};
  req.headers.Authorization = `Bearer ${token}`;
  req.headers["Content-Type"] = "application/json";
  return req;
});