import bcrypt from "bcrypt";

export async function seed(knex){
  await knex("order_items").del();
  await knex("orders").del();
  await knex("cart_items").del();
  await knex("products").del();
  await knex("categories").del();
  await knex("posts").del();
  await knex("pages").del();
  await knex("users").del();

  const adminHash = await bcrypt.hash("Admin123!", 10);
  const customerHash = await bcrypt.hash("Customer123!", 10);

  const [adminId] = await knex("users").insert({ email: "admin@example.com", password_hash: adminHash, role: "admin" });
  const [customerId] = await knex("users").insert({ email: "customer@example.com", password_hash: customerHash, role: "customer" });

  const [cat1Id] = await knex("categories").insert({ name: "Electronics" });
  const [cat2Id] = await knex("categories").insert({ name: "Books" });
  const [cat3Id] = await knex("categories").insert({ name: "Home" });

  const products = Array.from({ length: 10 }).map((_, i) => ({
    category_id: [cat1Id, cat2Id, cat3Id][i % 3],
    name: `Product ${i + 1}`,
    description: `Description for product ${i + 1}`,
    price: (10 + i * 3.25).toFixed(2),
    stock: 50 - i
  }));

  await knex("products").insert(products);

  await knex("pages").insert([
    { alias: "about", title: "About", content: "About page content" },
    { alias: "contact", title: "Contact", content: "Contact page content" },
    { alias: "faq", title: "FAQ", content: "FAQ page content" }
  ]);

  await knex("posts").insert([
    { alias: "hello-world", title: "Hello World", content: "First post content" },
    { alias: "second-post", title: "Second Post", content: "Second post content" },
    { alias: "third-post", title: "Third Post", content: "Third post content" },
    { alias: "test-post", title: "Test Post", content: "Test post content" }
  ]);

  // eslint-disable-next-line no-console
  console.log("Seeded admin user id:", adminId, "customer user id:", customerId);
}
