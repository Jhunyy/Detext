// components/GridBackgroundLight.js
import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Svg, { Line, Defs, Pattern, Rect } from 'react-native-svg';

const { width, height } = Dimensions.get('window');

export const GridBackgroundLight = () => {
  const GRID_SIZE = 54;
  const GRID_COLOR = '#16161633'; // soft black grid

  return (
    <View style={styles.container} pointerEvents="none">
      <Svg width={width} height={height} style={styles.svg}>
        <Defs>
          <Pattern
            id="light-grid"
            width={GRID_SIZE}
            height={GRID_SIZE}
            patternUnits="userSpaceOnUse"
          >
            {/* White background */}
            <Rect width={GRID_SIZE} height={GRID_SIZE} fill="#ffffffff" />

            {/* Vertical line */}
            <Line
              x1={GRID_SIZE}
              y1="0"
              x2={GRID_SIZE}
              y2={GRID_SIZE}
              stroke={GRID_COLOR}
              strokeWidth="0.5"
            />

            {/* Horizontal line */}
            <Line
              x1="0"
              y1={GRID_SIZE}
              x2={GRID_SIZE}
              y2={GRID_SIZE}
              stroke={GRID_COLOR}
              strokeWidth="0.5"
            />
          </Pattern>
        </Defs>

        {/* Fill screen with pattern */}
        <Rect width={width} height={height} fill="url(#light-grid)" />
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: '#ffffffff', // base white
    zIndex: 0,
  },
  svg: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
});