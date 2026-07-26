// Smart Emotional Wellness Platform Data Store

// 1. Structure definition for the 3 support sections
export const sections = [
  {
    id: "adhd",
    title: { en: "ADHD Support", hi: "एडीएचडी (ADHD) सहायता", bn: "এডিএইচডি (ADHD) সহায়তা", es: "Soporte de TDAH" },
    description: { en: "Tools for focus, hyperactive energy, and tasks", hi: "एकाग्रता, ऊर्जा नियंत्रण और कार्यों के लिए उपकरण", bn: "মনোযোগ, অতিসক্রিয় শক্তি এবং কাজের জন্য সরঞ্জাম", es: "Herramientas para concentración, energía hiperactiva y tareas" },
    categories: [
      {
        id: "attention",
        title: { en: "Attention Challenges", hi: "एकाग्रता की चुनौतियाँ", bn: "মনোযোগের চ্যালেঞ্জ", es: "Desafíos de Atención" },
        states: [
          { id: "cantFocus", label: { en: "Can't Focus", hi: "ध्यान केंद्रित नहीं हो रहा", bn: "মনোযোগ বসছে না", es: "No puedo concentrarme" } },
          { id: "easilyDistracted", label: { en: "Easily Distracted", hi: "ध्यान भटकना", bn: "সহজেই মন বিক্ষিপ্ত হওয়া", es: "Distraído fácilmente" } },
          { id: "mindWandering", label: { en: "Mind Wandering", hi: "मन का भटकना", bn: "মন ঘুরে বেড়ানো", es: "Mente divagando" } },
          { id: "taskAvoidance", label: { en: "Task Avoidance", hi: "कार्यों से बचना", bn: "কাজ এড়িয়ে চলা", es: "Evitación de tareas" } },
          { id: "procrastinating", label: { en: "Procrastinating", hi: "टालमटोल करना", bn: "দীর্ঘসূত্রতা করা", es: "Procrastinando" } }
        ]
      },
      {
        id: "hyperactivity",
        title: { en: "Hyperactivity", hi: "अति-सक्रियता (Hyperactivity)", bn: "অতিরিক্ত চঞ্চলতা", es: "Hiperactividad" },
        states: [
          { id: "feelingRestless", label: { en: "Feeling Restless", hi: "बेचैनी महसूस होना", bn: "অস্থিরতা অনুভব করা", es: "Sintiéndose inquieto" } },
          { id: "tooMuchEnergy", label: { en: "Too Much Energy", hi: "अत्यधिक ऊर्जा महसूस होना", bn: "অতিরিক্ত শক্তি অনুভব", es: "Demasiada energía" } },
          { id: "cantSitStill", label: { en: "Can't Sit Still", hi: "स्थिर न बैठ पाना", bn: "এক জায়গায় স্থির বসতে না পারা", es: "Incapaz de quedarse quieto" } },
          { id: "impulsive", label: { en: "Impulsive Decisions", hi: "बिना सोचे काम करना", bn: "হঠকারী সিদ্ধান্ত", es: "Decisiones impulsivas" } }
        ]
      },
      {
        id: "regulation",
        title: { en: "Emotional Regulation", hi: "भावनाओं का नियंत्रण", bn: "আবেগের নিয়ন্ত্রণ", es: "Regulación Emocional" },
        states: [
          { id: "easilyFrustrated", label: { en: "Easily Frustrated", hi: "जल्दी निराश होना", bn: "সহজেই হতাশ হওয়া", es: "Frustrado fácilmente" } },
          { id: "feelingOverwhelmed", label: { en: "Feeling Overwhelmed", hi: "घबराहट / अत्यधिक बोझ", bn: "অভিভূত বোধ করা", es: "Sintiéndose abrumado" } },
          { id: "emotionalOutburst", label: { en: "Emotional Outburst", hi: "गुस्से या रोने का आवेग", bn: "আবেগের বিস্ফোরণ", es: "Arrebato emocional" } },
          { id: "feelingIrritated", label: { en: "Feeling Irritated", hi: "चिढ़ महसूस होना", bn: "বিরক্তি অনুভব করা", es: "Sintiéndose irritado" } },
          { id: "moodSwings", label: { en: "Mood Swings", hi: "मूड का बदलना", bn: "মেজাজের পরিবর্তন", es: "Cambios de humor" } }
        ]
      },
      {
        id: "execFunction",
        title: { en: "Executive Function", hi: "कार्य प्रबंधन की चुनौतियाँ", bn: "কার্যকারিতা পরিচালনার চ্যালেঞ্জ", es: "Función Ejecutiva" },
        states: [
          { id: "troubleStartingTasks", label: { en: "Trouble Starting Tasks", hi: "काम शुरू करने में मुश्किल", bn: "কাজ শুরু করতে সমস্যা", es: "Dificultad para iniciar tareas" } },
          { id: "troubleFinishingTasks", label: { en: "Trouble Finishing Tasks", hi: "काम पूरा करने में मुश्किल", bn: "কাজ শেষ করতে সমস্যা", es: "Dificultad para terminar tareas" } },
          { id: "poorTimeManagement", label: { en: "Poor Time Management", hi: "समय प्रबंधन की कमी", bn: "সময়ের অব্যবস্থাপনা", es: "Poco manejo del tiempo" } },
          { id: "forgetfulness", label: { en: "Forgetfulness", hi: "भूलने की आदत", bn: "ভুলোমন", es: "Olvidadizo" } },
          { id: "disorganization", label: { en: "Disorganization", hi: "अव्यवस्थित होना", bn: "অগোছালো ভাব", es: "Desorganización" } }
        ]
      },
      {
        id: "adhdNeeds",
        title: { en: "Support Needs", hi: "तत्काल आवश्यकताएँ", bn: "তাত্ক্ষণিক প্রয়োজনীয়তা", es: "Necesidades de Soporte" },
        states: [
          { id: "needFocus", label: { en: "Need Focus", hi: "ध्यान केंद्रित करना है", bn: "মনোযোগ প্রয়োজন", es: "Necesito Concentración" } },
          { id: "needStructure", label: { en: "Need Structure", hi: "व्यवस्थित ढांचा चाहिए", bn: "গঠন প্রয়োজন", es: "Necesito Estructura" } },
          { id: "needMotivation", label: { en: "Need Motivation", hi: "प्रेरणा की आवश्यकता है", bn: "অনুপ্রেরণা প্রয়োজন", es: "Necesito Motivación" } },
          { id: "needABreak", label: { en: "Need a Break", hi: "थोड़ा विश्राम चाहिए", bn: "বিরতি প্রয়োজন", es: "Necesito un Descanso" } },
          { id: "needCalming", label: { en: "Need Calming", hi: "शांति की आवश्यकता है", bn: "शांत होना है", es: "Necesito Calmarme" } }
        ]
      }
    ]
  },
  {
    id: "anxiety",
    title: { en: "Anxiety Support", hi: "चिंता (Anxiety) निवारण", bn: "উদ্বেগ উপশম সহায়তা", es: "Soporte para la Ansiedad" },
    description: { en: "Comfort for general, social, and future worries", hi: "सामान्य, सामाजिक और भविष्य की चिंताओं के लिए सांत्वना", bn: "সাধারণ, সামাজিক এবং ভবিষ্যৎ উদ্বেগের জন্য সান্ত্বনা", es: "Consuelo para preocupaciones generales, sociales y futuras" },
    categories: [
      {
        id: "genAnxiety",
        title: { en: "General Anxiety", hi: "सामान्य चिंता", bn: "সাধারণ উদ্বেগ", es: "Ansiedad General" },
        states: [
          { id: "feelingAnxious", label: { en: "Feeling Anxious", hi: "चिंता महसूस होना", bn: "উদ্বেগ অনুভব করা", es: "Sintiéndose ansioso" } },
          { id: "constantWorry", label: { en: "Constant Worry", hi: "लगातार चिंता", bn: "ক্রমাগত উদ্বেগ", es: "Preocupación constante" } },
          { id: "feelingUneasy", label: { en: "Feeling Uneasy", hi: "असहज महसूस होना", bn: "অস্বস্তি অনুভব", es: "Sintiéndose inquieto" } },
          { id: "nervous", label: { en: "Nervous", hi: "घबराहट होना", bn: "ঘাবড়ে যাওয়া", es: "Nervioso" } },
          { id: "feelingUnsafe", label: { en: "Feeling Unsafe", hi: "असुरक्षित महसूस होना", bn: "অনিরাপদ অনুভব", es: "Sintiéndose inseguro" } }
        ]
      },
      {
        id: "socialAnxiety",
        title: { en: "Social Anxiety", hi: "सामाजिक घबराहट", bn: "সামাজিক উদ্বেগ", es: "Ansiedad Social" },
        states: [
          { id: "fearOfJudgment", label: { en: "Fear of Judgment", hi: "लोग क्या सोचेंगे इसका डर", bn: "সমালোচিত হওয়ার ভয়", es: "Temor al juicio" } },
          { id: "fearOfEmbarrassment", label: { en: "Fear of Embarrassment", hi: "शर्मिंदगी का डर", bn: "লজ্জা পাওয়ার ভয়", es: "Temor a la vergüenza" } },
          { id: "fearOfPublicSpeaking", label: { en: "Fear of Public Speaking", hi: "भाषण देने का डर", bn: "সবার সামনে কথা বলার ভয়", es: "Pánico escénico" } },
          { id: "fearOfMeetingNewPeople", label: { en: "Fear of Meeting People", hi: "नए लोगों से मिलने का डर", bn: "নতুন মানুষের সাথে দেখা করার ভয়", es: "Miedo a conocer gente" } },
          { id: "socialOverthinking", label: { en: "Social Overthinking", hi: "सामाजिक बातचीत पर सोचना", bn: "সামাজিক বিষয় নিয়ে অতিরিক্ত ভাবা", es: "Pensar demasiado en lo social" } }
        ]
      },
      {
        id: "academicAnxiety",
        title: { en: "Academic & Work", hi: "पढ़ाई और काम की चिंता", bn: "অ্যাকাডেমিক ও কর্মক্ষেত্রের উদ্বেগ", es: "Ansiedad Académica y Laboral" },
        states: [
          { id: "examAnxiety", label: { en: "Exam Anxiety", hi: "परीक्षा की चिंता", bn: "পরীক্ষার উদ্বেগ", es: "Ansiedad ante exámenes" } },
          { id: "performanceAnxiety", label: { en: "Performance Anxiety", hi: "प्रदर्शन की चिंता", bn: "পারফরম্যান্স নিয়ে উদ্বেগ", es: "Ansiedad de rendimiento" } },
          { id: "deadlineStress", label: { en: "Deadline Stress", hi: "डेडलाइन का तनाव", bn: "ডেডলাইনের চাপ", es: "Estrés por plazos" } },
          { id: "fearOfFailure", label: { en: "Fear of Failure", hi: "असफलता का डर", bn: "ব্যর্থতার ভয়", es: "Temor al fracaso" } },
          { id: "interviewAnxiety", label: { en: "Interview Anxiety", hi: "इंटरव्यू की चिंता", bn: "ইন্টারভিউয়ের উদ্বেগ", es: "Ansiedad de entrevista" } }
        ]
      },
      {
        id: "healthAnxiety",
        title: { en: "Health Anxiety", hi: "स्वास्थ्य की चिंता", bn: "স্বাস্থ্য উদ্বেগ", es: "Ansiedad por la Salud" },
        states: [
          { id: "worryAboutHealth", label: { en: "Worry About Health", hi: "सेहत की चिंता", bn: "স্বাস্থ্য নিয়ে উদ্বেগ", es: "Preocupación por la salud" } },
          { id: "fearOfIllness", label: { en: "Fear of Illness", hi: "बीमार होने का डर", bn: "অসুস্থ হওয়ার ভয়", es: "Miedo a enfermarse" } },
          { id: "fearOfMedicalProblems", label: { en: "Fear of Medical Issues", hi: "चिकित्सीय समस्याओं का डर", bn: "চিকিৎসা সংক্রান্ত সমস্যার ভয়", es: "Miedo a problemas médicos" } }
        ]
      },
      {
        id: "relationAnxiety",
        title: { en: "Relationship Anxiety", hi: "रिश्तों का तनाव", bn: "সম্পর্ক নিয়ে উদ্বেগ", es: "Ansiedad de Relación" },
        states: [
          { id: "fearOfRejection", label: { en: "Fear of Rejection", hi: "अस्वीकार किए जाने का डर", bn: "প্রত্যাখ্যাত হওয়ার ভয়", es: "Temor al rechazo" } },
          { id: "fearOfAbandonment", label: { en: "Fear of Abandonment", hi: "अकेले छूट जाने का डर", bn: "পরিত্যক্ত হওয়ার ভয়", es: "Temor al abandono" } },
          { id: "relationshipStress", label: { en: "Relationship Stress", hi: "रिश्तों में अनबन / तनाव", bn: "সম্পর্কের চাপ", es: "Estrés de pareja" } },
          { id: "trustIssues", label: { en: "Trust Issues", hi: "विश्वास की कमी", bn: "বিশ্বাসের অভাব", es: "Problemas de confianza" } }
        ]
      },
      {
        id: "futureAnxiety",
        title: { en: "Future Anxiety", hi: "भविष्य की चिंता", bn: "ভবিষ্যত নিয়ে উদ্বেগ", es: "Ansiedad por el Futuro" },
        states: [
          { id: "uncertaintyAboutFuture", label: { en: "Uncertainty About Future", hi: "भविष्य की अनिश्चितता", bn: "ভবিষ্যতের অনিশ্চয়তা", es: "Incertidumbre sobre el futuro" } },
          { id: "careerAnxiety", label: { en: "Career Anxiety", hi: "करियर की चिंता", bn: "ক্যারিয়ার নিয়ে উদ্বেগ", es: "Ansiedad profesional" } },
          { id: "financialWorry", label: { en: "Financial Worry", hi: "आर्थिक तंगी की चिंता", bn: "আর্থিক উদ্বেগ", es: "Preocupación financiera" } },
          { id: "lifeDirectionConfusion", label: { en: "Life Direction Confusion", hi: "रास्ते का भ्रम", bn: "জীবনের দিক নিয়ে বিভ্রান্তি", es: "Confusión sobre el rumbo" } }
        ]
      },
      {
        id: "physicalAnxiety",
        title: { en: "Physical Symptoms", hi: "शारीरिक लक्षण", bn: "শারীরিক লক্ষণ", es: "Síntomas Físicos" },
        states: [
          { id: "racingThoughts", label: { en: "Racing Thoughts", hi: "तेजी से भागते विचार", bn: "চিন্তার দ্রুত দৌড়", es: "Pensamientos acelerados" } },
          { id: "rapidHeartbeat", label: { en: "Rapid Heartbeat", hi: "तेज़ दिल की धड़कन", bn: "द्रुत হৃদস্পন্দন", es: "Latidos acelerados" } },
          { id: "troubleBreathing", label: { en: "Trouble Breathing", hi: "सांस लेने में दिक्कत", bn: "শ্বাস নিতে সমস্যা", es: "Dificultad para respirar" } },
          { id: "feelingTense", label: { en: "Feeling Tense", hi: "मांसपेशियों में जकड़न", bn: "উত্তেজিত অনুভব", es: "Sintiéndose tenso" } },
          { id: "feelingPanicked", label: { en: "Feeling Panicked", hi: "घबराया हुआ होना", bn: "আতঙ্কিত অনুভব", es: "Sintiéndose aterrorizado" } }
        ]
      },
      {
        id: "nightAnxiety",
        title: { en: "Night Anxiety", hi: "रात की चिंता", bn: "রাতের উদ্বেগ", es: "Ansiedad Nocturna" },
        states: [
          { id: "fearAtNight", label: { en: "Fear at Night", hi: "रात को लगने वाला डर", bn: "রাতে ভয় পাওয়া", es: "Miedo por la noche" } },
          { id: "cantSleepDueToWorry", label: { en: "Can't Sleep (Worry)", hi: "चिंता के कारण नींद न आना", bn: "উদ্বেগের কারণে ঘুম না আসা", es: "Insomnio por preocupación" } },
          { id: "nighttimeOverthinking", label: { en: "Night Overthinking", hi: "रात को अधिक सोचना", bn: "রাতে অতিরিক্ত চিন্তা", es: "Pensar de más en la noche" } },
          { id: "fearOfUnknown", label: { en: "Fear of the Unknown", hi: "अज्ञान का डर", bn: "অজানার ভয়", es: "Miedo a lo desconocido" } }
        ]
      }
    ]
  },
  {
    id: "emergency",
    title: { en: "Emergency Support", hi: "आपातकालीन सहायता", bn: "জরুরী সহায়তা", es: "Soporte de Emergencia" },
    description: { en: "Immediate grounding for panic, crying, and breakdowns", hi: "घबराहट, रोने और अत्यधिक टूटने पर तुरंत राहत", bn: "প্যানিক, কান্না এবং ভেঙে পড়ার মুহূর্তে তাত্ক্ষণিক সান্ত্বনা", es: "Ayuda inmediata para pánico, llanto y crisis emocionales" },
    categories: [
      {
        id: "highDistress",
        title: { en: "High Distress", hi: "अत्यधिक संकट", bn: "তীব্র মানসিক পীড়া", es: "Crisis de Angustia" },
        states: [
          { id: "panicAttack", label: { en: "Panic Attack", hi: "पैनिक अटैक", bn: "প্যানিক অ্যাটাক", es: "Ataque de pánico" } },
          { id: "severeAnxiety", label: { en: "Severe Anxiety", hi: "गंभीर चिंता", bn: "তীব্র উদ্বেগ", es: "Ansiedad severa" } },
          { id: "emotionalBreakdown", label: { en: "Emotional Breakdown", hi: "भावनात्मक टूटना", bn: "মানসিকভাবে ভেঙে পড়া", es: "Crisis emocional" } },
          { id: "intenseFear", label: { en: "Intense Fear", hi: "भयानक डर", bn: "তীব্র ভয়", es: "Miedo intenso" } },
          { id: "completelyOverwhelmed", label: { en: "Completely Overwhelmed", hi: "पूरी तरह घबराया हुआ", bn: "সম্পূর্ণরূপে অভিভূত", es: "Totalmente abrumado" } }
        ]
      },
      {
        id: "crisisMoments",
        title: { en: "Crisis Moments", hi: "नाजुक पल", bn: "সংকটকালীন মুহূর্ত", es: "Momentos de Crisis" },
        states: [
          { id: "uncontrollableCrying", label: { en: "Uncontrollable Crying", hi: "लगातार रोना आना", bn: "অনিয়ন্ত্রিত কান্না", es: "Llanto incontrolable" } },
          { id: "extremeStress", label: { en: "Extreme Stress", hi: "चरम मानसिक तनाव", bn: "চরম মানসিক চাপ", es: "Estrés extremo" } },
          { id: "suddenEmotionalShock", label: { en: "Sudden Emotional Shock", hi: "अचानक मानसिक आघात", bn: "আকস্মিক মানসিক আঘাত", es: "Shock emocional repentino" } },
          { id: "feelingOutOfControl", label: { en: "Feeling Out of Control", hi: "काबू से बाहर महसूस करना", bn: "নিয়ন্ত্রণহীন বোধ করা", es: "Sintiéndose fuera de control" } }
        ]
      },
      {
        id: "immediateNeeds",
        title: { en: "Immediate Needs", hi: "त्वरित राहत", bn: "তাত্ক্ষণিক প্রয়োজন", es: "Necesidades Inmediatas" },
        states: [
          { id: "helpMeCalmDown", label: { en: "Help Me Calm Down", hi: "मुझे शांत करें", bn: "আমাকে শান্ত হতে সাহায্য করুন", es: "Ayúdame a calmarme" } },
          { id: "helpMeBreathe", label: { en: "Help Me Breathe", hi: "सांस लेने में मदद करें", bn: "আমাকে শ্বাস নিতে সাহায্য করুন", es: "Ayúdame a respirar" } },
          { id: "helpMeFeelSafe", label: { en: "Help Me Feel Safe", hi: "मुझे सुरक्षित महसूस कराएं", bn: "নিরাপদ বোধ করতে সাহায্য করুন", es: "Ayúdame a sentirme seguro" } },
          { id: "groundMe", label: { en: "Ground Me", hi: "मुझे स्थिर करें", bn: "আমাকে স্থির করুন", es: "Estabilízame" } },
          { id: "helpMeSleep", label: { en: "Help Me Sleep", hi: "मुझे सोने में मदद करें", bn: "ঘুমাতে সাহায্য করুন", es: "Ayúdame a dormir" } }
        ]
      }
    ]
  }
];

