import mongoose from "mongoose";

const dietPlanSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    meals: [{
        day: { type: String, required: true },
        breakfast: { name: String, quantity: String, calories: Number, protein: String, carbs: String, fat: String },
        lunch: { name: String, quantity: String, calories: Number, protein: String, carbs: String, fat: String },
        snack: { name: String, quantity: String, calories: Number, protein: String, carbs: String, fat: String },
        dinner: { name: String, quantity: String, calories: Number, protein: String, carbs: String, fat: String }
    
    }]
});

export const dietPlanModel = mongoose.model("DietPlan", dietPlanSchema);
