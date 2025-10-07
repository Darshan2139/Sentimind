import { DashboardLayout } from "@/components/dashboard/Layout";
import { useEffect, useState } from "react";
import { api } from "@/api/client";

interface Member {
  id: string;
  name: string;
  email: string;
  role: string;
  companyId: string;
}

export default function AccountPage() {
  const [list, setList] = useState<Member[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [credentials, setCredentials] = useState<{
    email: string;
    password: string;
  } | null>(null);

  const load = async () => {
    try {
      const res = await api.team.list();
      setList(res.items as any);
    } catch (e) {
      setList([]);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const addMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;
    const res = (await api.team.create({ name, email })) as any;
    setCredentials(res.credentials);
    setName("");
    setEmail("");
    load();
  };

  const resetPassword = async (id: string) => {
    const res = (await api.team.update(id, { resetPassword: true })) as any;
    if (res?.tempPassword)
      setCredentials({
        email: list.find((m) => m.id === id)?.email || "",
        password: res.tempPassword,
      });
  };

  const remove = async (id: string) => {
    await api.team.remove(id);
    load();
  };

  return (
    <DashboardLayout>
      <div className="grid gap-6">
        <div className="flex items-center justify-between">
          <a
            href="/dashboard"
            className="inline-block px-3 py-2 rounded-md border hover:bg-muted/60"
          >
            Go to Dashboard
          </a>
        </div>
        <div className="rounded-xl border border-border bg-card/60 backdrop-blur p-6 mt-2">
          <h1 className="text-xl font-semibold">Team Members</h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Team members are assigned by the company. Create login IDs below.
          </p>

          <form onSubmit={addMember} className="mt-4 grid sm:grid-cols-3 gap-3">
            <input
              placeholder="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-10 rounded-md border border-border bg-white/60 px-3"
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-10 rounded-md border border-border bg-white/60 px-3"
            />
            <button className="h-10 rounded-md bg-primary text-primary-foreground hover:opacity-90">
              Add member
            </button>
          </form>

          {credentials && (
            <div className="mt-4 p-3 rounded-md border bg-emerald-500/10 border-emerald-500/30">
              <div className="text-sm">Credentials generated</div>
              <div className="text-sm">
                Email: <b>{credentials.email}</b> — Temporary password:{" "}
                <b>{credentials.password}</b>
              </div>
              <div className="text-xs text-muted-foreground">
                Share securely with the member. They can change it after login.
              </div>
            </div>
          )}

          <div className="mt-6 overflow-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-muted-foreground">
                <tr>
                  <th className="py-2">Name</th>
                  <th className="py-2">Email</th>
                  <th className="py-2">Role</th>
                  <th className="py-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {list.map((m) => (
                  <tr key={m.id} className="hover:bg-muted/50">
                    <td className="py-2">{m.name}</td>
                    <td className="py-2">{m.email}</td>
                    <td className="py-2">{m.role}</td>
                    <td className="py-2 text-right space-x-2">
                      <button
                        onClick={() => resetPassword(m.id)}
                        className="px-2 py-1 rounded border hover:bg-muted/60"
                      >
                        Reset password
                      </button>
                      <button
                        onClick={() => remove(m.id)}
                        className="px-2 py-1 rounded border border-rose-300 text-rose-600 hover:bg-rose-50"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
