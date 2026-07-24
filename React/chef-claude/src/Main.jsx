import React from "react"
import IngredientsLIst from "./components/IngredientsLIst"
import ClaudeRecipe from "./components/ClaudeRecipe"
import { getRecipeFromChefClaude } from "./ai"
export default function Main(){

    const [ingredients, setIngreadients]= React.useState([])

    const [isLoading, setIsLoading] = React.useState(false)
    const [recipe, setRecipe] = React.useState("")

    const recipeSection = React.useRef(null)

    React.useEffect(() => {
        if(recipe !=="" && recipeSection.current !== null){
            recipeSection.current.scrollIntoView()
        }
    },[recipe])
    function Adding(formData){
        const newIngredient = formData.get("ingredient")
        if(newIngredient) {
                    setIngreadients(prevIngredient => [...prevIngredient,newIngredient])

        }

    }
    async function flip(){
        setIsLoading(true)
        try {
            // Call the AI function using the array of ingredients from your state
            const generatedRecipe = await getRecipeFromChefClaude(ingredients)
            setRecipe(generatedRecipe) // Store the generated markdown text in state
        } catch (error) {
            console.error("Error fetching recipe:", error)
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <main>
            <form action= {Adding} className="add-ingredient-form">
                <input 
                    className="form-input"
                    type="text "
                    placeholder="e.g. organo"
                    aria-label="Add ingredient"
                    name="ingredient"
                 />
                <button>Add ingredient</button>
            </form>
            {ingredients.length > 0 && (
                <IngredientsLIst 
                    ingredients={ingredients} 
                    flip={flip} 
                   
                />
            )}
            {isLoading && <p className="loading-text">Chef Claude is cooking up a recipe idea...</p>}  
            {recipe && <ClaudeRecipe recipe={recipe} />}
        </main>
    )
} 