import express from "express";
import { ZonesService } from "../services/zones.service";

const router = express.Router();

router.get("/", async (req, res) => {
  const zones = await ZonesService.listZones();
  res.json(zones);
});

router.post("/", async (req, res) => {
  const { name, capacity, type } = req.body;

  if (!name || !capacity || !type) {
    return res.status(400).json({ message: "Missing fields" });
  }

  const zone = await ZonesService.createZone({ name, capacity, type });
  res.status(201).json(zone);
});

export default router;
