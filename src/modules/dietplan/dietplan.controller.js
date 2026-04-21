import { dietPlanModel } from "../../../src/DB/model/dietplan.model.js";
import { asyncHandler } from "../../utils/error/error.js";


export const 
getDietPlan = asyncHandler(async (req, res) => {
    const userId = req.user._id;

    if (!userId) {
        throw new Error('User ID is required', { cause: 400 });
    }

    const dietPlan = await dietPlanModel.findOne({ userId });

    if (!dietPlan) {
        dietPlan = await generateDietPlan(userId);
    }

    res.json({ dietPlan });
});
