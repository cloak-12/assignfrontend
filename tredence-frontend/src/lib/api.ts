// src/lib/api.ts
import axios from "axios";
const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "") ??
  "http://127.0.0.1:8000";

const client = axios.create({
  baseURL: API_BASE,
  // optional: timeout, headers etc.
  timeout: 10000,
});

export interface CreateOrgPayload {
  organization_name: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface UpdateOrgPayload {
  current_organization_name: string;
  new_organization_name?: string;
  new_email?: string;
  new_password?: string;
}

// CREATE ORG
export async function createOrganization(payload: CreateOrgPayload) {
  const res = await axios.post(`${API_BASE}/org/create`, payload);
  return res.data;
}

// ADMIN LOGIN
export async function adminLogin(payload: LoginPayload) {
  const res = await axios.post(`${API_BASE}/admin/login`, payload);
  return res.data;
}

// GET ORG
export async function getOrganization(name: string) {
  const res = await axios.get(`${API_BASE}/org/get`, {
    params: { organization_name: name },
  });
  return res.data;
}

// UPDATE ORG
export async function updateOrganization(
  token: string,
  payload: UpdateOrgPayload
) {
  const res = await axios.put(`${API_BASE}/org/update`, payload, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
}

// DELETE ORG
export async function deleteOrganization(token: string, name: string) {
  const res = await axios.delete(`${API_BASE}/org/delete`, {
    headers: { Authorization: `Bearer ${token}` },
    params: { organization_name: name },
  });
  return res.data;
}
