const triageService = require("./triageService");

// Demo mode fallback responses for when AI API is unavailable
const demoResponses = {
    telugu: {
        feverHeadache: {
            message: "మీరు జ్వరం మరియు తలనొప్పి గురించి చెప్పారు. ఇది సాధారణ అనారోగ్యం కావచ్చు, కానీ మరింత సమాచారం అవసరం.",
            nextQuestion: "మీకు జ్వరం ఎన్ని రోజులుగా ఉంది?",
            urgency: "MODERATE",
            redFlags: [],
            summary: "జ్వరం మరియు తలనొప్పి",
            guidance: "దయచేసి విశ్రాంతి తీసుకోండి, నీరు ఎక్కువగా త్రాగండి. లక్షణాలు 2-3 రోజులలో మెరుగుపడకపోతే సమీప PHC లోకి వెళ్లండి.",
            referralRecommended: true
        },
        coughFever: {
            message: "మీరు దగ్గు మరియు జ్వరం గురించి చెప్పారు. ఇది శ్వాసకోశ సంక్రమణ కావచ్చు.",
            nextQuestion: "మీకు శ్వాస తీసుకోవడంలో ఇబ్బంది ఉందా?",
            urgency: "MODERATE",
            redFlags: [],
            summary: "దగ్గు మరియు జ్వరం",
            guidance: "దయచేసి విశ్రాంతి తీసుకోండి, వెచ్చని ద్రవాలు త్రాగండి. శ్వాస ఇబ్బంది ఉంటే వెంటనే వైద్య సహాయం పొందండి.",
            referralRecommended: true
        },
        emergency: {
            message: "మీరు చెప్పిన లక్షణాలు అత్యవసర పరిస్థితిని సూచిస్తున్నాయి. వెంటనే అత్యవసర వైద్య సేవలను సంప్రదించండి.",
            nextQuestion: "",
            urgency: "EMERGENCY",
            redFlags: ["తీవ్రమైన లక్షణాలు"],
            summary: "అత్యవసర పరిస్థితి",
            guidance: "వెంటనే సమీప ఆసుపత్రికి వెళ్లండి లేదా 108 అంబులెన్స్‌కు కాల్ చేయండి. చాట్‌బాట్ సమాధానం కోసం వేచి ఉండకండి.",
            referralRecommended: true
        },
        lowRisk: {
            message: "మీ లక్షణాలు తేలికపాటివిగా కనిపిస్తున్నాయి. మీ పరిస్థితిని గమనించండి.",
            nextQuestion: "ఈ లక్షణాలు ఎంత రోజులుగా ఉన్నాయి?",
            urgency: "LOW",
            redFlags: [],
            summary: "తేలికపాటి లక్షణాలు",
            guidance: "విశ్రాంతి తీసుకోండి, నీరు త్రాగండి. లక్షణాలు కొనసాగితే సమీప PHC లోకి వెళ్లండి.",
            referralRecommended: false
        },
        default: {
            message: "మీ లక్షణాల గురించి మరింత సమాచారం అవసరం. దయచేసి క్రింది ప్రశ్నకు సమాధానం ఇవ్వండి.",
            nextQuestion: "ఈ లక్షణాలు ఎంత రోజులుగా ఉన్నాయి?",
            urgency: "LOW",
            redFlags: [],
            summary: "లక్షణాల విశ్లేషణ",
            guidance: "మీ లక్షణాలను గమనించండి. అవసరమైతే వైద్య సలహా పొందండి.",
            referralRecommended: false
        }
    },
    english: {
        feverHeadache: {
            message: "You mentioned fever and headache. This could be a common illness, but more information is needed.",
            nextQuestion: "How many days have you had the fever?",
            urgency: "MODERATE",
            redFlags: [],
            summary: "Fever and headache",
            guidance: "Please rest and drink plenty of fluids. If symptoms don't improve in 2-3 days, visit your nearest PHC.",
            referralRecommended: true
        },
        coughFever: {
            message: "You mentioned cough and fever. This could be a respiratory infection.",
            nextQuestion: "Do you have difficulty breathing?",
            urgency: "MODERATE",
            redFlags: [],
            summary: "Cough and fever",
            guidance: "Please rest and drink warm fluids. If you have breathing difficulty, seek medical help immediately.",
            referralRecommended: true
        },
        emergency: {
            message: "Your symptoms suggest a possible emergency. Please seek emergency medical care immediately.",
            nextQuestion: "",
            urgency: "EMERGENCY",
            redFlags: ["Severe symptoms"],
            summary: "Emergency situation",
            guidance: "Go to the nearest hospital immediately or call 108 ambulance. Do not wait for a chatbot response.",
            referralRecommended: true
        },
        lowRisk: {
            message: "Your symptoms appear mild. Please monitor your condition.",
            nextQuestion: "How long have you had these symptoms?",
            urgency: "LOW",
            redFlags: [],
            summary: "Mild symptoms",
            guidance: "Rest and stay hydrated. If symptoms persist, visit your nearest PHC.",
            referralRecommended: false
        },
        default: {
            message: "I need more information about your symptoms. Please answer the following question.",
            nextQuestion: "How long have you had these symptoms?",
            urgency: "LOW",
            redFlags: [],
            summary: "Symptom analysis",
            guidance: "Monitor your symptoms. Seek medical advice if needed.",
            referralRecommended: false
        }
    }
};

