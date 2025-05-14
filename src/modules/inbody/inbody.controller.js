import { inbodymodel } from "../../../src/DB/model/inbody.model.js";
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

  // حفظ البيانات في الداتا بيز مبدئيًا
  await inbody.save();

  try {
    // إرسال البيانات إلى API الخاص بخطة الغذاء
    const response = await axios.post('https://mo7amedsalah.pythonanywhere.com/generate_plan/', {
      height: length,
      weight,
      age,
      gender,
      activity_level: workoutdays,
      goal
    });

    // التحقق من وجود خطة غذاء في الرد
    const dietPlan = response?.data?.data;

    if (!dietPlan) {
      return res.status(500).json({ apiResponse: response.data });
    }

    // حفظ خطة الغذاء داخل inbody
    inbody.dietPlan = dietPlan;
    await inbody.save();

    // إرسال الرد النهائي
    res.json({ message: 'success', inbody, dietPlan });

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

  const inbody = await inbodymodel.findOne({ userId });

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

// ✅ التصدير السليم
export {
  getinbody,
  addinbody,
  updateinbody
};
