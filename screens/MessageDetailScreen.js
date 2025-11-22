import React, { useState } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  Text,
  Alert,
  ActivityIndicator,
  Share,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { messageDetailStyles } from '../styles/messageDetail';
import { colors } from '../styles/colors';
import { deleteMessage, exportAnalysis } from '../utils/storage';
import { getRiskLevel, getRiskColor } from '../utils/detectionEngine';

function MessageDetailScreen({ navigation, route }) {
  const { message } = route.params || {};
  const [deleting, setDeleting] = useState(false);
  const [exporting, setExporting] = useState(false);

  if (!message) {
    return (
      <SafeAreaView style={messageDetailStyles.container}>
        <View style={messageDetailStyles.header}>
          <Text style={messageDetailStyles.headerTitle}>Message Details</Text>
          <TouchableOpacity
            style={messageDetailStyles.closeButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={messageDetailStyles.closeButtonText}>✕</Text>
          </TouchableOpacity>
        </View>
        <View style={[messageDetailStyles.content, { justifyContent: 'center', flex: 1 }]}>
          <Text style={{ color: colors.mediumGray, textAlign: 'center' }}>
            No message data available
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const isSuspicious = message.classification === 'SUSPICIOUS';
  const riskLevel = getRiskLevel(message.riskScore);
  const riskColor = getRiskColor(message.riskScore);

  const handleDelete = () => {
    Alert.alert(
      'Delete Message',
      'Are you sure you want to delete this message?',
      [
        { text: 'Cancel', onPress: () => {} },
        {
          text: 'Delete',
          onPress: async () => {
            try {
              setDeleting(true);
              await deleteMessage(message.id);
              Alert.alert('Success', 'Message deleted', [
                {
                  text: 'OK',
                  onPress: () => navigation.goBack(),
                },
              ]);
            } catch (error) {
              Alert.alert('Error', 'Failed to delete message');
            } finally {
              setDeleting(false);
            }
          },
          style: 'destructive',
        },
      ]
    );
  };

  const handleReport = () => {
    navigation.navigate('Report', { message });
  };

  const handleExport = async () => {
    try {
      setExporting(true);
      const report = await exportAnalysis(message.id);
      await Share.share({
        message: report,
        title: 'SMS Analysis Report',
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to export report');
    } finally {
      setExporting(false);
    }
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return 'Unknown';
    const date = new Date(timestamp);
    return date.toLocaleString();
  };

  return (
    <SafeAreaView style={messageDetailStyles.container} edges={['bottom']}>
      <View style={messageDetailStyles.header}>
        <Text style={messageDetailStyles.headerTitle}>Details</Text>
        <TouchableOpacity
          style={messageDetailStyles.closeButton}
          onPress={() => navigation.goBack()}
          disabled={deleting}
        >
          <Text style={messageDetailStyles.closeButtonText}>✕</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <View style={messageDetailStyles.content}>
          {/* Message Card */}
          <View
            style={[
              messageDetailStyles.messageCard,
              isSuspicious
                ? messageDetailStyles.messageCardSuspicious
                : messageDetailStyles.messageCardSafe,
            ]}
          >
            <Text style={messageDetailStyles.messageContent}>
              {message.messageContent}
            </Text>

            {/* Analysis Section */}
            <View style={messageDetailStyles.analysisSection}>
              {/* Risk Score */}
              <View style={messageDetailStyles.riskScoreBox}>
                <View
                  style={[
                    messageDetailStyles.riskScoreCircle,
                    { borderColor: riskColor },
                  ]}
                >
                  <Text
                    style={[
                      messageDetailStyles.riskScoreValue,
                      { color: riskColor },
                    ]}
                  >
                    {message.riskScore}%
                  </Text>
                </View>
                <View>
                  <Text style={messageDetailStyles.riskScore}>
                    Risk Score: <Text style={{ color: riskColor }}>{riskLevel}</Text>
                  </Text>
                  <Text style={messageDetailStyles.classification}>
                    Classification: {message.classification}
                  </Text>
                </View>
              </View>

              {/* Message Stats */}
              <View style={messageDetailStyles.statsBox}>
                <View style={messageDetailStyles.statItem}>
                  <Text style={messageDetailStyles.statLabel}>Length</Text>
                  <Text style={messageDetailStyles.statValue}>
                    {message.messageLength} chars
                  </Text>
                </View>
                <View style={messageDetailStyles.statDivider} />
                <View style={messageDetailStyles.statItem}>
                  <Text style={messageDetailStyles.statLabel}>URLs Found</Text>
                  <Text style={messageDetailStyles.statValue}>
                    {message.urlCount}
                  </Text>
                </View>
              </View>

              {/* Detected Patterns */}
              {message.patterns && message.patterns.length > 0 && (
                <View style={messageDetailStyles.patternsSection}>
                  <Text style={messageDetailStyles.patternsTitle}>
                    🚨 Detected Patterns ({message.patterns.length}):
                  </Text>
                  <View style={messageDetailStyles.patternsList}>
                    {message.patterns.map((pattern, index) => (
                      <View
                        key={index}
                        style={[
                          messageDetailStyles.patternItem,
                          !isSuspicious &&
                            messageDetailStyles.patternItemSafe,
                        ]}
                      >
                        <View style={messageDetailStyles.patternHeader}>
                          <Text style={messageDetailStyles.patternName}>
                            {pattern.category}
                          </Text>
                          <Text style={messageDetailStyles.patternWeight}>
                            Weight: {pattern.weight}
                          </Text>
                        </View>
                        <Text style={messageDetailStyles.patternMatches}>
                          Matches: {pattern.matches} • Examples:{' '}
                          {pattern.examples
                            ? pattern.examples.slice(0, 1).join(', ')
                            : 'N/A'}
                        </Text>
                      </View>
                    ))}
                  </View>
                </View>
              )}

              {/* Categories */}
              {message.categories && message.categories.length > 0 && (
                <View style={messageDetailStyles.categoriesSection}>
                  <Text style={messageDetailStyles.categoriesTitle}>
                    📌 Categories:
                  </Text>
                  <View style={messageDetailStyles.categoriesList}>
                    {message.categories.map((category, idx) => (
                      <View
                        key={idx}
                        style={messageDetailStyles.categoryBadge}
                      >
                        <Text style={messageDetailStyles.categoryText}>
                          {category}
                        </Text>
                      </View>
                    ))}
                  </View>
                </View>
              )}

              {/* Timestamp */}
              <View style={messageDetailStyles.timestampSection}>
                <Text style={messageDetailStyles.timestamp}>
                  📅 Analyzed: {formatDate(message.timestamp)}
                </Text>
              </View>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={messageDetailStyles.actionButtons}>
            <TouchableOpacity
              style={[
                messageDetailStyles.button,
                messageDetailStyles.secondaryButton,
              ]}
              onPress={handleExport}
              disabled={deleting || exporting}
            >
              {exporting ? (
                <ActivityIndicator color={colors.white} size="small" />
              ) : (
                <Text
                  style={[
                    messageDetailStyles.buttonText,
                    messageDetailStyles.buttonTextSecondary,
                  ]}
                >
                  📤 Export
                </Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                messageDetailStyles.button,
                messageDetailStyles.secondaryButton,
              ]}
              onPress={handleReport}
              disabled={deleting}
            >
              <Text
                style={[
                  messageDetailStyles.buttonText,
                  messageDetailStyles.buttonTextSecondary,
                ]}
              >
                📋 Report
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                messageDetailStyles.button,
                messageDetailStyles.dangerButton,
              ]}
              onPress={handleDelete}
              disabled={deleting}
            >
              {deleting ? (
                <ActivityIndicator color={colors.white} size="small" />
              ) : (
                <Text
                  style={[
                    messageDetailStyles.buttonText,
                    messageDetailStyles.buttonTextSecondary,
                  ]}
                >
                  🗑️ Delete
                </Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export default MessageDetailScreen;