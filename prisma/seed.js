//const { PrismaClient } = require('@prisma/client');
const { PrismaClient } = require('../src/generated/prisma');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
  console.log('Starting seed process...');

  // Hash password for users
  const hashedPassword = await bcrypt.hash('password123', 10);

  // 1. Create Users
  const users = await Promise.all([
    prisma.users.create({
      data: {
        email: 'john.doe@email.com',
        phone: '+1234567890',
        password_hash: hashedPassword,
        user_roles: 'USER',
      }
    }),
    prisma.users.create({
      data: {
        email: 'jane.smith@email.com',
        phone: '+1987654321',
        password_hash: hashedPassword,
        user_roles: 'USER',
      }
    }),
    prisma.users.create({
      data: {
        email: 'admin@store.com',
        phone: '+1555123456',
        password_hash: hashedPassword,
        user_roles: 'ADMIN',
      }
    }),
    prisma.users.create({
      data: {
        email: 'mike.wilson@email.com',
        phone: '+1444555666',
        password_hash: hashedPassword,
        user_roles: 'USER',
      }
    }),
    prisma.users.create({
      data: {
        email: 'sarah.johnson@email.com',
        phone: '+1777888999',
        password_hash: hashedPassword,
        user_roles: 'USER',
      }
    })
  ]);

  console.log('Created users:', users.length);

  // 2. Create User Profiles
  const userProfiles = await Promise.all([
    prisma.user_profiles.create({
      data: {
        user_id: users[0].id,
        username: 'johndoe_87',
        profile_image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
      }
    }),
    prisma.user_profiles.create({
      data: {
        user_id: users[1].id,
        username: 'janesmith_fashion',
        profile_image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'
      }
    }),
    prisma.user_profiles.create({
      data: {
        user_id: users[2].id,
        username: 'admin_store',
        profile_image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
      }
    }),
    prisma.user_profiles.create({
      data: {
        user_id: users[3].id,
        username: 'mike_tech_guy',
        profile_image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face'
      }
    }),
    prisma.user_profiles.create({
      data: {
        user_id: users[4].id,
        username: 'sarah_bookworm',
        profile_image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
      }
    })
  ]);

  console.log('Created user profiles:', userProfiles.length);

  // 3. Create Addresses
  const addresses = await Promise.all([
    prisma.addresses.create({
      data: {
        user_id: users[0].id,
        street: '123 Main Street',
        city: 'New York',
        postal_code: '10001',
        country: 'USA',
        type: 'home'
      }
    }),
    prisma.addresses.create({
      data: {
        user_id: users[0].id,
        street: '456 Broadway Ave',
        city: 'New York',
        postal_code: '10002',
        country: 'USA',
        type: 'work'
      }
    }),
    prisma.addresses.create({
      data: {
        user_id: users[1].id,
        street: '789 Oak Drive',
        city: 'Los Angeles',
        postal_code: '90210',
        country: 'USA',
        type: 'home'
      }
    }),
    prisma.addresses.create({
      data: {
        user_id: users[3].id,
        street: '321 Pine Street',
        city: 'Chicago',
        postal_code: '60601',
        country: 'USA',
        type: 'home'
      }
    }),
    prisma.addresses.create({
      data: {
        user_id: users[4].id,
        street: '654 Elm Avenue',
        city: 'Seattle',
        postal_code: '98101',
        country: 'USA',
        type: 'home'
      }
    })
  ]);

  console.log('Created addresses:', addresses.length);

  // 4. Create Categories
  const categories = await Promise.all([
    prisma.categories.create({
      data: {
        name: 'Clothing & Fashion'
      }
    }),
    prisma.categories.create({
      data: {
        name: 'Electronics'
      }
    }),
    prisma.categories.create({
      data: {
        name: 'Home & Garden'
      }
    }),
    prisma.categories.create({
      data: {
        name: 'Books & Media'
      }
    }),
    prisma.categories.create({
      data: {
        name: 'Sports & Outdoors'
      }
    })
  ]);

  console.log('Created categories:', categories.length);

  // 5. Create Sub-categories
  const subCategories = await Promise.all([
    // Clothing & Fashion subcategories
    prisma.sub_categories.create({
      data: {
        name: 'Men\'s Clothing',
        category_id: categories[0].id
      }
    }),
    prisma.sub_categories.create({
      data: {
        name: 'Women\'s Clothing',
        category_id: categories[0].id
      }
    }),
    prisma.sub_categories.create({
      data: {
        name: 'Shoes',
        category_id: categories[0].id
      }
    }),
    // Electronics subcategories
    prisma.sub_categories.create({
      data: {
        name: 'Smartphones',
        category_id: categories[1].id
      }
    }),
    prisma.sub_categories.create({
      data: {
        name: 'Laptops',
        category_id: categories[1].id
      }
    }),
    prisma.sub_categories.create({
      data: {
        name: 'Audio',
        category_id: categories[1].id
      }
    }),
    // Home & Garden subcategories
    prisma.sub_categories.create({
      data: {
        name: 'Furniture',
        category_id: categories[2].id
      }
    }),
    prisma.sub_categories.create({
      data: {
        name: 'Kitchen',
        category_id: categories[2].id
      }
    }),
    // Books & Media subcategories
    prisma.sub_categories.create({
      data: {
        name: 'Fiction Books',
        category_id: categories[3].id
      }
    }),
    prisma.sub_categories.create({
      data: {
        name: 'Non-Fiction Books',
        category_id: categories[3].id
      }
    }),
    // Sports & Outdoors subcategories
    prisma.sub_categories.create({
      data: {
        name: 'Fitness Equipment',
        category_id: categories[4].id
      }
    }),
    prisma.sub_categories.create({
      data: {
        name: 'Outdoor Gear',
        category_id: categories[4].id
      }
    })
  ]);

  console.log('Created sub-categories:', subCategories.length);

  // 6. Create Products
  const products = await Promise.all([
    // Men's Clothing
    prisma.products.create({
      data: {
        name: 'Premium Cotton T-Shirt',
        description: 'Comfortable 100% cotton t-shirt with modern fit. Perfect for casual wear.',
        brand: 'ComfortWear',
        category_id: categories[0].id,
        sub_category_id: subCategories[0].id,
        created_at: new Date('2024-01-15')
      }
    }),
    prisma.products.create({
      data: {
        name: 'Classic Denim Jeans',
        description: 'Timeless straight-leg jeans made from premium denim. Durable and stylish.',
        brand: 'DenimCo',
        category_id: categories[0].id,
        sub_category_id: subCategories[0].id,
        created_at: new Date('2024-02-01')
      }
    }),
    // Women's Clothing
    prisma.products.create({
      data: {
        name: 'Elegant Summer Dress',
        description: 'Light and airy summer dress perfect for warm weather. Features floral print.',
        brand: 'SummerStyle',
        category_id: categories[0].id,
        sub_category_id: subCategories[1].id,
        created_at: new Date('2024-03-10')
      }
    }),
    prisma.products.create({
      data: {
        name: 'Professional Blazer',
        description: 'Tailored blazer perfect for business occasions. High-quality fabric and construction.',
        brand: 'BusinessAttire',
        category_id: categories[0].id,
        sub_category_id: subCategories[1].id,
        created_at: new Date('2024-02-20')
      }
    }),
    // Shoes
    prisma.products.create({
      data: {
        name: 'Running Sneakers',
        description: 'High-performance running shoes with advanced cushioning and support.',
        brand: 'SportRun',
        category_id: categories[0].id,
        sub_category_id: subCategories[2].id,
        created_at: new Date('2024-01-25')
      }
    }),
    // Electronics
    prisma.products.create({
      data: {
        name: 'Latest Smartphone Pro',
        description: 'Cutting-edge smartphone with 5G connectivity, triple camera system, and all-day battery.',
        brand: 'TechGiant',
        category_id: categories[1].id,
        sub_category_id: subCategories[3].id,
        created_at: new Date('2024-01-05')
      }
    }),
    prisma.products.create({
      data: {
        name: 'Ultra-thin Laptop',
        description: 'Powerful laptop with 16GB RAM, 512GB SSD, and 14-inch display. Perfect for professionals.',
        brand: 'CompuTech',
        category_id: categories[1].id,
        sub_category_id: subCategories[4].id,
        created_at: new Date('2024-02-15')
      }
    }),
    prisma.products.create({
      data: {
        name: 'Wireless Headphones',
        description: 'Premium noise-cancelling wireless headphones with 30-hour battery life.',
        brand: 'AudioMax',
        category_id: categories[1].id,
        sub_category_id: subCategories[5].id,
        created_at: new Date('2024-03-01')
      }
    }),
    // Home & Garden
    prisma.products.create({
      data: {
        name: 'Modern Coffee Table',
        description: 'Sleek glass-top coffee table with metal legs. Perfect for modern living rooms.',
        brand: 'HomeDesign',
        category_id: categories[2].id,
        sub_category_id: subCategories[6].id,
        created_at: new Date('2024-01-30')
      }
    }),
    prisma.products.create({
      data: {
        name: 'Stainless Steel Blender',
        description: 'High-powered blender with multiple speed settings and dishwasher-safe parts.',
        brand: 'KitchenPro',
        category_id: categories[2].id,
        sub_category_id: subCategories[7].id,
        created_at: new Date('2024-02-25')
      }
    }),
    // Books
    prisma.products.create({
      data: {
        name: 'The Great Adventure Novel',
        description: 'Bestselling fiction novel about courage, friendship, and discovery.',
        brand: 'PublishHouse',
        category_id: categories[3].id,
        sub_category_id: subCategories[8].id,
        created_at: new Date('2024-01-10')
      }
    }),
    prisma.products.create({
      data: {
        name: 'Productivity Mastery Guide',
        description: 'Comprehensive guide to improving productivity and achieving your goals.',
        brand: 'SelfHelp Publishers',
        category_id: categories[3].id,
        sub_category_id: subCategories[9].id,
        created_at: new Date('2024-03-05')
      }
    }),
    // Sports & Outdoors
    prisma.products.create({
      data: {
        name: 'Adjustable Dumbbells Set',
        description: 'Space-saving adjustable dumbbells with weight range from 5-50 lbs each.',
        brand: 'FitGear',
        category_id: categories[4].id,
        sub_category_id: subCategories[10].id,
        created_at: new Date('2024-02-10')
      }
    }),
    prisma.products.create({
      data: {
        name: 'Camping Tent 4-Person',
        description: 'Weatherproof camping tent with easy setup and spacious interior.',
        brand: 'OutdoorLife',
        category_id: categories[4].id,
        sub_category_id: subCategories[11].id,
        created_at: new Date('2024-01-20')
      }
    })
  ]);

  console.log('Created products:', products.length);

  // 7. Create Product Attributes
  const productAttributes = await Promise.all([
    prisma.product_attributes.create({
      data: {
        product_id: products[0].id,
        features: 'Pre-shrunk, tagless, reinforced seams',
        care_instructions: 'Machine wash cold, tumble dry low',
        material: '100% Cotton'
      }
    }),
    prisma.product_attributes.create({
      data: {
        product_id: products[1].id,
        features: 'Five-pocket styling, button fly, belt loops',
        care_instructions: 'Machine wash warm, hang dry',
        material: '98% Cotton, 2% Elastane'
      }
    }),
    prisma.product_attributes.create({
      data: {
        product_id: products[2].id,
        features: 'Floral print, midi length, sleeveless',
        care_instructions: 'Hand wash cold, lay flat to dry',
        material: '95% Polyester, 5% Spandex'
      }
    }),
    prisma.product_attributes.create({
      data: {
        product_id: products[3].id,
        features: 'Two-button closure, lined, shoulder pads',
        care_instructions: 'Dry clean only',
        material: '70% Wool, 30% Polyester'
      }
    }),
    prisma.product_attributes.create({
      data: {
        product_id: products[4].id,
        features: 'Breathable mesh, cushioned sole, reflective details',
        care_instructions: 'Spot clean with damp cloth',
        material: 'Synthetic mesh and rubber'
      }
    }),
    prisma.product_attributes.create({
      data: {
        product_id: products[5].id,
        features: '6.7" display, 128GB storage, Face ID, wireless charging',
        care_instructions: 'Keep dry, avoid extreme temperatures',
        material: 'Aluminum and glass'
      }
    }),
    prisma.product_attributes.create({
      data: {
        product_id: products[6].id,
        features: 'Intel i7 processor, 16GB RAM, 512GB SSD, backlit keyboard',
        care_instructions: 'Keep vents clear, regular software updates',
        material: 'Aluminum chassis'
      }
    }),
    prisma.product_attributes.create({
      data: {
        product_id: products[7].id,
        features: 'Active noise cancellation, 30hr battery, quick charge',
        care_instructions: 'Clean with soft dry cloth',
        material: 'Premium plastic and metal'
      }
    }),
    prisma.product_attributes.create({
      data: {
        product_id: products[8].id,
        features: 'Tempered glass top, powder-coated legs, modern design',
        care_instructions: 'Clean with glass cleaner and soft cloth',
        material: 'Tempered glass and steel'
      }
    }),
    prisma.product_attributes.create({
      data: {
        product_id: products[9].id,
        features: '1000W motor, 6 speed settings, pulse function',
        care_instructions: 'Dishwasher safe parts, wipe base with damp cloth',
        material: 'Stainless steel and BPA-free plastic'
      }
    })
  ]);

  console.log('Created product attributes:', productAttributes.length);

  // 8. Create Product Variants
  const productVariants = [];
  
  // T-shirt variants (different sizes and colors)
  const tshirtVariants = await Promise.all([
    prisma.product_variants.create({
      data: {
        product_id: products[0].id,
        size: 'S',
        color: 'Navy Blue',
        sku: 'TS-NB-S-001',
        price: 29.99
      }
    }),
    prisma.product_variants.create({
      data: {
        product_id: products[0].id,
        size: 'M',
        color: 'Navy Blue',
        sku: 'TS-NB-M-001',
        price: 29.99
      }
    }),
    prisma.product_variants.create({
      data: {
        product_id: products[0].id,
        size: 'L',
        color: 'Navy Blue',
        sku: 'TS-NB-L-001',
        price: 29.99
      }
    }),
    prisma.product_variants.create({
      data: {
        product_id: products[0].id,
        size: 'M',
        color: 'White',
        sku: 'TS-WH-M-001',
        price: 29.99
      }
    }),
    prisma.product_variants.create({
      data: {
        product_id: products[0].id,
        size: 'L',
        color: 'White',
        sku: 'TS-WH-L-001',
        price: 29.99
      }
    })
  ]);
  productVariants.push(...tshirtVariants);

  // Jeans variants
  const jeansVariants = await Promise.all([
    prisma.product_variants.create({
      data: {
        product_id: products[1].id,
        size: '32x32',
        color: 'Dark Blue',
        sku: 'JN-DB-32-001',
        price: 79.99
      }
    }),
    prisma.product_variants.create({
      data: {
        product_id: products[1].id,
        size: '34x32',
        color: 'Dark Blue',
        sku: 'JN-DB-34-001',
        price: 79.99
      }
    }),
    prisma.product_variants.create({
      data: {
        product_id: products[1].id,
        size: '36x32',
        color: 'Light Blue',
        sku: 'JN-LB-36-001',
        price: 79.99
      }
    })
  ]);
  productVariants.push(...jeansVariants);

  // Dress variants
  const dressVariants = await Promise.all([
    prisma.product_variants.create({
      data: {
        product_id: products[2].id,
        size: 'S',
        color: 'Floral Pink',
        sku: 'DR-FP-S-001',
        price: 89.99
      }
    }),
    prisma.product_variants.create({
      data: {
        product_id: products[2].id,
        size: 'M',
        color: 'Floral Pink',
        sku: 'DR-FP-M-001',
        price: 89.99
      }
    }),
    prisma.product_variants.create({
      data: {
        product_id: products[2].id,
        size: 'L',
        color: 'Floral Blue',
        sku: 'DR-FB-L-001',
        price: 89.99
      }
    })
  ]);
  productVariants.push(...dressVariants);

  // Add single variants for other products
  const otherVariants = await Promise.all([
    // Blazer
    prisma.product_variants.create({
      data: {
        product_id: products[3].id,
        size: 'M',
        color: 'Charcoal Gray',
        sku: 'BZ-CG-M-001',
        price: 159.99
      }
    }),
    // Sneakers
    prisma.product_variants.create({
      data: {
        product_id: products[4].id,
        size: '9',
        color: 'Black/White',
        sku: 'SN-BW-9-001',
        price: 129.99
      }
    }),
    prisma.product_variants.create({
      data: {
        product_id: products[4].id,
        size: '10',
        color: 'Black/White',
        sku: 'SN-BW-10-001',
        price: 129.99
      }
    }),
    // Smartphone
    prisma.product_variants.create({
      data: {
        product_id: products[5].id,
        size: '128GB',
        color: 'Space Gray',
        sku: 'SP-SG-128-001',
        price: 999.99
      }
    }),
    prisma.product_variants.create({
      data: {
        product_id: products[5].id,
        size: '256GB',
        color: 'Space Gray',
        sku: 'SP-SG-256-001',
        price: 1099.99
      }
    }),
    // Laptop
    prisma.product_variants.create({
      data: {
        product_id: products[6].id,
        size: '14 inch',
        color: 'Silver',
        sku: 'LP-SL-14-001',
        price: 1299.99
      }
    }),
    // Headphones
    prisma.product_variants.create({
      data: {
        product_id: products[7].id,
        size: 'Standard',
        color: 'Black',
        sku: 'HP-BK-ST-001',
        price: 299.99
      }
    }),
    // Coffee Table
    prisma.product_variants.create({
      data: {
        product_id: products[8].id,
        size: '48x24 inch',
        color: 'Clear Glass',
        sku: 'CT-CG-48-001',
        price: 399.99
      }
    }),
    // Blender
    prisma.product_variants.create({
      data: {
        product_id: products[9].id,
        size: '64oz',
        color: 'Stainless Steel',
        sku: 'BL-SS-64-001',
        price: 199.99
      }
    }),
    // Book 1
    prisma.product_variants.create({
      data: {
        product_id: products[10].id,
        size: 'Paperback',
        color: 'Standard',
        sku: 'BK-PB-ST-001',
        price: 14.99
      }
    }),
    // Book 2
    prisma.product_variants.create({
      data: {
        product_id: products[11].id,
        size: 'Hardcover',
        color: 'Standard',
        sku: 'BK-HC-ST-002',
        price: 24.99
      }
    }),
    // Dumbbells
    prisma.product_variants.create({
      data: {
        product_id: products[12].id,
        size: '5-50 lbs',
        color: 'Black',
        sku: 'DB-BK-50-001',
        price: 299.99
      }
    }),
    // Tent
    prisma.product_variants.create({
      data: {
        product_id: products[13].id,
        size: '4-Person',
        color: 'Green',
        sku: 'TN-GR-4P-001',
        price: 159.99
      }
    })
  ]);
  productVariants.push(...otherVariants);

  console.log('Created product variants:', productVariants.length);

  // 9. Create Product Media
  const productMedia = [];
  
  for (let i = 0; i < products.length; i++) {
    const media = await Promise.all([
      prisma.product_media.create({
        data: {
          product_id: products[i].id,
          media_type: 'image',
          url: `https://images.unsplash.com/photo-${1500000000000 + i}?w=500&h=500&fit=crop`,
          alt_text: `${products[i].name} - Main Image`
        }
      }),
      prisma.product_media.create({
        data: {
          product_id: products[i].id,
          media_type: 'image',
          url: `https://images.unsplash.com/photo-${1500000000000 + i + 1000}?w=500&h=500&fit=crop`,
          alt_text: `${products[i].name} - Detail Image`
        }
      })
    ]);
    productMedia.push(...media);
  }

  console.log('Created product media:', productMedia.length);

  // 10. Create Inventory
  const inventory = await Promise.all(
    productVariants.map((variant, index) => 
      prisma.inventory.create({
        data: {
          variant_id: variant.id,
          quantity: Math.floor(Math.random() * 100) + 10, // Random quantity between 10-109
          in_stock: true
        }
      })
    )
  );

  console.log('Created inventory records:', inventory.length);

  // 11. Create Product Reviews
  const productReviews = await Promise.all([
    prisma.product_reviews.create({
      data: {
        user_id: users[0].id,
        product_id: products[0].id,
        rating: 5,
        comment: 'Excellent quality t-shirt! Very comfortable and fits perfectly.',
        created_at: new Date('2024-03-15')
      }
    }),
    prisma.product_reviews.create({
      data: {
        user_id: users[1].id,
        product_id: products[0].id,
        rating: 4,
        comment: 'Good quality, but runs a bit small. Would recommend sizing up.',
        created_at: new Date('2024-03-20')
      }
    }),
    prisma.product_reviews.create({
      data: {
        user_id: users[3].id,
        product_id: products[5].id,
        rating: 5,
        comment: 'Amazing phone! Camera quality is outstanding and battery lasts all day.',
        created_at: new Date('2024-02-10')
      }
    }),
    prisma.product_reviews.create({
      data: {
        user_id: users[4].id,
        product_id: products[6].id,
        rating: 4,
        comment: 'Great laptop for work. Fast and lightweight. Only wish it had more ports.',
        created_at: new Date('2024-03-25')
      }
    }),
    prisma.product_reviews.create({
      data: {
        user_id: users[0].id,
        product_id: products[7].id,
        rating: 5,
        comment: 'Best headphones I\'ve ever owned. Noise cancellation is incredible.',
        created_at: new Date('2024-03-30')
      }
    }),
    prisma.product_reviews.create({
      data: {
        user_id: users[1].id,
        product_id: products[2].id,
        rating: 4,
        comment: 'Beautiful dress, perfect for summer events. Material is nice and light.',
        created_at: new Date('2024-04-01')
      }
    }),
    prisma.product_reviews.create({
      data: {
        user_id: users[4].id,
        product_id: products[12].id,
        rating: 5,
        comment: 'These dumbbells are perfect for home workouts. Easy to adjust and sturdy.',
        created_at: new Date('2024-03-18')
      }
    }),
    prisma.product_reviews.create({
      data: {
        user_id: users[3].id,
        product_id: products[9].id,
        rating: 4,
        comment: 'Powerful blender that handles everything I throw at it. A bit loud though.',
        created_at: new Date('2024-04-05')
      }
    })
  ]);

  console.log('Created product reviews:', productReviews.length);

  // 12. Create Carts
  const carts = await Promise.all([
    prisma.carts.create({
      data: {
        user_id: users[0].id,
        created_at: new Date('2024-04-10')
      }
    }),
    prisma.carts.create({
      data: {
        user_id: users[1].id,
        created_at: new Date('2024-04-12')
      }
    }),
    prisma.carts.create({
      data: {
        user_id: users[3].id,
        created_at: new Date('2024-04-08')
      }
    }),
    prisma.carts.create({
      data: {
        user_id: users[4].id,
        created_at: new Date('2024-04-15')
      }
    })
  ]);

  console.log('Created carts:', carts.length);

  // 13. Create Cart Items
  const cartItems = await Promise.all([
    // John's cart items
    prisma.cart_items.create({
      data: {
        cart_id: carts[0].id,
        product_variant_id: productVariants[0].id, // Navy Blue T-shirt S
        quantity: 2,
        price_at_time: 29.99
      }
    }),
    prisma.cart_items.create({
      data: {
        cart_id: carts[0].id,
        product_variant_id: productVariants[5].id, // Jeans 32x32
        quantity: 1,
        price_at_time: 79.99
      }
    }),
    // Jane's cart items
    prisma.cart_items.create({
      data: {
        cart_id: carts[1].id,
        product_variant_id: productVariants[8].id, // Floral dress S
        quantity: 1,
        price_at_time: 89.99
      }
    }),
    prisma.cart_items.create({
      data: {
        cart_id: carts[1].id,
        product_variant_id: productVariants[11].id, // Blazer
        quantity: 1,
        price_at_time: 159.99
      }
    }),
    // Mike's cart items
    prisma.cart_items.create({
      data: {
        cart_id: carts[2].id,
        product_variant_id: productVariants[14].id, // Smartphone 128GB
        quantity: 1,
        price_at_time: 999.99
      }
    }),
    prisma.cart_items.create({
      data: {
        cart_id: carts[2].id,
        product_variant_id: productVariants[17].id, // Headphones
        quantity: 1,
        price_at_time: 299.99
      }
    }),
    // Sarah's cart items
    prisma.cart_items.create({
      data: {
        cart_id: carts[3].id,
        product_variant_id: productVariants[20].id, // Book paperback
        quantity: 2,
        price_at_time: 14.99
      }
    }),
    prisma.cart_items.create({
      data: {
        cart_id: carts[3].id,
        product_variant_id: productVariants[22].id, // Dumbbells
        quantity: 1,
        price_at_time: 299.99
      }
    })
  ]);

  console.log('Created cart items:', cartItems.length);

  // 14. Create Checkouts
  const checkouts = await Promise.all([
    prisma.checkouts.create({
      data: {
        user_id: users[0].id,
        cart_id: carts[0].id,
        payment_method: 'Credit Card',
        shipping_method: 'Standard Shipping',
        shipping_cost: 9.99,
        created_at: new Date('2024-04-11')
      }
    }),
    prisma.checkouts.create({
      data: {
        user_id: users[1].id,
        cart_id: carts[1].id,
        payment_method: 'PayPal',
        shipping_method: 'Express Shipping',
        shipping_cost: 19.99,
        created_at: new Date('2024-04-13')
      }
    }),
    prisma.checkouts.create({
      data: {
        user_id: users[3].id,
        cart_id: carts[2].id,
        payment_method: 'Credit Card',
        shipping_method: 'Next Day Delivery',
        shipping_cost: 29.99,
        created_at: new Date('2024-04-09')
      }
    })
  ]);

  console.log('Created checkouts:', checkouts.length);

  // 15. Create Orders
  const orders = await Promise.all([
    prisma.orders.create({
      data: {
        checkout_id: checkouts[0].id,
        status: 'shipped',
        created_at: new Date('2024-04-11')
      }
    }),
    prisma.orders.create({
      data: {
        checkout_id: checkouts[1].id,
        status: 'delivered',
        created_at: new Date('2024-04-13')
      }
    }),
    prisma.orders.create({
      data: {
        checkout_id: checkouts[2].id,
        status: 'processing',
        created_at: new Date('2024-04-09')
      }
    })
  ]);

  console.log('Created orders:', orders.length);

  // 16. Create Order Items
  const orderItems = await Promise.all([
    // Order 1 items (John's order)
    prisma.order_items.create({
      data: {
        order_id: orders[0].id,
        product_variant_id: productVariants[0].id, // Navy Blue T-shirt S
        quantity: 2,
        unit_price: 29.99
      }
    }),
    prisma.order_items.create({
      data: {
        order_id: orders[0].id,
        product_variant_id: productVariants[5].id, // Jeans 32x32
        quantity: 1,
        unit_price: 79.99
      }
    }),
    // Order 2 items (Jane's order)
    prisma.order_items.create({
      data: {
        order_id: orders[1].id,
        product_variant_id: productVariants[8].id, // Floral dress S
        quantity: 1,
        unit_price: 89.99
      }
    }),
    prisma.order_items.create({
      data: {
        order_id: orders[1].id,
        product_variant_id: productVariants[11].id, // Blazer
        quantity: 1,
        unit_price: 159.99
      }
    }),
    // Order 3 items (Mike's order)
    prisma.order_items.create({
      data: {
        order_id: orders[2].id,
        product_variant_id: productVariants[14].id, // Smartphone 128GB
        quantity: 1,
        unit_price: 999.99
      }
    }),
    prisma.order_items.create({
      data: {
        order_id: orders[2].id,
        product_variant_id: productVariants[17].id, // Headphones
        quantity: 1,
        unit_price: 299.99
      }
    })
  ]);

  console.log('Created order items:', orderItems.length);

  // 17. Create Payments
  const payments = await Promise.all([
    prisma.payments.create({
      data: {
        checkout_id: checkouts[0].id,
        amount: 149.97, // (29.99 * 2) + 79.99 + 9.99
        refunded_amount: 0.00,
        status: 'completed',
        transaction_id: 'txn_1A2B3C4D5E6F',
        paid_at: new Date('2024-04-11')
      }
    }),
    prisma.payments.create({
      data: {
        checkout_id: checkouts[1].id,
        amount: 269.97, // 89.99 + 159.99 + 19.99
        refunded_amount: 0.00,
        status: 'completed',
        transaction_id: 'txn_2G3H4I5J6K7L',
        paid_at: new Date('2024-04-13')
      }
    }),
    prisma.payments.create({
      data: {
        checkout_id: checkouts[2].id,
        amount: 1329.97, // 999.99 + 299.99 + 29.99
        refunded_amount: 0.00,
        status: 'completed',
        transaction_id: 'txn_3M4N5O6P7Q8R',
        paid_at: new Date('2024-04-09')
      }
    })
  ]);

  console.log('Created payments:', payments.length);

  // 18. Create some Refunds (sample refund scenarios)
  const refunds = await Promise.all([
    prisma.refunds.create({
      data: {
        order_id: orders[1].id, // Jane's delivered order
        payment_id: payments[1].id,
        user_id: users[1].id,
        reason: 'Item did not fit as expected',
        refunded_at: new Date('2024-04-20')
      }
    })
  ]);

  console.log('Created refunds:', refunds.length);

  // Update the refunded payment
  await prisma.payments.update({
    where: { id: payments[1].id },
    data: { refunded_amount: 89.99 } // Refund for the dress
  });

  console.log('Updated payment with refund amount');

  console.log('✅ Seed data created successfully!');
  console.log('-----------------------------------');
  console.log(`Users: ${users.length}`);
  console.log(`User Profiles: ${userProfiles.length}`);
  console.log(`Addresses: ${addresses.length}`);
  console.log(`Categories: ${categories.length}`);
  console.log(`Sub-categories: ${subCategories.length}`);
  console.log(`Products: ${products.length}`);
  console.log(`Product Attributes: ${productAttributes.length}`);
  console.log(`Product Variants: ${productVariants.length}`);
  console.log(`Product Media: ${productMedia.length}`);
  console.log(`Inventory Records: ${inventory.length}`);
  console.log(`Product Reviews: ${productReviews.length}`);
  console.log(`Carts: ${carts.length}`);
  console.log(`Cart Items: ${cartItems.length}`);
  console.log(`Checkouts: ${checkouts.length}`);
  console.log(`Orders: ${orders.length}`);
  console.log(`Order Items: ${orderItems.length}`);
  console.log(`Payments: ${payments.length}`);
  console.log(`Refunds: ${refunds.length}`);
}

main()
  .catch((e) => {
    console.error('Error during seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });