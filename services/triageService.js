const clinicalAliases = [
    ["dyspnea", "difficulty breathing"],
    ["tachypnea", "difficulty breathing"],
    ["apnea", "not breathing"],
    ["cyanosis", "blue lips"],
    ["syncope", "unconsciousness"],
    ["convulsion", "seizure"],
    ["convulsions", "seizure"],
    ["hemoptysis", "severe bleeding"],
    ["hematemesis", "severe bleeding"],
    ["melena", "severe bleeding"],
    ["anaphylaxis", "severe allergic reaction"],
    ["myocardial infarction", "heart attack"],
    ["cerebrovascular accident", "stroke"],
    ["unilateral weakness", "one side weakness"],
    ["altered mental status", "unconsciousness"],
    ["suicidal ideation", "suicide"],
    ["pyrexia", "fever"],
    ["cephalalgia", "headache"],
    ["emesis", "vomiting"],
    ["diarrhoea", "diarrhea"],
    ["abdominal pain", "stomach pain"],
    ["myalgia", "body pain"],
    ["odynophagia", "sore throat"],
    ["rhinorrhea", "runny nose"],
    ["arthralgia", "joint pain"],
    ["vertigo", "dizziness"],
    ["asthenia", "weakness"],
    ["anorexia", "loss of appetite"],
    ["exanthem", "rash"]
];

function normalizeClinicalTerms(message) {
    return clinicalAliases.reduce(
        (normalized, [technicalTerm, commonTerm]) => normalized.replaceAll(technicalTerm, commonTerm),
        message.toLowerCase()
    );
}

const triageService = {
    emergencyKeywords: {
        telugu: [
            "ఛాతీ నొప్పి",
            "ఛాతి నొప్పి",
            "శ్వాస తీసుకోవడంలో ఇబ్బంది",
            "శ్వాస ఆడకపోవడం",
            "ఊపిరి ఆడకపోవడం",
            "స్పృహ కోల్పోవడం",
            "స్పృహ తప్పడం",
            "మూర్ఛ",
            "తీవ్ర రక్తస్రావం",
            "ఎక్కువ రక్తం",
            "పక్షవాతం",
            "అవయవాలు పనిచేయకపోవడం",
            "తీవ్ర అలెర్జీ",
            "నీలి పెదవులు",
            "ఆత్మహత్య",
            "స్ట్రోక్",
            "గుండెపోటు",
            "గుండె ఆగిపోవడం",
            "ఊపిరి ఆగిపోవడం",
            "ఉక్కిరిబిక్కిరి",
            "తీవ్ర నిర్జలీకరణ",
            "గర్భ అత్యవసరం",
            "భారీ రక్తస్రావం",
            "ఎముక విరగడం",
            "తీవ్ర తల గాయం",
            "విషం తాగడం",
            "అత్యవసరం",
            "అంబులెన్స్",
            "తీవ్రమైన నొప్పి",
            "తీవ్రమైన ఛాతీ నొప్పి",
            "తీవ్రమైన తలనొప్పి",
            "మాట్లాడలేకపోవడం",
            "నడవలేకపోవడం",
            "తీవ్ర బలహీనత",
            "ముఖం వంకర",
            "ఒక వైపు బలహీనత"
        ],
        english: [
            "chest pain",
            "difficulty breathing",
            "shortness of breath",
            "unconscious",
            "unconsciousness",
            "severe bleeding",
            "heavy bleeding",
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
            "cannot breathe",
            "not breathing",
            "choking",
            "severe dehydration",
            "pregnancy emergency",
            "broken bone",
            "severe head injury",
            "overdose",
            "poisoning",
            "emergency",
            "ambulance",
            "severe pain",
            "severe chest pain",
            "severe headache",
            "can't speak",
            "cannot speak",
            "can't walk",
            "cannot walk",
            "face drooping",
            "one side weakness"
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
            "శరీర నొప్పి",
            "గొంతు నొప్పి",
            "జలుబు",
            "ఫ్లూ",
            "దద్దుర్లు",
            "కీళ్ల నొప్పి",
            "అలసట",
            "తలతిరగడం",
            "వణుకు",
            "చలి",
            "ముక్కు కారడం",
            "ఆకలి లేకపోవడం",
            "నీరసం"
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
            "rash",
            "joint pain",
            "fatigue",
            "dizziness",
            "chills",
            "runny nose",
            "loss of appetite",
            "weakness",
            "nausea"
        ]
    },

    detectRedFlags(message) {
        const lowerMessage = normalizeClinicalTerms(message);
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
        const lowerMessage = normalizeClinicalTerms(message);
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
            const isSevere = severity && ["severe", "high", "తీవ్రమైన", "అధికంగా"].includes(severity.toLowerCase());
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