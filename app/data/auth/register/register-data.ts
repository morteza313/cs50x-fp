"use server";
import bcrypt from "bcrypt";
import { prisma } from "@/app/utils/db";
import { encrypt, SetSession } from "@/app/utils/auth";
import { redirect } from "next/navigation";

export async function RegisterAction(values: any) {
    const { email, password } = values;

    // 1. Check if user already exists
    const existingUser = await prisma.user.findUnique({
        where: { email }
    });

    if (existingUser) {
        return { error: "User already exists with this email.", data: null };
    }

    // 2. Hash the password
    // Cost factor 10 is standard for a good balance of speed and security
    const hashedPassword = await bcrypt.hash(password, 10);

    try {
        // 3. Create the user in SQLite
        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
            },
        });

        // 4. Create the session (Same logic as login)
        const expires = new Date(Date.now() + 2 * 60 * 60 * 1000); // 2 hours
        const session = await encrypt({ userId: user.id, email: user.email, expires });

        // 5. Set the cookie
        await SetSession(session, expires);

    } catch (error) {
        return { error: "Something went wrong during registration." };
    }

    // 6. Redirect to dashboard
    redirect("/");
}