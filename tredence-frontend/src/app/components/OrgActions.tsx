// src/app/components/OrgActions.tsx
"use client";

import { useState } from "react";
import {
  createOrganization,
  adminLogin,
  getOrganization,
  updateOrganization,
  deleteOrganization,
} from "../../lib/api";

type Tab = "create" | "login" | "get" | "update" | "delete";

export function OrgActions() {
  const [activeTab, setActiveTab] = useState<Tab>("create");
  const [token, setToken] = useState("");
  const [output, setOutput] = useState<string>("");

  // shared fields
  const [orgName, setOrgName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // update fields
  const [newOrgName, setNewOrgName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");

  // delete field
  const [deleteOrgName, setDeleteOrgName] = useState("");

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    try {
      const res = await createOrganization({
        organization_name: orgName,
        email,
        password,
      });
      setOutput(JSON.stringify(res, null, 2));
    } catch (err: any) {
      setOutput(
        JSON.stringify(
          err?.response?.data || { error: "Create request failed" },
          null,
          2
        )
      );
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    try {
      const res = await adminLogin({ email, password });
      setToken(res.access_token);
      setOutput(JSON.stringify(res, null, 2));
    } catch (err: any) {
      setOutput(
        JSON.stringify(
          err?.response?.data || { error: "Login request failed" },
          null,
          2
        )
      );
    }
  }

  async function handleGet(e: React.FormEvent) {
    e.preventDefault();
    try {
      const res = await getOrganization(orgName);
      setOutput(JSON.stringify(res, null, 2));
    } catch (err: any) {
      setOutput(
        JSON.stringify(
          err?.response?.data || { error: "Get request failed" },
          null,
          2
        )
      );
    }
  }

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault();
    if (!token) {
      setOutput("Please login as admin first to get a token.");
      return;
    }
    try {
      const res = await updateOrganization(token, {
        current_organization_name: orgName,
        new_organization_name: newOrgName || undefined,
        new_email: newEmail || undefined,
        new_password: newPassword || undefined,
      });
      setOutput(JSON.stringify(res, null, 2));
    } catch (err: any) {
      setOutput(
        JSON.stringify(
          err?.response?.data || { error: "Update request failed" },
          null,
          2
        )
      );
    }
  }

  async function handleDelete(e: React.FormEvent) {
    e.preventDefault();
    if (!token) {
      setOutput("Please login as admin first to get a token.");
      return;
    }
    try {
      const res = await deleteOrganization(token, deleteOrgName);
      setOutput(JSON.stringify(res, null, 2));
    } catch (err: any) {
      setOutput(
        JSON.stringify(
          err?.response?.data || { error: "Delete request failed" },
          null,
          2
        )
      );
    }
  }

  const tabClasses = (tab: Tab) =>
    `px-3 py-1.5 text-xs rounded-full border ${
      activeTab === tab
        ? "border-sky-400 bg-sky-500/10 text-sky-100"
        : "border-slate-700 text-slate-300 hover:border-slate-500"
    } transition`;

  return (
    <section
      id="actions"
      className="border-t border-slate-800 bg-slate-950 py-10"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 md:flex-row">
        {/* LEFT: forms */}
        <div className="w-full space-y-4 md:w-1/2">
          <div>
            <h2 className="text-lg font-semibold tracking-tight">
              Organization Management Console
            </h2>
            <p className="text-xs text-slate-400">
              Use these forms to interact with the FastAPI backend.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 text-xs">
            <button
              type="button"
              onClick={() => setActiveTab("create")}
              className={tabClasses("create")}
            >
              Create Org
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("login")}
              className={tabClasses("login")}
            >
              Admin Login
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("get")}
              className={tabClasses("get")}
            >
              Get Org
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("update")}
              className={tabClasses("update")}
            >
              Update Org
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("delete")}
              className={tabClasses("delete")}
            >
              Delete Org
            </button>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 text-xs">
            {activeTab === "create" && (
              <form onSubmit={handleCreate} className="space-y-3">
                <p className="text-sm font-semibold text-slate-100">
                  Create Organization
                </p>
                <Input
                  label="Organization Name"
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                />
                <Input
                  label="Admin Email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <Input
                  label="Admin Password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <PrimaryButton>Create</PrimaryButton>
              </form>
            )}

            {activeTab === "login" && (
              <form onSubmit={handleLogin} className="space-y-3">
                <p className="text-sm font-semibold text-slate-100">
                  Admin Login
                </p>
                <Input
                  label="Email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <Input
                  label="Password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <PrimaryButton>Login</PrimaryButton>
                {token && (
                  <p className="text-[11px] text-emerald-400">
                    Token stored in UI state. You can now call update/delete.
                  </p>
                )}
              </form>
            )}

            {activeTab === "get" && (
              <form onSubmit={handleGet} className="space-y-3">
                <p className="text-sm font-semibold text-slate-100">
                  Get Organization
                </p>
                <Input
                  label="Organization Name"
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                />
                <PrimaryButton>Fetch</PrimaryButton>
              </form>
            )}

            {activeTab === "update" && (
              <form onSubmit={handleUpdate} className="space-y-3">
                <p className="text-sm font-semibold text-slate-100">
                  Update Organization
                </p>
                <Input
                  label="Current Organization Name"
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                />
                <Input
                  label="New Organization Name (optional)"
                  value={newOrgName}
                  onChange={(e) => setNewOrgName(e.target.value)}
                />
                <Input
                  label="New Admin Email (optional)"
                  type="email"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                />
                <Input
                  label="New Admin Password (optional)"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
                <PrimaryButton>Update</PrimaryButton>
              </form>
            )}

            {activeTab === "delete" && (
              <form onSubmit={handleDelete} className="space-y-3">
                <p className="text-sm font-semibold text-slate-100">
                  Delete Organization
                </p>
                <Input
                  label="Organization Name"
                  value={deleteOrgName}
                  onChange={(e) => setDeleteOrgName(e.target.value)}
                />
                <PrimaryButton className="bg-red-600 hover:bg-red-500">
                  Delete
                </PrimaryButton>
              </form>
            )}
          </div>
        </div>

        {/* RIGHT: response panel */}
        <div className="w-full md:w-1/2">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-100">API Response</p>
            <p className="text-[11px] text-slate-500">
              Shows raw JSON from FastAPI.
            </p>
          </div>
          <pre className="mt-2 h-[360px] w-full overflow-auto rounded-2xl border border-slate-800 bg-slate-900/80 p-4 text-[11px] text-slate-100">
            {output || "// Perform any action to see the response here."}
          </pre>
        </div>
      </div>
    </section>
  );
}

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

function Input({ label, ...props }: InputProps) {
  return (
    <label className="block space-y-1">
      <span className="text-[11px] text-slate-300">{label}</span>
      <input
        {...props}
        className="w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-slate-100 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
      />
    </label>
  );
}

function PrimaryButton({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="submit"
      className={`inline-flex items-center justify-center rounded-md bg-sky-600 px-4 py-1.5 text-xs font-medium text-white shadow-sm hover:bg-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 focus:ring-offset-slate-950 ${className}`}
    >
      {children}
    </button>
  );
}
