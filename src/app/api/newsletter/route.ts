import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import NewsletterSubscriber from "@/models/NewsletterSubscriber";
import { NewsletterSchema } from "@/validators/newsletter";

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

    const validationResult = NewsletterSchema.safeParse(body);

    if (!validationResult.success) {
      const fieldErrors = validationResult.error.flatten().fieldErrors;
      return json(
        { message: "Validation failed.", errors: fieldErrors },
        400
      );
    }

    const { email, name } = validationResult.data;

    await connectDB();

    // Check if already subscribed
    const existing = await NewsletterSubscriber.findOne({ email });

    if (existing) {
      if (existing.active) {
        return json({ message: "This email is already subscribed." }, 409);
      }
      // Re-activate
      existing.active = true;
      existing.unsubscribedAt = undefined;
      existing.subscribedAt = new Date();
      await existing.save();

      return json({ message: "Subscription reactivated successfully." }, 200);
    }

    await NewsletterSubscriber.create({ email, name });

    return json({ message: "Subscribed successfully!" }, 200);
  } catch (error) {
    console.error("Newsletter subscription error:", error);
    return json(
      { message: "An unexpected error occurred. Please try again later." },
      500
    );
  }
}
