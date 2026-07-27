import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import {
  categories,
  subcategories,
  services,
  emirates,
  cities,
  admins,
  users,
  orders,
  quotes,
  faqs,
  testimonials,
  invoices,
} from "@/db/schema";
import { SERVICE_CATEGORIES, UAE_EMIRATES } from "@/lib/data";
import bcrypt from "bcryptjs";

export async function GET(request: NextRequest) {
  try {
    let catCount = 0,
      subCount = 0,
      svcCount = 0,
      emirateCount = 0,
      cityCount = 0;

    // 1. Seed Admin
    const passHash = await bcrypt.hash("admin123", 10);
    await db
      .insert(admins)
      .values({
        name: "CleanTecPro Super Admin",
        email: "admin@cleantecpro.com",
        passwordHash: passHash,
        role: "super_admin",
        isActive: true,
      })
      .onConflictDoNothing();

    // 2. Seed Categories & Services
    for (const cat of SERVICE_CATEGORIES) {
      const [dbCat] = await db
        .insert(categories)
        .values({
          name: cat.name,
          slug: cat.slug,
          description: cat.description,
          icon: cat.icon,
          isActive: true,
        })
        .onConflictDoNothing()
        .returning();

      if (!dbCat) continue;
      catCount++;

      for (const sub of cat.subcategories) {
        const [dbSub] = await db
          .insert(subcategories)
          .values({
            categoryId: dbCat.id,
            name: sub.name,
            slug: sub.slug,
            isActive: true,
          })
          .onConflictDoNothing()
          .returning();

        if (!dbSub) continue;
        subCount++;

        for (const svc of sub.services) {
          await db
            .insert(services)
            .values({
              categoryId: dbCat.id,
              subcategoryId: dbSub.id,
              name: svc.name,
              slug: svc.slug,
              startingPrice: svc.price ? String(svc.price) : "199.00",
              shortDescription: `Professional ${svc.name.toLowerCase()} service across UAE.`,
              isActive: true,
              isFeatured: true,
            })
            .onConflictDoNothing();
          svcCount++;
        }
      }
    }

    // 3. Seed Emirates & Cities
    for (const em of UAE_EMIRATES) {
      const [dbEm] = await db
        .insert(emirates)
        .values({
          name: em.name,
          slug: em.slug,
          description: em.description,
          isPrimary: em.isPrimary || false,
          isActive: true,
        })
        .onConflictDoNothing()
        .returning();

      if (!dbEm) continue;
      emirateCount++;

      for (const city of em.cities) {
        await db
          .insert(cities)
          .values({
            emirateId: dbEm.id,
            name: city.name,
            slug: city.slug,
            isActive: true,
          })
          .onConflictDoNothing();
        cityCount++;
      }
    }

    // 4. Seed Demo Customers & Orders if empty
    const existingUsers = await db.select().from(users).limit(1);
    if (existingUsers.length === 0) {
      const custPassword = await bcrypt.hash("customer123", 10);
      const [u1] = await db
        .insert(users)
        .values({
          firstName: "Ahmed",
          lastName: "Al Mansoori",
          email: "ahmed.mansoori@example.ae",
          phone: "0544410488",
          passwordHash: custPassword,
          isActive: true,
        })
        .returning();

      const [u2] = await db
        .insert(users)
        .values({
          firstName: "Sarah",
          lastName: "Jenkins",
          email: "sarah.j@example.com",
          phone: "0501234567",
          passwordHash: custPassword,
          isActive: true,
        })
        .returning();

      if (u1) {
        const [ord1] = await db
          .insert(orders)
          .values({
            orderNumber: "CTP-1001",
            userId: u1.id,
            customerName: "Ahmed Al Mansoori",
            customerEmail: "ahmed.mansoori@example.ae",
            customerPhone: "0544410488",
            serviceName: "Deep Cleaning Service",
            paymentMethod: "card_on_delivery",
            paymentStatus: "paid",
            orderStatus: "completed",
            subtotal: "450.00",
            tax: "22.50",
            total: "472.50",
            scheduledTime: "10:00 AM",
            vendorName: "Rashid Ali",
            vendorPhone: "0544410488",
          })
          .returning();

        if (ord1) {
          await db.insert(invoices).values({
            invoiceNumber: "INV-2025-001",
            orderId: ord1.id,
            userId: u1.id,
            amount: "450.00",
            tax: "22.50",
            total: "472.50",
            status: "paid",
            notes: "Deep cleaning for 2BHK in Business Bay",
          });
        }
      }

      if (u2) {
        const [ord2] = await db
          .insert(orders)
          .values({
            orderNumber: "CTP-1002",
            userId: u2.id,
            customerName: "Sarah Jenkins",
            customerEmail: "sarah.j@example.com",
            customerPhone: "0501234567",
            serviceName: "AC Duct Cleaning & Sanitization",
            paymentMethod: "cash_on_delivery",
            paymentStatus: "pending",
            orderStatus: "in_progress",
            subtotal: "600.00",
            tax: "30.00",
            total: "630.00",
            scheduledTime: "02:00 PM",
            vendorName: "Imran Khan",
            vendorPhone: "0529988776",
          })
          .returning();

        if (ord2) {
          await db.insert(invoices).values({
            invoiceNumber: "INV-2025-002",
            orderId: ord2.id,
            userId: u2.id,
            amount: "600.00",
            tax: "30.00",
            total: "630.00",
            status: "pending",
            notes: "AC Maintenance Villa Dubai Marina",
          });
        }
      }
    }

    // 5. Seed Quotes
    const existingQuotes = await db.select().from(quotes).limit(1);
    if (existingQuotes.length === 0) {
      await db.insert(quotes).values({
        quoteNumber: "QT-901",
        customerName: "Mohammad Zayed",
        customerEmail: "m.zayed@example.ae",
        customerPhone: "0544410488",
        emirate: "Dubai",
        serviceName: "Commercial Cleaning AMC",
        description: "Need annual maintenance quote for a 3-floor office in Business Bay.",
        status: "pending",
        quotedAmount: "3500.00",
      });

      await db.insert(quotes).values({
        quoteNumber: "QT-902",
        customerName: "Elena Rostova",
        customerEmail: "elena@example.com",
        customerPhone: "0561122334",
        emirate: "Dubai",
        serviceName: "AC & HVAC Overhaul",
        description: "Complete filter replacement and duct cleaning for 4-bedroom villa.",
        status: "quoted",
        quotedAmount: "1200.00",
        adminResponse: "Special quote sent via WhatsApp. Includes full antimicrobial disinfection.",
      });
    }

    // 6. Seed FAQs
    const existingFaqs = await db.select().from(faqs).limit(1);
    if (existingFaqs.length === 0) {
      await db.insert(faqs).values({
        question: "How quickly can CleanTecPro technicians arrive?",
        answer: "We offer same-day emergency dispatch across Dubai and Sharjah within 60-90 minutes.",
        category: "General",
        isActive: true,
      });

      await db.insert(faqs).values({
        question: "What payment methods do you accept?",
        answer: "We accept Visa/Mastercard, Apple Pay, Cash on Service Delivery, and Bank Transfers.",
        category: "Billing",
        isActive: true,
      });
    }

    // 7. Seed Testimonials
    const existingTestimonials = await db.select().from(testimonials).limit(1);
    if (existingTestimonials.length === 0) {
      await db.insert(testimonials).values({
        customerName: "Rashid K.",
        customerLocation: "Business Bay, Dubai",
        serviceName: "AC Maintenance",
        rating: 5,
        content: "CleanTecPro team arrived right on schedule. AC is cooling perfectly now. Highly recommended!",
        isApproved: true,
        isFeatured: true,
      });

      await db.insert(testimonials).values({
        customerName: "Emma Watson",
        customerLocation: "Dubai Marina",
        serviceName: "Deep Cleaning",
        rating: 5,
        content: "Exceptional deep cleaning service for our 2-bedroom apartment before handover.",
        isApproved: true,
        isFeatured: true,
      });
    }

    return NextResponse.json({
      success: true,
      message: "Database seeded successfully",
      stats: { catCount, subCount, svcCount, emirateCount, cityCount },
    });
  } catch (error) {
    console.error("Seed data error:", error);
    return NextResponse.json(
      { error: "Failed to seed database", details: String(error) },
      { status: 500 }
    );
  }
}
