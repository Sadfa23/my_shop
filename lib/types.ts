// Database types based on your Prisma schema

export interface User {
    id: number
    email: string
    phone?: string
    password_hash: string
    user_roles: "USER" | "ADMIN"
    user_profiles: UserProfile[]
    addresses: Address[]
    product_reviews: ProductReview[]
    carts: Cart[]
    checkouts: Checkout[]
    refunds: Refund[]
  }
  
  export interface UserProfile {
    id: number
    user_id: number
    username: string
    profile_image: string
    users: User
  }
  
  export interface Address {
    id: number
    user_id: number
    street: string
    city: string
    postal_code: string
    country: string
    type: string
    users: User
  }
  
  export interface Category {
    id: number
    name: string
    sub_categories: SubCategory[]
    products: Product[]
  }
  
  export interface SubCategory {
    id: number
    name: string
    category_id: number
    categories: Category
    products: Product[]
  }
  
  export interface Product {
    id: number
    name: string
    description: string
    brand: string
    category_id: number
    sub_category_id: number
    created_at: Date
    categories: Category
    sub_categories: SubCategory
    product_attributes: ProductAttribute[]
    product_variants: ProductVariant[]
    product_media: ProductMedia[]
    product_reviews: ProductReview[]
  }
  
  export interface ProductAttribute {
    id: number
    product_id: number
    features: string
    care_instructions: string
    material: string
    products: Product
  }
  
  export interface ProductVariant {
    id: number
    product_id: number
    size: string
    color: string
    sku: string
    price: number
    products: Product
    inventory?: Inventory
    cart_items: CartItem[]
    order_items: OrderItem[]
  }
  
  export interface ProductMedia {
    id: number
    product_id: number
    media_type: string
    url: string
    alt_text: string
    products: Product
  }
  
  export interface ProductReview {
    id: number
    user_id: number
    product_id: number
    rating: number
    comment: string
    created_at: Date
    users: User
    products: Product
  }
  
  export interface Inventory {
    id: number
    variant_id: number
    quantity: number
    in_stock: boolean
    product_variants: ProductVariant
  }
  
  export interface Cart {
    id: number
    user_id: number
    created_at: Date
    users: User
    cart_items: CartItem[]
    checkouts: Checkout[]
  }
  
  export interface CartItem {
    id: number
    cart_id: number
    product_variant_id: number
    quantity: number
    price_at_time: number
    carts: Cart
    product_variants: ProductVariant
  }
  
  export interface Checkout {
    id: number
    user_id: number
    cart_id: number
    payment_method: string
    shipping_method: string
    shipping_cost: number
    created_at: Date
    users: User
    carts: Cart
    orders: Order[]
    payments: Payment[]
  }
  
  export interface Order {
    id: number
    checkout_id: number
    status: string
    created_at: Date
    checkouts: Checkout
    order_items: OrderItem[]
    refunds: Refund[]
  }
  
  export interface OrderItem {
    id: number
    order_id: number
    product_variant_id: number
    quantity: number
    unit_price: number
    orders: Order
    product_variants: ProductVariant
  }
  
  export interface Payment {
    id: number
    checkout_id: number
    amount: number
    refunded_amount: number
    status: string
    transaction_id: string
    paid_at: Date
    checkouts: Checkout
    refunds: Refund[]
  }
  
  export interface Refund {
    id: number
    order_id: number
    payment_id: number
    user_id: number
    reason: string
    refunded_at: Date
    orders: Order
    payments: Payment
    users: User
  }
  