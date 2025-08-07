import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";
import { getAuthUser } from "../../../../lib/auth";


export async function GET(req: NextRequest) {
    
    try {
        const user = await getAuthUser(req);
        console.log(user)
        // Get most recent cart for user
        /*
        const cart = await prisma.carts.findFirst({
            where: { user_id: parseInt(user.id) },
            orderBy: { created_at: 'desc' },
            include: {
            cart_items: {
                include: {
                product_variants: {
                    include: { products: true }
                }
                }
            }
            }
        });
        */
        return NextResponse.json(user);
    } catch (error) {
        console.log("Error fetching cart", error)
        return NextResponse.json({error: "Unauthorized or error fetching cart"}, {status: 401})
    }
}