// 2. Mapping of sub-states to the 14 core story categories
export const stateToThemeMap = {
  cantFocus: "cantFocus", easilyDistracted: "cantFocus", mindWandering: "cantFocus", taskAvoidance: "cantFocus", procrastinating: "cantFocus", disorganization: "cantFocus", poorTimeManagement: "cantFocus",
  feelingRestless: "hyperactive", tooMuchEnergy: "hyperactive", cantSitStill: "hyperactive", impulsive: "hyperactive",
  easilyFrustrated: "emotionalRegulation", feelingIrritated: "emotionalRegulation", moodSwings: "emotionalRegulation", emotionalOutburst: "emotionalRegulation",
  feelingOverwhelmed: "feelingOverwhelmed", extremeStress: "feelingOverwhelmed", suddenEmotionalShock: "feelingOverwhelmed", feelingOutOfControl: "feelingOverwhelmed", completelyOverwhelmed: "feelingOverwhelmed", emotionalBreakdown: "feelingOverwhelmed",
  troubleStartingTasks: "needMotivation", troubleFinishingTasks: "needMotivation", forgetfulness: "needMotivation", fearOfFailure: "needMotivation", needMotivation: "needMotivation",
  uncertaintyAboutFuture: "needPeace", careerAnxiety: "needPeace", financialWorry: "needPeace", lifeDirectionConfusion: "needPeace", needPeace: "needPeace",
  feelingAnxious: "needCalming", constantWorry: "needCalming", feelingUneasy: "needCalming", nervous: "needCalming", healthAnxiety: "needCalming", worryAboutHealth: "needCalming", fearOfIllness: "needCalming", fearOfMedicalProblems: "needCalming", needCalming: "needCalming",
  cantSleepDueToWorry: "cantSleep", nighttimeOverthinking: "cantSleep", fearOfUnknown: "cantSleep", fearAtNight: "cantSleep", helpMeSleep: "cantSleep", cantSleep: "cantSleep",
  panicAttack: "panicAttack", severeAnxiety: "panicAttack", intenseFear: "panicAttack", feelingPanicked: "panicAttack",
  feelingLonely: "feelingLonely", fearOfRejection: "feelingLonely", trustIssues: "feelingLonely", fearOfAbandonment: "feelingLonely", relationshipStress: "feelingLonely", lonely: "feelingLonely",
  fearOfJudgment: "socialAnxiety", fearOfEmbarrassment: "socialAnxiety", fearOfPublicSpeaking: "socialAnxiety", fearOfMeetingNewPeople: "socialAnxiety", socialOverthinking: "socialAnxiety",
  examAnxiety: "performanceAnxiety", performanceAnxiety: "performanceAnxiety", deadlineStress: "performanceAnxiety", interviewAnxiety: "performanceAnxiety", stressed: "performanceAnxiety",
  racingThoughts: "helpMeBreathe", rapidHeartbeat: "helpMeBreathe", troubleBreathing: "helpMeBreathe", helpMeBreathe: "helpMeBreathe",
  helpMeFeelSafe: "grounding", groundMe: "grounding", feelingUnsafe: "grounding", feelingTense: "grounding",
  needStructure: "cantFocus", needABreak: "needCalming",
  // Fallbacks for home screen quick-access emotions
  happy: "needMotivation",
  sad: "feelingOverwhelmed",
  anxious: "needCalming",
  angry: "emotionalRegulation",
};

