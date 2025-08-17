import { NextRequest, NextResponse }    from "next/server";
import productSchema                    from "./schema";

import prisma                           from "@/prisma/client";

// export async function GET(request: NextRequest) {

//     const products = await prisma.product.findMany();

//     return NextResponse.json(products, { status: 200 });

// }

// export async function POST(request: NextRequest) {
//     const data = await request.json();

//     const validation = productSchema.safeParse(data);

//     if (!validation.success) {
//         return NextResponse.json(validation.error.issues, { status: 400 });
//     }

//     const product = await prisma.product.create({
//         data: {
//             name  : data.name,
//             price : data.price
//         }
//     });

//     // Here you would typically save the product to a database
//     return NextResponse.json(product, { status: 201 });
// }