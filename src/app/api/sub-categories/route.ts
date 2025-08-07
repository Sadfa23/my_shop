import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";


export async function GET() {
    try {
        const subCategories = await prisma.sub_categories.findMany({
            include: {categories: true, products: true}
        })
        return NextResponse.json(subCategories)
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch sub-categories' }, { status: 500 })
    }
}

export async function POST(req: NextRequest) {
    try {
        const data = await req.json() // {name: "Backpacks", category_id: 1}
        const subCategory = await prisma.sub_categories.create({data})
        return NextResponse.json(subCategory);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create sub-category' }, { status: 500 });
    }
}

