import { NextRequest, NextResponse } from "next/server";
import userSchema                    from "../schema";

import prisma                        from "@/prisma/client";

interface Props {
    params : Promise<{
        userId : string;
    }>;
}

export async function GET(request: NextRequest, { params }: Props) {

    const { userId } = await params;

    const user = await prisma.user.findUnique({
        where: { id: userId },
    });

    if (!user) {
        return NextResponse.json({ error: "User not found" }, { status: 404});
    }

    return NextResponse.json(user);
}

export async function PATCH(request: NextRequest, { params }: Props) {
    const { userId } = await params;
    const data       = await request.json();

    const validation = userSchema.safeParse(data);

    if (!validation.success) {
        return NextResponse.json(validation.error.issues, { status: 400 });
    }

    const user = await prisma.user.findUnique({
        where: { id: userId },
    });

    if (!user) {
        return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const updatedUser = await prisma.user.update({
        where: { id: userId },
        data: {
            name  : data.name,
            email : data.email,
        },
    });
    // Here you would typically update the user in a database
    return NextResponse.json(updatedUser, { status: 200 });
}

export async function DELETE(request: NextRequest, { params }: Props) {
    const { userId } = await params;

    const user = await prisma.user.findUnique({
        where: { id: userId },
    });

    if (!user) {
        return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    await prisma.user.delete({
        where: { id: userId },
    });

    // Here you would typically delete the user from a database
    return NextResponse.json({ message: "User deleted successfully" }, { status: 200 });
}
