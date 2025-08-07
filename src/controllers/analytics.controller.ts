import { prisma } from "../../lib/prisma"


export class AnalyticsController {
  // Get category distribution for pie chart
  static async getCategoryDistribution() {
    try {
      const categoryStats = await prisma.categories.findMany({
        include: {
          _count: {
            select: {
              products: true,
            },
          },
        },
      })

      const total = categoryStats.reduce((sum, cat) => sum + cat._count.products, 0)

      const colors = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8", "#82CA9D"]

      return categoryStats.map((category, index) => ({
        name: category.name,
        value: Math.round((category._count.products / total) * 100),
        color: colors[index % colors.length],
      }))
    } catch (error) {
      console.error("Error fetching category distribution:", error)
      throw new Error("Failed to fetch category distribution")
    }
  }

  // Get business metrics
  static async getBusinessMetrics() {
    try {
      const [avgOrderValue, totalOrders, totalRevenue, totalUsers, returningCustomers] = await Promise.all([
        prisma.payments.aggregate({
          _avg: { amount: true },
          where: { status: "completed" },
        }),
        prisma.orders.count(),
        prisma.payments.aggregate({
          _sum: { amount: true },
          where: { status: "completed" },
        }),
        prisma.users.count(),
        prisma.users.count({
          where: {
            checkouts: {
              some: {
                orders: {
                  some: {
                    id: { gt: 0 },
                  },
                },
              },
            },
          },
        }),
      ])

      // Calculate conversion rate (assuming website visitors data exists)
      const conversionRate = 3.2 // This would need to be calculated from actual visitor data

      // Calculate customer retention rate
      const retentionRate = totalUsers > 0 ? (returningCustomers / totalUsers) * 100 : 0

      // Calculate return rate from refunds
      const refundCount = await prisma.refunds.count()
      const returnRate = totalOrders > 0 ? (refundCount / totalOrders) * 100 : 0

      return {
        avgOrderValue: avgOrderValue._avg.amount || 0,
        conversionRate,
        customerRetention: Math.round(retentionRate * 100) / 100,
        returnRate: Math.round(returnRate * 100) / 100,
      }
    } catch (error) {
      console.error("Error fetching business metrics:", error)
      throw new Error("Failed to fetch business metrics")
    }
  }

  // Get sales trends for bar chart
  static async getSalesTrends() {
    try {
      const sixMonthsAgo = new Date()
      sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6)

      const salesData = (await prisma.$queryRaw`
        SELECT 
          DATE_TRUNC('month', paid_at) as month,
          SUM(amount) as sales
        FROM payments 
        WHERE status = 'completed' 
          AND paid_at >= ${sixMonthsAgo}
        GROUP BY DATE_TRUNC('month', paid_at)
        ORDER BY month
      `) as Array<{ month: Date; sales: number }>

      return salesData.map((item) => ({
        month: item.month.toLocaleDateString("en-US", { month: "short" }),
        sales: Number(item.sales),
      }))
    } catch (error) {
      console.error("Error fetching sales trends:", error)
      throw new Error("Failed to fetch sales trends")
    }
  }
}
