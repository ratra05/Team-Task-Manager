"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const client_1 = require("@prisma/client");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
const prisma = new client_1.PrismaClient();
// Get tasks (Admin sees all, Member sees only assigned tasks)
router.get("/", auth_1.authenticate, async (req, res) => {
    try {
        const userRole = req.user?.role;
        const userId = req.user?.id;
        const whereClause = userRole === "ADMIN" ? {} : { assignedToId: userId };
        const tasks = await prisma.task.findMany({
            where: whereClause,
            include: {
                project: { select: { id: true, name: true } },
                assignedTo: { select: { id: true, name: true } }
            },
            orderBy: { createdAt: 'desc' }
        });
        res.json(tasks);
    }
    catch (error) {
        res.status(500).json({ error: "Failed to fetch tasks" });
    }
});
// Create task (Admin only)
router.post("/", auth_1.authenticate, auth_1.authorizeAdmin, async (req, res) => {
    const { title, description, projectId, assignedToId, dueDate } = req.body;
    try {
        const task = await prisma.task.create({
            data: {
                title,
                description,
                projectId,
                assignedToId,
                dueDate: dueDate ? new Date(dueDate) : null,
            },
        });
        res.json(task);
    }
    catch (error) {
        res.status(500).json({ error: "Failed to create task" });
    }
});
// Update task status (Assignee or Admin)
router.patch("/:id/status", auth_1.authenticate, async (req, res) => {
    const { status } = req.body;
    const taskId = req.params.id;
    const userId = req.user?.id;
    const userRole = req.user?.role;
    try {
        const task = await prisma.task.findUnique({ where: { id: taskId } });
        if (!task)
            return res.status(404).json({ error: "Task not found" });
        // Only Admin or the Assignee can update
        if (userRole !== "ADMIN" && task.assignedToId !== userId) {
            return res.status(403).json({ error: "Forbidden to update this task" });
        }
        const updatedTask = await prisma.task.update({
            where: { id: taskId },
            data: { status },
        });
        res.json(updatedTask);
    }
    catch (error) {
        res.status(500).json({ error: "Failed to update task status" });
    }
});
// Delete task (Admin only)
router.delete("/:id", auth_1.authenticate, auth_1.authorizeAdmin, async (req, res) => {
    try {
        await prisma.task.delete({ where: { id: req.params.id } });
        res.json({ message: "Task deleted" });
    }
    catch (error) {
        res.status(500).json({ error: "Failed to delete task" });
    }
});
exports.default = router;
//# sourceMappingURL=tasks.js.map