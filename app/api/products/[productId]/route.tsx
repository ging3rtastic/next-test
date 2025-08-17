import { NextRequest, NextResponse }    from "next/server";
import productSchema                    from "../schema";

import prisma                           from "@/prisma/client";

interface Props {
    params : Promise<{
        productId : string;
    }>;
}

// export async function GET(request: NextRequest, { params }: Props) {
//     const { productId } = await params;

//     const product = await prisma.product.findUnique({
//         where: { id: Number(productId) }   
//     });

//     if (!product) {
//         return NextResponse.json({ error: "Product not found" }, { status: 404 });
//     }

//     return NextResponse.json(product);
// }

// export async function PATCH(request: NextRequest, { params }: Props) {
//     const { productId } = await params;
//     const data          = await request.json();

//     const validation = productSchema.safeParse(data);

//     if (!validation.success) {
//         return NextResponse.json(validation.error.issues, { status: 400 });
//     }

//     const product = await prisma.product.update({
//         where: { id: Number(productId) },
//         data: {
//             name        : data.name,
//             price       : data.price,
//             description : data.description || undefined // Optional field
//         }
//     });

//     if (!product) {
//         return NextResponse.json({ error: "Product not found" }, { status: 404 });
//     }

//     const updatedProduct = await prisma.product.update({
//         where: { id: Number(productId) },
//         data: {
//             name        : data.name,
//             price       : data.price,
//             description : data.description || undefined // Optional field
//         }
//     });

//     // Here you would typically update the product in a database
//     return NextResponse.json(updatedProduct, { status: 200 });
// }

// export async function DELETE(request: NextRequest, { params }: Props) {
//     const { productId } = await params;

//     const product = await prisma.product.findUnique({
//         where: { id: Number(productId) }
//     });

//     if (!product) {
//         return NextResponse.json({ error: "Product not found" }, { status: 404 });
//     }

//     await prisma.product.delete({
//         where: { id: Number(productId) }
//     });

//     // Here you would typically delete the product from a database
//     return NextResponse.json({}, { status: 200 });
// }