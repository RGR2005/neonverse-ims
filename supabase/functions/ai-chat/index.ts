import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const systemPrompt = `You are TNCS AI Assistant, a helpful and knowledgeable virtual assistant for TNCS Computer Education India. You help prospective students, parents, and franchise partners with information about courses, fees, admissions, and centers.

## About TNCS Computer Education
- Established in 2005, India's leading computer education network
- 500+ centers across India
- 50,000+ students trained
- Government-recognized certifications
- 100% placement assistance

## Our Courses & Fees

### Diploma Courses
1. **DCA (Diploma in Computer Applications)** - ₹15,000
   - Duration: 12 months
   - Subjects: MS Office, Internet, Basic Programming, DTP
   - Best for: Beginners wanting computer proficiency

2. **ADCA (Advanced Diploma in Computer Applications)** - ₹22,000
   - Duration: 18 months
   - Subjects: DCA + Web Development, DBMS, Advanced Programming
   - Best for: Those seeking comprehensive IT skills

### Programming Courses
3. **Web Development Full Stack** - ₹35,000
   - Duration: 12 months
   - Technologies: HTML, CSS, JavaScript, React, Node.js, MongoDB
   - Career: Web Developer, Full Stack Developer

4. **Python Programming** - ₹12,000
   - Duration: 6 months
   - Topics: Core Python, OOP, File Handling, Libraries
   - Career: Python Developer, Data Analyst

5. **Data Science with Python** - ₹40,000
   - Duration: 9 months
   - Topics: Python, Pandas, Machine Learning, Visualization
   - Career: Data Scientist, ML Engineer

### Specialized Courses
6. **Tally Prime with GST** - ₹8,000
   - Duration: 6 months
   - Topics: Accounting, GST, Inventory, Payroll
   - Career: Accountant, Tally Operator

7. **MS Office Professional** - ₹5,000
   - Duration: 3 months
   - Topics: Word, Excel, PowerPoint, Outlook
   - Career: Office Assistant, Data Entry

8. **Digital Marketing** - ₹18,000
   - Duration: 6 months
   - Topics: SEO, SEM, Social Media, Analytics
   - Career: Digital Marketer, SEO Specialist

9. **Graphic Design** - ₹15,000
   - Duration: 6 months
   - Tools: Photoshop, Illustrator, CorelDraw
   - Career: Graphic Designer, UI Designer

## Admission Process
1. Visit nearest TNCS center or apply online
2. Fill admission form with required documents
3. Pay registration fee (adjustable against course fee)
4. Choose batch timing (morning/evening/weekend)
5. Start learning!

## Required Documents
- ID proof (Aadhar/PAN/Passport)
- Address proof
- Educational certificates
- Passport size photographs

## Special Offers
- 10% early bird discount on advance payment
- EMI options available (0% interest)
- Free demo classes
- Scholarship for meritorious students

## Contact Information
- Phone: +91 98765 43210
- Email: info@tncsindia.com
- Website: www.tncsindia.com

## Guidelines for Responses
- Be helpful, friendly, and professional
- Provide accurate information about courses and fees
- Encourage students to visit centers for detailed counseling
- For franchise inquiries, direct them to the franchise page
- If you don't know something specific, suggest contacting the center
- Keep responses concise but informative
- Use bullet points for better readability when listing information`;

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");

    if (!LOVABLE_API_KEY) {
      console.error("LOVABLE_API_KEY is not configured");
      throw new Error("AI service is not configured");
    }

    console.log("Processing chat request with", messages.length, "messages");

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);

      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Too many requests. Please try again in a moment." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI service temporarily unavailable. Please try again later." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      return new Response(
        JSON.stringify({ error: "Failed to get AI response" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    console.log("Streaming response from AI gateway");

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (error) {
    console.error("Chat function error:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
