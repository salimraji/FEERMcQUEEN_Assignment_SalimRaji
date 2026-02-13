export async function up(knex){
  await knex.schema.createTable("users", (t) => {
    t.increments("id").primary();
    t.string("email", 255).notNullable().unique();
    t.string("password_hash", 255).notNullable();
    t.enu("role", ["admin", "customer"]).notNullable().defaultTo("customer");
    t.timestamp("created_at").notNullable().defaultTo(knex.fn.now());
  });

  await knex.schema.createTable("categories", (t) => {
    t.increments("id").primary();
    t.string("name", 100).notNullable().unique();
    t.timestamp("created_at").notNullable().defaultTo(knex.fn.now());
  });

  await knex.schema.createTable("products", (t) => {
    t.increments("id").primary();
    t.integer("category_id").unsigned().notNullable()
      .references("id").inTable("categories")
      .onDelete("RESTRICT")
      .onUpdate("CASCADE");
    t.string("name", 200).notNullable();
    t.text("description").notNullable();
    t.decimal("price", 10, 2).notNullable();
    t.integer("stock").notNullable();
    t.timestamp("created_at").notNullable().defaultTo(knex.fn.now());
    t.timestamp("updated_at").notNullable().defaultTo(knex.fn.now());

    t.index(["category_id"], "idx_products_category_id");
    t.index(["created_at"], "idx_products_created_at");
  });

  await knex.schema.createTable("cart_items", (t) => {
    t.increments("id").primary();
    t.integer("user_id").unsigned().notNullable()
      .references("id").inTable("users")
      .onDelete("CASCADE")
      .onUpdate("CASCADE");
    t.integer("product_id").unsigned().notNullable()
      .references("id").inTable("products")
      .onDelete("RESTRICT")
      .onUpdate("CASCADE");
    t.integer("quantity").notNullable();

    t.unique(["user_id", "product_id"], "uq_cart_user_product");
    t.index(["user_id"], "idx_cart_user_id");
    t.index(["product_id"], "idx_cart_product_id");
  });

  await knex.schema.createTable("orders", (t) => {
    t.increments("id").primary();
    t.integer("user_id").unsigned().notNullable()
      .references("id").inTable("users")
      .onDelete("CASCADE")
      .onUpdate("CASCADE");
    t.enu("status", ["pending", "paid"]).notNullable().defaultTo("pending");
    t.decimal("total_amount", 10, 2).notNullable();
    t.timestamp("created_at").notNullable().defaultTo(knex.fn.now());

    t.index(["user_id"], "idx_orders_user_id");
    t.index(["created_at"], "idx_orders_created_at");
  });

  await knex.schema.createTable("order_items", (t) => {
    t.increments("id").primary();
    t.integer("order_id").unsigned().notNullable()
      .references("id").inTable("orders")
      .onDelete("CASCADE")
      .onUpdate("CASCADE");
    t.integer("product_id").unsigned().notNullable()
      .references("id").inTable("products")
      .onDelete("RESTRICT")
      .onUpdate("CASCADE");
    t.integer("quantity").notNullable();
    t.decimal("unit_price", 10, 2).notNullable();

    t.index(["order_id"], "idx_order_items_order_id");
    t.index(["product_id"], "idx_order_items_product_id");
  });

  await knex.schema.createTable("pages", (t) => {
    t.increments("id").primary();
    t.string("alias", 100).notNullable().unique();
    t.string("title", 200).notNullable();
    t.text("content").notNullable();
    t.timestamp("created_at").notNullable().defaultTo(knex.fn.now());
    t.timestamp("updated_at").notNullable().defaultTo(knex.fn.now());

    t.index(["alias"], "idx_pages_alias");
  });

  await knex.schema.createTable("posts", (t) => {
    t.increments("id").primary();
    t.string("alias", 100).notNullable().unique();
    t.string("title", 200).notNullable();
    t.text("content").notNullable();
    t.timestamp("created_at").notNullable().defaultTo(knex.fn.now());
    t.timestamp("updated_at").notNullable().defaultTo(knex.fn.now());

    t.index(["alias"], "idx_posts_alias");
    t.index(["created_at"], "idx_posts_created_at");
  });
}

export async function down(knex){
  await knex.schema.dropTableIfExists("posts");
  await knex.schema.dropTableIfExists("pages");
  await knex.schema.dropTableIfExists("order_items");
  await knex.schema.dropTableIfExists("orders");
  await knex.schema.dropTableIfExists("cart_items");
  await knex.schema.dropTableIfExists("products");
  await knex.schema.dropTableIfExists("categories");
  await knex.schema.dropTableIfExists("users");
}
