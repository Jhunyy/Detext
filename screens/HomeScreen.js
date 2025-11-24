import React, { useState, useCallback, useEffect } from 'react';
import {
  View,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Text,
  ActivityIndicator,
  Alert,
  FlatList,
} from 'react-native';
import { GridBackgroundLight } from '../components/GridBackgroundLight';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { homeStyles } from '../styles/home';
import { colors } from '../styles/colors';
import { StatBox } from '../components/StatBox';
import { MessageCard } from '../components/MessageCard';
import { ResultModal } from '../components/ResultModal';
import { analyzeMessage } from '../utils/detectionEngine';
import {
  saveMessage,
  getMessages,
  deleteMessage,
  toggleFavorite,
  searchMessages,
  filterMessages,
  getStatistics,
} from '../utils/storage';

function HomeScreen({ navigation }) {
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState([]);
  const [filteredMessages, setFilteredMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [filterType, setFilterType] = useState('ALL');
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [stats, setStats] = useState({
    totalMessages: 0,
    suspiciousCount: 0,
  });
  const [resultModal, setResultModal] = useState({
    visible: false,
    result: null,
    messageId: null,
  });

  useFocusEffect(
    useCallback(() => {
      loadMessages();
      loadStatistics();
    }, [])
  );

  useEffect(() => {
    applyFilters();
  }, [messages, searchText, filterType]);

  const loadMessages = async () => {
    try {
      setLoading(true);
      const savedMessages = await getMessages();
      setMessages(savedMessages);
    } catch (error) {
      console.error('Error loading messages:', error);
      Alert.alert('Error', 'Failed to load messages');
    } finally {
      setLoading(false);
    }
  };

  const loadStatistics = async () => {
    try {
      const data = await getStatistics();
      setStats({
        totalMessages: data.totalMessages,
        suspiciousCount: data.suspiciousCount,
      });
    } catch (error) {
      console.error('Error loading statistics:', error);
    }
  };

  const applyFilters = async () => {
    let filtered = messages;

   // Apply search filter
    if (searchText.trim()) {
      filtered = filtered.filter((msg) =>
        msg.messageContent.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    // Apply classification filter
    if (filterType !== 'ALL') {
      filtered = filtered.filter((msg) => msg.classification === filterType);
    }

    setFilteredMessages(filtered); 
  };

  const handleAnalyzeMessage = async () => {
    if (!inputText.trim()) {
      Alert.alert('Error', 'Please enter a message to analyze');
      return;
    }

    try {
      setAnalyzing(true);
      const analysis = analyzeMessage(inputText);
      const savedMessage = await saveMessage(inputText, analysis);

      setResultModal({
        visible: true,
        result: analysis,
        messageId: savedMessage.id,
      });

      setMessages([savedMessage, ...messages]);
      setInputText('');
      loadStatistics();
    } catch (error) {
      console.error('Error analyzing message:', error);
      Alert.alert('Error', 'Failed to analyze message');
    } finally {
      setAnalyzing(false);
    }
  };

  const handleMessagePress = (message) => {
    navigation.navigate('MessageDetail', { message });
  };

  const handleFavoriteToggle = async (messageId) => {
    try {
      await toggleFavorite(messageId);
      loadMessages();
    } catch (error) {
      Alert.alert('Error', 'Failed to update favorite');
    }
  };

  const handleDeleteMessage = async (messageId) => {
    Alert.alert(
      'Delete Message',
      'Are you sure you want to delete this message?',
      [
        { text: 'Cancel', onPress: () => {} },
        {
          text: 'Delete',
          onPress: async () => {
            try {
              await deleteMessage(messageId);
              loadMessages();
              loadStatistics();
            } catch (error) {
              Alert.alert('Error', 'Failed to delete message');
            }
          },
          style: 'destructive',
        },
      ]
    );
  };

  const handleReportMessage = () => {
    if (resultModal.messageId) {
      const message = messages.find((m) => m.id === resultModal.messageId);
      if (message) {
        setResultModal({ visible: false, result: null, messageId: null });
        navigation.navigate('Report', { message });
      }
    }
  };

  const handleClearSearch = () => {
    setSearchText('');
  };

  const handleClearAllMessages = () => {
    Alert.alert(
      'Clear All Messages',
      'Are you sure you want to delete all messages? This cannot be undone.',
      [
        { text: 'Cancel', onPress: () => {} },
        {
          text: 'Clear All',
          onPress: async () => {
            try {
              const messagesToDelete = filteredMessages;
              for (const msg of messagesToDelete) {
                await deleteMessage(msg.id);
              }
              loadMessages();
              loadStatistics();
              Alert.alert('Success', 'Messages cleared');
            } catch (error) {
              Alert.alert('Error', 'Failed to clear messages');
            }
          },
          style: 'destructive',
        },
      ]
    );
  };

  const suspiciousCount = stats.suspiciousCount;
  const hasMessages = messages.length > 0;

  return (
    <SafeAreaView style={homeStyles.container} edges={['bottom']}>
      {/* White grid background */}
      <GridBackgroundLight />
      <ScrollView
        contentContainerStyle={homeStyles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={homeStyles.header}>
           <Text style={homeStyles.headerTitle}>
           Detext <Text style={homeStyles.headerSubtitleInline}>v1.1</Text>
           </Text>
        </View>

        {/* Statistics Cards */}
        <View style={homeStyles.statsContainer}>
          <StatBox
            number={stats.totalMessages}
            label="Messages Scanned"
            type="primary"
          />
          <StatBox
            number={suspiciousCount}
            label="Suspicious Messages"
            type="secondary"
          />
        </View>

        {/* Analysis Section */}
        <View style={homeStyles.analysisSection}>
          <View style={homeStyles.inputContainer}>
            <Text style={homeStyles.label}>
              🔍︎ Enter message to analyze
            </Text>
            <TextInput
              style={homeStyles.input}
              placeholder="Paste or type a message here..."
              placeholderTextColor={colors.mediumGray}
              value={inputText}
              onChangeText={setInputText}
              multiline
              editable={!analyzing}
            />
          </View>

          <TouchableOpacity
            style={[
              homeStyles.analyzeButton,
              analyzing && { opacity: 0.6 },
            ]}
            onPress={handleAnalyzeMessage}
            disabled={analyzing}
          >
            {analyzing ? (
              <ActivityIndicator color={colors.black} />
            ) : (
              <Text style={homeStyles.analyzeButtonText}>
                Analyze Message
              </Text>
            )}
          </TouchableOpacity>
        </View>

        {/* Search & Filter Section - TEMPORARILY COMMENTED OUT */}
        {/* {hasMessages && (
          <View style={homeStyles.searchFilterSection}>
            <View style={homeStyles.searchContainer}>
              <TextInput
                style={homeStyles.searchInput}
                placeholder="Search messages..."
                placeholderTextColor={colors.mediumGray}
                value={searchText}
                onChangeText={setSearchText}
              />
              {searchText.length > 0 && (
                <TouchableOpacity
                  onPress={handleClearSearch}
                  style={homeStyles.clearButton}
                >
                  <Text>✕</Text>
                </TouchableOpacity>
              )}
            </View>

            <View style={homeStyles.filterButtonsContainer}>
              {['ALL', 'SAFE', 'SUSPICIOUS'].map((type) => (
                <TouchableOpacity
                  key={type}
                  style={[
                    homeStyles.filterButton,
                    filterType === type && homeStyles.filterButtonActive,
                  ]}
                  onPress={() => setFilterType(type)}
                >
                  <Text
                    style={[
                      homeStyles.filterButtonText,
                      filterType === type &&
                        homeStyles.filterButtonTextActive,
                    ]}
                  >
                    {type}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )} */}

        {/* Messages List */}
<View style={homeStyles.messagesSection}>
  {loading ? (
    <View style={homeStyles.centerContainer}>
      <ActivityIndicator size="large" color={colors.primary} />
    </View>
  ) : filteredMessages.length === 0 ? (
    <View style={homeStyles.emptyStateContainer}>
      <Text style={homeStyles.emptyStateIcon}>📭</Text>
      <Text style={homeStyles.emptyStateTitle}>No messages yet</Text>
      <Text style={homeStyles.emptyStateText}>
        {searchText
          ? 'No messages match your search'
          : 'Analyze a message to get started'}
      </Text>
    </View>
  ) : (
    <>
      {/* Wrapper gives us a relative parent for the dropdown */}
      <View style={homeStyles.messagesHeaderWrapper}>
        <View style={homeStyles.messagesHeader}>
          <Text style={homeStyles.messagesTitle}>Live Messages</Text>

          {filteredMessages.length > 0 && (
            <View style={homeStyles.sortContainer}>
              <Text style={homeStyles.sortLabel}>Sort by:</Text>

              <TouchableOpacity
                style={homeStyles.sortButton}
                onPress={() => setShowFilterMenu((prev) => !prev)}
              >
                <Text style={homeStyles.sortValue}>
                  {filterType === 'ALL'
                    ? 'Latest'
                    : filterType === 'SAFE'
                    ? 'Safe'
                    : 'Suspicious'}
                </Text>
                <Text style={homeStyles.sortChevron}>▾</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {showFilterMenu && filteredMessages.length > 0 && (
          <View style={homeStyles.sortDropdown}>
            {[
              { label: 'Latest', value: 'ALL' },
              { label: 'Safe', value: 'SAFE' },
              { label: 'Suspicious', value: 'SUSPICIOUS' },
            ].map((option) => (
              <TouchableOpacity
                key={option.value}
                style={homeStyles.sortOption}
                onPress={() => {
                  setFilterType(option.value);
                  setShowFilterMenu(false);
                }}
              >
                <Text
                  style={[
                    homeStyles.sortOptionText,
                    filterType === option.value &&
                      homeStyles.sortOptionTextActive,
                  ]}
                >
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>

      <FlatList
        data={filteredMessages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MessageCard
            message={item}
            onPress={() => handleMessagePress(item)}
            onFavorite={() => handleFavoriteToggle(item.id)}
            onDelete={() => handleDeleteMessage(item.id)}
          />
        )}
        scrollEnabled={false}
        nestedScrollEnabled={false}
      />
    </>
  )}
</View>
      </ScrollView>

      {/* Result Modal */}
      <ResultModal
        visible={resultModal.visible}
        result={resultModal.result}
        onClose={() =>
          setResultModal({ visible: false, result: null, messageId: null })
        }
        onViewMessage={handleReportMessage}
        onDelete={() => {
          if (resultModal.messageId) {
            handleDeleteMessage(resultModal.messageId);
            setResultModal({ visible: false, result: null, messageId: null });
          }
        }}
        onIgnore={() =>
          setResultModal({ visible: false, result: null, messageId: null })
        }
      />
    </SafeAreaView>
  );
}

export default HomeScreen;