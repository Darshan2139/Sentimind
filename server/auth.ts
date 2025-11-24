import express, { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { randomUUID } from "crypto";
import { connectDB, CompanyModel, MemberModel, toId } from "./db";

export type Role = "company" | "member" | "admin";

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret";

export const authRouter = express.Router();

// Helpers
function signToken(payload: object) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
}

async function requireDB(req: Request, res: Response, next: NextFunction) {
  try {
    await connectDB();
    next();
  } catch (e: any) {
    res.status(500).json({ error: "Database not configured" });
  }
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
authRouter.post("/auth/register-company", requireDB, async (req, res) => {
  const { companyName, email, password, profile } = req.body || {};
  if (!companyName || !email || !password)
    return res.status(400).json({ error: "Missing fields" });
  const exists = await CompanyModel.findOne({ email: String(email).toLowerCase() });
  if (exists) return res.status(409).json({ error: "Company already exists" });
  const passwordHash = await bcrypt.hash(String(password), 10);

  const prof = {
    brandName: profile?.brandName ?? companyName,
    industry: profile?.industry ?? undefined,
    hqLocation: profile?.hqLocation ?? undefined,
    keywords: Array.isArray(profile?.keywords) ? profile.keywords.map((s: string) => String(s).trim()).filter(Boolean) : [],
    products: Array.isArray(profile?.products) ? profile.products.map((s: string) => String(s).trim()).filter(Boolean) : [],
    regions: Array.isArray(profile?.regions) ? profile.regions.map((s: string) => String(s).trim()).filter(Boolean) : [],
    languages: Array.isArray(profile?.languages) ? profile.languages.map((s: string) => String(s).trim()).filter(Boolean) : [],
    socialLinks: {
      website: profile?.socialLinks?.website ? String(profile.socialLinks.website) : undefined,
      twitter: profile?.socialLinks?.twitter ? String(profile.socialLinks.twitter) : "",
      youtube: profile?.socialLinks?.youtube ? String(profile.socialLinks.youtube) : undefined,
      reddit: profile?.socialLinks?.reddit ? String(profile.socialLinks.reddit) : "",
    },
    alertPrefs: {
      notifyNegativeSpikes: !!profile?.alertPrefs?.notifyNegativeSpikes,
      reportsFrequency: profile?.alertPrefs?.reportsFrequency ?? null,
    },
  } as any;

  if (!prof.socialLinks.twitter || !prof.socialLinks.reddit) {
    return res.status(400).json({ error: "twitter and reddit are required" });
  }
  if (prof.keywords.length && (prof.keywords.length < 5 || prof.keywords.length > 15)) {
    return res.status(400).json({ error: "keywords must be between 5 and 15" });
  }

  const company = await CompanyModel.create({
    name: companyName,
    email: String(email).toLowerCase(),
    passwordHash,
    profile: prof,
  });
  const token = signToken({ sub: company._id.toString(), role: "company", email: company.email });
  res.json({ token, company: { id: company._id.toString(), name: company.name, email: company.email, profile: company.profile }, role: "company" });
});

authRouter.post("/auth/login", requireDB, async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: "Missing fields" });
  const eml = String(email).toLowerCase();
  // Check company first
  const c = await CompanyModel.findOne({ email: eml });
  if (c && (await bcrypt.compare(String(password), c.passwordHash))) {
    const token = signToken({ sub: c._id.toString(), role: "company", email: c.email });
    return res.json({ token, role: "company", company: { id: c._id.toString(), name: c.name, email: c.email, profile: c.profile } });
  }
  // Check member
  const m = await MemberModel.findOne({ email: eml });
  if (m && (await bcrypt.compare(String(password), m.passwordHash))) {
    const token = signToken({ sub: m._id.toString(), role: "member", email: m.email, companyId: m.companyId.toString() });
    return res.json({ token, role: "member", member: { id: m._id.toString(), name: m.name, email: m.email, companyId: m.companyId.toString(), role: m.role } });
  }
  return res.status(401).json({ error: "Invalid credentials" });
});

// Profile endpoints
authRouter.get("/profile", requireDB, requireAuth, async (req, res) => {
  const user = (req as any).user as any;
  if (user.role === "company") {
    const c = await CompanyModel.findById(user.sub);
    if (!c) return res.status(404).json({ error: "Not found" });
    return res.json({
      account: { id: c._id.toString(), name: c.name, email: c.email, role: "company" },
      profile: c.profile,
    });
  } else {
    const m = await MemberModel.findById(user.sub);
    if (!m) return res.status(404).json({ error: "Not found" });
    const c = await CompanyModel.findById(m.companyId);
    return res.json({
      account: { id: m._id.toString(), name: m.name, email: m.email, role: m.role },
      companyProfile: c?.profile || null,
    });
  }
});

