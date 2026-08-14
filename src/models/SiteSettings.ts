import mongoose, { Schema, Document, Model } from "mongoose";

export interface ISiteSetting extends Document {
  _id: mongoose.Types.ObjectId;
  key: string;
  value: string;
  updatedAt: Date;
}

const SiteSettingSchema = new Schema<ISiteSetting>(
  {
    key: { type: String, required: true, unique: true },
    value: { type: String, required: true },
  },
  { timestamps: true }
);

const SiteSetting: Model<ISiteSetting> =
  mongoose.models.SiteSetting || mongoose.model<ISiteSetting>("SiteSetting", SiteSettingSchema);

export default SiteSetting;

// Helper functions
export async function getAllSettings(): Promise<Record<string, string>> {
  const settings = await SiteSetting.find({});
  const map: Record<string, string> = {};
  for (const s of settings) {
    map[s.key] = s.value;
  }
  return map;
}

export async function getSetting(key: string): Promise<string | null> {
  const setting = await SiteSetting.findOne({ key });
  return setting?.value ?? null;
}

export async function setSetting(key: string, value: string): Promise<void> {
  await SiteSetting.findOneAndUpdate(
    { key },
    { key, value },
    { upsert: true, new: true }
  );
}
