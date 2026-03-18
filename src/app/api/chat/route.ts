import { NextResponse } from "next/server";
import { GoogleGenerativeAI, Part } from "@google/generative-ai";
import connectToDatabase from "@/lib/mongodb";
import User from "@/models/User";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    const userId = (session?.user as any)?.id;
    if (userId) {
      await connectToDatabase();
      const user = await User.findById(userId);
      if (user && user.plan === "free" && user.credits <= 0) {
        return new Response("No credits remaining. Please upgrade to Pro.", { status: 403 });
      }
    }

    const { history, message, image } = await req.json();

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const formattedHistory = (history || []).map((msg: { role: string, content: string }) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.content || "Uploaded an image." }],
    }));

    const chat = model.startChat({
      history: formattedHistory,
    });

    const parts: Part[] = [{ text: message || "What is in this image?" }];

    // If an image was provided as base64 data url
    if (image) {
      const mimeType = image.split(";")[0].split(":")[1];
      const base64Data = image.split(",")[1];
      parts.push({
        inlineData: {
          data: base64Data,
          mimeType,
        },
      });
    }

    const result = await chat.sendMessageStream(parts);

    const stream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of result.stream) {
            const chunkText = chunk.text();
            if (chunkText) {
                controller.enqueue(new TextEncoder().encode(chunkText));
            }
          }
          controller.close();
        } catch (e) {
          controller.error(e);
        }
      },
    });

    return new Response(stream, {
        headers: {
            "Content-Type": "text/event-stream; charset=utf-8",
            "Cache-Control": "no-cache",
            "Connection": "keep-alive"
        }
    });

  } catch (error: unknown) {
    console.error("API Chat Error:", error);
    const errorMsg = error instanceof Error ? error.message : "Failed to process chat";
    return new Response(errorMsg, { status: 500 });
  }
}
