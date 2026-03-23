import { llm } from "../Config/llm.js";

export const LLMcallWithRAG = async (Query, context) => {
    const llmResponse = await llm.invoke(`
    User Question:${Query}
    and context from RAG is ${JSON.stringify(context)}
    `)
    return llmResponse
}