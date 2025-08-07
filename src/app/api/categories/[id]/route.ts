import { NextResponse, NextRequest } from "next/server";
import { prisma } from "../../../../../lib/prisma";


export async function GET(req:NextRequest, {params}: {params: {id: string}}) {
    const category = await prisma.categories.findUnique({
        where: {id: parseInt(params.id)},
        include: {sub_categories: true, products: true}
    });
    return category 
    ? NextResponse.json(category) 
    : NextResponse.json({error: "Not Found"}, {status: 404})
}

export async function PUT(req: NextRequest, {params}: {params: {id: string}}) {
    const data = await req.json(); // {name: "updated name"}
    const category = await prisma.categories.update({
        where: {id: parseInt(params.id)},
        data,
    })
    return category 
    ? NextResponse.json(category)
    : NextResponse.json({error: 'Failed to update category'})
}

export async function DELETE(req: NextRequest, {params}: {params: {id: string}}) {
    try {
        await prisma.categories.delete({
            where: {id: parseInt(params.id)},
        })
        return NextResponse.json({message: "Category deleted successfully"})
    } catch (error) {
        return NextResponse.json({error:"Error deleting category"}, {status: 500})
    }
}