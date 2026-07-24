import mongoose, { Schema, Document, Model } from "mongoose";

// ─── Interface ─────────────────────────────────────────

export interface IPasswordResetToken extends Document {
  email: string;
  token: string;
  expiresAt: Date;
  createdAt: Date;
}

// ─── Schema ────────────────────────────────────────────

const PasswordResetTokenSchema = new Schema<IPasswordResetToken>({
  email: {
    type: String,
    required: [true, "Email is required"],
    trim: true,
    lowercase: true,
  },
  token: {
    type: String,
    required: [true, "Token is required"],
    unique: true,
  },
  expiresAt: {
    type: Date,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// ─── Indexes ───────────────────────────────────────────

PasswordResetTokenSchema.index({ email: 1 });
PasswordResetTokenSchema.index({ token: 1 });
PasswordResetTokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 }); // TTL

// ─── Model ─────────────────────────────────────────────

const PasswordResetToken: Model<IPasswordResetToken> =
  mongoose.models.PasswordResetToken ??
  mongoose.model<IPasswordResetToken>(
    "PasswordResetToken",
    PasswordResetTokenSchema
  );

export default PasswordResetToken;
