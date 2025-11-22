const PATTERNS = {
  urgency: {
    regex: /(?:urgent|immediately|act now|confirm now|verify now|urgent action required|asap|don't wait|right now)/gi,
    weight: 15,
    category: 'Urgency Language',
  },
  phishing: {
    regex: /(?:click here|verify account|confirm identity|update payment|confirm banking|click link|update info)/gi,
    weight: 25,
    category: 'Phishing Attempt',
  },
  money: {
    regex: /(?:\$|£|€|rupee|dollar|pound|payment due|overdue|balance|charge|refund|prize|claim)/gi,
    weight: 10,
    category: 'Financial Reference',
  },
  suspicious_links: {
    regex: /(?:http[s]?:\/\/|bit\.ly|tinyurl|short\.link|goo\.gl|ow\.ly)/gi,
    weight: 30,
    category: 'Suspicious Links',
  },
  caps_lock: {
    regex: /[A-Z]{5,}/g,
    weight: 8,
    category: 'Excessive Caps',
  },
  numbers: {
    regex: /\d{10,}/,
    weight: 12,
    category: 'Long Numbers',
  },
  common_scams: {
    regex: /(?:nigerian prince|lottery|inheritance|congratulations|winner|claim|reward|prize|free money|inheritance)/gi,
    weight: 35,
    category: 'Common Scam Keywords',
  },
  bank_impersonation: {
    regex: /(?:bank|paypal|amazon|apple|microsoft|google)\s+(?:account|security|verify|confirm|alert)/gi,
    weight: 40,
    category: 'Bank Impersonation',
  },
  threats: {
    regex: /(?:suspended|locked|disabled|unauthorized|illegal|court|arrest|warrant|blocked|action required)/gi,
    weight: 30,
    category: 'Threats',
  },
  personal_info: {
    regex: /(?:ssn|social security|bank account|credit card|cvv|pin|password|confirm details)/gi,
    weight: 35,
    category: 'Personal Information Request',
  },
  vaccine_covid: {
    regex: /(?:vaccine|covid|covid-19|coronavirus|vaccination|delta|omicron|booster|pandemic)/gi,
    weight: 20,
    category: 'Vaccine/COVID Scam',
  },
};

export const analyzeMessage = (message) => {
  if (!message || message.trim().length === 0) {
    return {
      riskScore: 0,
      classification: 'SAFE',
      details: 'Empty message',
      patterns: [],
      categories: [],
      messageLength: 0,
      urlCount: 0,
      suspiciousKeywords: [],
      timestamp: new Date().toISOString(),
    };
  }

  let riskScore = 0;
  const detectedPatterns = [];
  const detectedCategories = new Set();
  const suspiciousKeywords = [];
  let urlCount = 0;

  // Count URLs
  const urlMatches = message.match(/https?:\/\/[^\s]+/g) || [];
  urlCount = urlMatches.length;
  riskScore += urlCount * 10;

  // Analyze patterns
  for (const [patternKey, patternObj] of Object.entries(PATTERNS)) {
    const matches = message.match(patternObj.regex);
    if (matches) {
      const weight = patternObj.weight;
      const matchCount = matches.length;
      const patternScore = weight * Math.min(matchCount, 3);
      riskScore += patternScore;

      detectedPatterns.push({
        pattern: patternKey,
        category: patternObj.category,
        matches: matchCount,
        weight: weight,
        examples: matches.slice(0, 2),
      });

      detectedCategories.add(patternObj.category);
      suspiciousKeywords.push(...matches.slice(0, 3));
    }
  }

  // Message length penalty (very short messages are often phishing)
  if (message.length < 20) {
    riskScore += 10;
  }

  // Message length bonus (legitimate messages tend to be longer)
  if (message.length > 200) {
    riskScore = Math.max(0, riskScore - 5);
  }

  // Normalize score to 0-100
  riskScore = Math.min(Math.max(riskScore, 0), 100);

  const classification = riskScore >= 70 ? 'SUSPICIOUS' : 'SAFE';
  const timestamp = new Date().toISOString();

  return {
    riskScore: Math.round(riskScore),
    classification,
    patterns: detectedPatterns,
    categories: Array.from(detectedCategories),
    messageLength: message.length,
    urlCount,
    suspiciousKeywords: [...new Set(suspiciousKeywords)].slice(0, 5),
    details:
      classification === 'SUSPICIOUS'
        ? `High risk detected: ${detectedPatterns.length} pattern(s), ${urlCount} URL(s)`
        : 'No suspicious patterns detected',
    timestamp,
  };
};

export const getRiskLevel = (score) => {
  if (score < 30) return 'LOW';
  if (score < 60) return 'MEDIUM';
  if (score < 80) return 'HIGH';
  return 'CRITICAL';
};

export const getRiskColor = (score) => {
  if (score < 30) return '#4CAF50'; // Green
  if (score < 60) return '#FF9800'; // Orange
  if (score < 80) return '#FF6F00'; // Deep Orange
  return '#E53935'; // Red
};

export const getMessageCategory = (patterns) => {
  if (patterns.length === 0) return 'Legitimate';
  if (patterns.some((p) => p.category.includes('Bank'))) return 'Bank Scam';
  if (patterns.some((p) => p.category.includes('Phishing'))) return 'Phishing';
  if (patterns.some((p) => p.category.includes('Common Scam'))) return 'Common Scam';
  if (patterns.some((p) => p.category.includes('Threat'))) return 'Threatening';
  return 'Suspicious';
};