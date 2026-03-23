import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf"
import { llm } from "../Config/llm.js";
import { vectorStore } from "../lib/vectorstore.js";
import { splitDocument } from "../Action/splitDocument.js";
import { SearchInVectorDB } from "../Action/SimilaritySearch.js";
import { LLMcallWithRAG } from "../Action/llmCallWithRAG.js";


export const addPDFinVectorDB = async (pdf) => {

    const loader = new PDFLoader(pdf)
    
    const docs = await loader.load()
    // console.log(docs[0].pageContent)
    
    const texts =await splitDocument(docs)
    
    await vectorStore.addDocuments(texts)
    
}