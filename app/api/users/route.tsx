import { NextRequest, NextResponse }  from "next/server";
import userSchema                     from "./schema";

import prisma                         from "@/prisma/client";

export async function GET(request: NextRequest) {

  const users = await prisma.user.findMany({
    orderBy: {
      name: 'asc',
    },
  });

  return NextResponse.json(users);
}

export async function POST(request: NextRequest) {
    const data = await request.json();
    console.log("Creating user with data:", data);

    const validation = userSchema.safeParse(data);
    

    if (!validation.success) {
        return NextResponse.json(validation.error.issues, { status: 400 });
    }

    const user = await prisma.user.findUnique({
        where: { email: data.email },
    })

    if (user) {
        return NextResponse.json({ error: "User with this email already exists" }, { status: 400 });
    }

    const newUser = await prisma.user.create({
        data: {
            name  : data.name,
            email : data.email,
        },
    });

    // Here you would typically save the user to a database
    return NextResponse.json(newUser, { status: 201 });
}