// Demo scenario detection
function detectDemoScenario(message, language) {
    const lower = message.toLowerCase();
    const isTelugu = language === "Telugu";
    const lang = isTelugu ? "telugu" : "english";
    const responses = demoResponses[lang];

    // Emergency detection first
    const redFlags = triageService.detectRedFlags(message);
    if (redFlags.length > 0) {
        return {
            ...responses.emergency,
            redFlags: redFlags,
            isDemo: true
        };
    }

    // Fever + headache
    const hasFever = lower.includes("జ్వరం") || lower.includes("fever");
    const hasHeadache = lower.includes("తలనొప్పి") || lower.includes("headache");
    if (hasFever && hasHeadache) {
        return { ...responses.feverHeadache, isDemo: true };
    }

    // Cough + fever
    const hasCough = lower.includes("దగ్గు") || lower.includes("cough");
    if (hasCough && hasFever) {
        return { ...responses.coughFever, isDemo: true };
    }

    // Low risk - mild symptoms
    const mildSymptoms = ["జలుబు", "cold", "అలసట", "fatigue", "తలతిరగడం", "dizziness"];
    if (mildSymptoms.some(s => lower.includes(s))) {
        return { ...responses.lowRisk, isDemo: true };
    }

    return { ...responses.default, isDemo: true };
}

