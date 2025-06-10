import { inbodymodel } from "../../../src/DB/model/inbody.model.js";
import { dietPlanModel } from "../../../src/DB/model/dietplan.model.js";
import { asyncHandler } from "../../utils/error/error.js";
import axios from "axios";

const addinbody = asyncHandler(async (req, res) => {
  const { weight, length, age, gender, workoutdays, goal } = req.body;
  const userId = req.user._id;

  if (!userId) {
    throw new Error('User ID is required', { cause: 400 });
  }

  // إنشاء بيانات InBody
  const inbody = new inbodymodel({
    userId,
    weight,
    length,
    age,
    gender,
    workoutdays,
    goal
  });

  // حفظ بيانات InBody مبدئيًا
  await inbody.save();

  try {
    // إرسال البيانات إلى API الخاص بخطة الغذاء
    const response = await axios.post('https://amohsen22.pythonanywhere.com/api/generate_meal_plan', {
      height: length,
      weight,
      age,
      gender,
      activity_level: workoutdays,
      goal
    });

    const planData = response?.data;

    if (!planData || !planData.weekly_plan) {
      return res.status(500).json({ message: 'API returned no plan', apiResponse: response.data });
    }

    // إنشاء dietPlan جديد وتخزينه في قاعدة البيانات
    const newDietPlan = new dietPlanModel({
      userId,
      meals: Object.entries(planData.weekly_plan).map(([day, meals]) => ({
        day,
        breakfast: meals?.Breakfast?.[0] || {},
        lunch: meals?.Lunch?.[0] || {},
        snack: meals?.Snack?.[0] || {},
        dinner: meals?.Dinner?.[0] || {}
      }))
    });

    await newDietPlan.save();

    // ربط الخطة مع inbody
    inbody.dietPlan = newDietPlan._id;
    await inbody.save();

    res.json({ message: 'success', inbody, dietPlan: newDietPlan });

  } catch (error) {
    console.error('Error generating diet plan:', error.message);
    res.status(500).json({ message: 'Failed to generate diet plan', error: error.message });
  }
});

const getinbody = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  if (!userId) {
    return res.status(400).json({ message: 'User ID is required' });
  }

  const inbody = await inbodymodel.findOne({ userId }).populate("dietPlan");

  if (!inbody) {
    return res.status(404).json({ message: 'Inbody data not found' });
  }

  res.status(200).json({ inbody });
});

const updateinbody = asyncHandler(async (req, res) => {
  const { weight, length, age, gender, workoutdays, goal } = req.body;
  const userId = req.user._id;

  let inbody = await inbodymodel.findOne({ userId });

  if (!inbody) {
    inbody = new inbodymodel({
      userId,
      weight,
      length,
      age,
      gender,
      workoutdays,
      goal
    });
    await inbody.save();
    return res.json({ message: 'InBody data created successfully', inbody });
  }

  inbody.weight = weight || inbody.weight;
  inbody.length = length || inbody.length;
  inbody.age = age || inbody.age;
  inbody.gender = gender || inbody.gender;
  inbody.workoutdays = workoutdays || inbody.workoutdays;
  inbody.goal = goal || inbody.goal;

  await inbody.save();
  return res.json({ message: 'Inbody data updated successfully', inbody });
});

export {
  addinbody,
  updateinbody,
  getinbody
};
