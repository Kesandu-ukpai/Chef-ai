
import React from "react"
import ClaudeRecipe from "./ClaudeRecipe"
import IngrediientList from "./IngrediientList"
import { getRecipeFromMistral } from "../../AI"

const ChefClaude = () => {

    const [ingredients, setIngredients] = React.useState([])
    const [recipe, setRecipe] = React.useState("")

    const getRecipe = async () => {
        const generatedRecipeMarkDown = await getRecipeFromMistral(ingredients)
        setRecipe(generatedRecipeMarkDown)
        console.log(generatedRecipeMarkDown);
    }


    const ingredientsListItems = ingredients.map(ingredient => (
        <li key={ingredient}>{ingredient}</li>
    ))

    function addIngredient(formData) {
        const newIngredient = formData.get("ingredient")
        if (newIngredient && newIngredient.trim()) {
            setIngredients(prevIngredients => [...prevIngredients, newIngredient])
        }

    }

    /**
   * Challenge:
   * 1. Create a boolean state that, for now, will represent whether
   *    we've gotten a recipe back from the "chef". Default to `false`.
   *    Can call it `recipeShown`.
   * 2. Grab the markup in recipeCode.md and paste it below. This will
   *    be a placeholder for the content that will come back from the 
   *    chef once we set up that feature.
   * 3. When the user clicks the "Get a recipe" button, flip the
   *    `recipeShown` state to true.
   * 4. Only display the recipe code content if `recipeShown` is true.
   */




    return (
        <main>
            <form action={addIngredient} className="add-ingredient-form">
                <input
                    type="text"
                    placeholder="e.g. oregano"
                    aria-label="Add ingredient"
                    name="ingredient"
                />
                <button>Add ingredient</button>
            </form>
            {ingredients.length ? <IngrediientList ingredientsListItems={ingredientsListItems} ingredients={ingredients} handleClick={getRecipe} /> : null}
            {/**This section needs too be hidden */
                recipe ? <ClaudeRecipe recipe={recipe} /> : null}
        </main>
    )
}

export default ChefClaude;