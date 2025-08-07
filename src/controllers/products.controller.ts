import { prisma } from "../../lib/prisma"

export class ProductsController {
  // Get all products with pagination and search
  static async getProducts(page = 1, limit = 10, search?: string, categoryId?: number) {
    try {
      const skip = (page - 1) * limit

      const whereClause: any = {}

      if (search) {
        whereClause.OR = [
          { name: { contains: search, mode: "insensitive" as const } },
          { brand: { contains: search, mode: "insensitive" as const } },
          { description: { contains: search, mode: "insensitive" as const } },
        ]
      }

      if (categoryId) {
        whereClause.category_id = categoryId
      }

      const [products, totalCount] = await Promise.all([
        prisma.products.findMany({
          skip,
          take: limit,
          where: whereClause,
          include: {
            categories: true,
            sub_categories: true,
            product_variants: {
              include: {
                inventory: true,
              },
            },
            product_media: true,
            product_reviews: true,
          },
          orderBy: { created_at: "desc" },
        }),
        prisma.products.count({ where: whereClause }),
      ])

      const formattedProducts = products.map((product) => {
        const totalStock = product.product_variants.reduce(
          (sum, variant) => sum + (variant.inventory?.quantity || 0),
          0,
        )
        const minPrice = Math.min(...product.product_variants.map((v) => v.price))

        return {
          id: product.id,
          name: product.name,
          brand: product.brand,
          category: product.categories.name,
          subCategory: product.sub_categories.name,
          price: minPrice,
          stock: totalStock,
          status: totalStock > 0 ? (totalStock < 30 ? "low_stock" : "active") : "out_of_stock",
          image: product.product_media[0]?.url || null,
          reviewCount: product.product_reviews.length,
          averageRating:
            product.product_reviews.length > 0
              ? product.product_reviews.reduce((sum, review) => sum + review.rating, 0) / product.product_reviews.length
              : 0,
        }
      })

      return {
        products: formattedProducts,
        totalCount,
        totalPages: Math.ceil(totalCount / limit),
        currentPage: page,
      }
    } catch (error) {
      console.error("Error fetching products:", error)
      throw new Error("Failed to fetch products")
    }
  }

  // Get product by ID
  static async getProductById(id: number) {
    try {
      const product = await prisma.products.findUnique({
        where: { id },
        include: {
          categories: true,
          sub_categories: true,
          product_attributes: true,
          product_variants: {
            include: {
              inventory: true,
            },
          },
          product_media: true,
          product_reviews: {
            include: {
              users: {
                include: {
                  user_profiles: true,
                },
              },
            },
          },
        },
      })

      if (!product) {
        throw new Error("Product not found")
      }

      return product
    } catch (error) {
      console.error("Error fetching product by ID:", error)
      throw new Error("Failed to fetch product")
    }
  }

  // Create new product
  static async createProduct(productData: {
    name: string
    description: string
    brand: string
    category_id: number
    sub_category_id: number
    attributes?: {
      features: string
      care_instructions: string
      material: string
    }
    variants: Array<{
      size: string
      color: string
      sku: string
      price: number
      quantity: number
    }>
    media?: Array<{
      media_type: string
      url: string
      alt_text: string
    }>
  }) {
    try {
      const product = await prisma.products.create({
        data: {
          name: productData.name,
          description: productData.description,
          brand: productData.brand,
          category_id: productData.category_id,
          sub_category_id: productData.sub_category_id,
          created_at: new Date(),
          product_attributes: productData.attributes
            ? {
                create: productData.attributes,
              }
            : undefined,
          product_variants: {
            create: productData.variants.map((variant) => ({
              size: variant.size,
              color: variant.color,
              sku: variant.sku,
              price: variant.price,
              inventory: {
                create: {
                  quantity: variant.quantity,
                  in_stock: variant.quantity > 0,
                },
              },
            })),
          },
          product_media: productData.media
            ? {
                create: productData.media,
              }
            : undefined,
        },
        include: {
          categories: true,
          sub_categories: true,
          product_variants: {
            include: {
              inventory: true,
            },
          },
        },
      })

      return product
    } catch (error) {
      console.error("Error creating product:", error)
      throw new Error("Failed to create product")
    }
  }

  // Update product
  static async updateProduct(
    id: number,
    productData: {
      name?: string
      description?: string
      brand?: string
      category_id?: number
      sub_category_id?: number
    },
  ) {
    try {
      const product = await prisma.products.update({
        where: { id },
        data: productData,
        include: {
          categories: true,
          sub_categories: true,
          product_variants: {
            include: {
              inventory: true,
            },
          },
        },
      })

      return product
    } catch (error) {
      console.error("Error updating product:", error)
      throw new Error("Failed to update product")
    }
  }

  // Delete product
  static async deleteProduct(id: number) {
    try {
      await prisma.products.delete({
        where: { id },
      })
      return { success: true }
    } catch (error) {
      console.error("Error deleting product:", error)
      throw new Error("Failed to delete product")
    }
  }

  // Get categories
  static async getCategories() {
    try {
      const categories = await prisma.categories.findMany({
        include: {
          sub_categories: true,
          _count: {
            select: {
              products: true,
            },
          },
        },
      })

      return categories
    } catch (error) {
      console.error("Error fetching categories:", error)
      throw new Error("Failed to fetch categories")
    }
  }
}