// 3. Mapping of Quick-Access emotions on home screen to categories
export const quickEmotions = [
  { id: 'happy', emoji: '😊', label: { en: 'Happy', hi: 'खुश' }, targetSection: 'adhd' },
  { id: 'sad', emoji: '😢', label: { en: 'Sad', hi: 'उदास' }, targetSection: 'emergency' },
  { id: 'anxious', emoji: '😰', label: { en: 'Anxious', hi: 'चिंतित' }, targetSection: 'anxiety' },
  { id: 'angry', emoji: '😠', label: { en: 'Angry', hi: 'क्रोधित' }, targetSection: 'adhd' },
  { id: 'lonely', emoji: '😔', label: { en: 'Lonely', hi: 'अकेला' }, targetSection: 'anxiety' },
  { id: 'stressed', emoji: '😓', label: { en: 'Stressed', hi: 'तनाव में' }, targetSection: 'anxiety' },
  { id: 'needFocus', emoji: '🎯', label: { en: 'Need Focus', hi: 'ध्यान चाहिए' }, targetSection: 'adhd' },
  { id: 'cantSleep', emoji: '🌙', label: { en: "Can't Sleep", hi: 'नींद नहीं आ रही' }, targetSection: 'anxiety' },
  { id: 'needMotivation', emoji: '⚡', label: { en: 'Need Motivation', hi: 'उत्साह चाहिए' }, targetSection: 'adhd' },
  { id: 'needPeace', emoji: '🕊', label: { en: 'Need Peace', hi: 'शांति चाहिए' }, targetSection: 'emergency' }
];

// 4. Voice profiles mapping
export const voiceProfiles = {
  reassuring: { rate: 0.70, pitch: 0.95, volume: 0.95 },
  calming: { rate: 0.80, pitch: 0.98, volume: 0.90 },
  grounding: { rate: 0.85, pitch: 1.0, volume: 0.90 },
  motivational: { rate: 1.05, pitch: 1.05, volume: 1.0 }
};

