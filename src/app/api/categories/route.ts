import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";

export async function GET() {
    try {
        const categories = await prisma.categories.findMany({
            include: {sub_categories: true, products: true}
        })
        return NextResponse.json(categories)
    } catch (error) {
        return NextResponse.json({error: 'Failed to fetch categories'}, {status: 500})
    }
}

export async function POST(req: NextRequest) {
    try {
        const data = await req.json();
        const category = await prisma.categories.create({data})
        return NextResponse.json(category)
    } catch (error) {
        return NextResponse.json({error: 'Failed to create category'}, {status: 500})
    }
}