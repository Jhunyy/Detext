import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  Text,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { reportStyles } from '../styles/report';
import { colors } from '../styles/colors';
import { saveReport } from '../utils/storage';
import { GridBackgroundLight } from '../components/GridBackgroundLight';

const REPORT_REASONS = [
  'Incorret Classification (Should be safe)',
  'Incorrect Classification (Should be marked as scam)',
  'Other (please specify)',
];

function ReportScreen({ navigation, route }) {
  const { message } = route.params || {};
  const [selectedReason, setSelectedReason] = useState(null);
  const [showReasonDropdown, setShowReasonDropdown] = useState(false);
  const [details, setDetails] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (submitted) {
      const timer = setTimeout(() => {
        navigation.goBack();
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [submitted, navigation]);

  const handleSubmitReport = async () => {
    if (!selectedReason) {
      Alert.alert('Error', 'Please select a reason');
      return;
    }

    try {
      setSubmitting(true);
      await saveReport(
        message?.id || Date.now().toString(),
        selectedReason,
        details
      );
      setSubmitted(true);
      Alert.alert('Success', 'Report submitted successfully');
    } catch (error) {
      console.error('Error submitting report:', error);
      Alert.alert('Error', 'Failed to submit report');
    } finally {
      setSubmitting(false);
    }
  };

  const isSuspicious = message?.classification === 'SUSPICIOUS';

  return (
    <SafeAreaView style={reportStyles.container} edges={['bottom']}>
      {/* Background layer */}
      <GridBackgroundLight />

      <View style={{ flex: 1 }}>
        <View style={reportStyles.header}>
          <Text style={reportStyles.headerTitle}>Report Message</Text>
          <TouchableOpacity
            style={reportStyles.closeButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={reportStyles.closeButtonText}>✕</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={{ paddingBottom: 24 }}
          showsVerticalScrollIndicator={false}
        >
          <View style={reportStyles.content}>
            {message && (
              <View
                style={[
                  reportStyles.messageCard,
                  isSuspicious
                    ? reportStyles.messageCardSuspicious
                    : reportStyles.messageCardSafe,
                ]}
              >
                <Text style={reportStyles.messageContent}>
                  {message.messageContent || 'Message details not available'}
                </Text>
                <Text style={reportStyles.messageMetadata}>
                  Classification:{' '}
                  {message.classification || 'Unknown'} • Risk Score:{' '}
                  {message.riskScore || 'N/A'}%
                </Text>
              </View>
            )}

            <View style={reportStyles.section}>
              <Text style={reportStyles.sectionTitle}>Report Reason</Text>
              <Text style={reportStyles.label}>
                Why are you reporting this message?
              </Text>

              <TouchableOpacity
                style={reportStyles.dropdown}
                onPress={() => setShowReasonDropdown(!showReasonDropdown)}
              >
                <Text style={reportStyles.dropdownText}>
                  {selectedReason || 'Select a reason...'}
                </Text>
              </TouchableOpacity>

              {showReasonDropdown && (
                <View style={reportStyles.dropdownOptions}>
                  {REPORT_REASONS.map((reason, index) => (
                    <TouchableOpacity
                      key={index}
                      style={reportStyles.dropdownOption}
                      onPress={() => {
                        setSelectedReason(reason);
                        setShowReasonDropdown(false);
                      }}
                    >
                      <Text style={reportStyles.dropdownOptionText}>
                        {reason}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>

            <View style={reportStyles.section}>
              <Text style={reportStyles.sectionTitle}>Additional Details</Text>
              <Text style={reportStyles.label}>
                Provide any additional information (optional)
              </Text>
              <TextInput
                style={reportStyles.textInput}
                placeholder="Add details about why you're reporting this message..."
                placeholderTextColor={colors.mediumGray}
                value={details}
                onChangeText={setDetails}
                multiline
                editable={!submitting}
              />
            </View>

            {submitted && (
              <View style={reportStyles.successMessage}>
                <Text style={reportStyles.successMessageText}>
                  ✓ Report submitted successfully
                </Text>
              </View>
            )}

            <View style={reportStyles.buttonContainer}>
              <TouchableOpacity
                style={[reportStyles.button, reportStyles.secondaryButton]}
                onPress={() => navigation.goBack()}
                disabled={submitting}
              >
                <Text
                  style={[
                    reportStyles.buttonText,
                    reportStyles.buttonTextSecondary,
                  ]}
                >
                  Cancel
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[reportStyles.button, reportStyles.primaryButton]}
                onPress={handleSubmitReport}
                disabled={submitting}
              >
                {submitting ? (
                  <ActivityIndicator color={colors.black} />
                ) : (
                  <Text
                    style={[
                      reportStyles.buttonText,
                      reportStyles.buttonTextPrimary,
                    ]}
                  >
                    Send Report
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

export default ReportScreen;
