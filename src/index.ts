import "dotenv/config";
import { sequelize } from "@models/index.js";

import httpServer from "@/app.js";

const PORT = process.env.SERVER_PORT || 5000;

const start = async () => {
  try {
    await sequelize.authenticate();
    console.log("Connected to PostgreSQL via Sequelize.");

    console.log("Database models synchronized successfully.");

    httpServer.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.log("Failed to start server:", error);
    process.exit(1);
  }
};

start();
