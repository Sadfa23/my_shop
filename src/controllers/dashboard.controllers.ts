import { prisma } from "../../lib/prisma"


export class DashboardController {
  // Get dashboard overview statistics
  static async getDashboardStats() {
    try {
      const [
        totalUsers,
        totalOrders,
        totalProducts,
        totalRevenue,
        previousMonthUsers,
        previousMonthOrders,
        previousMonthRevenue,
      ] = await Promise.all([
        // Current month stats
        prisma.users.count(),
        prisma.orders.count(),
        prisma.products.count(),
        prisma.payments.aggregate({
          _sum: { amount: true },
          where: { status: "completed" },
        }),

        // Previous month stats for growth calculation
        prisma.users.count({
          where: {
            user_profiles: {
              some: {
                id: {
                  lt: new Date(new Date().setMonth(new Date().getMonth() - 1)),
                },
              },
            },
          },
        }),
        prisma.orders.count({
          where: {
            created_at: {
              lt: new Date(new Date().setMonth(new Date().getMonth() - 1)),
            },
          },
        }),
        prisma.payments.aggregate({
          _sum: { amount: true },
          where: {
            status: "completed",
            paid_at: {
              lt: new Date(new Date().setMonth(new Date().getMonth() - 1)),
            },
          },
        }),
      ])

      // Calculate growth percentages
      const userGrowth = previousMonthUsers > 0 ? ((totalUsers - previousMonthUsers) / previousMonthUsers) * 100 : 0

      const orderGrowth =
        previousMonthOrders > 0 ? ((totalOrders - previousMonthOrders) / previousMonthOrders) * 100 : 0

      const revenueGrowth =
        (previousMonthRevenue._sum.amount || 0) > 0
          ? (((totalRevenue._sum.amount || 0) - (previousMonthRevenue._sum.amount || 0)) /
              (previousMonthRevenue._sum.amount || 0)) *
            100
          : 0

      return {
        totalUsers,
        totalOrders,
        totalProducts,
        totalRevenue: totalRevenue._sum.amount || 0,
        userGrowth: Math.round(userGrowth * 100) / 100,
        orderGrowth: Math.round(orderGrowth * 100) / 100,
        revenueGrowth: Math.round(revenueGrowth * 100) / 100,
      }
    } catch (error) {
      console.error("Error fetching dashboard stats:", error)
      throw new Error("Failed to fetch dashboard statistics")
    }
  }

  // Get recent orders for dashboard
  static async getRecentOrders(limit = 5) {
    try {
      const orders = await prisma.orders.findMany({
        take: limit,
        orderBy: { created_at: "desc" },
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

      return orders.map((order) => ({
        id: order.id,
        customer: order.checkouts.users.user_profiles[0]?.username || order.checkouts.users.email,
        total: order.checkouts.shipping_cost || 0, // You might want to calculate total from order_items
        status: order.status,
        date: order.created_at.toISOString().split("T")[0],
      }))
    } catch (error) {
      console.error("Error fetching recent orders:", error)
      throw new Error("Failed to fetch recent orders")
    }
  }

  // Get top performing products
  static async getTopProducts(limit = 5) {
    try {
      const topProducts = await prisma.order_items.groupBy({
        by: ["product_variant_id"],
        _sum: {
          quantity: true,
          unit_price: true,
        },
        _count: {
          id: true,
        },
        orderBy: {
          _sum: {
            quantity: "desc",
          },
        },
        take: limit,
      })

      const productsWithDetails = await Promise.all(
        topProducts.map(async (item) => {
          const variant = await prisma.product_variants.findUnique({
            where: { id: item.product_variant_id },
            include: {
              products: true,
              inventory: true,
            },
          })

          return {
            id: variant?.products.id || 0,
            name: variant?.products.name || "Unknown Product",
            sales: item._sum.quantity || 0,
            revenue: (item._sum.quantity || 0) * (item._sum.unit_price || 0),
            stock: variant?.inventory?.quantity || 0,
          }
        }),
      )

      return productsWithDetails
    } catch (error) {
      console.error("Error fetching top products:", error)
      throw new Error("Failed to fetch top products")
    }
  }

  // Get monthly sales data for charts
  static async getMonthlySalesData() {
    try {
      const sixMonthsAgo = new Date()
      sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6)

      const salesData = await prisma.payments.groupBy({
        by: ["paid_at"],
        where: {
          status: "completed",
          paid_at: {
            gte: sixMonthsAgo,
          },
        },
        _sum: {
          amount: true,
        },
        _count: {
          id: true,
        },
      })

      // Group by month
      const monthlyData = salesData.reduce((acc: any, payment) => {
        const month = payment.paid_at.toISOString().substring(0, 7) // YYYY-MM format
        if (!acc[month]) {
          acc[month] = { sales: 0, orders: 0 }
        }
        acc[month].sales += payment._sum.amount || 0
        acc[month].orders += payment._count.id
        return acc
      }, {})

      // Convert to array format for charts
      return Object.entries(monthlyData).map(([month, data]: [string, any]) => ({
        month: new Date(month + "-01").toLocaleDateString("en-US", { month: "short" }),
        sales: data.sales,
        orders: data.orders,
      }))
    } catch (error) {
      console.error("Error fetching monthly sales data:", error)
      throw new Error("Failed to fetch monthly sales data")
    }
  }
}
