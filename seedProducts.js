require("dotenv").config();

const mysql = require("mysql2/promise");

async function seedProducts() {
  const db = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });

  try {
    // Update existing 3 products
    await db.execute("UPDATE products SET image = ? WHERE name = ?", [
      "t-shirt.jpg",
      "T-Shirt",
    ]);

    await db.execute("UPDATE products SET image = ? WHERE name = ?", [
      "sneakers.jpg",
      "Sneakers",
    ]);

    await db.execute("UPDATE products SET image = ? WHERE name = ?", [
      "wristWatch.jpg",
      "Smart Watch",
    ]);

    // Add 12 new products
    const products = [
      [
        "Hoodie",
        "Premium comfortable everyday hoodie.",
        1499,
        "hoodie.jpg",
        25,
      ],
      [
        "Handbag",
        "Elegant handbag for everyday styling.",
        2199,
        "handbag.jpg",
        18,
      ],
      [
        "Face Serum",
        "Lightweight serum for daily skincare.",
        699,
        "faceSerum.jpg",
        30,
      ],
      [
        "Perfume",
        "A refreshing fragrance for everyday wear.",
        1299,
        "perfume.jpg",
        20,
      ],
      [
        "Sunglasses",
        "Stylish sunglasses with a modern design.",
        999,
        "sunglass.jpg",
        22,
      ],
      [
        "Wallet",
        "Minimal and practical everyday wallet.",
        799,
        "wallet.jpg",
        25,
      ],
      [
        "Coffee Mug",
        "Elegant ceramic mug for your coffee moments.",
        399,
        "mug.jpg",
        40,
      ],
      [
        "Ceramic Vase",
        "Minimal decorative vase for your home.",
        899,
        "vase.jpg",
        15,
      ],
      [
        "Table Lamp",
        "Modern table lamp for a warm ambience.",
        1599,
        "lamp.jpg",
        12,
      ],
      [
        "Cushion",
        "Soft decorative cushion for your living space.",
        599,
        "cushion.jpg",
        20,
      ],
      [
        "Planter",
        "Beautiful planter for indoor plants.",
        499,
        "planter.jpg",
        25,
      ],
      [
        "Wall Clock",
        "Minimal wall clock for modern interiors.",
        1199,
        "clock.jpg",
        15,
      ],
    ];

    for (const product of products) {
      const [existing] = await db.execute(
        "SELECT id FROM products WHERE name = ?",
        [product[0]],
      );

      if (existing.length === 0) {
        await db.execute(
          `INSERT INTO products
                    (name, description, price, image, stock)
                    VALUES (?, ?, ?, ?, ?)`,
          product,
        );
      }
    }

    const [rows] = await db.execute(
      "SELECT id, name, price, image FROM products ORDER BY id",
    );

    console.table(rows);
    console.log("Products setup completed!");
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await db.end();
  }
}

seedProducts();
