import express from "express"
import { SearchInRAGwithLLM } from "./pdf/SearchInRAG.js"
import { addPDFinVectorDB } from "./pdf/AddPDFinVectorDB.js"

const app = express()

app.use(express.json())

app.listen(3000,async () => {
    console.log("APP is listening on port 3000")
})

app.post("/chatpdf", async (req,res) => {
    const {Query} = req.body
    const response = await SearchInRAGwithLLM(Query)
    res.status(200).json(
        {"msg":response.content}
    )
})

app.post("/addpdf", async (req,res) => {
    const {pdf} = req.body
    const response = await addPDFinVectorDB(pdf)
        res.status(200).json(
        {"msg":"PDF Added in Vector DB"}
    )
})