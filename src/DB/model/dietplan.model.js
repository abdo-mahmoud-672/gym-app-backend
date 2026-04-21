import mongoose from "mongoose";

const dietPlanSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  weekly_plan: {
    type: Object,
    required: true,
  },
  daily_totals: {
    type: Object,
    required: true,
  },
  user_info: {
    type: Object,
    required: true,
  },
  success: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

export const dietPlanModel = mongoose.model("DietPlan", dietPlanSchema);
