import { StyleSheet } from 'react-native';
import { colors } from './colors';

export const homeStyles = StyleSheet.create({
container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 24,
  },
  header: {
    paddingHorizontal: 24,   
    paddingTop: 20,
    paddingBottom: 8,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.black,
  },
  headerSubtitleInline: {
  fontSize: 12, 
  fontWeight: '400',
  color: '#000000ff', 
   },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'stretch',
    paddingHorizontal: 24,  
    marginBottom: 12,
    gap: 8,                  
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
  },
   analysisSection: {
    paddingHorizontal: 24,   
    marginBottom: 24,
    alignItems: 'center',   
  },
  inputContainer: {
    marginBottom: 10,
    width: '100%',
    maxWidth: 420,           
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.mediumGray,
    marginBottom: 6,
  },
  input: {
    backgroundColor: colors.white,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    fontSize: 14,
    color: colors.black,
    minHeight: 100,           
    textAlignVertical: 'top',
  },
  analyzeButton: {
    backgroundColor: '#000',
    paddingVertical: 8,     
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
    alignSelf: 'center',
    width: '80%',            
  },
  analyzeButtonText: {
    fontSize: 16,            
    fontWeight: '600',
    color: colors.white,
  },
  /*
  searchFilterSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  searchContainer: {
    position: 'relative',
    marginBottom: 12,
  },
  searchInput: {
    backgroundColor: colors.white,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    paddingRight: 40,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    fontSize: 14,
    color: colors.black,
  },
  clearButton: {
    position: 'absolute',
    right: 12,
    top: '50%',
    marginTop: -10,
    padding: 8,
  },
  filterButtonsContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  filterButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.mediumGray,
  },
  filterButtonTextActive: {
    color: colors.black,
  },  */
  messagesSection: {
    flex: 1,
    paddingHorizontal: 20,
  },

  // NEW: wrapper for header + dropdown
  messagesHeaderWrapper: {
    position: 'relative',
    zIndex: 10, 
    marginBottom: 8,
  },

  messagesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  messagesTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.black,
  },

  // "Sort by: Latest ▾"
  sortContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sortLabel: {
    fontSize: 12,
    color: colors.mediumGray,
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
  sortValue: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.black,
  },
  sortChevron: {
    fontSize: 11,
    color: colors.black,
    marginLeft: 2,
  },

  // DROPDOWN – absolute so it overlaps cards, and a bit bigger
  sortDropdown: {
    position: 'absolute',
    top: '100%',      
    right: 0,
    marginTop: 6,
    width: 160,      
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 10,

    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },
  sortOption: {
    paddingVertical: 6,
  },
  sortOptionText: {
    fontSize: 13,
    color: colors.mediumGray,
  },
  sortOptionTextActive: {
    color: colors.black,
    fontWeight: '600',
  },
  emptyStateContainer: {
    paddingVertical: 60,
    alignItems: 'center',
  },
  emptyStateIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyStateTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.black,
    marginBottom: 4,
  },
  emptyStateText: {
    fontSize: 13,
    color: colors.mediumGray,
    textAlign: 'center',
  },
});