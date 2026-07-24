import React from "react"
// If the Scrimba course had you install react-markdown to make the formatting look clean:
import ReactMarkdown from 'react-markdown'
export default function ClaudeRecipe(props) {
    return (
        <section className="suggested-recipe-container" aria-live="polite">
            <h2>Chef Claude Recommends:</h2>
            {/* Renders the markdown format (headers, bold, lists) beautifully */}
        <ReactMarkdown>{props.recipe}</ReactMarkdown>        
        </section>
    )
}