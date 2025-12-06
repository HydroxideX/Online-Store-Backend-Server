import { getDB } from "../db/mongo.js";
import { es } from "../db/es.js";

export async function getItems(req, res) {
  const db = getDB();
  const { search, attributes } = req.query;

  const must = [];
  if (search) {
    must.push({
      multi_match: {
        query: search,
        fields: ["name^3", "description"],
        fuzziness: "AUTO"
      }
    });
  }

    if (attributes) {
      const attrArray = attributes.split(",").map(a => a.trim());
      must.push({
          bool: {
          must: attrArray.map(attr => ({ term: { attributes: attr } }))
          }
      });
    }

  try {
    const { hits } = await es.search({
      index: "items",
      size: 100,
      query: must.length ? { bool: { must } } : { match_all: {} },
      sort: [{ salesCount: { order: "desc" } }]
    });

    const results = hits.hits.map(hit => ({
      _id: hit._id,
      ...hit._source
    }));

    return res.json(results);
  } catch (err) {
    console.warn("ES search failed, falling back to MongoDB:", err.message || err);
    const query = {};
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } }
      ];
    }
    if (attributes) {
      query.attributes = { $all: attributes.split(",").map(a => a.trim()) };
    }

    const results = await db.collection("items").find(query).sort({ salesCount: -1 }).toArray();
    return res.json(results);
  }
}

export async function addItem(req, res) {
  try {
    const db = getDB();
    const { name, description, salesCount = 0, attributes = [] } = req.body;
    const item = { name, description, salesCount, attributes };

    const mongoResult = await db.collection("items").insertOne(item);

    const esDoc = { name, description, salesCount, attributes };

    await es.index({
      index: "items",
      id: mongoResult.insertedId.toString(),
      document: esDoc,
      refresh: "wait_for"
    });

    return res.json({ insertedId: mongoResult.insertedId });
  } catch (err) {
    console.error("Dual write failed:", err);
    return res.status(500).json({ error: err.message || "Server error" });
  }
}
