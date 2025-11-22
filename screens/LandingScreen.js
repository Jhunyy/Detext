import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  ScrollView,
  Animated,
  TouchableOpacity,
  Text,
  Dimensions,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../styles/colors';

const { width, height } = Dimensions.get('window');

const SLIDES = [
  {
    title: 'Protect your\nmessages',
    subtitle: 'Mindanao State University\nIligan Institute of Technology',
    icon: '🛡️',
  },
  {
    title: 'Detect Scams\nInstantly',
    subtitle: 'Real-time SMS scam detection powered by advanced machine learning',
    icon: '🔍',
  },
  {
    title: 'Stay Safe\nOnline',
    subtitle: 'Identify phishing, fraud, and malicious messages before they harm you',
    icon: '🔒',
  },
];

function LandingScreen({ navigation }) {
  const scrollX = useRef(new Animated.Value(0)).current;
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollViewRef = useRef(null);

  const handleScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { x: scrollX } } }],
    { useNativeDriver: false }
  );

  const handleMomentumScrollEnd = (event) => {
    const contentOffsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(contentOffsetX / width);
    setCurrentIndex(index);
  };

  const handleNext = () => {
    if (currentIndex < SLIDES.length - 1) {
      scrollViewRef.current?.scrollTo({
        x: (currentIndex + 1) * width,
        animated: true,
      });
      setCurrentIndex(currentIndex + 1);
    } else {
      // Navigate to main app
      navigation.navigate('MainApp');
    }
  };

  const handleGetStarted = () => {
    navigation.navigate('MainApp');
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      scrollViewRef.current?.scrollTo({
        x: (currentIndex - 1) * width,
        animated: true,
      });
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      {/* Full Screen Scroll View */}
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        scrollEventThrottle={16}
        onScroll={handleScroll}
        onMomentumScrollEnd={handleMomentumScrollEnd}
        showsHorizontalScrollIndicator={false}
        scrollEnabled={true}
        contentContainerStyle={{ flexGrow: 1 }}
      >
        {SLIDES.map((slide, index) => (
          <View key={index} style={styles.slide}>
            {/* Dark Background */}
            <View style={styles.darkBackground} />

            {/* Content Card - Bottom with All Elements Inside */}
            <View style={styles.contentWrapper}>
              <View style={styles.card}>
                {/* Title */}
                <Text style={styles.title}>{slide.title}</Text>

                {/* Subtitle */}
                <Text style={styles.subtitle}>{slide.subtitle}</Text>

                {/* Dots Indicator */}
                <View style={styles.dotsContainer}>
                  {SLIDES.map((_, idx) => {
                    const inputRange = [
                      (idx - 1) * width,
                      idx * width,
                      (idx + 1) * width,
                    ];
                    const dotWidth = scrollX.interpolate({
                      inputRange,
                      outputRange: [8, 24, 8],
                      extrapolate: 'clamp',
                    });

                    const dotOpacity = scrollX.interpolate({
                      inputRange,
                      outputRange: [0.3, 1, 0.3],
                      extrapolate: 'clamp',
                    });

                    return (
                      <Animated.View
                        key={idx}
                        style={[
                          styles.dot,
                          {
                            width: dotWidth,
                            opacity: dotOpacity,
                          },
                        ]}
                      />
                    );
                  })}
                </View>

                {/* Button Row - Inside Card */}
                <View style={styles.buttonRow}>
                  {/* Get Started Button */}
                  <TouchableOpacity
                    style={styles.getStartedButton}
                    onPress={handleNext}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.buttonText}>Get Started</Text>
                  </TouchableOpacity>

                  {/* Navigation Arrows */}
                  <View style={styles.arrowContainer}>
                    <TouchableOpacity
                      onPress={handlePrevious}
                      disabled={currentIndex === 0}
                      style={styles.arrowButton}
                    >
                      <Text
                        style={[
                          styles.arrow,
                          currentIndex === 0 && styles.arrowDisabled,
                        ]}
                      >
                        ‹
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      onPress={handleNext}
                      style={styles.arrowButton}
                    >
                      <Text style={styles.arrow}>›</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A1A',
  },
  slide: {
    width: width,
    height: height,
    flex: 1,
  },
  darkBackground: {
    flex: 1,
    backgroundColor: '#1A1A1A',
  },
  contentWrapper: {
    position: 'absolute',
    bottom: 30,
    left: 16,
    right: 16,
    maxHeight: 320,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 20,
    paddingTop: 20,
    paddingHorizontal: 20,
    paddingBottom: 16,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.black,
    lineHeight: 36,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 13,
    color: colors.mediumGray,
    lineHeight: 19,
    marginBottom: 16,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
    gap: 5,
  },
  dot: {
    height: 5,
    borderRadius: 2.5,
    backgroundColor: colors.primary,
  },
  buttonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#1A1A1A',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginLeft: -20,
    marginRight: -20,
    marginBottom: -16,
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 12,
  },
  getStartedButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 28,
    paddingVertical: 11,
    borderRadius: 20,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 42,
  },
  buttonText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.black,
  },
  arrowContainer: {
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
  },
  arrowButton: {
    paddingHorizontal: 6,
    paddingVertical: 4,
  },
  arrow: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.white,
  },
  arrowDisabled: {
    color: '#666',
    opacity: 0.4,
  },
});

export default LandingScreen;