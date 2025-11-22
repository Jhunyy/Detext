import AsyncStorage from '@react-native-async-storage/async-storage';

const MESSAGES_KEY = 'analyzed_messages';
const FAVORITES_KEY = 'favorite_messages';
const REPORTS_KEY = 'submitted_reports';
const MAX_HISTORY = 100;

export const saveMessage = async (message, analysis) => {
  try {
    const existing = await AsyncStorage.getItem(MESSAGES_KEY);
    const messages = existing ? JSON.parse(existing) : [];

    const newMessage = {
      id: Date.now().toString(),
      messageContent: message,
      classification: analysis.classification,
      riskScore: analysis.riskScore,
      timestamp: analysis.timestamp,
      details: analysis.details,
      patterns: analysis.patterns,
      categories: analysis.categories,
      messageLength: analysis.messageLength,
      urlCount: analysis.urlCount,
      suspiciousKeywords: analysis.suspiciousKeywords,
      isFavorite: false,
    };

    messages.unshift(newMessage);
    const trimmed = messages.slice(0, MAX_HISTORY);

    await AsyncStorage.setItem(MESSAGES_KEY, JSON.stringify(trimmed));
    return newMessage;
  } catch (error) {
    console.error('Error saving message:', error);
    throw error;
  }
};

export const getMessages = async () => {
  try {
    const data = await AsyncStorage.getItem(MESSAGES_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error fetching messages:', error);
    return [];
  }
};

export const searchMessages = async (query) => {
  try {
    const messages = await getMessages();
    const lowercaseQuery = query.toLowerCase();
    return messages.filter((msg) =>
      msg.messageContent.toLowerCase().includes(lowercaseQuery)
    );
  } catch (error) {
    console.error('Error searching messages:', error);
    return [];
  }
};

export const filterMessages = async (classification) => {
  try {
    const messages = await getMessages();
    if (classification === 'ALL') return messages;
    return messages.filter((msg) => msg.classification === classification);
  } catch (error) {
    console.error('Error filtering messages:', error);
    return [];
  }
};

export const toggleFavorite = async (messageId) => {
  try {
    const messages = await getMessages();
    const updatedMessages = messages.map((msg) =>
      msg.id === messageId ? { ...msg, isFavorite: !msg.isFavorite } : msg
    );
    await AsyncStorage.setItem(MESSAGES_KEY, JSON.stringify(updatedMessages));
    return updatedMessages.find((msg) => msg.id === messageId);
  } catch (error) {
    console.error('Error toggling favorite:', error);
  }
};

export const getFavorites = async () => {
  try {
    const messages = await getMessages();
    return messages.filter((msg) => msg.isFavorite);
  } catch (error) {
    console.error('Error fetching favorites:', error);
    return [];
  }
};

export const deleteMessage = async (messageId) => {
  try {
    const existing = await AsyncStorage.getItem(MESSAGES_KEY);
    const messages = existing ? JSON.parse(existing) : [];
    const filtered = messages.filter((msg) => msg.id !== messageId);
    await AsyncStorage.setItem(MESSAGES_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error deleting message:', error);
  }
};

export const deleteAllMessages = async () => {
  try {
    await AsyncStorage.removeItem(MESSAGES_KEY);
  } catch (error) {
    console.error('Error clearing messages:', error);
  }
};

export const getStatistics = async () => {
  try {
    const messages = await getMessages();
    const suspicious = messages.filter(
      (m) => m.classification === 'SUSPICIOUS'
    ).length;
    const safe = messages.length - suspicious;
    const avgRiskScore =
      messages.length > 0
        ? Math.round(
            messages.reduce((sum, m) => sum + m.riskScore, 0) / messages.length
          )
        : 0;

    const categoryCount = {};
    messages.forEach((msg) => {
      if (msg.categories && msg.categories.length > 0) {
        msg.categories.forEach((cat) => {
          categoryCount[cat] = (categoryCount[cat] || 0) + 1;
        });
      }
    });

    return {
      totalMessages: messages.length,
      suspiciousCount: suspicious,
      safeCount: safe,
      averageRiskScore: avgRiskScore,
      suspiciousPercentage:
        messages.length > 0
          ? Math.round((suspicious / messages.length) * 100)
          : 0,
      categoryDistribution: categoryCount,
    };
  } catch (error) {
    console.error('Error calculating statistics:', error);
    return {
      totalMessages: 0,
      suspiciousCount: 0,
      safeCount: 0,
      averageRiskScore: 0,
      suspiciousPercentage: 0,
      categoryDistribution: {},
    };
  }
};

export const saveReport = async (messageId, reason, details) => {
  try {
    const existing = await AsyncStorage.getItem(REPORTS_KEY);
    const reports = existing ? JSON.parse(existing) : [];

    const report = {
      id: Date.now().toString(),
      messageId,
      reason,
      details,
      timestamp: new Date().toISOString(),
      status: 'pending',
    };

    reports.unshift(report);
    await AsyncStorage.setItem(REPORTS_KEY, JSON.stringify(reports));
    return report;
  } catch (error) {
    console.error('Error saving report:', error);
    throw error;
  }
};

export const getReports = async () => {
  try {
    const data = await AsyncStorage.getItem(REPORTS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error fetching reports:', error);
    return [];
  }
};

export const exportAnalysis = async (messageId) => {
  try {
    const messages = await getMessages();
    const message = messages.find((m) => m.id === messageId);
    if (!message) throw new Error('Message not found');

    const report = {
      message: message.messageContent,
      analysis: {
        classification: message.classification,
        riskScore: message.riskScore,
        detectedPatterns: message.patterns,
        categories: message.categories,
        suspiciousKeywords: message.suspiciousKeywords,
        urlCount: message.urlCount,
      },
      timestamp: message.timestamp,
      exportedAt: new Date().toISOString(),
    };

    return JSON.stringify(report, null, 2);
  } catch (error) {
    console.error('Error exporting analysis:', error);
    throw error;
  }
};