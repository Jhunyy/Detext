import React from 'react';
import { View, Text, TouchableOpacity, Animated } from 'react-native';
import { componentStyles } from '../styles/components';
import { colors } from '../styles/colors';
import { globalStyles } from '../styles/global';

export const OnboardingSlide = ({ slide, index, total, onPress, scrollProgress }) => {
  const dotOpacity = scrollProgress.interpolate({
    inputRange: [index - 1, index, index + 1],
    outputRange: [0.3, 1, 0.3],
    extrapolate: 'clamp',
  });

  return (
    <View style={componentStyles.slideContainer}>
      <View style={componentStyles.slideContent}>
        <Text style={componentStyles.slideTitle}>
          {slide.title}
        </Text>
        <Text style={componentStyles.slideSubtitle}>
          {slide.description}
        </Text>
      </View>

      <View style={componentStyles.slideFooter}>
        <View style={componentStyles.dotsContainer}>
          {Array.from({ length: total }).map((_, idx) => (
            <Animated.View
              key={idx}
              style={[
                componentStyles.dot,
                idx === index && componentStyles.dotActive,
                idx === index && { opacity: 1 },
              ]}
            />
          ))}
        </View>

        <TouchableOpacity
          style={[globalStyles.button, globalStyles.primaryButton]}
          onPress={onPress}
        >
          <Text style={globalStyles.buttonText}>
            {index === total - 1 ? 'Get Started' : 'Next'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};