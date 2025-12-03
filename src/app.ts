import express from "express";
import cors from "cors";
import bodyParser from "body-parser";

import zonesRouter from "./controllers/zones.controller";
import containersRouter from "./controllers/containers.controller";

const app = express();

app.use(cors());
app.use(bodyParser.json());

// Routes
app.use("/zones", zonesRouter);
app.use("/containers", containersRouter);

app.get("/", (req, res) => {
  res.json({ status: "ok" });
});

export default app;
