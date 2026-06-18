import OpenAI from 'openai';
import { Lead } from '../types';

// In a real deployed app, OPENAI_API_KEY is available in the environment securely
const openai = process.env.OPENAI_API_KEY ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;

export async function analyzeLeadCandidate(
  serviceDescription: string,
  targetCustomer: string,
  includeKeywords: string,
  excludeKeywords: string,
  title: string,
  content: string,
  url: string,
  sourceType: string
): Promise<Partial<Lead> | null> {
  if (!openai) {
    console.warn("OpenAI is disabled or API key is missing. Using mock response.");
    return {
      title,
      original_text: content,
      source_url: url,
      source_type: sourceType,
      summary: "Mock generated summary",
      detected_need: "Mock generated need",
      intent_score: 85,
      fit_score: 80,
      urgency_score: 75,
      reason: "Matched mock keyword",
      suggested_reply: "Hey! Let me know if you need help.",
      suggested_next_step: "Reach out via DM",
      status: 'new'
    };
  }

  const systemPrompt = `You are an AI lead analyst for a B2B SaaS intent radar.
Your job is to read a public post and determine if the author has buying intent for the following service:
Service: ${serviceDescription}
Target Customer: ${targetCustomer}
Include Keywords: ${includeKeywords}
Exclude Keywords: ${excludeKeywords}

Return JSON strictly matching this structure:
{
  "is_lead": boolean,
  "summary": "Short summary",
  "detected_need": "What they need",
  "intent_score": 0-100,
  "fit_score": 0-100,
  "urgency_score": 0-100,
  "reason": "Why this is a lead",
  "suggested_reply": "Helpful reply",
  "suggested_next_step": "Next step for sales",
  "company_name": "Company name or null"
}`;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `Title: ${title}\nContent: ${content}\nSource: ${sourceType}` }
      ],
      response_format: { type: "json_object" }
    });

    const result = JSON.parse(response.choices[0].message.content || '{}');
    
    // Only return if it meets the criteria
    if (result.is_lead && result.intent_score >= 60 && result.fit_score >= 50) {
      return {
        title,
        original_text: content,
        source_url: url,
        source_type: sourceType,
        summary: result.summary,
        detected_need: result.detected_need,
        intent_score: result.intent_score,
        fit_score: result.fit_score,
        urgency_score: result.urgency_score,
        reason: result.reason,
        suggested_reply: result.suggested_reply,
        suggested_next_step: result.suggested_next_step,
        company_name: result.company_name,
        status: 'new'
      };
    }
    
    return null;
  } catch (error) {
    console.error("OpenAI analysis failed:", error);
    return null;
  }
}
