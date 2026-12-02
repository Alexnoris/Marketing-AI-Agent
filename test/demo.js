import { analyzeCampaignsAPI } from "../app/analyzeCampaigns.js";

/**
 * Runs a demo of the analyzeCampaignsAPI function with valid, zero leads, and invalid data.
 */

async function runDemo() {
  console.log("=== CASE 1: Supplied Campaign Data ===");
  const validData = {
    campaigns: [
      { campaign: "Google ADS", cost: 500, leads: 25 },
      { campaign: "Facebook ADS", cost: 300, leads: 30 },
      { campaign: "Instagram ADS", cost: 200, leads: 10 },
      { campaign: "LinkedIn ADS", cost: 400, leads: 8 }
    ]
  };
  console.log(await analyzeCampaignsAPI(validData));

  console.log("\n=== CASE 2: Zero Leads Edge Case (No Division by Zero) ===");
  const zeroLeadsData = {
    campaigns: [
      { campaign: "Google ADS", cost: 500, leads: 25 },
      { campaign: "TikTok ADS", cost: 250, leads: 0 }
    ]
  };
  console.log(await analyzeCampaignsAPI(zeroLeadsData));

  console.log("\n=== CASE 3: Invalid Inputs ===");
  const invalidData = {
    campaigns: [
      { campaign: "Google ADS", cost: -100, leads: 25 },
      { campaign: "", cost: 300, leads: "invalid" }
    ]
  };
  console.log(await analyzeCampaignsAPI(invalidData));
}

runDemo();