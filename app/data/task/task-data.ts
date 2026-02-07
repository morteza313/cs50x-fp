"use server";
import { getSession } from "@/app/utils/auth";
import { prisma } from "@/app/utils/db"

export async function getUserTasksAction({ userId }: { userId: string }) {
    try {
        const res = await prisma.task
            .findMany({
                where: { userId }
            })
        if (!res) {
            return { error: "Nothing found", data: [] }
        }
        return { error: null, data: res }
    } catch (err) {
        return { error: "Error fetching tasks", data: null }
    }
}


export async function createTaskAction(title: string) {
    try {
        const session = await getSession();
        if (!session) return { error: "Unauthorized", data: null };

        const newTask = await prisma.task.create({
            data: {
                title,
                userId: session.userId,
                completed: false,
            },
        });

        return { error: null, data: newTask };
    } catch (error) {
        return { error: "Failed to create task", data: null };
    }
}


export async function deleteTaskAction(taskId: string) {
    try {
        await prisma.task.delete({ where: { id: taskId } });
        return { success: true };
    } catch (error) {
        return { error: "Could not delete task" };
    }
}

export async function toggleTaskAction(taskId: string, completed: boolean) {
    try {
        const updated = await prisma.task.update({
            where: { id: taskId },
            data: { completed: !completed } // Flips the current state
        });
        return { data: updated };
    } catch (error) {
        return { error: "Could not update task" };
    }
}

export async function updateTaskAction(id: string, newTitle: string) {
    try {
        const updated = await prisma.task.update({
            where: { id },
            data: { title: newTitle },
        });
        return { data: updated, error: null };
    } catch (error) {
        return { error: "Failed to update task", data: null };
    }
}