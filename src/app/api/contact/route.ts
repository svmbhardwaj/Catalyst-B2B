import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Contact from "@/models/Contact";
import { ContactSchema } from "@/validators/contact";

function json(body: unknown, status: number) {
  return NextResponse.json(body, { status });
}

export async function POST(request: NextRequest) {
  try {
    const rawBody = await request.text();

    let body: unknown;
    try {
      body = JSON.parse(rawBody);
    } catch {
      return json({ message: "Invalid JSON payload." }, 400);
    }

    const validationResult = ContactSchema.safeParse(body);

    if (!validationResult.success) {
      const fieldErrors = validationResult.error.flatten().fieldErrors;
      return json(
        { message: "Validation failed. Please check your input.", errors: fieldErrors },
        400
      );
    }

    const { name, email, company, phone, message } = validationResult.data;

    await connectDB();

    const contact = await Contact.create({ name, email, company, phone, message });

    return json(
      {
        message: "Message received successfully.",
        data: {
          id: contact._id.toString(),
          name: contact.name,
          email: contact.email,
          createdAt: contact.createdAt,
        },
      },
      200
    );
  } catch (error) {
    console.error("Contact submission error:", error);
    return json(
      { message: "An unexpected error occurred. Please try again later." },
      500
    );
  }
}
