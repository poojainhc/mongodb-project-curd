const { MongoClient } = require("mongodb");

let dbConnectionurl = "mongodb://127.0.0.1:27017";
const client = new MongoClient(dbConnectionurl);

const dbconn = async () => {
  await client.connect();
  return client.db("newDB");   // 👈 return DB, not client
};

module.exports = {dbconn};
