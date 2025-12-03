import express from "express";
import { ContainersService } from "../services/containers.service";

const router = express.Router();

router.get("/", async (req, res) => {
  const containers = await ContainersService.listContainers();
  res.json(containers);
});

router.post("/", async (req, res) => {
  try {
    const { number, type, status, zoneId } = req.body;

    const container = await ContainersService.createContainer({
      number,
      type,
      status,
      zoneId,
    });

    res.status(201).json(container);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
});

router.patch("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { status } = req.body;

    const updated = await ContainersService.updateStatus(id, status);
    res.json(updated);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
});

export default router;
