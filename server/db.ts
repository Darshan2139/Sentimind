import mongoose, { Schema, Types } from "mongoose";

export async function connectDB() {
  if (mongoose.connection.readyState === 1) return mongoose.connection;
  const uri = process.env.MONGODB_URI || process.env.MONGO_URI;
  if (!uri)
    throw new Error(
      "MongoDB URI is not configured. Set MONGODB_URI or MONGO_URI",
    );
  // In serverless environments, reuse cached connection
  if ((global as any)._mongooseReady) return mongoose.connection;
  await mongoose.connect(uri, {
    dbName: process.env.MONGODB_DB || undefined,
  });
  (global as any)._mongooseReady = true;
  return mongoose.connection;
}

export interface BrandProfile {
  brandName?: string;
  industry?: string;
  hqLocation?: string;
  keywords: string[];
  products: string[];
  regions: string[];
  languages: string[];
  socialLinks: {
    website?: string;
    twitter: string;
    youtube?: string;
    reddit: string;
  };
  alertPrefs: {
    notifyNegativeSpikes?: boolean;
    reportsFrequency?: "daily" | "weekly";
  };
}

const SocialLinksSchema = new Schema<BrandProfile["socialLinks"]>(
  {
    website: { type: String },
    twitter: { type: String, required: true },
    youtube: { type: String },
    reddit: { type: String, required: true },
  },
  { _id: false },
);

const AlertPrefsSchema = new Schema<BrandProfile["alertPrefs"]>(
  {
    notifyNegativeSpikes: { type: Boolean, default: false },
    reportsFrequency: {
      type: String,
      enum: ["daily", "weekly", null],
      default: null,
    },
  },
  { _id: false },
);

const BrandProfileSchema = new Schema<BrandProfile>(
  {
    brandName: { type: String },
    industry: { type: String },
    hqLocation: { type: String },
    keywords: { type: [String], default: [] },
    products: { type: [String], default: [] },
    regions: { type: [String], default: [] },
    languages: { type: [String], default: [] },
    socialLinks: {
      type: SocialLinksSchema,
      required: true,
      default: { twitter: "", reddit: "" },
    },
    alertPrefs: { type: AlertPrefsSchema, default: {} },
  },
  { _id: false },
);

export interface CompanyDoc {
  _id: Types.ObjectId;
  name: string;
  email: string;
  passwordHash: string;
  profile: BrandProfile;
  createdAt: Date;
  updatedAt: Date;
}

const CompanySchema = new Schema<CompanyDoc>(
  {
    name: { type: String, required: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      index: true,
    },
    passwordHash: { type: String, required: true },
    profile: { type: BrandProfileSchema, default: {} as any },
  },
  { timestamps: true },
);

export const CompanyModel =
  mongoose.models.Company ||
  mongoose.model<CompanyDoc>("Company", CompanySchema);

export interface MemberDoc {
  _id: Types.ObjectId;
  companyId: Types.ObjectId;
  name: string;
  email: string;
  role: "member" | "admin" | "company";
  passwordHash: string;
  createdAt: Date;
  updatedAt: Date;
}

const MemberSchema = new Schema<MemberDoc>(
  {
    companyId: {
      type: Schema.Types.ObjectId,
      ref: "Company",
      required: true,
      index: true,
    },
    name: { type: String, required: true },
    email: { type: String, required: true, lowercase: true, unique: true },
    role: {
      type: String,
      enum: ["member", "admin", "company"],
      default: "member",
    },
    passwordHash: { type: String, required: true },
  },
  { timestamps: true },
);

export const MemberModel =
  mongoose.models.Member || mongoose.model<MemberDoc>("Member", MemberSchema);

export function toId(id: Types.ObjectId | string) {
  return typeof id === "string" ? new Types.ObjectId(id) : id;
}
