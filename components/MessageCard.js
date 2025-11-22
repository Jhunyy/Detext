import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { componentStyles } from '../styles/components';
import { getRiskLevel, getRiskColor } from '../utils/detectionEngine';

export const MessageCard = ({ message, onPress, onFavorite, onDelete }) => {
  const isSuspicious = message.classification === 'SUSPICIOUS';
  const riskColor = getRiskColor(message.riskScore);

  const truncateText = (text, maxLength = 60) => {
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View
        style={[
          componentStyles.messageCard,
          isSuspicious
            ? componentStyles.messageCardSuspicious
            : componentStyles.messageCardSafe,
        ]}
      >
        <View style={componentStyles.messageCardHeader}>
          <View style={{ flex: 1 }}>
            <Text style={componentStyles.messageSender}>
              Unknown Sender
            </Text>
            <Text style={componentStyles.messagePreview}>
              {truncateText(message.messageContent)}
            </Text>
          </View>
          {message.isFavorite && (
            <Text style={componentStyles.favoriteIcon}>⭐</Text>
          )}
        </View>

        <View style={componentStyles.messageCardFooter}>
          <View
            style={[
              componentStyles.messageRiskBadge,
              { backgroundColor: riskColor },
            ]}
          >
            <Text style={componentStyles.messageRiskBadgeText}>
              {getRiskLevel(message.riskScore)} • {message.riskScore}%
            </Text>
          </View>

          {message.urlCount > 0 && (
            <View style={componentStyles.urlBadge}>
              <Text style={componentStyles.urlBadgeText}>
                🔗 {message.urlCount}
              </Text>
            </View>
          )}

          <View style={componentStyles.messageActions}>
            <TouchableOpacity
              onPress={(e) => {
                e.stopPropagation();
                onFavorite?.();
              }}
              style={componentStyles.actionButton}
            >
              <Text>{message.isFavorite ? '⭐' : '☆'}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={(e) => {
                e.stopPropagation();
                onDelete?.();
              }}
              style={componentStyles.actionButton}
            >
              <Text>🗑️</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};