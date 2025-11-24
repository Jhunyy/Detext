// components/SlideButton.js
import React, { useRef, useState } from 'react';
import {
  View,
  Animated,
  PanResponder,
  Text,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { colors } from '../styles/colors';

const { width } = Dimensions.get('window');

export const SlideButton = ({ onSlideComplete, disabled = false }) => {
  const SLIDER_WIDTH = width * 0.85 - 40; // Responsive width
  const BUTTON_WIDTH = 60;
  const THRESHOLD = SLIDER_WIDTH - BUTTON_WIDTH - 10;

  const pan = useRef(new Animated.ValueXY()).current;
  const [isSliding, setIsSliding] = useState(false);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => !disabled,
      onMoveShouldSetPanResponder: () => !disabled,
      onPanResponderGrant: () => {
        setIsSliding(true);
      },
      onPanResponderMove: (e, { dx }) => {
        if (dx > 0 && dx <= THRESHOLD) {
          pan.x.setValue(dx);
        } else if (dx > THRESHOLD) {
          pan.x.setValue(THRESHOLD);
        }
      },
      onPanResponderRelease: () => {
        setIsSliding(false);

        // Use the actual knob position
        const currentX =
          typeof pan.x.__getValue === 'function'
            ? pan.x.__getValue()
            : pan.x._value;

        const COMPLETE_THRESHOLD = THRESHOLD * 0.9; // a bit forgiving

        if (currentX >= COMPLETE_THRESHOLD) {
          Animated.timing(pan.x, {
            toValue: THRESHOLD,
            duration: 200,
            useNativeDriver: false,
          }).start(() => {
            if (onSlideComplete) {
              onSlideComplete();
            }
          });
        } else {
          Animated.timing(pan.x, {
            toValue: 0,
            duration: 300,
            useNativeDriver: false,
          }).start();
        }
      },
    })
  ).current;

  const backgroundColor = pan.x.interpolate({
    inputRange: [0, THRESHOLD],
    outputRange: ['#1a1919ff', colors.primary],
    extrapolate: 'clamp',
  });

  const textOpacity = pan.x.interpolate({
    inputRange: [0, THRESHOLD / 2, THRESHOLD],
    outputRange: [1, 0.5, 0],
    extrapolate: 'clamp',
  });

  const completeTextOpacity = pan.x.interpolate({
    inputRange: [THRESHOLD / 2, THRESHOLD],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.sliderBackground,
          {
            width: SLIDER_WIDTH,
            backgroundColor,
          },
        ]}
      >
        {/* Arrows text */}
        <Animated.Text
          style={[
            styles.sliderText,
            {
              opacity: textOpacity,
            },
          ]}
        >
          › › ›
        </Animated.Text>

        {/* Complete Text */}
        <Animated.Text
          style={[
            styles.completeText,
            {
              opacity: completeTextOpacity,
            },
          ]}
        >
          ✓ Complete
        </Animated.Text>

        {/* Draggable Button */}
        <Animated.View
          style={[
            styles.sliderButton,
            {
              width: BUTTON_WIDTH,
              transform: [{ translateX: pan.x }],
            },
          ]}
          {...panResponder.panHandlers}
        >
          <View style={styles.buttonInner}>
            <Text style={styles.arrowIcon}>Get Started</Text>
          </View>
        </Animated.View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  sliderBackground: {
    height: 50,
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: 0.5,
    borderColor: '#000',
    paddingHorizontal: 5,
  },
  sliderText: {
    position: 'absolute',
    fontSize: 45,
    fontWeight: '200',
    color: '#ebe7e7ff',
    right: 25,
    bottom: 0.5,
  },
  completeText: {
    position: 'absolute',
    fontSize: 14,
    fontWeight: '600',
    color: colors.black,
    textAlign: 'center',
  },
  sliderButton: {
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    left: 25,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  buttonInner: {
    width: '170%',
    height: '100%',
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#b6ff2fff',
  },
  arrowIcon: {
    fontSize: 15,
    fontWeight: '500',
    color: colors.black,
  },
});