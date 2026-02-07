'use server';

import { encrypt, SetSession } from "@/app/utils/auth";
import { prisma } from "@/app/utils/db";
import bcrypt from "bcrypt";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function LoginAction(formData: any) {
    const { email, password } = formData;

    const user = await prisma.user.findUnique({ where: { email } });

    if (!user || !(await bcrypt.compare(password, user.password))) {
        return { error: "Invalid email or password", data: null };
    }

    // Create the session
    const expires = new Date(Date.now() + 2 * 60 * 60 * 1000); // 2 hours from now
    const session = await encrypt({ userId: user.id, email: user.email, expires });

    // Save in a secure HttpOnly cookie
    await SetSession(session, expires);

    redirect("/");
}