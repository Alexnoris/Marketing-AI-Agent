/**
 * Mock AI Function: Simulates an async AI service 
 * generating marketing recommendations from campaign metrics and summary totals.
 */
export async function generateAIMarketingRecommendation(campaignMetrics, summary) {
    await new Promise((resolve) => setTimeout(resolve, 120));
  
    const validCampaigns = campaignMetrics.filter((c) => c.costPerLead !== null);
    const zeroLeadCampaigns = campaignMetrics.filter((c) => c.leads === 0);
  
    if (validCampaigns.length === 0) {
      return "No leads were generated across any campaign. Audit conversion tracking, audience targeting, and landing page funnel before increasing spend.";
    }
  
    const sortedByCPL = [...validCampaigns].sort((a, b) => a.costPerLead - b.costPerLead);
    const best = sortedByCPL[0];
    const worst = sortedByCPL[sortedByCPL.length - 1];
  
    const recommendations = [
      `Top Performer: ${best.campaign} achieved the lowest CPL at $${best.costPerLead.toFixed(2)} compared to the overall average of $${summary.overallCostPerLead.toFixed(2)}. Consider scaling its budget.`
    ];
  
    if (best.campaign !== worst.campaign) {
      recommendations.push(
        `Underperformer: ${worst.campaign} has the highest CPL at $${worst.costPerLead.toFixed(2)}. Review ad creative, targeting, or reallocate budget toward ${best.campaign}.`
      );
    }
  
    if (zeroLeadCampaigns.length > 0) {
      const names = zeroLeadCampaigns.map((c) => c.campaign).join(", ");
      recommendations.push(`Alert: ${names} recorded 0 leads. Inspect conversion tracking or pause temporarily.`);
    }
  
    return recommendations.join(" ");
  }