const ChatSession = require("../models/ChatSession");
const SymptomAssessment = require("../models/SymptomAssessment");
const triageService = require("../services/triageService");
const symptomService = require("../services/symptomService");
const aiService = require("../services/aiService");

const chatController = {
    sendMessage: async (req, res) => {
        try {
            const { message, language, sessionId } = req.body;
            const memberId = req.member._id;

            if (!message || !message.trim()) {
                return res.status(400).json({
                    success: false,
                    message: "Message cannot be empty"
                });
            }

            const lang = language || req.member.language || "Telugu";

            let session = null;

            if (sessionId) {
                session = await ChatSession.findOne({
                    _id: sessionId,
                    memberId
                });
            }

            if (!session) {
                session = await ChatSession.create({
                    memberId: memberId,
                    messages: [],
                    title: message.slice(0, 50)
                });
            }

            const triageResult = triageService.assessTriage(message, "", "", req.member.age);

            let reply = "";
            let triageLevel = triageResult.triageLevel;
            let redFlags = triageResult.redFlags;
            let recommendation = "";
            let nextQuestion = "";
            let summary = "";
            let guidance = "";
            let isDemo = false;

            if (triageResult.isEmergency) {
                reply = lang === "Telugu"
                    ? "ఇది అత్యవసర పరిస్థితి కావచ్చు. వెంటనే సమీపంలోని అత్యవసర వైద్య సేవలను సంప్రదించండి లేదా ఆసుపత్రికి వెళ్లండి. చాట్‌బాట్ సమాధానం కోసం వేచి ఉండకండి."
                    : "This may be an emergency. Please immediately contact emergency medical services or go to the nearest hospital. Do not wait for a chatbot response.";
                recommendation = "emergency";
                triageLevel = "EMERGENCY";
                guidance = lang === "Telugu"
                    ? "వెంటనే సమీప ఆసుపత్రికి వెళ్లండి లేదా 108 అంబులెన్స్‌కు కాల్ చేయండి."
                    : "Go to the nearest hospital immediately or call 108 ambulance.";

                await SymptomAssessment.create({
                    memberId: memberId,
                    chatSessionId: session._id,
                    symptoms: triageService.detectModerateSymptoms(message),
                    duration: "",
                    severity: "",
                    age: req.member.age,
                    gender: req.member.gender,
                    language: lang,
                    triageLevel: "EMERGENCY",
                    redFlags: redFlags,
                    recommendation: recommendation,
                    aiGenerated: false
                });
            } else {
                // Use structured AI response (with demo fallback)
                const aiResponse = await aiService.generateStructuredResponse(
                    message,
                    lang,
                    session.messages.map(m => ({
                        role: m.sender === "user" ? "user" : "assistant",
                        content: m.text
                    }))
                );

                if (aiResponse && aiResponse.message) {
                    reply = aiResponse.message;
                    triageLevel = aiResponse.urgency || triageLevel;
                    redFlags = aiResponse.redFlags || [];
                    nextQuestion = aiResponse.nextQuestion || "";
                    summary = aiResponse.summary || "";
                    guidance = aiResponse.guidance || "";
                    isDemo = aiResponse.isDemo || false;

                    if (nextQuestion) {
                        reply += "\n\n" + (lang === "Telugu" ? "ప్రశ్న: " : "Question: ") + nextQuestion;
                    }

                    reply += (lang === "Telugu"
                        ? "\n\n(గమనిక: ఇది వైద్య నిర్ధారణ కాదు. అవసరమైతే వైద్యునిని సంప్రదించండి.)"
                        : "\n\n(Note: This is NOT a medical diagnosis. Consult a doctor if needed.)");

                    recommendation = triageLevel === "EMERGENCY" ? "emergency"
                        : triageLevel === "URGENT" ? "phc_soon"
                        : triageLevel === "MODERATE" ? "monitor_phc"
                        : "home_monitor";

                    await SymptomAssessment.create({
                        memberId: memberId,
                        chatSessionId: session._id,
                        symptoms: triageService.detectModerateSymptoms(message),
                        duration: "",
                        severity: "",
                        age: req.member.age,
                        gender: req.member.gender,
                        language: lang,
                        triageLevel: triageLevel,
                        redFlags: redFlags,
                        recommendation: recommendation,
                        aiGenerated: !isDemo
                    });
                } else {
                    // Fallback to local symptom service
                    const assessment = symptomService.assessSymptoms(
                        message,
                        "",
                        "",
                        req.member.age,
                        req.member.gender,
                        lang
                    );
                    reply = assessment.text;
                    triageLevel = assessment.triageLevel;
                    guidance = assessment.text;
                    isDemo = true;

                    await SymptomAssessment.create({
                        memberId: memberId,
                        chatSessionId: session._id,
                        symptoms: assessment.symptoms,
                        duration: assessment.duration,
                        severity: assessment.severity,
                        age: assessment.age,
                        gender: assessment.gender,
                        language: assessment.language,
                        triageLevel: assessment.triageLevel,
                        redFlags: assessment.redFlags,
                        recommendation: assessment.recommendation,
                        aiGenerated: false
                    });
                }
            }

            session.messages.push({
                sender: "user",
                text: message,
                language: lang,
                timestamp: new Date()
            });

            session.messages.push({
                sender: "assistant",
                text: reply,
                language: lang,
                timestamp: new Date()
            });

            await session.save();

            res.status(200).json({
                success: true,
                reply,
                language: lang,
                triageLevel: triageLevel,
                redFlags: redFlags,
                recommendation: recommendation,
                nextQuestion: nextQuestion,
                summary: summary,
                guidance: guidance,
                isDemo: isDemo,
                sessionId: session._id
            });
        } catch (error) {
            console.error("Send message error:", error);
            res.status(500).json({
                success: false,
                message: "Failed to send message"
            });
        }
    },

    getSessions: async (req, res) => {
        try {
            const sessions = await ChatSession.find({ memberId: req.member._id })
                .sort({ createdAt: -1 })
                .limit(20);

            const formattedSessions = sessions.map(session => ({
                id: session._id,
                title: session.title,
                messageCount: session.messages.length,
                createdAt: session.createdAt,
                updatedAt: session.updatedAt
            }));

            res.status(200).json({
                success: true,
                count: formattedSessions.length,
                sessions: formattedSessions
            });
        } catch (error) {
            console.error("Get sessions error:", error);
            res.status(500).json({
                success: false,
                message: "Failed to get chat sessions"
            });
        }
    },

    getSessionById: async (req, res) => {
        try {
            const session = await ChatSession.findOne({
                _id: req.params.id,
                memberId: req.member._id
            });

            if (!session) {
                return res.status(404).json({
                    success: false,
                    message: "Chat session not found"
                });
            }

            res.status(200).json({
                success: true,
                session
            });
        } catch (error) {
            res.status(400).json({
                success: false,
                message: "Invalid session ID"
            });
        }
    },

    createSession: async (req, res) => {
        try {
            const session = await ChatSession.create({
                memberId: req.member._id,
                messages: [],
                title: "New Chat"
            });

            res.status(201).json({
                success: true,
                sessionId: session._id
            });
        } catch (error) {
            console.error("Create session error:", error);
            res.status(500).json({
                success: false,
                message: "Failed to create chat session"
            });
        }
    },

    deleteSession: async (req, res) => {
        try {
            const session = await ChatSession.findOneAndDelete({
                _id: req.params.id,
                memberId: req.member._id
            });

            if (!session) {
                return res.status(404).json({
                    success: false,
                    message: "Chat session not found"
                });
            }

            res.status(200).json({
                success: true,
                message: "Chat session deleted successfully"
            });
        } catch (error) {
            res.status(400).json({
                success: false,
                message: "Invalid session ID"
            });
        }
    }
};

module.exports = chatController;