import { NextResponse, NextRequest } from "next/server";
import { prisma } from "../../../../lib/prisma";


export async function GET(req: NextRequest) {
    try {
        const products = await prisma.products.findMany({
            include: {
                product_media: true,
                product_variants: true,
                product_attributes: true,
                product_reviews: true,
                categories: true,
                sub_categories: true
            },
            orderBy: {created_at: 'desc'}
        })
        return NextResponse.json(products)
    } catch (error) {
        console.log('GET /api/products error:', error)
        return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 })
    }
}

export async function POST(req:NextRequest) {
    try {
        const data = await req.json()
        const product = await prisma.products.create({
            data
        });
        return NextResponse.json(product)
    } catch (error) {
        console.log('POST /api/products error:', error)
        return NextResponse.json({error: "Failed to create product"}, {status: 500})
    }
}