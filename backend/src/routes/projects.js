"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const client_1 = require("@prisma/client");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
const prisma = new client_1.PrismaClient();
// Get all projects
router.get("/", auth_1.authenticate, async (req, res) => {
    try {
        const projects = await prisma.project.findMany({
            include: { tasks: true },
        });
        res.json(projects);
    }
    catch (error) {
        res.status(500).json({ error: "Failed to fetch projects" });
    }
});
// Create a project (Admin only)
router.post("/", auth_1.authenticate, auth_1.authorizeAdmin, async (req, res) => {
    const { name, description } = req.body;
    try {
        const project = await prisma.project.create({
            data: { name, description },
        });
        res.json(project);
    }
    catch (error) {
        res.status(500).json({ error: "Failed to create project" });
    }
});
// Get single project details
router.get("/:id", auth_1.authenticate, async (req, res) => {
    try {
        const project = await prisma.project.findUnique({
            where: { id: req.params.id },
            include: {
                tasks: {
                    include: { assignedTo: { select: { id: true, name: true, email: true } } },
                },
            },
        });
        if (!project)
            return res.status(404).json({ error: "Project not found" });
        res.json(project);
    }
    catch (error) {
        res.status(500).json({ error: "Failed to fetch project" });
    }
});
exports.default = router;
//# sourceMappingURL=projects.js.map