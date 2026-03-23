import { vectorStore } from "../lib/vectorstore.js";


export const SearchInVectorDB = async (Query,quantity) => {
    const context = await vectorStore.similaritySearch(Query, quantity);
    return context
}