// 5. Themed stories dataset with multiple stories for rotation
export const stories = {
  en: {
    cantFocus: [
      {
        title: "The Lantern in the Woods",
        tagline: "Slowly anchor your sight and let nearby paths unfold.",
        text: "A small lantern flickered softly in the middle of the dark forest. Instead of looking everywhere at once, the traveler focused only on the light ahead. In the pool of warm gold, the ground became detailed and safe. Slowly, as the traveler stopped trying to see the entire forest and accepted this small circle of light, the confusion vanished. One step, one breath, one lighted path at a time. The distant trees fades, and all that remained was the quiet, steady glow right here.",
        voiceProfile: "grounding",
        theme: {
          bgGradient: "from-blue-50 to-indigo-100 dark:from-slate-900 dark:to-indigo-950",
          accentColor: "indigo"
        }
      },
      {
        title: "Sorting the Pebbles",
        tagline: "Gathering the mind by attending to simple shapes.",
        text: "Beside a quiet brook, an artist sat sorting smooth river pebbles. There were black, white, and spotted stones. The artist picked up one stone at a time, feeling its cool weight and running their thumb along its smooth face before placing it in a row. They did not worry about the other stones waiting in the basket. In focusing entirely on the singular stone, the rushing stream of thoughts in their mind slowed down, matching the gentle flow of the water nearby. The mind returned to center.",
        voiceProfile: "grounding",
        theme: {
          bgGradient: "from-slate-50 to-blue-100 dark:from-slate-900 dark:to-slate-950",
          accentColor: "blue"
        }
      }
    ],
    hyperactive: [
      {
        title: "The River's Slow Bend",
        tagline: "Allowing wild energy to widen and find a gentle flow.",
        text: "A fast-rushing mountain stream tumbled loudly over sharp rocks, foaming with energy. It wanted to race ahead, colliding with everything in its path. But as the stream flowed out of the canyon, the land flattened, and the river became wide and deep. The wild water didn't stop, but its energy dissolved into a smooth, powerful current. The trees reflected quietly on its surface. You do not need to fight your energy; let it broaden and find its natural, peaceful path.",
        voiceProfile: "grounding",
        theme: {
          bgGradient: "from-teal-50 to-emerald-100 dark:from-slate-900 dark:to-teal-950/40",
          accentColor: "teal"
        }
      },
      {
        title: "The Swaying Redwood",
        tagline: "Rooting deep in the soil while allowing the body to move.",
        text: "In the heart of a silent forest, a massive redwood tree stood. The high winds blew, making the branches sway and dance in the sky. The tree did not resist the movement. It allowed its upper branches to move freely, while its roots remained anchored deep, deep in the cool, dark soil. The tree knew that motion was natural, and structure came from the ground. Feel the earth supporting you, allowing you to sway while keeping you safe.",
        voiceProfile: "grounding",
        theme: {
          bgGradient: "from-emerald-50 to-teal-100 dark:from-slate-900 dark:to-emerald-950/40",
          accentColor: "emerald"
        }
      }
    ],
    emotionalRegulation: [
      {
        title: "The Sky and the Storm",
        tagline: "Recognizing you are the sky, and feelings are just weather.",
        text: "Dark clouds gathered quickly, filled with thunder and flashing light. The wind howled through the valley. Yet, above the clouds, the vast blue sky remained completely quiet, untouched by the tempest. The sky did not try to stop the rain; it simply watched, knowing the storm would run out of rain eventually. You are not the anger. You are not the irritation. You are the vast, spacious sky, and this storm will pass.",
        voiceProfile: "grounding",
        theme: {
          bgGradient: "from-slate-100 to-indigo-100 dark:from-slate-950 dark:to-slate-900",
          accentColor: "indigo"
        }
      },
      {
        title: "The Cooling Basin",
        tagline: "Letting thoughts rest like sediment in a glass of water.",
        text: "A jar of muddy water was stirred quickly, turning dark and turbulent. A wise guide placed the jar on a shelf and said, 'Do not touch it.' Slowly, as the jar sat undisturbed, the sand settled to the bottom. The water became clear, reflecting the sunlight. When emotions swing or run hot, you don't need to fix them immediately. Just pause, sit still, and let the dust settle on its own.",
        voiceProfile: "grounding",
        theme: {
          bgGradient: "from-zinc-50 to-slate-100 dark:from-zinc-950 dark:to-zinc-900",
          accentColor: "zinc"
        }
      }
    ],
    feelingOverwhelmed: [
      {
        title: "The Sheltered Valley",
        tagline: "Stepping away from the roar of the world to rest.",
        text: "The noise of the waterfall was deafening, spray flying everywhere. The traveler stepped off the slippery path and walked behind the fall, finding a dry, hidden cave. Inside, the roar was muffled into a soft rumble. Sitting in the quiet shelter, the traveler realized they were safe. The chaos was close, but it could not touch them here. Close your eyes, step into your inner cave, and let the storm rumble outside.",
        voiceProfile: "grounding",
        theme: {
          bgGradient: "from-cyan-50 to-indigo-100 dark:from-slate-900 dark:to-cyan-950/30",
          accentColor: "cyan"
        }
      },
      {
        title: "Unloading the Pack",
        tagline: "Dropping the weight you were never meant to carry.",
        text: "The mountain path was steep, and the traveler's backpack felt heavier with every step. Finally, they reached a flat, mossy boulder. Without hesitation, they unbuckled the straps and let the heavy bag drop to the ground. The relief was immediate. Their shoulders rose, and their chest opened. You have been carrying too much. You are allowed to put the backpack down now. The world can wait.",
        voiceProfile: "grounding",
        theme: {
          bgGradient: "from-sky-50 to-slate-100 dark:from-slate-950 dark:to-sky-950/30",
          accentColor: "sky"
        }
      }
    ],
    needMotivation: [
      {
        title: "The Next Small Step",
        tagline: "Focusing on the path right beneath your feet.",
        text: "On a quiet morning, a young traveler stood at the bottom of a mountain, unsure if he could continue. The peak was hidden in clouds, looking impossibly high. Step by step, he slowly climbed. He realized he did not need to conquer the entire mountain today — he only needed to take the next small step. With that single step, the weight lifted, and the journey became possible.",
        voiceProfile: "motivational",
        theme: {
          bgGradient: "from-amber-50 to-orange-100 dark:from-slate-900 dark:to-amber-950/40",
          accentColor: "amber"
        }
      },
      {
        title: "The Sprout's Journey",
        tagline: "Trusting the slow, invisible progress beneath the surface.",
        text: "Deep in the dark, cool earth, a small seed lay sleeping. It felt the warmth of the sun far above but did not know how it could ever break through the heavy soil. Yet, day by day, it pushed upwards. It didn't rush; it simply grew, cell by cell. One morning, a tiny green shoot stepped into the sunlight, victorious. Your progress is real, even when you cannot see it. Keep growing.",
        voiceProfile: "motivational",
        theme: {
          bgGradient: "from-orange-50 to-amber-100 dark:from-slate-900 dark:to-orange-950/40",
          accentColor: "orange"
        }
      }
    ],
    needPeace: [
      {
        title: "The Calm Lake",
        tagline: "Reflecting peace even when winds move across the surface.",
        text: "The lake remained calm even while the wind moved across its surface. The sky slowly reflected in the still water, reminding the traveler that peace can exist even during uncertainty. The depths of the lake remained cool and quiet, undisturbed by what happened above. Anchor your awareness down into your depths, where it is always still, always peaceful.",
        voiceProfile: "calming",
        theme: {
          bgGradient: "from-emerald-50 to-teal-100 dark:from-slate-900 dark:to-emerald-950/40",
          accentColor: "emerald"
        }
      },
      {
        title: "The Floating Leaf",
        tagline: "Surrendering to the natural current of life.",
        text: "A golden leaf fell from a branch and landed on a slow, winding river. It didn't try to steer. It didn't struggle to go upstream. It simply floated, cradled by the water, resting on its back as the river carried it safely around bends. Let yourself drift for a moment. You do not need to control the direction of the water. Trust the flow.",
        voiceProfile: "calming",
        theme: {
          bgGradient: "from-teal-50 to-cyan-100 dark:from-slate-900 dark:to-teal-950/40",
          accentColor: "teal"
        }
      }
    ],
    needCalming: [
      {
        title: "The Soft Sound of Rain",
        tagline: "Allowing the gentle rhythm of nature to quiet the mind.",
        text: "The soft sound of rain touched the rooftop while the night breeze moved gently through the trees. The traveler closed their eyes and allowed the world to slow down. The rhythm of the rain was steady, washing away the dust from the leaves and the worry from the mind. With each drop, the tightness in the traveler's shoulders softened, melting into the quiet evening.",
        voiceProfile: "calming",
        theme: {
          bgGradient: "from-sky-50 to-indigo-100 dark:from-slate-900 dark:to-indigo-950/30",
          accentColor: "sky"
        }
      },
      {
        title: "The Warm Herb Tea",
        tagline: "Grounded by the simple warmth of a quiet ritual.",
        text: "A steaming mug of chamomile tea sat on the wooden table, sending curls of sweet steam into the air. The traveler wrapped both hands around the warm ceramic, feeling the soothing heat spread into their fingers. They took a slow sip, tasting the fields of quiet flowers. The warmth traveled down, calming the nerves, reminding them that they were safe, warm, and resting.",
        voiceProfile: "calming",
        theme: {
          bgGradient: "from-amber-50 to-orange-100 dark:from-slate-900 dark:to-amber-950/45",
          accentColor: "amber"
        }
      }
    ],
    cantSleep: [
      {
        title: "The Moonlight on the Sill",
        tagline: "Leaving your worries at the window and entering sleep.",
        text: "The moonlight quietly entered the room while the stars shimmered softly above the clouds. The traveler placed their worries beside the window, like a heavy coat left at the door, and allowed sleep to arrive peacefully. The blanket was warm and soft. The breath became slow and deep. In the darkness, the stars watched over the world, ensuring everything was safe.",
        voiceProfile: "reassuring",
        theme: {
          bgGradient: "from-indigo-950 to-slate-900 dark:from-slate-950 dark:to-indigo-950",
          accentColor: "indigo"
        }
      },
      {
        title: "The Night Meadow",
        tagline: "Drifting into the soft, quiet embrace of the darkness.",
        text: "Imagine walking through a meadow covered in soft blue shadows under the starlight. The flowers have folded their petals, sleeping in the cool night air. The grass is soft beneath you. The world has finished its work for the day, and it is time for you to finish yours. Lie down in the soft grass of the mind. The earth is resting, and so can you.",
        voiceProfile: "reassuring",
        theme: {
          bgGradient: "from-slate-900 to-violet-950 dark:from-slate-950 dark:to-violet-950/30",
          accentColor: "violet"
        }
      }
    ],
    panicAttack: [
      {
        title: "The Steady Candle",
        tagline: "Finding safety in a quiet space, one breath at a time.",
        text: "You are safe right now. Slowly breathe in. The rain outside may sound loud, the wind may pull at the shutters, but inside this small warm room, the candle still burns gently. Its light is steady and warm. Feel the solid floor beneath you supporting your weight. You are protected. You are safe. This moment is safe, and it is all you have to face.",
        voiceProfile: "reassuring",
        theme: {
          bgGradient: "from-purple-50 to-rose-100 dark:from-slate-900 dark:to-purple-950/40",
          accentColor: "purple"
        }
      },
      {
        title: "The Grounding Anchor",
        tagline: "Feeling the absolute stability of the earth beneath you.",
        text: "A ship was tossed by large waves in a sudden storm. But deep below, the captain dropped a massive iron anchor. It sank through the turbulent water, biting deep into the solid bedrock of the ocean floor. The ship swayed, but it was held fast. It could not drift. You are that ship, and the earth beneath your feet is your bedrock. You are anchored and safe.",
        voiceProfile: "reassuring",
        theme: {
          bgGradient: "from-rose-50 to-purple-100 dark:from-slate-900 dark:to-rose-950/30",
          accentColor: "rose"
        }
      }
    ],
    feelingLonely: [
      {
        title: "The Warmth of the Hearth",
        tagline: "Remembering forgotten songs and the light of shared bonds.",
        text: "An old storyteller walked quietly through the empty village streets. Then, one by one, warm lights began to glow from nearby homes, reflecting off the damp stone path. He smiled, remembering that our stories are always connected, even when we are apart. The warmth of the memories was like a soft blanket, reminding him that he was never truly alone.",
        voiceProfile: "calming",
        theme: {
          bgGradient: "from-amber-50 to-orange-100 dark:from-slate-900 dark:to-amber-950/30",
          accentColor: "amber"
        }
      },
      {
        title: "The Echoing Song",
        tagline: "Connecting with the invisible chorus of humanity.",
        text: "A lone wolf stood on a ridge, howling into the starlit sky. The valley was silent. But then, from a distant ridge, another soft howl echoed back, followed by another. The sound formed a beautiful, unseen web of connection across the dark hills. Even when you cannot see them, the hearts that care for you are there, sending silent warmth across the distance.",
        voiceProfile: "calming",
        theme: {
          bgGradient: "from-orange-50 to-amber-100 dark:from-slate-900 dark:to-orange-950/30",
          accentColor: "orange"
        }
      }
    ],
    socialAnxiety: [
      {
        title: "The Forest Path",
        tagline: "Resting in the quiet acceptance of the natural world.",
        text: "You walk down a quiet forest path. The tall oak trees do not judge you. The wildflowers do not demand your perfection. The wind sways the leaves, welcoming you just as you are. Here, there are no expectations, no performance, and no masks to wear. You are allowed to just breathe, step by step, resting in the quiet acceptance of the woods.",
        voiceProfile: "calming",
        theme: {
          bgGradient: "from-emerald-50 to-teal-100 dark:from-slate-900 dark:to-emerald-950/40",
          accentColor: "emerald"
        }
      },
      {
        title: "The Gentle Mirror",
        tagline: "Softening the critical voice and viewing yourself with kindness.",
        text: "The traveler looked into a clear pool of mountain water. At first, the ripples distorted their reflection, making it look strange. But as the traveler sat quietly, the water stilled. The reflection became clear, soft, and gentle. The traveler smiled. The critical voices are just ripples on the surface. Beneath them, you are whole, worthy, and peaceful.",
        voiceProfile: "calming",
        theme: {
          bgGradient: "from-teal-50 to-sky-100 dark:from-slate-900 dark:to-teal-950/30",
          accentColor: "teal"
        }
      }
    ],
    performanceAnxiety: [
      {
        title: "The Shell on the Beach",
        tagline: "Remembering your worth does not depend on achievement.",
        text: "A beautiful sea shell lay on the sandy beach. It was not trying to run or accomplish anything. It did not worry about the other shells or the height of the waves. It was simply beautiful, complete in its shape and details, resting where the tide left it. You are like this shell. Your worth is inherent, not earned. You can rest.",
        voiceProfile: "grounding",
        theme: {
          bgGradient: "from-indigo-50 to-violet-100 dark:from-slate-900 dark:to-indigo-950/30",
          accentColor: "indigo"
        }
      },
      {
        title: "The Flying Kite",
        tagline: "Trusting the wind and letting go of the need for control.",
        text: "A colorful kite soared high in the blue sky. It danced on the air, held only by a thin, flexible string. The string did not pull hard; it allowed the kite to adjust and find its balance in the breeze. When you feel the pressure to perform, remember you don't need to control the wind. Just rise, stay flexible, and allow yourself to glide.",
        voiceProfile: "grounding",
        theme: {
          bgGradient: "from-sky-50 to-blue-100 dark:from-slate-900 dark:to-sky-950/30",
          accentColor: "sky"
        }
      }
    ],
    helpMeBreathe: [
      {
        title: "The Tide's Breath",
        tagline: "Slowing down your heart and lungs, matching the ocean.",
        text: "Breathe in slowly like the ocean wave reaching the shore. Breathe out gently like the tide returning back to the sea. Your body is safe. Your lungs know exactly what to do. With each slow wave, feel the tension in your chest dissolve. Inhale the cool sea air, exhale the exhaustion. One wave at a time, your heart returns to its quiet, resting pace.",
        voiceProfile: "reassuring",
        theme: {
          bgGradient: "from-cyan-50 to-teal-100 dark:from-slate-900 dark:to-cyan-950/30",
          accentColor: "cyan"
        }
      },
      {
        title: "The Rustling Leaves",
        tagline: "Matching your breathing to the gentle breeze.",
        text: "A soft wind moved through the branches of a sleeping forest. The leaves rustled in a slow, rhythmic pattern. Inhale... as the wind rises. Hold... as the forest pauses. Exhale... as the wind falls away. The forest is breathing with you. Feel the expansion in your ribcage, the release in your throat. You are alive, safe, and breathing.",
        voiceProfile: "reassuring",
        theme: {
          bgGradient: "from-teal-50 to-emerald-100 dark:from-slate-900 dark:to-teal-950/30",
          accentColor: "teal"
        }
      }
    ],
    grounding: [
      {
        title: "The Golden Banyan Tree",
        tagline: "Anchoring your senses to the solid earth.",
        text: "High upon a gentle hill, a magnificent banyan tree stood strong and steady, its deep roots anchoring it to the earth. A small, tired bird flew into the branches, seeking shelter from the gusty winds. The bird was breathing fast, its heart fluttering like dry leaves. But as it nestled into a cozy hollow, it felt the immense strength of the trunk. The tree did not shake. It stood calm, absorbing the wind. The bird closed its eyes and matched its breathing to the slow, steady swaying of the branches. Inhale... holding the quiet strength of the earth. Exhale... releasing the wind. With each slow breath, the fluttering in its chest softened into peace.",
        voiceProfile: "reassuring",
        theme: {
          bgGradient: "from-purple-50 to-pink-100 dark:from-slate-900 dark:to-purple-950/40",
          accentColor: "purple"
        }
      },
      {
        title: "Five Things in the Garden",
        tagline: "Bringing the mind back to the present through sensory awareness.",
        text: "Let us stand in the middle of a quiet stone garden. Feel the solid earth beneath your feet. Look around and name: five textures you can touch, four colors you can see, three sounds you can hear, two scents you can smell, and one deep breath. The racing thoughts stop. The imaginary dangers fade. Here, in the physical garden, you are safe and grounded.",
        voiceProfile: "reassuring",
        theme: {
          bgGradient: "from-pink-50 to-purple-100 dark:from-slate-900 dark:to-pink-950/20",
          accentColor: "pink"
        }
      }
    ],
    healthAnxiety: [
      {
        title: "The Strong Oak",
        tagline: "Trusting the natural wisdom and resilience of your body.",
        text: "An ancient oak tree has weathered many seasons. Its bark is thick, its trunk is solid, and its roots run deep. The tree does not check its leaves for tiny spots every day; it trusts its inner sap to flow and its life to sustain itself. Your body has an immense, silent wisdom. It is working for you right now, beating your heart and healing you. Trust the strength of your tree.",
        voiceProfile: "calming",
        theme: {
          bgGradient: "from-emerald-50 to-emerald-100/80 dark:from-slate-900 dark:to-emerald-950/30",
          accentColor: "emerald"
        }
      },
      {
        title: "The Soft Blanket",
        tagline: "Resting in comfort and letting go of body worries.",
        text: "A soft wool blanket was wrapped around a resting child. The room was warm and quiet. The child did not worry about the cold outside because they felt the constant, gentle embrace of the blanket. Let your mind wrap around your body like a warm, loving blanket. Reassure your body that it is safe, it is resting, and it is allowed to let go of vigilance.",
        voiceProfile: "calming",
        theme: {
          bgGradient: "from-teal-50 to-blue-100 dark:from-slate-900 dark:to-teal-950/35",
          accentColor: "teal"
        }
      }
    ]
  },
  hi: {
    cantFocus: [
      {
        title: "जंगल की लालटेन",
        tagline: "धीरे-धीरे अपनी नजरें स्थिर करें और रास्ता साफ होते देखें।",
        text: "घने जंगल में एक छोटी लालटेन धीरे-धीरे चमक रही थी। यात्री ने हर दिशा में देखने के बजाय केवल उस रोशनी पर ध्यान दिया। उस सुनहरी रोशनी के घेरे में, नीचे की जमीन साफ और सुरक्षित दिखने लगी। जैसे ही यात्री ने पूरे जंगल को एक साथ देखने की चिंता छोड़ी और उस छोटे से रोशनी के दायरे को स्वीकार किया, उसका भ्रम मिट गया। एक कदम, एक सांस, और एक समय में एक रोशन रास्ता। दूर के पेड़ धुंधले हो गए, और बस यही एक शांत चमक बची रही।",
        voiceProfile: "grounding",
        theme: {
          bgGradient: "from-blue-50 to-indigo-100 dark:from-slate-900 dark:to-indigo-950",
          accentColor: "indigo"
        }
      },
      {
        title: "पत्थरों को चुनना",
        tagline: "सरल आकृतियों पर ध्यान केंद्रित कर मन को समेटना।",
        text: "एक शांत नदी के किनारे एक कलाकार बैठे चिकने पत्थरों को छांट रहे थे। वहाँ काले, सफेद और चित्तीदार पत्थर थे। उन्होंने एक बार में केवल एक ही पत्थर उठाया, उसकी ठंडक को महसूस किया और उसे एक पंक्ति में सजाया। उन्होंने टोकरी में इंतजार कर रहे दूसरे पत्थरों की चिंता नहीं की। एक ही पत्थर पर पूरा ध्यान लगाने से, उनके मन के विचारों की तेज लहरें धीमी हो गईं, जैसे पास बहते पानी की कोमल आवाज़। मन वापस शांत हो गया।",
        voiceProfile: "grounding",
        theme: {
          bgGradient: "from-slate-50 to-blue-100 dark:from-slate-900 dark:to-slate-950",
          accentColor: "blue"
        }
      }
    ],
    hyperactive: [
      {
        title: "नदी का धीमा मोड़",
        tagline: "अपनी अत्यधिक ऊर्जा को बहने दें और शांति पाएं।",
        text: "पहाड़ से बहता एक तेज झरना पत्थरों से टकराकर शोर कर रहा था। वह तेजी से आगे भागना चाहता था। लेकिन जैसे ही नदी पहाड़ों से नीचे आई, जमीन समतल हो गई और नदी चौड़ी और गहरी हो गई। पानी रुका नहीं, लेकिन उसकी उथल-पुथल एक शांत, शक्तिशाली धारा में बदल गई। पेड़ उसकी सतह पर चुपचाप दिखाई देने लगे। आपको अपनी ऊर्जा से लड़ने की ज़रूरत नहीं है; इसे बहने दें और अपना शांत रास्ता खोजने दें।",
        voiceProfile: "grounding",
        theme: {
          bgGradient: "from-teal-50 to-emerald-100 dark:from-slate-900 dark:to-teal-950/40",
          accentColor: "teal"
        }
      },
      {
        title: "झूलता देवदार",
        tagline: "शरीर को हिलने की छूट देते हुए जमीन से गहराई से जुड़ना।",
        text: "एक गहरे जंगल के बीच एक विशाल देवदार का पेड़ खड़ा था। तेज़ हवाएँ चलीं, जिससे उसकी डालियाँ आसमान में झूलने और नाचने लगीं। पेड़ ने हवा का विरोध नहीं किया। उसने अपनी ऊपरी डालियों को स्वतंत्र रूप से हिलने दिया, जबकि उसकी जड़ें ठंडी, गहरी मिट्टी में मजबूती से जुड़ी रहीं। पेड़ जानता था कि हिलना स्वाभाविक है और स्थिरता जमीन से आती है। जमीन की इस स्थिरता को महसूस करें, जो आपको हिलने की अनुमति देती है और सुरक्षित रखती है।",
        voiceProfile: "grounding",
        theme: {
          bgGradient: "from-emerald-50 to-teal-100 dark:from-slate-900 dark:to-emerald-950/40",
          accentColor: "emerald"
        }
      }
    ],
    emotionalRegulation: [
      {
        title: "आसमान और तूफान",
        tagline: "यह पहचानें कि आप आसमान हैं, और भावनाएं केवल मौसम हैं।",
        text: "काले बादल तेजी से घिर आए, जिनमें गरज और बिजली चमक रही थी। घाटी में हवाएं तेज थीं। फिर भी, बादलों के ऊपर, विशाल नीला आसमान पूरी तरह से शांत था, तूफान से बिल्कुल अछूता। आसमान ने बारिश को रोकने की कोशिश नहीं की; उसने बस देखा, यह जानते हुए कि तूफान का पानी एक दिन खत्म हो जाएगा। आप गुस्सा नहीं हैं। आप चिड़चिड़ापन नहीं हैं। आप विशाल आसमान हैं, और यह तूफान बीत जाएगा।",
        voiceProfile: "grounding",
        theme: {
          bgGradient: "from-slate-100 to-indigo-100 dark:from-slate-950 dark:to-slate-900",
          accentColor: "indigo"
        }
      },
      {
        title: "शांत जल",
        tagline: "विचारों को पानी के गिलास में बैठ जाने दें।",
        text: "मिट्टी के पानी से भरे एक जार को तेजी से हिलाया गया, जिससे वह गंदा हो गया। एक मार्गदर्शक ने जार को शेल्फ पर रखा और कहा, 'इसे छुओ मत।' धीरे-धीरे, जैसे ही जार शांत रहा, मिट्टी नीचे बैठ गई। पानी बिल्कुल साफ हो गया, जिसमें सूरज की रोशनी चमकने लगी। जब भावनाएं तेजी से बदलें, तो उन्हें तुरंत ठीक करने की जरूरत नहीं है। बस रुकें, शांत बैठें और धूल को अपने आप बैठने दें।",
        voiceProfile: "grounding",
        theme: {
          bgGradient: "from-zinc-50 to-slate-100 dark:from-zinc-950 dark:to-zinc-900",
          accentColor: "zinc"
        }
      }
    ],
    feelingOverwhelmed: [
      {
        title: "सुरक्षित गुफा",
        tagline: "दुनिया के शोर-शराबे से दूर होकर विश्राम करना।",
        text: "झरने का शोर बहुत तेज था, पानी की बूंदें चारों तरफ उड़ रही थीं। यात्री रास्ते से हट गया और झरने के पीछे बनी एक सूखी, छिपी हुई गुफा में चला गया। अंदर, बाहर का शोर एक धीमी गूंज में बदल गया। उस शांत जगह में बैठकर यात्री को लगा कि वह सुरक्षित है। उथल-पुथल पास थी, लेकिन उसे छू नहीं सकती थी। अपनी आँखें बंद करें, अपनी आंतरिक गुफा में कदम रखें और तूफान को बाहर रहने दें।",
        voiceProfile: "grounding",
        theme: {
          bgGradient: "from-cyan-50 to-indigo-100 dark:from-slate-900 dark:to-cyan-950/30",
          accentColor: "cyan"
        }
      },
      {
        title: "बोझ को उतारना",
        tagline: "उस भार को छोड़ना जिसे ढोने के लिए आप नहीं बने थे।",
        text: "पहाड़ का रास्ता कठिन था, और यात्री का थैला हर कदम के साथ भारी होता जा रहा था। आखिरकार, वे एक समतल चट्टान पर पहुँचे। उन्होंने बिना सोचे पट्टियाँ खोल दीं और भारी थैले को जमीन पर गिरने दिया। उन्हें तुरंत राहत महसूस हुई। उनके कंधे हल्के हो गए और वे खुलकर सांस लेने लगे। आप बहुत अधिक बोझ उठा रहे हैं। आपको इस थैले को नीचे रखने की अनुमति है। दुनिया इंतजार कर सकती है।",
        voiceProfile: "grounding",
        theme: {
          bgGradient: "from-sky-50 to-slate-100 dark:from-slate-950 dark:to-sky-950/30",
          accentColor: "sky"
        }
      }
    ],
    needMotivation: [
      {
        title: "अगला छोटा कदम",
        tagline: "केवल अपने पैरों के नीचे के रास्ते पर ध्यान केंद्रित करना।",
        text: "एक शांत सुबह, एक यात्री पहाड़ के नीचे खड़ा था और खुद पर विश्वास नहीं कर पा रहा था। पहाड़ की चोटी बादलों में छिपी थी और बहुत ऊंची लग रही थी। लेकिन उसने धीरे-धीरे एक कदम आगे बढ़ाया। उसे समझ आया कि पूरी मंज़िल एक साथ जीतना ज़रूरी नहीं, बस अगला छोटा कदम लेना ज़रूरी है। उस एक कदम के साथ, बोझ हल्का हो गया और यात्रा संभव लगने लगी।",
        voiceProfile: "motivational",
        theme: {
          bgGradient: "from-amber-50 to-orange-100 dark:from-slate-900 dark:to-amber-950/40",
          accentColor: "amber"
        }
      },
      {
        title: "बीज की यात्रा",
        tagline: "जमीन के नीचे छिपी धीमी प्रगति पर भरोसा रखना।",
        text: "गहरी, ठंडी मिट्टी के अंदर एक छोटा बीज सो रहा था। उसे ऊपर धूप की गर्माहट महसूस तो हो रही थी, लेकिन वह नहीं जानता था कि वह इतनी भारी मिट्टी को कैसे भेद पाएगा। फिर भी, दिन-ब-दिन वह ऊपर की ओर बढ़ता रहा। उसने कोई जल्दी नहीं की; वह बस बढ़ता गया। एक सुबह, एक छोटा हरा पत्ता धूप में मुस्कुराया, विजयी होकर। आपकी प्रगति सच है, भले ही आप उसे अभी देख न सकें। बढ़ते रहें।",
        voiceProfile: "motivational",
        theme: {
          bgGradient: "from-orange-50 to-amber-100 dark:from-slate-900 dark:to-orange-950/40",
          accentColor: "orange"
        }
      }
    ],
    needPeace: [
      {
        title: "शांत झील",
        tagline: "अनिश्चितता के बीच भी आंतरिक शांति बनाए रखना।",
        text: "तेज़ हवा चलने के बावजूद झील शांत थी। धीरे-धीरे आसमान उसकी सतह पर दिखाई देने लगा। यात्री को एहसास हुआ कि अनिश्चितता के बीच भी शांति मिल सकती है। झील की गहराइयाँ हमेशा ठंडी और शांत रहती हैं, चाहे सतह पर कुछ भी हो रहा हो। अपने ध्यान को अपनी गहराइयों में ले जाएँ, जहाँ हमेशा स्थिरता और शांति रहती है।",
        voiceProfile: "calming",
        theme: {
          bgGradient: "from-emerald-50 to-teal-100 dark:from-slate-900 dark:to-emerald-950/40",
          accentColor: "emerald"
        }
      },
      {
        title: "बहता पत्ता",
        tagline: "जीवन की प्राकृतिक धारा के सामने खुद को सौंपना।",
        text: "एक सुनहरा पत्ता पेड़ की शाखा से गिरा और धीमी गति से बहती नदी पर आ गया। उसने खुद को मोड़ने की कोशिश नहीं की। उसने धारा के विपरीत जाने का संघर्ष नहीं किया। वह बस बहता गया, पानी की गोद में आराम करता हुआ, जैसे नदी उसे घुमावों से सुरक्षित ले जा रही हो। थोड़ी देर के लिए खुद को बहने दें। आपको पानी की दिशा को नियंत्रित करने की आवश्यकता नहीं है। धारा पर भरोसा करें।",
        voiceProfile: "calming",
        theme: {
          bgGradient: "from-teal-50 to-cyan-100 dark:from-slate-900 dark:to-teal-950/40",
          accentColor: "teal"
        }
      }
    ],
    needCalming: [
      {
        title: "बारिश की थपकियाँ",
        tagline: "प्रकृति के धीमे संगीत को अपने मन को शांत करने दें।",
        text: "बारिश की हल्की आवाज़ छत पर गिर रही थी और रात की हवा पेड़ों के बीच धीरे-धीरे बह रही थी। यात्री ने आंखें बंद कीं और दुनिया को धीरे-धीरे शांत होते महसूस किया। बारिश की गति एक जैसी थी, जो पत्तों की धूल और मन की चिंताओं को धो रही थी। हर बूंद के साथ, उनके कंधों का तनाव कम होता गया, और वे उस शांत रात का हिस्सा बन गए।",
        voiceProfile: "calming",
        theme: {
          bgGradient: "from-sky-50 to-indigo-100 dark:from-slate-900 dark:to-indigo-950/30",
          accentColor: "sky"
        }
      },
      {
        title: "गर्म चाय की प्याली",
        tagline: "एक सरल आदत की गर्माहट से मन को स्थिर करना।",
        text: "एक कप गर्म चाय मेज़ पर रखी थी, जिससे मीठी भाप हवा में उठ रही थी। यात्री ने दोनों हाथों से प्याली को पकड़ा, उसकी गर्माहट को अपनी उंगलियों में महसूस किया। उन्होंने एक छोटा घूंट लिया, जिसमें शांत फूलों का स्वाद था। वह गर्माहट भीतर तक गई, नसों को शांत किया, और याद दिलाया कि वे पूरी तरह सुरक्षित और शांत हैं।",
        voiceProfile: "calming",
        theme: {
          bgGradient: "from-amber-50 to-orange-100 dark:from-slate-900 dark:to-amber-950/45",
          accentColor: "amber"
        }
      }
    ],
    cantSleep: [
      {
        title: "खिड़की पर चांदनी",
        tagline: "चिंताओं को खिड़की के पास छोड़कर नींद के आगोश में जाना।",
        text: "चांदनी धीरे-धीरे कमरे में फैल रही थी और बादलों के ऊपर तारे चमक रहे थे। यात्री ने अपनी चिंताओं को खिड़की के पास छोड़ दिया, जैसे कोई भारी कोट दरवाजे पर छोड़ दिया जाता है, और शांति से नींद आने दी। कंबल गर्म और आरामदायक था। सांसें धीमी और गहरी होने लगीं। अंधेरे में, तारे दुनिया की रखवाली कर रहे थे, यह सुनिश्चित करते हुए कि सब कुछ सुरक्षित है।",
        voiceProfile: "reassuring",
        theme: {
          bgGradient: "from-indigo-950 to-slate-900 dark:from-slate-950 dark:to-indigo-950",
          accentColor: "indigo"
        }
      },
      {
        title: "तारों भरी रात",
        tagline: "रात की ठंडी और शांत गोद में खो जाना।",
        text: "कल्पना कीजिए कि आप तारों की रोशनी में नरम नीली परछाइयों से ढके घास के मैदान में चल रहे हैं। फूलों ने अपनी पंखुड़ियों को समेट लिया है और रात की ठंडी हवा में सो रहे हैं। घास बहुत नरम है। दुनिया ने अपना दिन भर का काम पूरा कर लिया है, और अब आपके आराम करने का समय है। मन की इस हरी घास पर लेट जाएं। प्रकृति विश्राम कर रही है, और आप भी कर सकते हैं।",
        voiceProfile: "reassuring",
        theme: {
          bgGradient: "from-slate-900 to-violet-950 dark:from-slate-950 dark:to-violet-950/30",
          accentColor: "violet"
        }
      }
    ],
    panicAttack: [
      {
        title: "शांत कमरा",
        tagline: "एक सुरक्षित स्थान में खुद को स्थिर करना, एक बार में एक सांस।",
        text: "आप इस समय पूरी तरह सुरक्षित हैं। धीरे-धीरे सांस अंदर लें। बाहर बारिश तेज़ हो सकती है, हवा खिड़कियों को खटखटा सकती है, लेकिन इस शांत और गर्म कमरे में मोमबत्ती अभी भी धीरे-धीरे जल रही है। उसकी रोशनी स्थिर है। अपने नीचे की ज़मीन की मज़बूती को महसूस करें, जो आपका भार उठाए हुए है। आप सुरक्षित हैं। यह पल पूरी तरह शांत और सुरक्षित है, और आपको केवल इसी पल का सामना करना है।",
        voiceProfile: "reassuring",
        theme: {
          bgGradient: "from-purple-50 to-rose-100 dark:from-slate-900 dark:to-purple-950/40",
          accentColor: "purple"
        }
      },
      {
        title: "मजबूत लंगर",
        tagline: "अपने पैरों के नीचे की ज़मीन की स्थिरता को महसूस करना।",
        text: "एक जहाज़ अचानक आए तूफान में लहरों के बीच डगमगा रहा था। लेकिन कप्तान ने एक बहुत भारी लोहे का लंगर नीचे गिरा दिया। वह गहरे पानी से होता हुआ समुद्र की चट्टानी सतह में मजबूती से धंस गया। जहाज़ हिलता रहा, लेकिन अपनी जगह से हटा नहीं। वह बह नहीं सकता था। आप वह जहाज़ हैं, और आपके पैरों के नीचे की ज़मीन आपका लंगर है। आप पूरी तरह स्थिर और सुरक्षित हैं।",
        voiceProfile: "reassuring",
        theme: {
          bgGradient: "from-rose-50 to-purple-100 dark:from-slate-900 dark:to-rose-950/30",
          accentColor: "rose"
        }
      }
    ],
    feelingLonely: [
      {
        title: "अँगीठी की गर्माहट",
        tagline: "पुराने गीतों और अपनों के रिश्तों की गर्माहट को याद करना।",
        text: "एक बूढ़ा कहानीकार शांत गलियों से गुजर रहा था। तभी, एक-एक करके, पास के घरों से रोशनी जलने लगी, जो गीली सड़क पर चमक रही थी। वह मुस्कुराया, यह याद करते हुए कि हमारी कहानियाँ हमेशा एक-दूसरे से जुड़ी होती हैं, भले ही हम दूर हों। यादों की वह गर्माहट एक मुलायम कंबल की तरह थी, जिसने उसे याद दिलाया कि वह कभी अकेला नहीं था।",
        voiceProfile: "calming",
        theme: {
          bgGradient: "from-amber-50 to-orange-100 dark:from-slate-900 dark:to-amber-950/30",
          accentColor: "amber"
        }
      },
      {
        title: "गूंजता हुआ संगीत",
        tagline: "दिलों के अदृश्य धागों से जुड़ना।",
        text: "एक अकेला भेड़िया पहाड़ की चोटी पर खड़ा होकर तारों भरे आसमान में गा रहा था। पूरी घाटी शांत थी। लेकिन तभी, दूर एक दूसरी पहाड़ी से एक धीमी सी गूंज वापस आई, और फिर एक और। उस आवाज़ ने अंधेरी पहाड़ियों के बीच संबंध का एक अदृश्य जाल बना दिया। भले ही आप उन्हें देख न सकें, लेकिन जो दिल आपकी परवाह करते हैं वे हमेशा मौजूद हैं, आपको अपनी शुभकामनाएं भेज रहे हैं।",
        voiceProfile: "calming",
        theme: {
          bgGradient: "from-orange-50 to-amber-100 dark:from-slate-900 dark:to-orange-950/30",
          accentColor: "orange"
        }
      }
    ],
    socialAnxiety: [
      {
        title: "जंगल की स्वीकार्यता",
        tagline: "प्रकृति की शांत स्वीकार्यता में विश्राम पाना।",
        text: "आप एक शांत जंगली रास्ते पर चल रहे हैं। विशाल पेड़ आपको आंकते नहीं हैं। जंगली फूल आपसे पूर्ण होने की मांग नहीं करते। हवा पत्तियों को झुलाती है, आपका स्वागत वैसे ही करती है जैसे आप हैं। यहाँ कोई अपेक्षाएं नहीं हैं, कोई प्रदर्शन नहीं है और कोई मुखौटा पहनने की जरूरत नहीं है। आपको बस सांस लेने और कदम बढ़ाने की अनुमति है, जंगल की इस शांत स्वीकार्यता में विश्राम करते हुए।",
        voiceProfile: "calming",
        theme: {
          bgGradient: "from-emerald-50 to-teal-100 dark:from-slate-900 dark:to-emerald-950/40",
          accentColor: "emerald"
        }
      },
      {
        title: "शांत आईना",
        tagline: "आलोचनात्मक आवाज़ों को शांत कर खुद को दयालुता से देखना।",
        text: "एक यात्री ने पहाड़ के साफ पानी के तालाब में देखा। पहले, लहरों ने उनकी परछाई को बिगाड़ दिया, जिससे वह अजीब लग रही थी। लेकिन जैसे ही वे शांत बैठे रहे, पानी स्थिर हो गया। परछाई साफ, कोमल और सुंदर हो गई। यात्री मुस्कुराया। आलोचनात्मक आवाजें सतह पर सिर्फ लहरें हैं। उनके नीचे, आप संपूर्ण हैं, योग्य हैं और शांत हैं।",
        voiceProfile: "calming",
        theme: {
          bgGradient: "from-teal-50 to-sky-100 dark:from-slate-900 dark:to-teal-950/30",
          accentColor: "teal"
        }
      }
    ],
    performanceAnxiety: [
      {
        title: "समुद्र तट का शंख",
        tagline: "यह याद रखना कि आपकी योग्यता प्रदर्शन पर निर्भर नहीं है।",
        text: "समुद्र तट की रेत पर एक सुंदर शंख पड़ा था। वह भागने या कुछ हासिल करने की कोशिश नहीं कर रहा था। उसे दूसरे शंखों या लहरों की ऊंचाई की चिंता नहीं थी। वह बस अपनी सुंदर आकृति में पूर्ण था, जहाँ लहरों ने उसे छोड़ा था वहीं विश्राम कर रहा था। आप भी इस शंख की तरह हैं। आपकी योग्यता काम से नहीं, आपके होने से है। आप आराम कर सकते हैं।",
        voiceProfile: "grounding",
        theme: {
          bgGradient: "from-indigo-50 to-violet-100 dark:from-slate-900 dark:to-indigo-950/30",
          accentColor: "indigo"
        }
      },
      {
        title: "उड़ती पतंग",
        tagline: "हवा पर भरोसा करना और नियंत्रण की इच्छा को छोड़ना।",
        text: "एक रंग-बिरंगी पतंग नीले आसमान में ऊंची उड़ रही थी। वह हवा के सहारे तैर रही थी, जिसे केवल एक पतले, लचीले धागे ने संभाला हुआ था। धागे ने उसे जोर से नहीं खींचा; उसने पतंग को हवा में अपना संतुलन खोजने दिया। जब आप पर प्रदर्शन का दबाव हो, तो याद रखें कि आपको हवा को नियंत्रित करने की आवश्यकता नहीं है। बस उठें, लचीले रहें और हवा के साथ बहें।",
        voiceProfile: "grounding",
        theme: {
          bgGradient: "from-sky-50 to-blue-100 dark:from-slate-900 dark:to-sky-950/30",
          accentColor: "sky"
        }
      }
    ],
    helpMeBreathe: [
      {
        title: "लहरों की सांस",
        tagline: "समुद्र की गति के साथ दिल और फेफड़ों को शांत करना।",
        text: "धीरे-धीरे सांस लें जैसे समुद्र की लहर किनारे तक आती है। धीरे-धीरे सांस छोड़ें जैसे लहर वापस समुद्र में लौटती है। आपका शरीर सुरक्षित है। आपके फेफड़े जानते हैं कि उन्हें क्या करना है। हर धीमी लहर के साथ, अपनी छाती के तनाव को मिटते हुए महसूस करें। ताज़ी हवा अंदर लें, सारी थकान बाहर छोड़ें। एक-एक लहर के साथ, आपका दिल वापस अपनी शांत, स्वाभाविक गति पर लौट रहा है।",
        voiceProfile: "reassuring",
        theme: {
          bgGradient: "from-cyan-50 to-teal-100 dark:from-slate-900 dark:to-cyan-950/30",
          accentColor: "cyan"
        }
      },
      {
        title: "सरसराते पत्ते",
        tagline: "हल्की हवा के झोंके के साथ अपनी सांस को मिलाना।",
        text: "एक हल्की हवा सोए हुए जंगल की डालियों से गुजरी। पत्तियाँ एक धीमी, लयबद्ध आवाज़ में सरसराईं। सांस अंदर... जैसे हवा उठती है। रोकें... जैसे जंगल ठहरता है। सांस बाहर... जैसे हवा चली जाती है। पूरा जंगल आपके साथ सांस ले रहा है। अपने फेफड़ों का फैलाव महसूस करें, गले का तनाव छोड़ें। आप जीवित हैं, सुरक्षित हैं और सांस ले रहे हैं।",
        voiceProfile: "reassuring",
        theme: {
          bgGradient: "from-teal-50 to-emerald-100 dark:from-slate-900 dark:to-teal-950/30",
          accentColor: "teal"
        }
      }
    ],
    grounding: [
      {
        title: "बरगद की शीतल छांव",
        tagline: "अपनी इंद्रियों को मजबूत जमीन से जोड़ना।",
        text: "एक छोटी चिड़िया ने बरगद के पेड़ के नीचे धीरे-धीरे सांस लेना सीखा और खुद को सुरक्षित महसूस किया। बाहर तेज़ हवाएँ चल रही थीं, चिड़िया का दिल सूखे पत्तों की तरह तेज़ धड़क रहा था। लेकिन जैसे ही वह पेड़ की एक खोखली शाखा में बैठी, उसे तने की मज़बूती का एहसास हुआ। पेड़ हिला नहीं, वह शांत खड़ा रहा। चिड़िया ने अपनी आँखें बंद कीं और अपनी सांसों को पेड़ के धीरे-धीरे झूलने के साथ मिलाया। सांस अंदर... धरती की शांति। सांस बाहर... चिंताओं की मुक्ति। धीरे-धीरे उसका दिल शांत हो गया।",
        voiceProfile: "reassuring",
        theme: {
          bgGradient: "from-purple-50 to-pink-100 dark:from-slate-900 dark:to-purple-950/40",
          accentColor: "purple"
        }
      },
      {
        title: "बगीचे की पाँच चीज़ें",
        tagline: "इंद्रियों के अनुभव से मन को वर्तमान में लाना।",
        text: "आइए हम पत्थरों के एक शांत बगीचे में खड़े हों। अपने पैरों के नीचे की ठोस जमीन को महसूस करें। अपने आसपास देखें और नाम लें: पाँच चीजें जिन्हें आप छू सकते हैं, चार रंग जिन्हें आप देख सकते हैं, तीन आवाजें जिन्हें आप सुन सकते हैं, दो खुशबू जिन्हें आप सूंघ सकते हैं, और एक गहरी सांस। भागते हुए विचार रुक गए। काल्पनिक खतरे मिट गए। इस असली बगीचे में, आप बिल्कुल सुरक्षित और स्थिर हैं।",
        voiceProfile: "reassuring",
        theme: {
          bgGradient: "from-pink-50 to-purple-100 dark:from-slate-900 dark:to-pink-950/20",
          accentColor: "pink"
        }
      }
    ],
    healthAnxiety: [
      {
        title: "मजबूत बलूत",
        tagline: "अपने शरीर की प्राकृतिक बुद्धिमत्ता और मजबूती पर भरोसा करना।",
        text: "एक प्राचीन बलूत का पेड़ कई मौसम झेल चुका है। उसकी छाल मोटी है, तना मजबूत है और जड़ें बहुत गहरी हैं। वह पेड़ रोज़ अपने पत्तों पर छोटे-छोटे दाग नहीं देखता; वह अपने भीतर बहने वाले रस और अपने जीवन की शक्ति पर भरोसा करता है। आपके शरीर में एक गहरी, शांत बुद्धिमत्ता है। यह अभी आपके लिए काम कर रहा है, दिल को धड़का रहा है और आपको ठीक कर रहा है। अपने पेड़ की ताकत पर भरोसा रखें।",
        voiceProfile: "calming",
        theme: {
          bgGradient: "from-emerald-50 to-emerald-100/80 dark:from-slate-900 dark:to-emerald-950/30",
          accentColor: "emerald"
        }
      },
      {
        title: "मुलायम कंबल",
        tagline: "आराम से विश्राम करना और शरीर की चिंताओं को छोड़ना।",
        text: "एक मुलायम ऊनी कंबल एक आराम करते हुए बच्चे पर ओढ़ाया गया। कमरा गर्म और शांत था। बच्चे को बाहर की ठंड की चिंता नहीं थी क्योंकि उसे कंबल का गर्म स्पर्श महसूस हो रहा था। अपने मन को अपने शरीर के चारों ओर एक गर्म, प्यारे कंबल की तरह लपेट लें। अपने शरीर को आश्वस्त करें कि यह सुरक्षित है, आराम कर रहा है और इसे चिंता छोड़ने की अनुमति है।",
        voiceProfile: "calming",
        theme: {
          bgGradient: "from-teal-50 to-blue-100 dark:from-slate-900 dark:to-teal-950/35",
          accentColor: "teal"
        }
      }
    ]
  }
};

