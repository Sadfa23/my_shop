import { NextResponse, NextRequest } from "next/server";
import { prisma } from "../../../../../lib/prisma";
import { error } from "console";

export async function GET(req: NextRequest, {params}: {params : {id: string}}) {
    try {
        const product = await prisma.products.findUnique({
            where:  {id: parseInt(params.id)},
            include: {
                product_media: true,
                product_variants: true,
                product_attributes: true,
                product_reviews: true,
                categories: true,
                sub_categories: true
            },
        });
        if (!product) {
            return NextResponse.json({error: 'Product not found'}, {status: 404})
        }

        return NextResponse.json(product)
    } catch (error) {
        console.log('GET /api/products/[id] error:', error)
        return NextResponse.json({ error: 'Failed to fetch product' }, { status: 500 });
    }
}

export async function PUT(req: NextRequest, {params}: {params : {id: string}}) {
    try {
        const data = await req.json();
        const updatedProduct = await prisma.products.update({
            where: {id: parseInt(params.id)},
            data
        })
        return NextResponse.json(updatedProduct)
    } catch (error) {
        console.log('PUT /api/products/[id] error:', error)
        return NextResponse.json({error: 'Failed to update product'}, {status: 500})
    }
}


export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const productId = parseInt(id);

  try {
    // Step 1: Get all variant IDs of the product
    const variants = await prisma.product_variants.findMany({
      where: { product_id: productId },
      select: { id: true }
    });

    const variantIds = variants.map((v) => v.id);

    // Step 2: Run all deletions in correct order
    await prisma.$transaction([
      // Delete inventory for each variant
      prisma.inventory.deleteMany({
        where: {
          variant_id: { in: variantIds }
        }
      }),

      // Delete cart items associated with these variants
      prisma.cart_items.deleteMany({
        where: {
          product_variant_id: { in: variantIds }
        }
      }),

      // Delete order items associated with these variants
      prisma.order_items.deleteMany({
        where: {
          product_variant_id: { in: variantIds }
        }
      }),

      // Delete product variants
      prisma.product_variants.deleteMany({
        where: {
          id: { in: variantIds }
        }
      }),

      // Delete product attributes
      prisma.product_attributes.deleteMany({
        where: { product_id: productId }
      }),

      // Delete product media
      prisma.product_media.deleteMany({
        where: { product_id: productId }
      }),

      // Delete product reviews
      prisma.product_reviews.deleteMany({
        where: { product_id: productId }
      }),

      // Finally, delete the product
      prisma.products.delete({
        where: { id: productId }
      })
    ]);

    return NextResponse.json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error('DELETE /api/products/[id] error:', error);
    return NextResponse.json(
      { error: 'Failed to delete product' },
      { status: 500 }
    );
  }
}


/*
export async function DELETE(req: NextResponse, {params}: {params : {id: string}}) {
    try {
        await prisma.products.delete({
            where: {id: parseInt( params.id)}
        })
        return NextResponse.json({ message: 'Product deleted successfully' })
    } catch (error) {
        console.log('DELETE /api/products/[id] error:', error )
        return NextResponse.json({error: 'Failed to delete product'}, {status: 500})
    }
}

export async function DELETE(req: NextRequest, context: { params: { id: string } }) {
    //const { params } = context;
    //const productId = parseInt(params.id);
    const {id} = await context.params;
    const productId = parseInt(id)
  
    try {
      await prisma.$transaction([
        prisma.product_attributes.deleteMany({
          where: { product_id: productId },
        }),
        prisma.product_variants.deleteMany({
            where: { product_id: productId },
          }),
        prisma.product_media.deleteMany({
            where: { product_id: productId },
        }),
        prisma.product_reviews.deleteMany({
            where: { product_id: productId },
          }),
        prisma.products.delete({
          where: { id: productId },
        }),
      ]);
  
      return NextResponse.json({ message: 'Product deleted successfully' });
    } catch (error) {
      console.error('DELETE /api/products/[id] error:', error);
      return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 });
    }
  }
*/