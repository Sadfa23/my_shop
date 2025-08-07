import { NextRequest,  NextResponse } from "next/server";
import { prisma } from "../../../../../lib/prisma";

export async function GET(req: NextRequest, {params}: {params: {id: string}}) {
    try {
        const subCategory = await prisma.sub_categories.findUnique({
            where: {id : parseInt(params.id)},
            include: {categories: true, products: true}
        });
        if (!subCategory) return NextResponse.json({error:"Not Found"}, {status: 404})
        return NextResponse.json(subCategory)
    } catch (error) {
        console.log('Error fetching sub-category', error)
        NextResponse.json({error: 'Internal Server Error'}, {status: 500})
    }
}

export async function PUT(req: NextRequest, {params}: {params: {id: string}}) {
    try {
        const data = await req.json();
        const updated = await prisma.sub_categories.update({
            where: {id: parseInt(params.id)},
            data
        })
        return NextResponse.json(updated)
    } catch (error) {
        console.log('Error fetching sub-category', error)
        NextResponse.json({error: `Failed to update sub-category`}, {status: 500})
    }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
    try {
        await prisma.sub_categories.delete({ where: { id: parseInt(params.id) } });
        return NextResponse.json({ message: 'Sub-category deleted' }); 
    } catch (error) {
        console.log("Error deleting subcategory", error)
        return NextResponse.json({ message: 'Failed to delete sub-category' }); 
    }  
  }