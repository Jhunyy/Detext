import { StyleSheet } from 'react-native';
import { colors } from './colors';

export const messageDetailStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.lightGray,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.black,
  },
  closeButton: {
    padding: 8,
  },
  closeButtonText: {
    fontSize: 24,
    color: colors.mediumGray,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  messageCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderLeftWidth: 4,
  },
  messageCardSuspicious: {
    borderLeftColor: colors.danger,
  },
  messageCardSafe: {
    borderLeftColor: colors.success,
  },
  messageContent: {
    fontSize: 14,
    color: colors.black,
    lineHeight: 20,
    marginBottom: 16,
    fontWeight: '500',
  },
  analysisSection: {
    marginTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    paddingTop: 16,
  },
  riskScoreBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  riskScoreCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  riskScoreValue: {
    fontSize: 20,
    fontWeight: '700',
  },
  riskScore: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.black,
    marginBottom: 4,
  },
  classification: {
    fontSize: 12,
    color: colors.mediumGray,
  },
  statsBox: {
    flexDirection: 'row',
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 16,
  },
  statItem: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 10,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    backgroundColor: '#E0E0E0',
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.mediumGray,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.black,
  },
  patternsSection: {
    marginBottom: 16,
  },
  patternsTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.black,
    marginBottom: 8,
  },
  patternsList: {
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    padding: 8,
  },
  patternItem: {
    backgroundColor: colors.white,
    padding: 12,
    borderRadius: 6,
    marginBottom: 6,
    borderLeftWidth: 3,
    borderLeftColor: colors.danger,
  },
  patternItemSafe: {
    borderLeftColor: colors.success,
  },
  patternHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  patternName: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.black,
    flex: 1,
  },
  patternWeight: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.mediumGray,
  },
  patternMatches: {
    fontSize: 11,
    color: colors.mediumGray,
    lineHeight: 16,
  },
  keywordsSection: {
    marginBottom: 16,
  },
  keywordsTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.black,
    marginBottom: 8,
  },
  keywordsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  keyword: {
    backgroundColor: '#FFE0B2',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  keywordText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#E65100',
  },
  categoriesSection: {
    marginBottom: 16,
  },
  categoriesTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.black,
    marginBottom: 8,
  },
  categoriesList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  categoryBadge: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#2E7D32',
  },
  timestampSection: {
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    marginTop: 12,
  },
  timestamp: {
    fontSize: 12,
    color: colors.mediumGray,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 24,
    marginBottom: 24,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButton: {
    backgroundColor: colors.primary,
  },
  secondaryButton: {
    backgroundColor: colors.darkGray,
  },
  dangerButton: {
    backgroundColor: colors.danger,
  },
  buttonText: {
    fontSize: 13,
    fontWeight: '600',
  },
  buttonTextPrimary: {
    color: colors.black,
  },
  buttonTextSecondary: {
    color: colors.white,
  },
});