import { prisma } from "../../lib/prisma"

export class OrdersController {
  // Get order statistics
  static async getOrderStats() {
    try {
      const [totalOrders, pendingOrders, shippedOrders, completedOrders] = await Promise.all([
        prisma.orders.count(),
        prisma.orders.count({ where: { status: "pending" } }),
        prisma.orders.count({ where: { status: "shipped" } }),
        prisma.orders.count({ where: { status: "completed" } }),
      ])

      return {
        totalOrders,
        pendingOrders,
        shippedOrders,
        completedOrders,
      }
    } catch (error) {
      console.error("Error fetching order stats:", error)
      throw new Error("Failed to fetch order statistics")
    }
  }

  // Get all orders with pagination
  static async getOrders(page = 1, limit = 10, status?: string) {
    try {
      const skip = (page - 1) * limit

      const whereClause = status ? { status } : {}

      const [orders, totalCount] = await Promise.all([
        prisma.orders.findMany({
          skip,
          take: limit,
          where: whereClause,
          include: {
            checkouts: {
              include: {
                users: {
                  include: {
                    user_profiles: true,
                  },
                },
                payments: true,
              },
            },
            order_items: {
              include: {
                product_variants: {
                  include: {
                    products: true,
                  },
                },
              },
            },
          },
          orderBy: { created_at: "desc" },
        }),
        prisma.orders.count({ where: whereClause }),
      ])

      const formattedOrders = orders.map((order) => {
        const totalAmount = order.checkouts.payments.reduce((sum, payment) => sum + payment.amount, 0)
        const customer = order.checkouts.users.user_profiles[0]?.username || order.checkouts.users.email

        return {
          id: order.id,
          customer,
          customerEmail: order.checkouts.users.email,
          total: totalAmount,
          status: order.status,
          date: order.created_at.toISOString().split("T")[0],
          itemCount: order.order_items.length,
          paymentMethod: order.checkouts.payment_method,
          shippingMethod: order.checkouts.shipping_method,
        }
      })

      return {
        orders: formattedOrders,
        totalCount,
        totalPages: Math.ceil(totalCount / limit),
        currentPage: page,
      }
    } catch (error) {
      console.error("Error fetching orders:", error)
      throw new Error("Failed to fetch orders")
    }
  }

  // Get order by ID
  static async getOrderById(id: number) {
    try {
      const order = await prisma.orders.findUnique({
        where: { id },
        include: {
          checkouts: {
            include: {
              users: {
                include: {
                  user_profiles: true,
                  addresses: true,
                },
              },
              payments: true,
            },
          },
          order_items: {
            include: {
              product_variants: {
                include: {
                  products: {
                    include: {
                      product_media: true,
                    },
                  },
                },
              },
            },
          },
          refunds: true,
        },
      })

      if (!order) {
        throw new Error("Order not found")
      }

      return order
    } catch (error) {
      console.error("Error fetching order by ID:", error)
      throw new Error("Failed to fetch order")
    }
  }

  // Update order status
  static async updateOrderStatus(id: number, status: string) {
    try {
      const order = await prisma.orders.update({
        where: { id },
        data: { status },
        include: {
          checkouts: {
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

      return order
    } catch (error) {
      console.error("Error updating order status:", error)
      throw new Error("Failed to update order status")
    }
  }
}
