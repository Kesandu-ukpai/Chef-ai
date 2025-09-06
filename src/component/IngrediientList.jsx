import React from 'react'

const IngrediientList = ({handleClick, ingredients, ingredientsListItems}) => {
    return (
        <div>
            <h2>Ingredients on hand:</h2>
            <ul className="ingredients-list" aria-live="polite">{ingredientsListItems}</ul>
            {ingredients.length >= 4 ? (
                <div className="get-recipe-container">
                    <div>
                        <h3>Ready for a recipe?</h3>
                        <p>Generate a recipe from your list of ingredients.</p>
                    </div>
                    <button onClick={handleClick}>Get a recipe</button>
                </div>
            ) : null}
        </div>
    )
}

export default IngrediientList