export const uiTranslations = {
  en: {
    appTitle: "CogniCompanion",
    subtitle: "Your AI Companion for Emotional Wellness",
    description: "Your smart assistant for ADHD, anxiety, stress, panic, and emotional regulation support.",
    selectHeading: "How are you feeling right now?",
    placeholder: "Please select an emotion above to begin your quiet moment.",
    textSize: "Text Size",
    voiceTone: "🗣 Voice Tone",
    speed: "⚡ Reading Speed",
    volume: "🔊 Volume",
    pause: "Pause",
    resume: "Resume",
    play: "Play",
    replay: "Replay",
    stop: "Stop",
    emotions: {
      happy: "Happy",
      sad: "Sad",
      anxious: "Anxious",
      angry: "Angry",
      lonely: "Lonely",
      stressed: "Stressed",
      needFocus: "Need Focus",
      cantSleep: "Can't Sleep",
      needMotivation: "Need Motivation",
      needPeace: "Need Peace"
    },
    back: "Back",
    backToHome: "Back to Home",
    backToCategories: "Back to Categories",
    selectCategoryHeading: "Explore Detailed Category Support",
    selectStateHeading: "Which specific state matches your feeling?",
    breathingMusic: "🎵 Calming Ambient Music",
    breathingTimer: "Breathing Assistant",
    storyProgress: "Reading Progress",
    breathingGuide: {
      inhale: "Breathe In...",
      hold: "Hold...",
      exhale: "Breathe Out...",
      rest: "Hold..."
    },
    footerTagline: "Your AI Companion for Emotional Wellness.",
    footerDisclaimer: "CogniCompanion — A therapeutic storytelling prototype.",
    userNameLabel: "Your Name",
    generatingMessage: "Generating your emotional story...",
    offlineToast: "Using offline story mode",
    regenerate: "Regenerate Story",
    playAgain: "Play Again",
    detectHeading: "Emotion Detection Through Text",
    detectPlaceholder: "Tell us how you feel today...",
    detectButton: "Analyze Emotion",
    detectLoading: "AI is analyzing your feelings...",
    detectedEmotion: "Detected Emotion",
    intensityLabel: "Emotional Intensity",
    voiceGenerating: "Generating realistic voice..."
  },
  hi: {
    appTitle: "कॉग्नीकम्पैनियन (CogniCompanion)",
    subtitle: "भावनात्मक तंदुरुस्ती के लिए आपका एआई साथी (Your AI Companion for Emotional Wellness)",
    description: "एडीएचडी (ADHD), चिंता, तनाव, घबराहट और भावनात्मक नियंत्रण सहायता के लिए आपका स्मार्ट सहायक।",
    selectHeading: "अभी आप कैसा महसूस कर रहे हैं?",
    placeholder: "अपनी शांति के पल की शुरुआत करने के लिए कृपया ऊपर एक भावना चुनें।",
    textSize: "अक्षर आकार",
    voiceTone: "🗣 आवाज़ का लहजा",
    speed: "⚡ पढ़ने की गति",
    volume: "🔊 आवाज़ स्तर",
    pause: "ठहराएं",
    resume: "जारी रखें",
    play: "शुरू करें",
    replay: "फिर से सुनें",
    stop: "रोकें",
    emotions: {
      happy: "खुश",
      sad: "उदास",
      anxious: "चिंतित",
      angry: "क्रोधित",
      lonely: "अकेला",
      stressed: "तनाव में",
      needFocus: "ध्यान चाहिए",
      cantSleep: "नींद नहीं आ रही",
      needMotivation: "उत्साह चाहिए",
      needPeace: "शांति चाहिए"
    },
    back: "पीछे",
    backToHome: "मुख्य स्क्रीन",
    backToCategories: "श्रेणियों पर लौटें",
    selectCategoryHeading: "विस्तृत सहायता श्रेणियों को देखें",
    selectStateHeading: "इनमें से कौन सी स्थिति आपकी भावना से मेल खाती है?",
    breathingMusic: "🎵 शांत करने वाला संगीत",
    breathingTimer: "सांस नियंत्रण सहायक",
    storyProgress: "पढ़ने की प्रगति",
    breathingGuide: {
      inhale: "सांस अंदर लें...",
      hold: "सांस रोकें...",
      exhale: "सांस बाहर छोड़ें...",
      rest: "सांस रोकें..."
    },
    footerTagline: "भावनात्मक तंदुरुस्ती के लिए आपका एआई साथी।",
    footerDisclaimer: "कॉग्नीकम्पैनियन — एक उपचारात्मक कहानी का प्रोटोटाइप।",
    userNameLabel: "आपका नाम",
    generatingMessage: "आपकी उपचारात्मक कहानी तैयार की जा रही है...",
    offlineToast: "ऑफ़लाइन कहानी मोड चालू है",
    regenerate: "नई कहानी बनाएं",
    playAgain: "फिर से चलाएं",
    detectHeading: "लिखकर अपनी भावना व्यक्त करें",
    detectPlaceholder: "हमें बताएं कि आप आज कैसा महसूस कर रहे हैं...",
    detectButton: "भावना का विश्लेषण करें",
    detectLoading: "एआई आपकी भावनाओं का विश्लेषण कर रहा है...",
    detectedEmotion: "पहचानी गई भावना",
    intensityLabel: "भावनात्मक तीव्रता",
    voiceGenerating: "आवाज़ तैयार की जा रही है..."
  },
  bn: {
    appTitle: "CogniCompanion",
    subtitle: "মানসিক সুস্থতার জন্য আপনার এআই সঙ্গী",
    description: "এডিএইচডি (ADHD), উদ্বেগ, মানসিক চাপ, আতঙ্ক এবং আবেগ নিয়ন্ত্রণ সহায়তার জন্য আপনার স্মার্ট সহকারী।",
    selectHeading: "আপনি এখন কেমন অনুভব করছেন?",
    placeholder: "আপনার শান্ত মুহূর্তটি শুরু করতে অনুগ্রহ করে উপরে একটি আবেগ নির্বাচন করুন।",
    textSize: "অক্ষরের আকার",
    voiceTone: "🗣 কণ্ঠস্বর",
    speed: "⚡ পড়ার গতি",
    volume: "🔊 শব্দমাত্রা",
    pause: "বিরতি",
    resume: "পুনরায় শুরু",
    play: "চালান",
    replay: "পুনরায় শুনুন",
    stop: "বন্ধ করুন",
    emotions: {
      happy: "খুশি",
      sad: "উদাস",
      anxious: "উদ্বিগ্ন",
      angry: "রাগান্বিত",
      lonely: "একাকী",
      stressed: "মানসিক চাপে",
      needFocus: "মনোযোগ প্রয়োজন",
      cantSleep: "ঘুম আসছে না",
      needMotivation: "অনুপ্রেরণা প্রয়োজন",
      needPeace: "শান্তি প্রয়োজন"
    },
    back: "ফিরে যান",
    backToHome: "হোম স্ক্রীন",
    backToCategories: "শ্রেণীতে ফিরে যান",
    selectCategoryHeading: "বিস্তারিত সাহায্য বিভাগ দেখুন",
    selectStateHeading: "কোন নির্দিষ্ট অবস্থাটি আপনার অনুভূতির সাথে মেলে?",
    breathingMusic: "🎵 শান্ত করার পারিপার্শ্বিক সঙ্গীত",
    breathingTimer: "শ্বাস প্রশ্বাস নিয়ন্ত্রক",
    storyProgress: "পড়ার অগ্রগতি",
    breathingGuide: {
      inhale: "শ্বাস নিন...",
      hold: "ধরে রাখুন...",
      exhale: "শ্বাস ছাড়ুন...",
      rest: "ধরে রাখুন..."
    },
    footerTagline: "মানসিক সুস্থতার জন্য আপনার এআই সঙ্গী।",
    footerDisclaimer: "CogniCompanion — একটি উপচারমূলক গল্প বলার প্রোটোটাইপ।",
    userNameLabel: "আপনার নাম",
    generatingMessage: "আপনার গল্প তৈরি করা হচ্ছে...",
    offlineToast: "অফলাইন মোড ব্যবহার করা হচ্ছে",
    regenerate: "নতুন গল্প তৈরি করুন",
    playAgain: "আবার চালান",
    detectHeading: "লিখার মাধ্যমে আবেগ শনাক্তকরণ",
    detectPlaceholder: "আজ আপনার কেমন লাগছে আমাদের জানান...",
    detectButton: "আবেগ বিশ্লেষণ করুন",
    detectLoading: "এআই আপনার আবেগ বিশ্লেষণ করছে...",
    detectedEmotion: "শনাক্তকৃত আবেগ",
    intensityLabel: "আবেগের তীব্রতা",
    voiceGenerating: "বাস্তবধর্মী কণ্ঠস্বর তৈরি হচ্ছে..."
  },
  es: {
    appTitle: "CogniCompanion",
    subtitle: "Tu compañero de IA para el bienestar emocional",
    description: "Tu asistente inteligente para el TDAH, la ansiedad, el estrés, el pánico y el soporte de regulación emocional.",
    selectHeading: "¿Cómo te sientes ahora mismo?",
    placeholder: "Por favor, selecciona una emoción arriba para comenzar tu momento de tranquilidad.",
    textSize: "Tamaño de letra",
    voiceTone: "🗣 Tono de voz",
    speed: "⚡ Velocidad de lectura",
    volume: "🔊 Volumen",
    pause: "Pausa",
    resume: "Reanudar",
    play: "Reproducir",
    replay: "Repetir",
    stop: "Detener",
    emotions: {
      happy: "Feliz",
      sad: "Triste",
      anxious: "Ansioso",
      angry: "Enojado",
      lonely: "Solitario",
      stressed: "Estresado",
      needFocus: "Necesito Concentración",
      cantSleep: "No Puedo Dormir",
      needMotivation: "Necesito Motivación",
      needPeace: "Necesito Paz"
    },
    back: "Atrás",
    backToHome: "Volver al Inicio",
    backToCategories: "Volver a Categorías",
    selectCategoryHeading: "Explora el Soporte Detallado por Categoría",
    selectStateHeading: "¿Qué estado específico coincide con tu sentimiento?",
    breathingMusic: "🎵 Música ambiental relajante",
    breathingTimer: "Asistente de Respiración",
    storyProgress: "Progreso de lectura",
    breathingGuide: {
      inhale: "Inhala...",
      hold: "Mantén el aire...",
      exhale: "Exhala...",
      rest: "Mantén el aire..."
    },
    footerTagline: "Tu compañero de IA para el bienestar emocional.",
    footerDisclaimer: "CogniCompanion — Un prototipo de narración terapéutica.",
    userNameLabel: "Tu Nombre",
    generatingMessage: "Generando tu historia emocional...",
    offlineToast: "Usando modo de historia sin conexión",
    regenerate: "Regenerar Historia",
    playAgain: "Reproducir de Nuevo",
    detectHeading: "Detección de Emociones por Texto",
    detectPlaceholder: "Cuéntanos cómo te sientes hoy...",
    detectButton: "Analizar Emoción",
    detectLoading: "La IA está analizando tus sentimientos...",
    detectedEmotion: "Emoción Detectada",
    intensityLabel: "Intensidad Emocional",
    voiceGenerating: "Generando voz realista..."
  }
};

