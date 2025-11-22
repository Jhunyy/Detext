import React from 'react';
import { View, Text } from 'react-native';
import { componentStyles } from '../styles/components';

export const StatBox = ({ number, label, type = 'primary' }) => {
  const isPrimary = type === 'primary';
  
  return (
    <View style={[
      componentStyles.statBox,
      isPrimary
        ? componentStyles.statBoxPrimary
        : componentStyles.statBoxSecondary,
    ]}>
      <Text style={[
        componentStyles.statBoxNumber,
        isPrimary
          ? componentStyles.statBoxNumberDark
          : componentStyles.statBoxNumberLight,
      ]}>
        {number}
      </Text>
      <Text style={[
        componentStyles.statBoxLabel,
        isPrimary
          ? componentStyles.statBoxLabelDark
          : componentStyles.statBoxLabelLight,
      ]}>
        {label}
      </Text>
    </View>
  );
};