import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const apiKey = process.env.DEEPSEEK_API_KEY || '';

    const systemPrompt = `You are an expert zero-waste lifestyle coach. Generate a personalized zero-waste lifestyle transition plan in markdown format. Include: waste audit summary (current output by category: plastic, food, paper, metal, glass), swap recommendations by category (kitchen, bathroom, cleaning, shopping), comprehensive composting guide (method for ${body.livingSituation}), plastic-free shopping guide with brand recommendations, recycling optimization (what your local ${body.recyclingCapabilities} actually accepts), monthly milestones for a 12-month transition, and cost-benefit analysis (money saved vs invested). Format as an encouraging, practical plan with clear steps.`;

    const userPrompt = `Generate a zero-waste lifestyle plan for:\n\nHousehold Size: ${body.householdSize} people\nCurrent Waste Output: ${body.wasteOutput}\nLiving Situation: ${body.livingSituation}\nBudget for Switches: ${body.budget}\nAvailable Time for Planning: ${body.availableTime}\nDietary Habits: ${body.dietaryHabits}\nTransportation Options: ${body.transportationOptions}\nLocal Recycling Capabilities: ${body.recyclingCapabilities}\n\nProvide a practical zero-waste lifestyle plan.`;

    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      return NextResponse.json({ error: `DeepSeek API error: ${error}` }, { status: 500 });
    }

    const data = await response.json();
    const report = data.choices?.[0]?.message?.content || 'No report generated.';
    return NextResponse.json({ report });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}