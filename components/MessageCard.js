import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { componentStyles } from '../styles/components';

export const MessageCard = ({ message, onPress, onFavorite }) => {
  const isSuspicious = message.classification === 'SUSPICIOUS';

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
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
              {message.sender || 'Unknown Sender'}
            </Text>

            <Text
              style={componentStyles.messagePreview}
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {message.messageContent}
            </Text>
          </View>

        </View>
      </View>
    </TouchableOpacity>
  );
};