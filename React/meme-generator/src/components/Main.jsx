import { useEffect, useState, useRef } from "react"

export default function Main() {
    const [meme, setMeme] = useState({
        topText: "One does not simple",
        bottomText: "Walk into Mordor",
        imageUrl: "http://i.imgflip.com/1bij.jpg"
    })

    const [allMemes, setAllMemes] = useState([])
    
    // Create a reference to hidden canvas element
    const canvasRef = useRef(null)

    useEffect(() => {
        async function fetchData() {
            const res = await fetch("https://api.imgflip.com/get_memes")
            const data = await res.json()
            setAllMemes(data.data.memes)
        }
        fetchData();
    }, [])

    function getMemeImage() {
        if (allMemes.length === 0) return
        const randomNumber = Math.floor(Math.random() * allMemes.length)
        const newMemeUrl = allMemes[randomNumber].url
        setMeme(prevMeme => ({
            ...prevMeme, imageUrl: newMemeUrl
        }))
    }

    function handleChange(event) {
        const { value, name } = event.currentTarget
        setMeme(prevMeme => ({ ...prevMeme, [name]: value }))
    }

    // New Function to handle downloading the meme
    function downloadMeme() {
        const canvas = canvasRef.current
        const ctx = canvas.getContext("2d")
        const img = new Image()
        
        // Enable CORS handling so the browser lets us download external images
        img.crossOrigin = "anonymous"
        img.src = meme.imageUrl

        img.onload = () => {
            // Set canvas size equal to the actual image size
            canvas.width = img.width
            canvas.height = img.height

            // 1. Draw the base image
            ctx.drawImage(img, 0, 0)

            // 2. Configure font styles (scales dynamically with image size)
            const fontSize = Math.floor(img.width * 0.08) 
            ctx.font = `bold ${fontSize}px Impact, sans-serif`
            ctx.textAlign = "center"
            ctx.fillStyle = "white"
           
            ctx.lineWidth = fontSize / 8

            // 3. Draw Top Text
            ctx.textBaseline = "top"
            ctx.fillText(meme.topText.toUpperCase(), img.width / 2, 20)
            ctx.strokeText(meme.topText.toUpperCase(), img.width / 2, 20)

            // 4. Draw Bottom Text
            ctx.textBaseline = "bottom"
            ctx.fillText(meme.bottomText.toUpperCase(), img.width / 2, img.height - 20)
            ctx.strokeText(meme.bottomText.toUpperCase(), img.width / 2, img.height - 20)

            // 5. Trigger download link
            const dataUrl = canvas.toDataURL("image/jpeg")
            const link = document.createElement("a")
            link.download = `${meme.topText.slice(0, 10) || "meme"}.jpg`
            link.href = dataUrl
            link.click()
        }
    }

    return (
        <main>
            <div className="form">
                <label>Top Text
                    <input
                        type="text"
                        placeholder="One does not simply"
                        name="topText"
                        onChange={handleChange}
                        value={meme.topText}
                    />
                </label>

                <label>Bottom Text
                    <input
                        type="text"
                        placeholder="Walk into Mordor"
                        name="bottomText"
                        onChange={handleChange}
                        value={meme.bottomText}
                    />
                </label>
                <button onClick={getMemeImage}>Get a new meme image 🖼</button>
                
                {/* Download Button added here */}
                <button onClick={downloadMeme} className="download-btn">Download Meme 💾</button>
            </div>
            
            <div className="meme">
                <img src={meme.imageUrl} alt="Meme template" />
                <span className="top">{meme.topText}</span>
                <span className="bottom">{meme.bottomText}</span>
            </div>

            {/* Hidden canvas element used strictly for drawing the download file */}
            <canvas ref={canvasRef} style={{ display: "none" }} />
        </main>
    )
}