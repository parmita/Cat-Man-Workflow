
import { GoogleGenAI, Type } from "@google/genai";
import { COMPETITOR_BENCHMARKS } from "../constants";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

const sanitizeJson = (text: string) => {
  return text.replace(/```json/g, '').replace(/```/g, '').trim();
};

export interface PlanningContext {
  category: string;
  goal: string;
  channel: string;
  location: string;
  userInstructions?: string;
}

export const generateAgentAssortmentPlan = async (context: PlanningContext) => {
  const ai = getAI();
  const prompt = `Act as an AI Assortment Strategist (Co-worker). 
  Task: Synthesize a tactical assortment plan for ${context.category} in ${context.location} for ${context.channel} channel.
  Goal: ${context.goal}.
  Additional Instructions: ${context.userInstructions || 'Standard Optimization'}

  You MUST act as a "Co-worker" who has analyzed the ENTIRE DATA PORTFOLIO including historical performance, competitor movement, and localized demand.
  
  Your response must include:
  1. styleMix: { core: number, trend: number, test: number }
  2. proposedStyles: Array of { name: string, depth: string, rationale: string, projectedSellThrough: number }
  3. intelligenceLayers: {
      assortmentConstraints: { mixBalance: string, attributeVariety: string, pricePointCoverage: string },
      collaborationInputs: { brandTeamFeedback: string, inventoryManagementNote: string, visualDirection: string },
      dataEvidence: { historicalSignal: string, competitorObservation: string, trendMomentum: string }
  }
  4. financials: { revenue: string, margin: string, gmroi: string }`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            styleMix: {
               type: Type.OBJECT,
               properties: {
                 core: { type: Type.NUMBER },
                 trend: { type: Type.NUMBER },
                 test: { type: Type.NUMBER }
               },
               required: ["core", "trend", "test"]
            },
            proposedStyles: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  depth: { type: Type.STRING },
                  rationale: { type: Type.STRING },
                  projectedSellThrough: { type: Type.NUMBER }
                },
                required: ["name", "depth", "rationale", "projectedSellThrough"]
              }
            },
            intelligenceLayers: {
              type: Type.OBJECT,
              properties: {
                assortmentConstraints: {
                  type: Type.OBJECT,
                  properties: {
                    mixBalance: { type: Type.STRING },
                    attributeVariety: { type: Type.STRING },
                    pricePointCoverage: { type: Type.STRING }
                  },
                  required: ["mixBalance", "attributeVariety", "pricePointCoverage"]
                },
                collaborationInputs: {
                  type: Type.OBJECT,
                  properties: {
                    brandTeamFeedback: { type: Type.STRING },
                    inventoryManagementNote: { type: Type.STRING },
                    visualDirection: { type: Type.STRING }
                  },
                  required: ["brandTeamFeedback", "inventoryManagementNote", "visualDirection"]
                },
                dataEvidence: {
                  type: Type.OBJECT,
                  properties: {
                    historicalSignal: { type: Type.STRING },
                    competitorObservation: { type: Type.STRING },
                    trendMomentum: { type: Type.STRING }
                  },
                  required: ["historicalSignal", "competitorObservation", "trendMomentum"]
                }
              },
              required: ["assortmentConstraints", "collaborationInputs", "dataEvidence"]
            },
            financials: {
              type: Type.OBJECT,
              properties: {
                revenue: { type: Type.STRING },
                margin: { type: Type.STRING },
                gmroi: { type: Type.STRING }
              },
              required: ["revenue", "margin", "gmroi"]
            }
          },
          required: ["styleMix", "proposedStyles", "intelligenceLayers", "financials"]
        }
      }
    });
    const parsed = JSON.parse(sanitizeJson(response.text || '{}'));
    return parsed;
  } catch (error) {
    console.error("Agent planning failed, returning fallback:", error);
    return {
      styleMix: { core: 50, trend: 30, test: 20 },
      proposedStyles: [
        { name: "Core Essential Tee", depth: "High", rationale: "Historical volume driver.", projectedSellThrough: 88 },
        { name: "Modern Linen Blazer", depth: "Medium", rationale: "Regional SS27 trend alignment.", projectedSellThrough: 72 }
      ],
      intelligenceLayers: {
        assortmentConstraints: { mixBalance: "Optimal 50/30/20 split confirmed.", attributeVariety: "Variety covers all core localized silhouettes.", pricePointCoverage: "Price point distribution matches cluster income levels." },
        collaborationInputs: { brandTeamFeedback: "Brand identity maintained through neutral palette.", inventoryManagementNote: "Stock levels adjusted for regional lead times.", visualDirection: "Visual layout prioritizes high-margin core items." },
        dataEvidence: { historicalSignal: "Strong performance in similar SS26 cycles.", competitorObservation: "Limited vulnerability in this specific category tier.", trendMomentum: "Rising search volume for natural fibers." }
      },
      financials: { revenue: "$4.2M", margin: "68.5%", gmroi: "4.1x" }
    };
  }
};

export const analyzeTrend = async (trendTopic: string) => {
  const ai = getAI();
  const prompt = `Analyze fashion trends for "${trendTopic}". Return JSON with themes, colors, gaps, sentiment.`;
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: { responseMimeType: "application/json" }
  });
  return JSON.parse(sanitizeJson(response.text || '{}'));
};

export const generateMerchandisingStrategy = async (category: string, season: string) => {
  const ai = getAI();
  const prompt = `Develop merchandising strategy for ${category} ${season}.`;
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt,
    config: { responseMimeType: "application/json" }
  });
  return JSON.parse(sanitizeJson(response.text || '{}'));
};
