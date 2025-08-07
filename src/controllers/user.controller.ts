import { prisma } from "../../lib/prisma"

export class UsersController {
  // Get all users with pagination and search
  static async getUsers(page = 1, limit = 10, search?: string) {
    try {
      const skip = (page - 1) * limit

      const whereClause = search
        ? {
            OR: [
              { email: { contains: search, mode: "insensitive" as const } },
              { user_profiles: { some: { username: { contains: search, mode: "insensitive" as const } } } },
            ],
          }
        : {}

      const [users, totalCount] = await Promise.all([
        prisma.users.findMany({
          skip,
          take: limit,
          where: whereClause,
          include: {
            user_profiles: true,
            user_roles: {
              include: {
                roles: true,
              },
            },
          },
          orderBy: { id: "desc" },
        }),
        prisma.users.count({ where: whereClause }),
      ])

      const formattedUsers = users.map((user) => ({
        id: user.id,
        email: user.email,
        phone: user.phone,
        username: user.user_profiles[0]?.username || "N/A",
        profileImage: user.user_profiles[0]?.profile_image || null,
        role: user.user_roles[0]?.roles.role_name || "customer",
        status: "active", // You might want to add a status field to your schema
        joinDate: user.user_profiles[0]?.id ? new Date().toISOString().split("T")[0] : "N/A", // Assuming creation date
      }))

      return {
        users: formattedUsers,
        totalCount,
        totalPages: Math.ceil(totalCount / limit),
        currentPage: page,
      }
    } catch (error) {
      console.error("Error fetching users:", error)
      throw new Error("Failed to fetch users")
    }
  }

  // Get user by ID
  static async getUserById(id: number) {
    try {
      const user = await prisma.users.findUnique({
        where: { id },
        include: {
          user_profiles: true,
          user_roles: {
            include: {
              roles: true,
            },
          },
          addresses: true,
          product_reviews: true,
          carts: true,
          checkouts: true,
        },
      })

      if (!user) {
        throw new Error("User not found")
      }

      return user
    } catch (error) {
      console.error("Error fetching user by ID:", error)
      throw new Error("Failed to fetch user")
    }
  }

  // Create new user
  static async createUser(userData: {
    email: string
    phone?: string
    password_hash: string
    username?: string
    profile_image?: string
    role_id?: number
  }) {
    try {
      const user = await prisma.users.create({
        data: {
          email: userData.email,
          phone: userData.phone,
          password_hash: userData.password_hash,
          user_profiles: userData.username
            ? {
                create: {
                  username: userData.username,
                  profile_image: userData.profile_image || "",
                },
              }
            : undefined,
          user_roles: userData.role_id
            ? {
                create: {
                  role_id: userData.role_id,
                },
              }
            : undefined,
        },
        include: {
          user_profiles: true,
          user_roles: {
            include: {
              roles: true,
            },
          },
        },
      })

      return user
    } catch (error) {
      console.error("Error creating user:", error)
      throw new Error("Failed to create user")
    }
  }

  // Update user
  static async updateUser(
    id: number,
    userData: {
      email?: string
      phone?: string
      username?: string
      profile_image?: string
    },
  ) {
    try {
      const user = await prisma.users.update({
        where: { id },
        data: {
          email: userData.email,
          phone: userData.phone,
          user_profiles:
            userData.username || userData.profile_image
              ? {
                  updateMany: {
                    where: { user_id: id },
                    data: {
                      username: userData.username,
                      profile_image: userData.profile_image,
                    },
                  },
                }
              : undefined,
        },
        include: {
          user_profiles: true,
          user_roles: {
            include: {
              roles: true,
            },
          },
        },
      })

      return user
    } catch (error) {
      console.error("Error updating user:", error)
      throw new Error("Failed to update user")
    }
  }

  // Delete user
  static async deleteUser(id: number) {
    try {
      await prisma.users.delete({
        where: { id },
      })
      return { success: true }
    } catch (error) {
      console.error("Error deleting user:", error)
      throw new Error("Failed to delete user")
    }
  }
}
