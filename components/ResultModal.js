import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { colors } from '../styles/colors';

export const ResultModal = ({
  visible,
  result,
  onClose,
  onViewMessage,
  onDelete,
  onIgnore,
}) => {
  const isSafe = result?.classification === 'SAFE';

  const getRiskColor = (score) => {
    if (score < 30) return colors.success;
    if (score < 60) return '#FF9800';
    if (score < 80) return '#FF6F00';
    return colors.danger;
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View
          style={[
            styles.modalContent,
            isSafe ? styles.modalSafe : styles.modalSuspicious,
          ]}
        >
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 16 }}
          >
            {/* Status Header */}
            <View style={styles.headerContainer}>
              <Text
                style={[
                  styles.modalTitle,
                  {
                    color: isSafe ? colors.success : colors.danger,
                  },
                ]}
              >
                {isSafe ? '✓ Safe Message' : '⚠️ Suspicious Message'}
              </Text>
              <Text style={styles.modalMessage}>
                {result?.details || 'Message analysis complete'}
              </Text>
            </View>

            {/* Risk Score */}
            {!isSafe && (
              <View style={styles.riskScoreContainer}>
                <View
                  style={[
                    styles.riskScoreCircle,
                    { borderColor: getRiskColor(result?.riskScore) },
                  ]}
                >
                  <Text
                    style={[
                      styles.riskScoreText,
                      { color: getRiskColor(result?.riskScore) },
                    ]}
                  >
                    {result?.riskScore}%
                  </Text>
                </View>
                <Text style={styles.riskLabel}>Risk Level</Text>
              </View>
            )}

            {/* Detected Patterns */}
            {result?.patterns && result.patterns.length > 0 && (
              <View style={styles.patternsContainer}>
                <Text style={styles.patternsTitle}>
                  🚨 Detected Patterns:
                </Text>
                {result.patterns.slice(0, 3).map((pattern, idx) => (
                  <View key={idx} style={styles.patternBadge}>
                    <Text style={styles.patternCategory}>
                      {pattern.category}
                    </Text>
                    <Text style={styles.patternCount}>
                      {pattern.matches} match
                      {pattern.matches > 1 ? 'es' : ''}
                    </Text>
                  </View>
                ))}
              </View>
            )}

            {/* URL Count */}
            {result?.urlCount > 0 && (
              <View style={styles.urlContainer}>
                <Text style={styles.urlText}>
                  🔗 Found {result.urlCount} suspicious URL
                  {result.urlCount > 1 ? 's' : ''}
                </Text>
              </View>
            )}

            {/* Message Categories */}
            {result?.categories && result.categories.length > 0 && (
              <View style={styles.categoriesContainer}>
                <Text style={styles.categoriesTitle}>
                  📌 Message Categories:
                </Text>
                <View style={styles.categoriesList}>
                  {result.categories.map((category, idx) => (
                    <View key={idx} style={styles.categoryTag}>
                      <Text style={styles.categoryTagText}>
                        {category}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            )}
          </ScrollView>

          {/* Action Buttons */}
          <View style={styles.buttonContainer}>
            {isSafe ? (
              <TouchableOpacity
                style={[styles.button, styles.buttonPrimary]}
                onPress={onClose}
              >
                <Text style={styles.buttonTextDark}>Close</Text>
              </TouchableOpacity>
            ) : (
              <>
                <TouchableOpacity
                  style={[styles.button, styles.buttonSecondary]}
                  onPress={onIgnore}
                >
                  <Text style={styles.buttonTextLight}>Ignore</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.button, styles.buttonDanger]}
                  onPress={onDelete}
                >
                  <Text style={styles.buttonTextLight}>Delete</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.button, styles.buttonPrimary]}
                  onPress={onViewMessage}
                >
                  <Text style={styles.buttonTextDark}>Report</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 24,
    width: '85%',
    maxWidth: 400,
    maxHeight: '85%',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  modalSafe: {
    borderWidth: 2,
    borderColor: colors.success,
  },
  modalSuspicious: {
    borderWidth: 2,
    borderColor: colors.danger,
  },
  headerContainer: {
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 8,
    color: colors.black,
  },
  modalMessage: {
    fontSize: 14,
    color: colors.mediumGray,
    lineHeight: 20,
  },
  riskScoreContainer: {
    alignItems: 'center',
    marginBottom: 20,
    paddingVertical: 16,
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
  },
  riskScoreCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  riskScoreText: {
    fontSize: 24,
    fontWeight: '700',
  },
  riskLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.mediumGray,
  },
  patternsContainer: {
    marginBottom: 16,
  },
  patternsTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.black,
    marginBottom: 8,
  },
  patternBadge: {
    backgroundColor: '#FFEBEE',
    borderLeftWidth: 3,
    borderLeftColor: colors.danger,
    padding: 10,
    borderRadius: 6,
    marginBottom: 6,
  },
  patternCategory: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.black,
  },
  patternCount: {
    fontSize: 11,
    color: colors.mediumGray,
    marginTop: 2,
  },
  urlContainer: {
    backgroundColor: '#E3F2FD',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  urlText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1976D2',
  },
  categoriesContainer: {
    marginBottom: 16,
  },
  categoriesTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.black,
    marginBottom: 8,
  },
  categoriesList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  categoryTag: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryTagText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#2E7D32',
  },
  // Button Styles
  buttonContainer: {
    marginTop: 20,
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    paddingTop: 16,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  buttonPrimary: {
    backgroundColor: colors.primary,
  },
  buttonSecondary: {
    backgroundColor: colors.darkGray,
  },
  buttonDanger: {
    backgroundColor: colors.danger,
  },
  buttonTextDark: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.black,
  },
  buttonTextLight: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.white,
  },
});