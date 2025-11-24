import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Svg, { Line, Defs, Pattern, Rect } from 'react-native-svg';

const { width, height } = Dimensions.get('window');

export const GridBackground = () => {
  const GRID_SIZE = 48;
  const GRID_COLOR = '#4e4e4eff'; // Adjusted for better visibility

  const horizontalLines = Math.ceil(height / GRID_SIZE) + 1;
  const verticalLines = Math.ceil(width / GRID_SIZE) + 1;

  return (
    <View style={styles.container}>
      <Svg width={width} height={height} style={styles.svg}>
        <Defs>
          <Pattern
            id="grid"
            width={GRID_SIZE}
            height={GRID_SIZE}
            patternUnits="userSpaceOnUse"
          >
            <Rect width={GRID_SIZE} height={GRID_SIZE} fill="#1d1c1cff" />
            <Line
              x1={GRID_SIZE}
              y1="0"
              x2={GRID_SIZE}
              y2={GRID_SIZE}
              stroke={GRID_COLOR}
              strokeWidth="0.5"
            />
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

        <Rect width={width} height={height} fill="url(#grid)" />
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
    backgroundColor: '#0A0A0A',
    zIndex: 0,
  },
  svg: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
});