import { QdrantVectorStore } from "@langchain/qdrant";
import { embeddings } from "./embedding.js";

export const vectorStore = await QdrantVectorStore.fromExistingCollection(embeddings, {
  url:"http://localhost:6333",
  collectionName: "langchainjs-testing",
});

