import { StyleSheet } from 'react-native';
import { colors } from './colors';

export const componentStyles = StyleSheet.create({
statBox: {
    borderRadius: 15,
    paddingVertical: 14,
    paddingHorizontal: 14,
    flex: 1,
    marginHorizontal: 0,
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    height: 100,
    width: 100,             
    overflow: 'hidden',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 3,
  },

  statBoxPrimary: {
    backgroundColor: colors.primary,
  },

  statBoxSecondary: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: '#f56262ff',
  },

  statBoxNumber: {
    fontSize: 30,
    fontWeight: '700',
    marginTop: 8,
    alignSelf: 'flex',
    textAlign: 'left',
  },

  statBoxLabel: {
    fontSize: 12,
    fontWeight: '450',
    textAlign: 'left',
  },

  statBoxNumberDark: {
    color: colors.black,
  },
  statBoxNumberLight: {
    color: colors.black,
  },
  statBoxLabelDark: {
    color: colors.black,
  },
  statBoxLabelLight: {
    color: colors.black,
  },


  messageCard: {
    marginHorizontal: 5,
    marginVertical: 5,
    borderRadius: 14,
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: colors.white,
    borderWidth: 1,          // full outline
    borderColor: '#E5E5E5',  
  },
  messageCardSafe: {
    borderColor: '#dbdbdbff',  
  },
  messageCardSuspicious: {
    borderColor: colors.danger, 
  },

  messageCardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  messageSender: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.black,
    marginBottom: 4,
  },
  messagePreview: {
    fontSize: 12,
    color: colors.black,
    lineHeight: 18,
  },
  favoriteIcon: {
    fontSize: 18,
    marginLeft: 8,
  },
  messageCardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  messageRiskBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  messageRiskBadgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.white,
  },
  urlBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    backgroundColor: '#E3F2FD',
  },
  urlBadgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#1976D2',
  },
  messageActions: {
    marginLeft: 'auto',
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    padding: 6,
    borderRadius: 6,
    backgroundColor: colors.lightGray,
  },

  modalOverlay: {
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
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 12,
    color: colors.black,
  },
  modalMessage: {
    fontSize: 14,
    color: colors.mediumGray,
    lineHeight: 20,
    marginBottom: 16,
  },
  modalButtonContainer: {
    marginTop: 20,
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    paddingTop: 16,
  },
  modalButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  modalButtonPrimary: {
    backgroundColor: colors.primary,
  },
  modalButtonSecondary: {
    backgroundColor: colors.darkGray,
  },
  modalButtonDanger: {
    backgroundColor: colors.danger,
  },
  modalButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  modalButtonTextDark: {
    color: colors.black,
  },
  modalButtonTextLight: {
    color: colors.white,
  },
  
  patternsList: {
    backgroundColor: colors.lightGray,
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  patternTag: {
    backgroundColor: colors.white,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginRight: 6,
    marginBottom: 6,
  },
  patternTagText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.black,
  },
});