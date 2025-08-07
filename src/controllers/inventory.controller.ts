import { prisma } from "../../lib/prisma"

export class InventoryController {
  // Get inventory statistics
  static async getInventoryStats() {
    try {
      const [totalSKUs, lowStockItems, outOfStockItems] = await Promise.all([
        prisma.inventory.count(),
        prisma.inventory.count({
          where: {
            quantity: { lt: 30 },
            in_stock: true,
          },
        }),
        prisma.inventory.count({
          where: { in_stock: false },
        }),
      ])

      return {
        totalSKUs,
        lowStockItems,
        outOfStockItems,
      }
    } catch (error) {
      console.error("Error fetching inventory stats:", error)
      throw new Error("Failed to fetch inventory statistics")
    }
  }

  // Get inventory items with product details
  static async getInventoryItems(page = 1, limit = 10, lowStockOnly = false) {
    try {
      const skip = (page - 1) * limit

      const whereClause = lowStockOnly
        ? {
            quantity: { lt: 30 },
          }
        : {}

      const [inventoryItems, totalCount] = await Promise.all([
        prisma.inventory.findMany({
          skip,
          take: limit,
          where: whereClause,
          include: {
            product_variants: {
              include: {
                products: true,
              },
            },
          },
          orderBy: { quantity: "asc" },
        }),
        prisma.inventory.count({ where: whereClause }),
      ])

      const formattedItems = inventoryItems.map((item) => ({
        id: item.id,
        productName: item.product_variants.products.name,
        sku: item.product_variants.sku,
        size: item.product_variants.size,
        color: item.product_variants.color,
        currentStock: item.quantity,
        reserved: 5, // You might want to calculate this from cart_items or pending orders
        available: item.quantity - 5,
        inStock: item.in_stock,
        status: item.quantity === 0 ? "out_of_stock" : item.quantity < 30 ? "low_stock" : "in_stock",
      }))

      return {
        items: formattedItems,
        totalCount,
        totalPages: Math.ceil(totalCount / limit),
        currentPage: page,
      }
    } catch (error) {
      console.error("Error fetching inventory items:", error)
      throw new Error("Failed to fetch inventory items")
    }
  }

  // Update inventory quantity
  static async updateInventoryQuantity(variantId: number, quantity: number) {
    try {
      const inventory = await prisma.inventory.update({
        where: { variant_id: variantId },
        data: {
          quantity,
          in_stock: quantity > 0,
        },
        include: {
          product_variants: {
            include: {
              products: true,
            },
          },
        },
      })

      return inventory
    } catch (error) {
      console.error("Error updating inventory quantity:", error)
      throw new Error("Failed to update inventory quantity")
    }
  }
}
