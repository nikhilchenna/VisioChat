import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import connectToDatabase from "@/lib/mongodb";
import User from "@/models/User";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    
    // Auth Check
    const userId = (session?.user as any)?.id;
    if (userId) {
      await connectToDatabase();
      const user = await User.findById(userId);
      if (user && user.plan === "free" && user.credits <= 0) {
        return NextResponse.json({ error: "No credits remaining. Please upgrade to Pro." }, { status: 403 });
      }
      if (user && user.plan === "free") {
        user.credits -= 1;
        await user.save();
      }
    }

    const formData = await req.formData();
    const file = formData.get("file") as File;
    const mode = formData.get("mode") as string || "detailed";

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    
    const mimeType = file.type;
    const imageParts = [{
      inlineData: {
        data: buffer.toString("base64"),
        mimeType
      }
    }];

    // Configure Gemini Request based on mode
    let promptText = "";
    if (mode === "detailed") {
      promptText = `Analyze this image in detail. Return a strictly formatted JSON object with the following schema:
      {
        "mode": "detailed",
        "confidence": 0.0 to 1.0 depending on confidence in analysis,
        "objects": ["array", "of", "detected", "objects"],
        "details": "A comprehensive paragraph describing the contents, context, and any notable elements."
      }
      Respond with ONLY the JSON object. Do not use markdown backticks around the json.`;
    } else if (mode === "ocr") {
      promptText = `Extract any text visible in this image. Return a strictly formatted JSON object with the schema:
      {
        "mode": "ocr",
        "confidence": 0.0 to 1.0 depending on confidence,
        "objects": ["text blocks", "found"],
        "details": "A clean representation of all text extracted."
      }
      Respond with ONLY the JSON object. Do not use markdown backticks.`;
    } else if (mode === "technical") {
      promptText = `Analyze technical aspects (lighting, composition, potential device type, artifacts). Return a strictly formatted JSON object:
      {
        "mode": "technical",
        "confidence": 0.0 to 1.0,
        "objects": ["technical features", "tags"],
        "details": "Detailed technical breakdown of the image properties."
      }
      Respond with ONLY the JSON object. Do not use markdown backticks.`;
    } else if (mode === "caption") {
       promptText = `Generate engaging, creative captions for this image. Return a strictly formatted JSON object:
      {
        "mode": "caption",
        "confidence": 0.0 to 1.0,
        "objects": ["keywords", "hashtags"],
        "details": "1. Option One\\n2. Option Two\\n3. Option Three"
      }
      Respond with ONLY the JSON object. Do not use markdown backticks.`;
    }

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const result = await model.generateContent([promptText, ...imageParts]);
    const response = await result.response;
    let text = response.text();
    text = text.replace(/^```json/g, "").replace(/```$/g, "").trim();
    
    let parsedData;
    try {
      if (text.startsWith("{") || text.startsWith("[")) {
          parsedData = JSON.parse(text);
      } else {
        // Find JSON bounds
        const start = text.indexOf("{");
        const end = text.lastIndexOf("}") + 1;
        if (start !== -1 && end !== 0) {
            parsedData = JSON.parse(text.substring(start, end));
        } else {
            throw new Error("No JSON object found");
        }
      }
    } catch (e) {
      console.error("Failed to parse JSON from Gemini:", text);
      parsedData = {
        mode,
        confidence: 0.8,
        objects: ["unknown"],
        details: text || "Analysis completed but failed to parse structured output."
      };
    }

    return NextResponse.json(parsedData);
  } catch (error: unknown) {
    console.error("API Analyze Error:", error);
    const errorMsg = error instanceof Error ? error.message : "Failed to process image";
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}
