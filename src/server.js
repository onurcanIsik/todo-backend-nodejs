require("dotenv").config({ path: __dirname + "/.env" });

const app = require("./app");
const { connectMongo } = require("./db/connectionMongo");

const PORT = process.env.PORT || 3000;

async function start() {
  await connectMongo(process.env.MONGO_URI);

  app.listen(PORT, () => {
    console.log(`🚀 API running on http://localhost:${PORT}`);
  });
}

start();