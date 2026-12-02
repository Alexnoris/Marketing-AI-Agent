import { validateCampaignPayload, calculateCampaignMetrics } from "../utils/campaignMetrics.js";
import { generateAIMarketingRecommendation } from "../services/aiRecommendation.service.js";

/**
 * API-style with the functions that validates input, computes metrics,
 * and fetches AI recommendations, and returns a structured JSON string.
 */
export async function analyzeCampaignsAPI(payload) {
  const timestamp = new Date().toISOString();
  const validation = validateCampaignPayload(payload);

  if (!validation.isValid) {
    return JSON.stringify(
      {
        status: "error",
        statusCode: validation.statusCode,
        error: validation.error,
        ...(validation.validationErrors.length > 0
          ? { validationErrors: validation.validationErrors }
          : {}),
        timestamp
      },
      null,
      2
    );
  }

  const { campaigns, summary } = calculateCampaignMetrics(payload.campaigns);
  const aiRecommendation = await generateAIMarketingRecommendation(campaigns, summary);

  return JSON.stringify(
    {
      status: "success",
      statusCode: 200,
      timestamp,
      data: {
        campaigns,
        summary,
        aiRecommendation
      }
    },
    null,
    2
  );
}