import express, { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { randomUUID } from "crypto";

export type Role = "company" | "member" | "admin";

interface Company {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
}

interface Member {
  id: string;
  companyId: string;
  name: string;
  email: string;
  role: Role; // "member" typically
  passwordHash: string;
  tempPassword?: string; // provided at creation, not stored in real DB
}

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret";

// In-memory stores (replace with MongoDB later)
const companies: Company[] = [];
const members: Member[] = [];

export const authRouter = express.Router();

// Helpers
function signToken(payload: object) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
}

function requireAuth(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ error: "Missing Authorization" });
  const token = header.replace(/^Bearer\s+/i, "");
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    (req as any).user = decoded;
    next();
  } catch (e) {
    return res.status(401).json({ error: "Invalid token" });
  }
}

function requireCompany(req: Request, res: Response, next: NextFunction) {
  const user = (req as any).user as any;
  if (!user || (user.role !== "company" && user.role !== "admin")) {
    return res.status(403).json({ error: "Forbidden" });
  }
  next();
}

// Auth endpoints
authRouter.post("/auth/register-company", async (req, res) => {
  const { companyName, email, password } = req.body || {};
  if (!companyName || !email || !password) return res.status(400).json({ error: "Missing fields" });
  const exists = companies.find((c) => c.email.toLowerCase() === String(email).toLowerCase());
  if (exists) return res.status(409).json({ error: "Company already exists" });
  const passwordHash = await bcrypt.hash(String(password), 10);
  const company: Company = { id: randomUUID(), name: companyName, email, passwordHash };
  companies.push(company);
  const token = signToken({ sub: company.id, role: "company", email });
  res.json({ token, company: { id: company.id, name: company.name, email: company.email }, role: "company" });
});

authRouter.post("/auth/login", async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: "Missing fields" });
  // Check company first
  const c = companies.find((x) => x.email.toLowerCase() === String(email).toLowerCase());
  if (c && (await bcrypt.compare(String(password), c.passwordHash))) {
    const token = signToken({ sub: c.id, role: "company", email });
    return res.json({ token, role: "company", company: { id: c.id, name: c.name, email: c.email } });
  }
  // Check member
  const m = members.find((x) => x.email.toLowerCase() === String(email).toLowerCase());
  if (m && (await bcrypt.compare(String(password), m.passwordHash))) {
    const token = signToken({ sub: m.id, role: "member", email, companyId: m.companyId });
    return res.json({ token, role: "member", member: { id: m.id, name: m.name, email: m.email, companyId: m.companyId } });
  }
  return res.status(401).json({ error: "Invalid credentials" });
});

// Team management (company only)
authRouter.get("/team", requireAuth, requireCompany, (req, res) => {
  const user = (req as any).user as any;
  const list = members.filter((m) => m.companyId === user.sub);
  res.json({ items: list.map(({ passwordHash, tempPassword, ...rest }) => rest) });
});

authRouter.post("/team", requireAuth, requireCompany, async (req, res) => {
  const user = (req as any).user as any;
  const { name, email } = req.body || {};
  if (!name || !email) return res.status(400).json({ error: "Missing fields" });
  const exists = members.find((m) => m.email.toLowerCase() === String(email).toLowerCase());
  if (exists) return res.status(409).json({ error: "Member exists" });
  const tempPassword = Math.random().toString(36).slice(2, 10);
  const passwordHash = await bcrypt.hash(tempPassword, 10);
  const member: Member = { id: randomUUID(), companyId: user.sub, name, email, role: "member", passwordHash, tempPassword };
  members.push(member);
  res.json({ member: { id: member.id, name, email, role: member.role, companyId: user.sub }, credentials: { email, password: tempPassword } });
});

authRouter.delete("/team/:id", requireAuth, requireCompany, (req, res) => {
  const user = (req as any).user as any;
  const { id } = req.params;
  const idx = members.findIndex((m) => m.id === id && m.companyId === user.sub);
  if (idx === -1) return res.status(404).json({ error: "Not found" });
  members.splice(idx, 1);
  res.json({ ok: true });
});

authRouter.patch("/team/:id", requireAuth, requireCompany, async (req, res) => {
  const user = (req as any).user as any;
  const { id } = req.params;
  const m = members.find((x) => x.id === id && x.companyId === user.sub);
  if (!m) return res.status(404).json({ error: "Not found" });
  const { name, email, resetPassword } = req.body || {};
  if (name) m.name = name;
  if (email) m.email = email;
  if (resetPassword) {
    const temp = Math.random().toString(36).slice(2, 10);
    m.passwordHash = await bcrypt.hash(temp, 10);
    m.tempPassword = temp;
  }
  res.json({ member: { id: m.id, name: m.name, email: m.email, role: m.role, companyId: m.companyId }, tempPassword: m.tempPassword });
});

export type { Company, Member };
