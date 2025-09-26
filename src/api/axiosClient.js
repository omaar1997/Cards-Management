import axios from "axios";
import { API_BASE, defaultHeaders } from "./config";

const client = axios.create({
  baseURL: API_BASE,
  headers: defaultHeaders,
  timeout: 15000,
});

export default client;
