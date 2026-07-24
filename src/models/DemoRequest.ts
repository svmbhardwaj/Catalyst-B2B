import mongoose, { Schema, Document, Model } from "mongoose";

// ─── Interface ─────────────────────────────────────────

export interface IDemoRequest extends Document {
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  jobTitle: string;
  phone?: string;
  companySize: string;
  useCase: string;
  message?: string;
  consented: boolean;
  status: "new" | "contacted" | "qualified" | "converted" | "closed";
  createdAt: Date;
  updatedAt: Date;
}

// ─── Schema ────────────────────────────────────────────

const DemoRequestSchema = new Schema<IDemoRequest>(
  {
    firstName: {
      type: String,
      required: [true, "First name is required"],
      trim: true,
      minlength: [2, "First name must be at least 2 characters"],
      maxlength: [100, "First name cannot exceed 100 characters"],
    },
    lastName: {
      type: String,
      required: [true, "Last name is required"],
      trim: true,
      minlength: [2, "Last name must be at least 2 characters"],
      maxlength: [100, "Last name cannot exceed 100 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please provide a valid email address"],
    },
    company: {
      type: String,
      required: [true, "Company is required"],
      trim: true,
      maxlength: [200, "Company cannot exceed 200 characters"],
    },
    jobTitle: {
      type: String,
      required: [true, "Job title is required"],
      trim: true,
      maxlength: [100, "Job title cannot exceed 100 characters"],
    },
    phone: {
      type: String,
      trim: true,
    },
    companySize: {
      type: String,
      required: [true, "Company size is required"],
      enum: ["1-10", "11-50", "51-200", "201-1000", "1001-5000", "5000+"],
    },
    useCase: {
      type: String,
      required: [true, "Use case is required"],
      enum: [
        "employee-onboarding",
        "compliance-training",
        "leadership-development",
        "skills-upskilling",
        "customer-training",
        "other",
      ],
    },
    message: {
      type: String,
      trim: true,
      maxlength: [2000, "Message cannot exceed 2000 characters"],
    },
    consented: {
      type: Boolean,
      required: [true, "Consent is required"],
    },
    status: {
      type: String,
      enum: ["new", "contacted", "qualified", "converted", "closed"],
      default: "new",
    },
  },
  {
    timestamps: true,
  }
);

// ─── Indexes ───────────────────────────────────────────

DemoRequestSchema.index({ email: 1 });
DemoRequestSchema.index({ status: 1 });
DemoRequestSchema.index({ createdAt: -1 });

// ─── Model ─────────────────────────────────────────────

const DemoRequest: Model<IDemoRequest> =
  mongoose.models.DemoRequest ??
  mongoose.model<IDemoRequest>("DemoRequest", DemoRequestSchema);

export default DemoRequest;
