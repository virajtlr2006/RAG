import { splitter } from "../lib/textSplitter.js";

export const splitDocument = async (docs) => {
    const texts =await splitter.splitDocuments(docs)
    return texts
}

