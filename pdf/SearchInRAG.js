import { SearchInVectorDB } from "../Action/SimilaritySearch.js";
import { LLMcallWithRAG } from "../Action/llmCallWithRAG.js";

export const SearchInRAGwithLLM = async (Query) => {
    const context = await SearchInVectorDB(Query,7)
    const llmResponse = await LLMcallWithRAG(Query,context)
    return llmResponse
}

