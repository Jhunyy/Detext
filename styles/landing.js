import { StyleSheet, Dimensions } from 'react-native';
import { colors } from './colors';

const { width, height } = Dimensions.get('window');

export const landingStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A1A',
  },
  gridBackground: {
    flex: 1,
    backgroundColor: '#1A1A1A',
  },
  slide: {
    width: width,
    height: height,
    flex: 1,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 24,
    padding: 24,
    minHeight: 380,
  },
  cardContent: {
    flex: 1,
  },
  cardIcon: {
    width: 60,
    height: 60,
    borderRadius: 12,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  cardIconText: {
    fontSize: 32,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.black,
    marginBottom: 12,
    lineHeight: 32,
  },
  cardDescription: {
    fontSize: 14,
    color: colors.mediumGray,
    lineHeight: 21,
    marginBottom: 32,
  },
  carouselNav: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 24,
  },
  dot: {
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary,
  },
  button: {
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 24,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.black,
  },
});