import { Client } from "@elastic/elasticsearch";
import dotenv from "dotenv";
dotenv.config();

export const es = new Client({
  node: process.env.ES_NODE || "http://elasticsearch:9200"
});

export async function waitForES(retries = 20, delay = 2000) {
  for (let i = 0; i < retries; i++) {
    try {
      const health = await es.cluster.health();
      console.log("Elasticsearch is ready:", health.status || "unknown");
      return;
    } catch (err) {
      console.log("Waiting for Elasticsearch...");
      await new Promise((r) => setTimeout(r, delay));
    }
  }
  throw new Error("Elasticsearch not ready after multiple retries");
}