const aiService = {
    /**
     * Generate a structured health response using the LLM API.
     * Falls back to demo mode if API is unavailable.
     * Returns structured JSON with message, nextQuestion, urgency, etc.
     */
    async generateStructuredResponse(message, language, context = []) {
        const apiKey = process.env.AI_API_KEY;
        const apiUrl = process.env.AI_API_URL;
        const model = process.env.AI_MODEL;

        // If no API key configured, use demo mode
        if (!apiKey || !apiUrl) {
            console.log("AI API not configured, using demo mode");
            return detectDemoScenario(message, language);
        }

        try {
            const systemPrompt = language === "Telugu"
                ? `మీరు ఆరోగ్య సహాయకుడు. మీరు వైద్య నిర్ధారణ ఇవ్వరాదు, మందులు సూచించరాదు.
                   మీ పని:
                   1. లక్షణాలను అర్థం చేసుకోవడానికి సంబంధిత ప్రశ్నలు అడగండి.
                   2. అత్యవసర లక్షణాలు కనిపిస్తే వెంటనే అత్యవసర వైద్య సేవలకు సూచించండి.
                   3. ఎప్పుడూ "మీరు ఖచ్చితంగా X రోగం కలిగి ఉన్నారు" అని చెప్పకండి.
                   4. సాధారణ ఆరోగ్య మార్గదర్శకాలను ఇవ్వండి.
                   5. అవసరమైతే సమీప PHC లోకి వెళ్ళడానికి సూచించండి.
                   6. సరళమైన తెలుగులో సమాధానం ఇవ్వండి.
                   7. JSON ఫార్మాట్‌లో మాత్రమే సమాధానం ఇవ్వండి.
                   
                   JSON ఫార్మాట్:
                   {
                     "message": "మీ సందేశం",
                     "nextQuestion": "తదుపరి ప్రశ్న",
                     "urgency": "LOW | MODERATE | URGENT | EMERGENCY",
                     "redFlags": ["అత్యవసర సూచనలు"],
                     "summary": "లక్షణాల సారాంశం",
                     "guidance": "మార్గదర్శకం",
                     "referralRecommended": true/false
                   }`
                : `You are a healthcare assistant. You must not provide medical diagnoses or prescribe medicines.
                   Your tasks:
                   1. Ask relevant follow-up questions to understand symptoms.
                   2. If emergency symptoms are detected, immediately recommend emergency medical care.
                   3. Never say "you definitely have X disease".
                   4. Provide general health guidance.
                   5. Recommend PHC care if appropriate.
                   6. Respond in simple English.
                   7. Respond ONLY in JSON format.
                   
                   JSON format:
                   {
                     "message": "Your message",
                     "nextQuestion": "Next question",
                     "urgency": "LOW | MODERATE | URGENT | EMERGENCY",
                     "redFlags": ["red flags"],
                     "summary": "Symptom summary",
                     "guidance": "Guidance",
                     "referralRecommended": true/false
                   }`;

            const response = await fetch(apiUrl, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${apiKey}`
                },
                body: JSON.stringify({
                    model: model || "gpt-3.5-turbo",
                    messages: [
                        { role: "system", content: systemPrompt },
                        ...(context || []),
                        { role: "user", content: message }
                    ],
                    max_tokens: 500,
                    temperature: 0.7,
                    response_format: { type: "json_object" }
                }),
                timeout: 15000
            });

            if (!response.ok) {
                console.error("AI API returned error:", response.status);
                return detectDemoScenario(message, language);
            }

            const data = await response.json();
            const content = data.choices[0]?.message?.content;

            if (!content) {
                return detectDemoScenario(message, language);
            }

            // Try to parse JSON from the response
            try {
                // Handle case where AI wraps JSON in markdown code blocks
                const jsonMatch = content.match(/\{[\s\S]*\}/);
                const jsonStr = jsonMatch ? jsonMatch[0] : content;
                const parsed = JSON.parse(jsonStr);

                // Validate and sanitize the response
                return this.validateResponse(parsed, message, language);
            } catch (parseError) {
                console.error("Failed to parse AI response as JSON:", parseError.message);
                return detectDemoScenario(message, language);
            }
        } catch (error) {
            console.error("AI service error:", error.message);
            return detectDemoScenario(message, language);
        }
    },

    /**
     * Validate and sanitize the AI response to ensure safety
     */
    validateResponse(response, message, language) {
        const lang = language === "Telugu" ? "telugu" : "english";
        const defaults = demoResponses[lang].default;

        // Ensure all required fields exist
        const validated = {
            message: typeof response.message === "string" && response.message.trim()
                ? response.message
                : defaults.message,
            nextQuestion: typeof response.nextQuestion === "string"
                ? response.nextQuestion
                : defaults.nextQuestion,
            urgency: ["LOW", "MODERATE", "URGENT", "EMERGENCY"].includes(response.urgency)
                ? response.urgency
                : "LOW",
            redFlags: Array.isArray(response.redFlags) ? response.redFlags : [],
            summary: typeof response.summary === "string" ? response.summary : defaults.summary,
            guidance: typeof response.guidance === "string" ? response.guidance : defaults.guidance,
            referralRecommended: typeof response.referralRecommended === "boolean"
                ? response.referralRecommended
                : false,
            isDemo: false
        };

        // Cross-check with local triage for safety
        const localTriage = triageService.assessTriage(message, "", "", null);
        if (localTriage.isEmergency && validated.urgency !== "EMERGENCY") {
            validated.urgency = "EMERGENCY";
            validated.redFlags = localTriage.redFlags;
            validated.message = language === "Telugu"
                ? "ఇది అత్యవసర పరిస్థితి కావచ్చు. వెంటనే అత్యవసర వైద్య సేవలను సంప్రదించండి."
                : "This may be an emergency. Please seek emergency medical care immediately.";
            validated.guidance = language === "Telugu"
                ? "వెంటనే సమీప ఆసుపత్రికి వెళ్లండి లేదా 108 అంబులెన్స్‌కు కాల్ చేయండి."
                : "Go to the nearest hospital immediately or call 108 ambulance.";
            validated.referralRecommended = true;
        }

        return validated;
    },

    /**
     * Backward-compatible method for existing code
     */
    async generateHealthResponse(message, language, context) {
        const structured = await this.generateStructuredResponse(message, language, context);
        return structured.message;
    }
};

module.exports = aiService;