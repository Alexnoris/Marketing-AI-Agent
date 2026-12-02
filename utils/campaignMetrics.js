/**
 * Validates the top-level payload and each individual campaign item.
 */
// Validate the payload
export function validateCampaignPayload(payload) {
    if (!payload || !Array.isArray(payload.campaigns) || payload.campaigns.length === 0) {
      return {
        isValid: false,
        statusCode: 400,
        error: "Invalid request payload: 'campaigns' must be a non-empty array.",
        validationErrors: []
      };
    }
  
    const validationErrors = [];
  
    payload.campaigns.forEach((item, index) => {
      const { campaign, cost, leads } = item || {};
  
      const isValidName = typeof campaign === "string" && campaign.trim().length > 0;
      const isValidCost = typeof cost === "number" && !Number.isNaN(cost) && Number.isFinite(cost) && cost >= 0;
      const isValidLeads = Number.isInteger(leads) && leads >= 0;
  
      if (!isValidName || !isValidCost || !isValidLeads) {
        validationErrors.push({
          index,
          input: item,
          reason: "Campaign requires a non-empty string name, a non-negative number for cost, and a non-negative integer for leads."
        });
      }
    });
  
    if (validationErrors.length > 0) {
      return {
        isValid: false,
        statusCode: 422,
        error: "One or more campaign entries contain invalid data.",
        validationErrors
      };
    }
  
    return {
      isValid: true,
      statusCode: 200,
      error: null,
      validationErrors: []
    };
  }
  
  /**
   * Calculates per-campaign Cost Per Lead (CPL) and overall summary metrics
   * while safely avoiding division by zero.
   */
  export function calculateCampaignMetrics(campaigns) {
    let totalCost = 0;
    let totalLeads = 0;
  
    const processedCampaigns = campaigns.map((item) => {
      const costPerLead = item.leads > 0 ? Number((item.cost / item.leads).toFixed(2)) : null;
  
      totalCost += item.cost;
      totalLeads += item.leads;
  
      return {
        campaign: item.campaign.trim(),
        cost: item.cost,
        leads: item.leads,
        costPerLead,
        status: item.leads === 0 ? "warning_zero_leads" : "ok"
      };
    });
  
    const overallCostPerLead = totalLeads > 0 ? Number((totalCost / totalLeads).toFixed(2)) : null;
  
    const summary = {
      totalCampaigns: processedCampaigns.length,
      totalCost: Number(totalCost.toFixed(2)),
      totalLeads,
      overallCostPerLead
    };
  
    return {
      campaigns: processedCampaigns,
      summary
    };
  }