import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  ScrollView,
  Animated,
  Text,
  Dimensions,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../styles/colors';
import { SlideButton } from '../components/SlideButton';
import { GridBackground } from '../components/GridBackground';

const { width, height } = Dimensions.get('window');

const SLIDES = [
  {
    title: 'Protect your\nmessages',
    subtitle: 'Mindanao State University\nIligan Institute of Technology',
    icon: '🛡️',
  },
  {
    title: 'Detect Scams\nFast',
    subtitle: 'Fast SMS scam detection to protect you',
    icon: '🔍',
  },
  {
    title: 'Developed by\nBSIT Students',
    subtitle: 'Identify malicious messages before they harm you',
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

  const handleSlideComplete = () => {
  console.log('🎯 Slide Complete - Navigating to MainApp');

  setTimeout(() => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'MainApp' }],
    });
  }, 1); // tiny delay
};



  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      {/* Grid Background */}
      <GridBackground />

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
        style={styles.scrollView}
      >
        {SLIDES.map((slide, index) => (
          <View key={index} style={styles.slide}>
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
                      outputRange: [6, 6, 6],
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

                {/* Slide Button - Inside Card (All White) */}
                <View style={styles.sliderWrapper}>
                  <SlideButton onSlideComplete={handleSlideComplete} />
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
    backgroundColor: '#0A0A0A',
  },
  scrollView: {
    flex: 1,
  },
  slide: {
    width: width,
    height: height,
    flex: 1,
    justifyContent: 'flex-end',
  },
  contentWrapper: {
    paddingBottom: 30,
    paddingHorizontal: 16,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 20,
    paddingTop: 20,
    paddingHorizontal: 20,
    paddingBottom: 20,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: '600',
    color: colors.black,
    lineHeight: 30,
    marginBottom: 5,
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
  sliderWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
});

export default LandingScreen;