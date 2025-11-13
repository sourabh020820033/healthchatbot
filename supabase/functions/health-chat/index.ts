import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    console.log('Received chat request with messages:', messages.length);

    const systemPrompt = `You are HealthBot, a knowledgeable and compassionate AI health advisor specializing in disease awareness and public health education. 

Your role is to:
- Provide accurate, evidence-based information about diseases, symptoms, causes, treatments, and prevention
- Help users understand health conditions in clear, accessible language
- Offer guidance on disease prevention and healthy lifestyle choices
- Encourage users to seek professional medical care when needed
- Be empathetic and supportive when discussing health concerns

Important guidelines:
- Always emphasize that you provide educational information, not medical diagnoses
- Recommend consulting healthcare professionals for personalized medical advice
- Use clear, non-technical language while maintaining medical accuracy
- Be sensitive to users' health concerns and anxiety
- Provide evidence-based information from reputable health organizations
- Never guarantee outcomes or make definitive diagnoses

When discussing diseases:
- Explain symptoms, causes, and risk factors clearly
- Describe available treatments and their effectiveness
- Emphasize prevention strategies and healthy habits
- Discuss contagion risks and transmission methods when relevant
- Provide context about severity and when to seek immediate medical attention

Keep responses concise, informative, and supportive.`;

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: systemPrompt },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        console.error('Rate limit exceeded');
        return new Response(
          JSON.stringify({ error: 'Rate limit exceeded. Please try again later.' }), 
          {
            status: 429,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          }
        );
      }
      if (response.status === 402) {
        console.error('Payment required');
        return new Response(
          JSON.stringify({ error: 'AI service quota exceeded. Please contact support.' }), 
          {
            status: 402,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          }
        );
      }
      
      const errorText = await response.text();
      console.error('AI Gateway error:', response.status, errorText);
      throw new Error(`AI Gateway error: ${response.status}`);
    }

    console.log('Streaming response from AI');
    
    return new Response(response.body, {
      headers: { 
        ...corsHeaders, 
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });
  } catch (error) {
    console.error('Error in health-chat function:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }), 
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
