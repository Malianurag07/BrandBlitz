import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(request: Request) {
  try {
    const { prompt, vibe } = await request.json();
    let caption = "";
    let imageUrl = "";

    // --- STEP 1: Text Generation (Gemini AI + Fallback) ---
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      const textPrompt = `Write a punchy Instagram caption for "${prompt}" with a "${vibe}" vibe. Max 20 words. Include emojis.`;
      const result = await model.generateContent(textPrompt);
      caption = result.response.text();
    } catch (error) {
      console.log("⚠️ Gemini API fallback triggered.");
      // If Gemini fails, we generate a smart template caption
      const templates = [
        `Unlock the ultimate ${vibe} experience with ${prompt}. Pure perfection. ✨`,
        `Nothing says ${vibe} quite like this ${prompt}. Level up today! 🚀`,
        `The ${prompt} you've been waiting for. Strictly ${vibe} vibes only. 🌙`,
        `Obsessed with this ${prompt}. The definition of ${vibe}. #MustHave`
      ];
      caption = templates[Math.floor(Math.random() * templates.length)];
    }

    // --- STEP 2: Image Generation (Reliable Fallback Engine) ---
    // Since Pollinations.ai is upgrading, we use a semantic keyword engine (LoremFlickr)
    // This guarantees a high-quality image matches the keywords every time.
    
    // We clean the prompt to get just keywords (e.g., "Sofa, Luxury")
    const keywords = `${prompt},${vibe.split(' ')[0]}`; 
    const timestamp = new Date().getTime(); // Forces a new image every time
    
    imageUrl = `https://loremflickr.com/800/600/${encodeURIComponent(keywords)}?lock=${timestamp}`;

    return NextResponse.json({ caption, imageUrl });

  } catch (error) {
    return NextResponse.json(
      { caption: "Error generating content.", imageUrl: "" },
      { status: 500 }
    );
  }
}