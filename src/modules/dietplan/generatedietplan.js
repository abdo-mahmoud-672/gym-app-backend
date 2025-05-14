// import { dietPlanModel } from "../../DB/model/dietplan.model.js";

// export const generateDietPlan = async (userId) => {
//     const fakeDietPlan = [
//         {
//             day: "Monday",
//             breakfast: { name: "Cottage Cheese", quantity: "300g", calories: 375, protein: "42g", carbs: "18g", fat: "15g" },
//             lunch: { name: "Protein Pancake Mix", quantity: "300g", calories: 549, protein: "45g", carbs: "72g", fat: "9g" },
//             snack: { name: "Greek Yogurt", quantity: "193g", calories: 255, protein: "28.9g", carbs: "17.4g", fat: "7.7g" },
//             dinner: { name: "Spinach & Hummus", quantity: "300g & 186g", calories: 424, protein: "51.6g", carbs: "37.3g", fat: "16.8g" }
//         },
//         {
//             day: "Tuesday",
//             breakfast: { name: "Eggs", quantity: "299g", calories: 424, protein: "35.9g", carbs: "3g", fat: "29.9g" },
//             lunch: { name: "Salmon & Asparagus", quantity: "197g & 300g", calories: 558, protein: "52.4g", carbs: "12g", fat: "29.9g" },
//             snack: { name: "Almonds", quantity: "146g", calories: 255, protein: "8.8g", carbs: "8.8g", fat: "20.5g" },
//             dinner: { name: "Lean Beef", quantity: "229g", calories: 462, protein: "59.6g", carbs: "2g", fat: "38.8g" }
//         },
//         {
//             day: "Wednesday",
//             breakfast: { name: "Greek Yogurt Bar", quantity: "300g", calories: 330, protein: "24g", carbs: "45g", fat: "6g" },
//             lunch: { name: "Oatmeal & Brussels Sprouts", quantity: "146g & 300g", calories: 402, protein: "14.7g", carbs: "50.7g", fat: "7.3g" },
//             snack: { name: "Trail Mix", quantity: "110g", calories: 255, protein: "6.6g", carbs: "27.4g", fat: "13.2g" },
//             dinner: { name: "Chicken Breast & Green Beans", quantity: "136g & 200g", calories: 312, protein: "39.9g", carbs: "6.2g", fat: "4.5g" }
//         },
//         {
//             day: "Thursday",
//             breakfast: { name: "Greek Yogurt", quantity: "300g", calories: 396, protein: "45g", carbs: "27g", fat: "12g" },
//             lunch: { name: "Quinoa", quantity: "265g", calories: 594, protein: "21.2g", carbs: "102.6g", fat: "10.6g" },
//             snack: { name: "Walnuts", quantity: "131g", calories: 255, protein: "5.2g", carbs: "6.2g", fat: "23.9g" },
//             dinner: { name: "Asparagus & Spinach", quantity: "300g & 72g", calories: 168, protein: "12g", carbs: "9g", fat: "2g" }
//         },
//         {
//             day: "Friday",
//             breakfast: { name: "Cottage Cheese", quantity: "300g", calories: 375, protein: "42g", carbs: "18g", fat: "15g" },
//             lunch: { name: "Salmon", quantity: "253g", calories: 594, protein: "63.2g", carbs: "0g", fat: "37.9g" },
//             snack: { name: "Almonds", quantity: "146g", calories: 255, protein: "8.8g", carbs: "8.8g", fat: "20.5g" },
//             dinner: { name: "Tuna & Kale", quantity: "300g & 237g", calories: 424, protein: "50.2g", carbs: "14.2g", fat: "12.7g" }
//         },
//         {
//             day: "Saturday",
//             breakfast: { name: "Protein Pancake Mix", quantity: "232g", calories: 424, protein: "34.8g", carbs: "55.7g", fat: "9g" },
//             lunch: { name: "Buckwheat & Cod Fish", quantity: "300g & 119g", calories: 594, protein: "40.3g", carbs: "55g", fat: "4.1g" },
//             snack: { name: "Eggs", quantity: "179g", calories: 255, protein: "21.5g", carbs: "1g", fat: "17.9g" },
//             dinner: { name: "Shrimp & Brussels Sprouts", quantity: "300g & 228g", calories: 431, protein: "56.3g", carbs: "12.9g", fat: "9.8g" }
//         },
//         {
//             day: "Sunday",
//             breakfast: { name: "Greek Yogurt Bar & Rice Cakes", quantity: "300g & 147g", calories: 424, protein: "25.5g", carbs: "67.2g", fat: "6g" },
//             lunch: { name: "Whole Wheat Pasta", quantity: "284g", calories: 594, protein: "19.9g", carbs: "122.2g", fat: "2.8g" },
//             snack: { name: "Trail Mix", quantity: "110g", calories: 255, protein: "6.6g", carbs: "27.4g", fat: "13.2g" },
//             dinner: { name: "Turkey Breast & Mixed Salad", quantity: "300g & 36g", calories: 411, protein: "42g", carbs: "6g", fat: "5.3g" }
//         }
//     ];

//     const dietPlan = new dietPlanModel({ userId, meals: fakeDietPlan });
//     console.log("Diet Plan Created Successfully!");
//     await dietPlan.save();

//     return dietPlan;
// };