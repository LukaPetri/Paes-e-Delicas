import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const products = pgTable("products", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  imageUrl: text("image_url").notNull(),
});

export const orders = pgTable("orders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  customerName: text("customer_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  method: text("method").notNull(),
  address: text("address"),
  total: decimal("total", { precision: 10, scale: 2 }).notNull(),
});

export const insertProductSchema = createInsertSchema(products).omit({
  id: true,
});

export const insertOrderSchema = createInsertSchema(orders).omit({
  id: true,
});

export type Product = typeof products.$inferSelect;
export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Order = typeof orders.$inferSelect;
export type InsertOrder = z.infer<typeof insertOrderSchema>;

export interface CartItem extends Product {
  quantity: number;
}

export const orderInfoSchema = z.object({
  name: z.string().min(1, "Nome é obrigatório"),
  phone: z.string().min(1, "Telefone é obrigatório"),
  email: z.string().email("E-mail válido é obrigatório"),
  method: z.enum(["pickup", "delivery"]),
  address: z.string().optional(),
  deliveryDate: z.string().min(1, "Data de entrega/retirada é obrigatória"),
  deliveryTime: z.string().min(1, "Horário de entrega/retirada é obrigatório"),
  paymentMethod: z.enum(["money", "debit", "credit", "pix"]),
  observations: z.string().optional(),
});

export type OrderInfo = z.infer<typeof orderInfoSchema>;
