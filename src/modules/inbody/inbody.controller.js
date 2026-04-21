import { inbodymodel } from "../../../src/DB/model/inbody.model.js";
import { dietPlanModel } from "../../../src/DB/model/dietplan.model.js";
import { asyncHandler } from "../../utils/error/error.js";



const generateLocalDietPlan = ({ weight, height, age, gender, workoutdays, goal }) => {

  let calories = weight * 30;

  if (goal === "lose") calories -= 500;
  if (goal === "gain") calories += 500;

  const protein = weight * 2;
  const carbs = weight * 3;
  const fat = weight * 1;

  return {
    user_info: { weight, height, age, gender, workoutdays, goal },
    daily_totals: {
      calories,
      protein: `${protein}g`,
      carbs: `${carbs}g`,
      fat: `${fat}g`
    },
    weekly_plan: [] 
  };
};


const generateAndSaveDietPlan = async (inbody) => {

  const { weight, length, age, gender, workoutdays, goal, userId } = inbody;

  const planData = generateLocalDietPlan({
    weight,
    height: length,
    age,
    gender,
    workoutdays,
    goal,
  });

  const newDietPlan = await dietPlanModel.create({
    userId,
    weekly_plan: planData.weekly_plan,
    daily_totals: planData.daily_totals,
    user_info: planData.user_info,
    success: true,
  });

  inbody.dietPlan = newDietPlan._id;
  await inbody.save();

  return { planData, newDietPlan };
};


// 🔥 3. Add InBody
const addinbody = asyncHandler(async (req, res) => {

  const { weight, length, age, gender, workoutdays, goal } = req.body;
  const userId = req.user?._id;

  if (!userId) {
    return res.status(400).json({ message: "User ID required" });
  }

  const inbody = await inbodymodel.create({
    userId,
    weight,
    length,
    age,
    gender,
    workoutdays,
    goal
  });

  try {
    const { planData } = await generateAndSaveDietPlan(inbody);

    res.status(201).json({
      message: "InBody & Diet Plan created successfully",
      inbody,
      dietPlan: planData
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// 🔥 4. Get InBody
const getinbody = asyncHandler(async (req, res) => {

  const userId = req.user?._id;

  if (!userId) {
    return res.status(400).json({ message: "User ID required" });
  }

  const inbody = await inbodymodel.findOne({ userId });

  if (!inbody) {
    return res.status(404).json({ message: "InBody not found" });
  }

  let dietPlanDoc = await dietPlanModel.findOne({ userId });

  if (!dietPlanDoc || !dietPlanDoc.weekly_plan) {
    const { newDietPlan } = await generateAndSaveDietPlan(inbody);
    dietPlanDoc = newDietPlan;
  }

  res.status(200).json({
    message: "Fetched successfully",
    inbody,
    dietPlan: dietPlanDoc
  });
});


const updateinbody = asyncHandler(async (req, res) => {

  const { weight, length, age, gender, workoutdays, goal } = req.body;
  const userId = req.user?._id;

  if (!userId) {
    return res.status(400).json({ message: "User ID required" });
  }

  let inbody = await inbodymodel.findOne({ userId });

  if (!inbody) {
    inbody = await inbodymodel.create({
      userId,
      weight,
      length,
      age,
      gender,
      workoutdays,
      goal
    });
  } else {
    inbody.weight = weight ?? inbody.weight;
    inbody.length = length ?? inbody.length;
    inbody.age = age ?? inbody.age;
    inbody.gender = gender ?? inbody.gender;
    inbody.workoutdays = workoutdays ?? inbody.workoutdays;
    inbody.goal = goal ?? inbody.goal;

    await inbody.save();
  }

  try {
    const { planData } = await generateAndSaveDietPlan(inbody);

    res.status(200).json({
      message: "Updated successfully",
      inbody,
      dietPlan: planData
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


export { addinbody, getinbody, updateinbody };