import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";

export const splitter = new RecursiveCharacterTextSplitter({ chunkSize: 700, chunkOverlap: 100 })
// console.log(texts)