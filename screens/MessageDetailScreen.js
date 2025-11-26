// MessageDetailScreen.js
import React, { useState } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  Text,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { messageDetailStyles } from '../styles/messageDetail';
import { colors } from '../styles/colors';
import { deleteMessage } from '../utils/storage';
import { getRiskLevel, getRiskColor } from '../utils/detectionEngine';
import { GridBackgroundLight } from '../components/GridBackgroundLight';

function MessageDetailScreen({ navigation, route }) {
  const { message } = route.params || {};
  const [deleting, setDeleting] = useState(false);

  // No message case
  if (!message) {
    return (
      <SafeAreaView style={messageDetailStyles.container} edges={['bottom']}>
        <GridBackgroundLight />

        <View style={{ flex: 1 }}>
          <View style={messageDetailStyles.header}>
            <Text style={messageDetailStyles.headerTitle}>Message Details</Text>
            <TouchableOpacity
              style={messageDetailStyles.closeButton}
              onPress={() => navigation.goBack()}
            >
              <Text style={messageDetailStyles.closeButtonText}>✕</Text>
            </TouchableOpacity>
          </View>

          <View
            style={[
              messageDetailStyles.content,
              { justifyContent: 'center', flex: 1 },
            ]}
          >
            <Text style={{ color: colors.mediumGray, textAlign: 'center' }}>
              No message data available
            </Text>
          </View>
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
        { text: 'Cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              setDeleting(true);
              await deleteMessage(message.id);
              Alert.alert('Success', 'Message deleted', [
                { text: 'OK', onPress: () => navigation.goBack() },
              ]);
            } catch (error) {
              Alert.alert('Error', 'Failed to delete message');
            } finally {
              setDeleting(false);
            }
          },
        },
      ]
    );
  };

  const handleReport = () => navigation.navigate('Report', { message });

  const formatDate = (ts) => {
    if (!ts) return 'Unknown';
    return new Date(ts).toLocaleString();
  };

  return (
    <SafeAreaView style={messageDetailStyles.container} edges={['bottom']}>
      <GridBackgroundLight />

      <View style={{ flex: 1 }}>
        {/* Header */}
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

        {/* Body */}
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
                      Risk Score:{' '}
                      <Text style={{ color: riskColor }}>{riskLevel}</Text>
                    </Text>
                    <Text style={messageDetailStyles.classification}>
                      Classification: {message.classification}
                    </Text>
                  </View>
                </View>

                {/* Stats */}
                <View style={messageDetailStyles.statsBox}>
                  <View style={messageDetailStyles.statItem}>
                    <Text style={messageDetailStyles.statLabel}>Length</Text>
                    <Text style={messageDetailStyles.statValue}>
                      {message.messageLength} chars
                    </Text>
                  </View>

                  <View style={messageDetailStyles.statDivider} />

                  <View style={messageDetailStyles.statItem}>
                    <Text style={messageDetailStyles.statLabel}>
                      URLs Found
                    </Text>
                    <Text style={messageDetailStyles.statValue}>
                      {message.urlCount}
                    </Text>
                  </View>
                </View>

                {/* Patterns */}
                {message.patterns?.length > 0 && (
                  <View style={messageDetailStyles.patternsSection}>
                    <Text style={messageDetailStyles.patternsTitle}>
                      🚨 Detected Patterns ({message.patterns.length})
                    </Text>

                    <View style={messageDetailStyles.patternsList}>
                      {message.patterns.map((p, i) => (
                        <View
                          key={i}
                          style={[
                            messageDetailStyles.patternItem,
                            !isSuspicious &&
                              messageDetailStyles.patternItemSafe,
                          ]}
                        >
                          <View style={messageDetailStyles.patternHeader}>
                            <Text style={messageDetailStyles.patternName}>
                              {p.category}
                            </Text>
                            <Text style={messageDetailStyles.patternWeight}>
                              Weight: {p.weight}
                            </Text>
                          </View>

                          <Text style={messageDetailStyles.patternMatches}>
                            Matches: {p.matches} • Examples:{' '}
                            {p.examples?.length ? p.examples[0] : 'N/A'}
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

            {/* Buttons */}
            <View style={messageDetailStyles.actionButtons}>
              {/* Report */}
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
                  Report
                </Text>
              </TouchableOpacity>

              {/* Delete */}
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
                    Delete
                  </Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

export default MessageDetailScreen;