authRouter.put("/profile", requireDB, requireAuth, async (req, res) => {
  const user = (req as any).user as any;
  const body = req.body || {};

  // Allow changing login details
  if (user.role === "company") {
    const c = await CompanyModel.findById(user.sub);
    if (!c) return res.status(404).json({ error: "Not found" });

    if (body.name) c.name = String(body.name);
    if (body.email) c.email = String(body.email).toLowerCase();
    if (body.password) c.passwordHash = await bcrypt.hash(String(body.password), 10);

    if (body.profile) {
      const p = body.profile;
      if (p.keywords && Array.isArray(p.keywords)) {
        if (p.keywords.length > 0 && (p.keywords.length < 5 || p.keywords.length > 15)) {
          return res.status(400).json({ error: "keywords must be between 5 and 15" });
        }
        c.profile.keywords = p.keywords.map((s: string) => String(s).trim()).filter(Boolean);
      }
      if (p.products && Array.isArray(p.products)) c.profile.products = p.products.map((s: string) => String(s).trim()).filter(Boolean);
      if (p.regions && Array.isArray(p.regions)) c.profile.regions = p.regions.map((s: string) => String(s).trim()).filter(Boolean);
      if (p.languages && Array.isArray(p.languages)) c.profile.languages = p.languages.map((s: string) => String(s).trim()).filter(Boolean);
      if (p.brandName !== undefined) c.profile.brandName = String(p.brandName);
      if (p.industry !== undefined) c.profile.industry = String(p.industry);
      if (p.hqLocation !== undefined) c.profile.hqLocation = String(p.hqLocation);
      if (p.socialLinks) {
        const sl = p.socialLinks;
        c.profile.socialLinks = {
          website: sl.website ? String(sl.website) : c.profile.socialLinks.website,
          twitter: sl.twitter !== undefined ? String(sl.twitter) : c.profile.socialLinks.twitter,
          youtube: sl.youtube ? String(sl.youtube) : c.profile.socialLinks.youtube,
          reddit: sl.reddit !== undefined ? String(sl.reddit) : c.profile.socialLinks.reddit,
        } as any;
        if (!c.profile.socialLinks.twitter || !c.profile.socialLinks.reddit) {
          return res.status(400).json({ error: "twitter and reddit are required" });
        }
      }
      if (p.alertPrefs) {
        const ap = p.alertPrefs;
        c.profile.alertPrefs = {
          notifyNegativeSpikes: ap.notifyNegativeSpikes ?? c.profile.alertPrefs.notifyNegativeSpikes,
          reportsFrequency: ap.reportsFrequency ?? c.profile.alertPrefs.reportsFrequency,
        } as any;
      }
    }

    await c.save();
    return res.json({ account: { id: c._id.toString(), name: c.name, email: c.email, role: "company" }, profile: c.profile });
  } else {
    // Member can update only their own login details (name/email/password)
    const m = await MemberModel.findById(user.sub);
    if (!m) return res.status(404).json({ error: "Not found" });
    if (body.name) m.name = String(body.name);
    if (body.email) m.email = String(body.email).toLowerCase();
    if (body.password) m.passwordHash = await bcrypt.hash(String(body.password), 10);
    await m.save();
    return res.json({ account: { id: m._id.toString(), name: m.name, email: m.email, role: m.role } });
  }
});

// Team management (company only)
authRouter.get("/team", requireDB, requireAuth, requireCompany, async (req, res) => {
  const user = (req as any).user as any;
  const list = await MemberModel.find({ companyId: toId(user.sub) });
  res.json({ items: list.map((m) => ({ id: m._id.toString(), name: m.name, email: m.email, role: m.role, companyId: m.companyId.toString() })) });
});

authRouter.post("/team", requireDB, requireAuth, requireCompany, async (req, res) => {
  const user = (req as any).user as any;
  const { name, email } = req.body || {};
  if (!name || !email) return res.status(400).json({ error: "Missing fields" });
  const exists = await MemberModel.findOne({ email: String(email).toLowerCase() });
  if (exists) return res.status(409).json({ error: "Member exists" });
  const tempPassword = Math.random().toString(36).slice(2, 10);
  const passwordHash = await bcrypt.hash(tempPassword, 10);
  const member = await MemberModel.create({ companyId: toId(user.sub), name, email: String(email).toLowerCase(), role: "member", passwordHash });
  res.json({ member: { id: member._id.toString(), name, email: member.email, role: member.role, companyId: user.sub }, credentials: { email: member.email, password: tempPassword } });
});

authRouter.delete("/team/:id", requireDB, requireAuth, requireCompany, async (req, res) => {
  const user = (req as any).user as any;
  const { id } = req.params;
  const m = await MemberModel.findOne({ _id: toId(id), companyId: toId(user.sub) });
  if (!m) return res.status(404).json({ error: "Not found" });
  await MemberModel.deleteOne({ _id: m._id });
  res.json({ ok: true });
});

authRouter.patch("/team/:id", requireDB, requireAuth, requireCompany, async (req, res) => {
  const user = (req as any).user as any;
  const { id } = req.params;
  const m = await MemberModel.findOne({ _id: toId(id), companyId: toId(user.sub) });
  if (!m) return res.status(404).json({ error: "Not found" });
  const { name, email, resetPassword } = req.body || {};
  if (name) m.name = name;
  if (email) m.email = String(email).toLowerCase();
  let tempPassword: string | undefined;
  if (resetPassword) {
    tempPassword = Math.random().toString(36).slice(2, 10);
    m.passwordHash = await bcrypt.hash(tempPassword, 10);
  }
  await m.save();
  res.json({ member: { id: m._id.toString(), name: m.name, email: m.email, role: m.role, companyId: m.companyId.toString() }, tempPassword });
});

export type { };
