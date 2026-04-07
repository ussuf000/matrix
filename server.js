require("dotenv").config()
const { SarvamAIClient } = require("sarvamai")

// initialize client with REAL API key
const client = new SarvamAIClient({
    apiSubscriptionKey: process.env.SARVAM_API_KEY
})

// wrap in async function (IMPORTANT)
const run = async () => {
    try {
        const response = await client.text.translate({
            input: `Hey, talk like you normally do.

Kal office mein 3 meetings thi.
2 chai breaks.
1 deadline miss hui.
Aur haan — salary ₹45,000 credit ho gayi 😌

Write it in Hindi, English, Tamil, Telugu — or mix it freely.`,
            source_language_code: "en-IN",
            target_language_code: "hi-IN",

            speaker_gender: "Male",
            mode: "formal",
            model: "mayura:v1",
            enable_preprocessing: false,
            numerals_format: "native"
        })

        console.log("✅ Response:", response)
        
        
    } catch (error) {
        console.error("❌ Error:", error.message)
    }
}

// run function
run()




// require("dotenv").config()
// const express = require("express")
// const cors = require("cors")
// const { SarvamAIClient } = require("sarvamai")

// const app = express()

// // middleware
// app.use(cors())
// app.use(express.json())

// // initialize client
// const client = new SarvamAIClient({
//   apiSubscriptionKey: process.env.SARVAM_API_KEY
// })

// // test route
// app.get("/", (req, res) => {
//   res.send("Server running 🚀")
// })

// // translate route
// app.post("/translate", async (req, res) => {
//   try {
//     const { text } = req.body

//     if (!text) {
//       return res.status(400).json({ error: "Text is required" })
//     }

//     const response = await client.text.translate({
//       input: text,
//       source_language_code: "en-IN",
//       target_language_code: "hi-IN",
//       speaker_gender: "Male",
//       mode: "formal",
//       model: "mayura:v1",
//       enable_preprocessing: false,
//       numerals_format: "native"
//     })

//     res.json(response)
//   } catch (error) {
//     console.error(error.message)
//     res.status(500).json({ error: "Translation failed" })
//   }
// })

// // start server
// const PORT = process.env.PORT || 3000
// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT} 🚀`)
// })




// const { SarvamAIClient } = require("sarvamai");

// const client = new SarvamAIClient({
//     apiSubscriptionKey: "SARVAM_API_KEY"
// });

// const response = await client.text.translate({
//     input: `Hey, talk like you normally do.

// Kal office mein 3 meetings thi.
// 2 chai breaks.
// 1 deadline miss hui.
// Aur haan — salary ₹45,000 credit ho gayi 😌

// Write it in Hindi, English, Tamil, Telugu — or mix it freely.
// See how:
// "₹45,000"
// becomes
// "४५,००० रुपये"

// Choose your tone (Formal, Modern Colloquial, Classical Colloquial, Code Mixed),
// pick numerals (Native or International),
// and adjust speaker gender where it fits.

// Sarvam understands real Indian language.
// Not clean. Not perfect. Just real.

// Go ahead.
// Type it how you'd say it.`,
//     source_language_code: "en-IN",
//     target_language_code: "hi-IN",
//     speaker_gender: "Male",
//     mode: "formal",
//     model: "mayura:v1",
//     enable_preprocessing: false,
//     numerals_format: "native"
// });

// console.log(response);