import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { authenticate, authorizeAdmin } from "../middleware/auth";

const router = Router();
const prisma = new PrismaClient();

// Get all projects
router.get("/", authenticate, async (req, res) => {
  try {
    const projects = await prisma.project.findMany({
      include: { tasks: true },
    });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch projects" });
  }
});

// Create a project (Admin only)
router.post("/", authenticate, authorizeAdmin, async (req, res) => {
  const { name, description } = req.body;
  try {
    const project = await prisma.project.create({
      data: { name, description },
    });
    res.json(project);
  } catch (error) {
    res.status(500).json({ error: "Failed to create project" });
  }
});

// Get single project details
router.get("/:id", authenticate, async (req, res) => {
  try {
    const project = await prisma.project.findUnique({
      where: { id: req.params.id as string },
      include: {
        tasks: {
          include: { assignedTo: { select: { id: true, name: true, email: true } } },
        },
      },
    });
    if (!project) return res.status(404).json({ error: "Project not found" });
    res.json(project);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch project" });
  }
});

export default router;
