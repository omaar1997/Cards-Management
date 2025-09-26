export const API_BASE = "https://kbybdtacoqvgcijrkzkv.supabase.co/rest/v1";
export const ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtieWJkdGFjb3F2Z2NpanJremt2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYwMzUwNjAsImV4cCI6MjA3MTYxMTA2MH0.SAF_9jupuaVLHq0l7Zbew7t6avUdg_UkdVGqLZmHTQE";

export const defaultHeaders = {
  Authorization: `Bearer ${ANON_KEY}`,
  apikey: ANON_KEY,
  "Content-Type": "application/json",
  Prefer: "return=representation",
};
