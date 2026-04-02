require("dotenv").config();
const axios = require("axios");

const SHOP = process.env.SHOPIFY_STORE;
const TOKEN = process.env.SHOPIFY_TOKEN;

const api = axios.create({
  baseURL: `https://${SHOP}/admin/api/2024-10/graphql.json`,
  headers: {
    "X-Shopify-Access-Token": TOKEN,
    "Content-Type": "application/json",
  },
});

// 🔹 GET PRODUCTS
async function getProducts() {
  const query = `
    {
      products(first: 5) {
        edges {
          node {
            id
            title
          }
        }
      }
    }
  `;

  const res = await api.post("", { query });
  console.log("📦 Products:", JSON.stringify(res.data, null, 2));
}

// 🔹 CREATE PRODUCT
async function createProduct() {
  const query = `
    mutation {
      productCreate(input: {
        title: "Node Created Product"
      }) {
        product {
          id
          title
        }
      }
    }
  `;

  const res = await api.post("", { query });
  console.log("✅ Created:", JSON.stringify(res.data, null, 2));
}

// 🔹 UPDATE PRODUCT
async function updateProduct(productId) {
  const query = `
    mutation {
      productUpdate(input: {
        id: "${productId}"
        title: "Updated via Node"
      }) {
        product {
          id
          title
        }
      }
    }
  `;

  const res = await api.post("", { query });
  console.log("✏️ Updated:", JSON.stringify(res.data, null, 2));
}

// 🔹 DELETE PRODUCT
async function deleteProduct(productId) {
  const query = `
    mutation {
      productDelete(input: {
        id: "${productId}"
      }) {
        deletedProductId
      }
    }
  `;

  const res = await api.post("", { query });
  console.log("🗑️ Deleted:", JSON.stringify(res.data, null, 2));
}

// 🎯 MAIN FUNCTION (Control here)
async function main() {
  // 1. Get products
  await getProducts();

  // 2. Create product
  await createProduct();

  // ⚠️ copy ID from console and paste below
  const productId = "gid://shopify/Product/PUT_YOUR_ID_HERE";

  // 3. Update product
  await updateProduct(productId);

  // 4. Delete product
  // await deleteProduct(productId);
}

main();