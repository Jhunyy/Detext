import React, { useState, useCallback } from 'react';
import {
  View,
  ScrollView,
  Text,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { analyticsStyles } from '../styles/analytics';
import { colors } from '../styles/colors';
import { AnalyticsCard } from '../components/AnalyticsCard';
import { getStatistics } from '../utils/storage';

function AnalyticsScreen() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);

  useFocusEffect(
    useCallback(() => {
      loadStatistics();
    }, [])
  );

  const loadStatistics = async () => {
    try {
      setLoading(true);
      const data = await getStatistics();
      setStats(data);
    } catch (error) {
      console.error('Error loading statistics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !stats) {
    return (
      <SafeAreaView style={analyticsStyles.container}>
        <View style={analyticsStyles.centerContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={analyticsStyles.container} edges={['bottom']}>
      <ScrollView
        contentContainerStyle={analyticsStyles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={analyticsStyles.header}>
          <Text style={analyticsStyles.headerTitle}>Analytics</Text>
          <Text style={analyticsStyles.headerSubtitle}>
            Your scam detection summary
          </Text>
        </View>

        <AnalyticsCard
          label="Total Messages Analyzed"
          value={stats.totalMessages}
          subtitle="All-time analysis count"
          color={colors.primary}
        />

        <AnalyticsCard
          label="Suspicious Messages"
          value={stats.suspiciousCount}
          subtitle={`${stats.suspiciousPercentage}% of all messages`}
          color={colors.danger}
        />

        <AnalyticsCard
          label="Safe Messages"
          value={stats.safeCount}
          subtitle={`${100 - stats.suspiciousPercentage}% clean`}
          color={colors.success}
        />

        <AnalyticsCard
          label="Average Risk Score"
          value={stats.averageRiskScore}
          subtitle="Overall message safety level"
          color={colors.primary}
        />

        {Object.keys(stats.categoryDistribution).length > 0 && (
          <View style={analyticsStyles.categorySection}>
            <Text style={analyticsStyles.sectionTitle}>
              Threat Categories
            </Text>
            {Object.entries(stats.categoryDistribution).map(([category, count]) => (
              <View key={category} style={analyticsStyles.categoryItem}>
                <Text style={analyticsStyles.categoryLabel}>
                  {category}
                </Text>
                <View style={analyticsStyles.categoryBar}>
                  <View
                    style={[
                      analyticsStyles.categoryBarFill,
                      {
                        width: `${(count / stats.suspiciousCount) * 100}%`,
                      },
                    ]}
                  />
                </View>
                <Text style={analyticsStyles.categoryCount}>{count}</Text>
              </View>
            ))}
          </View>
        )}

        <TouchableOpacity
          style={analyticsStyles.refreshButton}
          onPress={loadStatistics}
        >
          <Text style={analyticsStyles.refreshButtonText}>
            ↻ Refresh Statistics
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

export default AnalyticsScreen; 