export const quotes = {
  en: [
    "Slow down, breathe in, let your mind rest. You are safe here.",
    "Your feelings are like clouds in the sky—they come, they go, but you are the sky.",
    "Healing isn't about rushing to the end. It is about resting along the way.",
    "In the middle of noise, find your own quiet rhythm. It is always there.",
    "Every story has its quiet chapters. This is yours to rest and restore.",
    "Be gentle with yourself. You are doing the best you can."
  ],
  hi: [
    "धीमे हो जाएं, गहरी सांस लें, मन को विश्राम दें। आप यहाँ पूरी तरह सुरक्षित हैं।",
    "आपकी भावनाएँ आसमान में बादलों की तरह हैं—वे आती हैं और चली जाती हैं, लेकिन आप स्वयं आकाश हैं।",
    "स्वस्थ होना किसी लक्ष्य की ओर दौड़ना नहीं है। यह रास्ते में रुककर आराम करने के बारे में है।",
    "शोर के बीच में, अपना खुद का शांत संगीत खोजें। यह हमेशा आपके भीतर मौजूद रहता है।",
    "हर कहानी में कुछ शांत अध्याय होते हैं। यह आपका आराम करने और तरोताज़ा होने का समय है।",
    "अपने प्रति कोमल रहें। आप अपनी पूरी क्षमता से बेहतर कर रहे हैं।"
  ],
  bn: [
    "ধীর স্থির হোন, গভীর শ্বাস নিন, মনকে বিশ্রাম দিন। আপনি এখানে সম্পূর্ণ নিরাপদ।",
    "আপনার অনুভূতিগুলো আকাশের মেঘের মতো—আসে আর চলে যায়, কিন্তু আপনি নিজেই এক অনন্ত আকাশ।",
    "সুস্থ হয়ে ওঠা কোনো শেষ সীমানায় পৌঁছানো নয়। এটি হলো চলার পথে ক্ষণিকের বিশ্রাম নেওয়া।",
    "পারিপার্শ্বিক কোলাহলের মাঝেও আপনার অন্তরের শান্ত সুরটি খুঁজে নিন। এটি সবসময় আপনার ভেতরেই আছে।",
    "প্রতিটি গল্পেরই কিছু শান্ত অধ্যায় থাকে। এটি আপনার বিশ্রাম নেওয়ার এবং নবজীবন লাভের সময়।",
    "নিজের প্রতি সদয় হোন। আপনি আপনার সাধ্যমতো সেরা চেষ্টা করছেন।"
  ],
  es: [
    "Ve más despacio, respira hondo, deja que tu mente descanse. Estás a salvo aquí.",
    "Tus sentimientos son como nubes en el cielo: vienen y van, pero tú eres el cielo.",
    "Sanar no se trata de correr hacia el final. Se trata de descansar en el camino.",
    "En medio del ruido, encuentra tu propio ritmo silencioso. Siempre está ahí.",
    "Cada historia tiene sus capítulos silenciosos. Este es el tuyo para descansar y recuperarte.",
    "Sé amable contigo mismo. Estás haciendo lo mejor que puedes."
  ]
};
