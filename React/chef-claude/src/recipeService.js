import { HfInference } from "@huggingface/inference";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// 1. Safely locate and load the .env file from the root directory (one folder up from /src)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config();

// 2. Initialize Hugging Face client using the environment variable
const hfToken = process.env.HF_TOKEN;
if (!hfToken) {
  console.error("Error: HF_TOKEN is missing from your .env file!");
}
const hf = new HfInference(hfToken);

/**
 * Guesses a recipe based on an array of ingredients
 * @param {string[]} ingredients 
 */
export async function guessRecipe(ingredients) {
  const prompt = `You are an expert chef. A user has given you the following list of ingredients: ${ingredients.join(", ")}.
  
  Please do the following:
  1. Guess the most likely recipe they can make.
  2. Provide a brief, catchy recipe name.
  3. Give a bulleted list of step-by-step instructions.
  
  Keep the response concise, realistic, and appetizing!`;

  try {
// 3. Call a highly reliable model via HF's free inference layer
    const response = await hf.chatCompletion({
      model: "Qwen/Qwen2.5-72B-Instruct", // Updated to a stable, active model
      messages: [
        { role: "user", content: prompt }
      ],
      max_tokens: 500,
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error("Hugging Face API Error:", error);
    return "Sorry, I couldn't cook up a recipe right now due to a network error.";
  }
}

// --- Quick Test Execution ---
// You can remove this test block when importing this function into your main frontend code
const testIngredients = ["eggs", "tomatoes", "cheese", "tortillas"];
console.log("Analyzing ingredients...", testIngredients);

guessRecipe(testIngredients).then((recipe) => {
  console.log("\n--- AI Chef Result ---");
  console.log(recipe);
});