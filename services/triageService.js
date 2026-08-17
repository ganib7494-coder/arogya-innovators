const triageService = {
    emergencyKeywords: {
        telugu: [
            "ఛాతి నొప్పి",
            "శ్వాస తీసుకోవడం కష్టం",
            "అసleepiness",
            "స్థిరత్వం లేకుండా",
            "కొవ్వొత్తి",
            "రక్తస్రావం",
            "పక్కకు విరిచి",
            "అలసట",
            "సమతల్యం",
            "జ్వరం పెద్దదిగా",
            "అన్యాస్థితి",
            "సమయం",
            "అస్థిరత్వం",
            "ఆత్మహత్య",
            "తోక లోపాత",
            "నాడీ లోపాత",
            "విరేచనాలు",
            "అతి నెమ్మదిగా",
            "అసలు చెవ్వి కాకపోవడం",
            "విషపు ప్రతిచర్య",
            "నీలి రంగు పెదవులు",
            "గ states",
            "బలహీనత",
            "అప్పుడు వెళ్ళాలి",
            "అత్యవసరం",
            "ఆసుపత్రి"
        ],
        english: [
            "chest pain",
            "difficulty breathing",
            "shortness of breath",
            "unconscious",
            "unconsciousness",
            "severe bleeding",
            "seizure",
            "paralysis",
            "sudden weakness",
            "severe allergic reaction",
            "blue lips",
            "suicide",
            "self harm",
            "stroke",
            "heart attack",
            "can't breathe",
            "not breathing",
            "choking",
            "severe dehydration",
            "pregnancy emergency",
            "heavy bleeding",
            "broken bone",
            "severe head injury",
            "overdose",
            "poisoning",
            "emergency",
            "ambulance"
        ]
    },

    moderateKeywords: {
        telugu: [
            "జ్వరం",
            "దగ్గు",
            "తలనొప్పి",
            "కడుపు నొప్పి",
            "వాంతులు",
            "విరేచనాలు",
            "వాడు పెరుగుతోంది",
            "జల చర్యలు",
            "విసర్జన సమస్య",
            "జల విసర్జన"
        ],
        english: [
            "fever",
            "cough",
            "headache",
            "stomach pain",
            "vomiting",
            "diarrhea",
            "body pain",
            "sore throat",
            "cold",
            "flu",
            "mild chest pain",
            "rash",
            "joint pain",
            "fatigue",
            "dizziness"
        ]
    },

    detectRedFlags(message) {
        const lowerMessage = message.toLowerCase();
        const redFlags = [];

        for (const keyword of this.emergencyKeywords.telugu) {
            if (lowerMessage.includes(keyword)) {
                redFlags.push(keyword);
            }
        }

        for (const keyword of this.emergencyKeywords.english) {
            if (lowerMessage.includes(keyword)) {
                redFlags.push(keyword);
            }
        }

        return redFlags;
    },

    detectModerateSymptoms(message) {
        const lowerMessage = message.toLowerCase();
        const symptoms = [];

        for (const keyword of this.moderateKeywords.telugu) {
            if (lowerMessage.includes(keyword)) {
                symptoms.push(keyword);
            }
        }

        for (const keyword of this.moderateKeywords.english) {
            if (lowerMessage.includes(keyword)) {
                symptoms.push(keyword);
            }
        }

        return symptoms;
    },

    assessTriage(message, duration, severity, age) {
        const redFlags = this.detectRedFlags(message);

        if (redFlags.length > 0) {
            return {
                triageLevel: "EMERGENCY",
                redFlags: redFlags,
                isEmergency: true
            };
        }

        const moderateSymptoms = this.detectModerateSymptoms(message);

        if (moderateSymptoms.length > 0) {
            const isSevere = severity && ["severe", "high", "పెద్దదిగా", "అధికంగా"].includes(severity.toLowerCase());
            const isLongDuration = duration && ["week", "weeks", "నెల", "నెలలు", "మొదలైన", "ముందుకు"].some(d => duration.toLowerCase().includes(d));
            const isElderly = age > 65;
            const isChild = age < 5;

            if (isSevere || isLongDuration || isElderly || isChild) {
                return {
                    triageLevel: "URGENT",
                    redFlags: [],
                    isEmergency: false
                };
            }

            return {
                triageLevel: "MODERATE",
                redFlags: [],
                isEmergency: false
            };
        }

        return {
            triageLevel: "LOW",
            redFlags: [],
            isEmergency: false
        };
    }
};

module.exports = triageService;
