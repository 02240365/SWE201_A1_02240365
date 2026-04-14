import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import Card from '../components/Card';
import { noticesData } from '../data/mockData';
import { Notice } from '../types';
import { useTheme } from '../context/ThemeContext';
import { RootStackParamList } from '../navigation/RootNavigator';

type NoticeBoardScreenNavigationProp = StackNavigationProp<RootStackParamList, 'NoticeDetails'>;

const NoticeBoardScreen: React.FC = () => {
  const navigation = useNavigation<NoticeBoardScreenNavigationProp>();
  const { theme } = useTheme();

  const latestNotice = noticesData[0];
  const otherNotices = noticesData.slice(1);

  const renderNoticeItem = ({ item }: { item: Notice }) => (
    <TouchableOpacity onPress={() => navigation.navigate('NoticeDetails', { notice: item })}>
      <Card style={styles.noticeCard}>
        <View style={styles.noticeHeader}>
          <View style={styles.noticeTitleContainer}>
            <Ionicons
              name={item.isUrgent ? 'alert-circle' : 'document-text'}
              size={20}
              color={item.isUrgent ? theme.colors.error : theme.colors.primary}
            />
            <Text
              style={[
                styles.noticeTitle,
                { color: theme.colors.text },
                item.isUrgent && { color: theme.colors.error },
              ]}
              numberOfLines={1}
            >
              {item.title}
            </Text>
          </View>
          <Text style={[styles.noticeDate, { color: theme.colors.textSecondary }]}>
            {new Date(item.date).toLocaleDateString()}
          </Text>
        </View>
        <Text
          style={[styles.noticePreview, { color: theme.colors.textSecondary }]}
          numberOfLines={2}
        >
          {item.content}
        </Text>
        <View style={styles.noticeFooter}>
          <View style={styles.categoryBadge}>
            <Text style={[styles.categoryText, { color: theme.colors.primary }]}>
              {item.category}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color={theme.colors.textSecondary} />
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <FlatList
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      data={otherNotices}
      keyExtractor={(item) => item.id}
      renderItem={renderNoticeItem}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.listContent}
      ListHeaderComponent={
        <>
          <View style={styles.header}>
            <Text style={[styles.title, { color: theme.colors.text }]}>
              Announcements
            </Text>
            <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
              Stay updated with campus news
            </Text>
          </View>

          <View style={styles.latestSection}>
            <View style={styles.latestHeader}>
              <Ionicons name="flame" size={20} color={theme.colors.warning} />
              <Text style={[styles.latestLabel, { color: theme.colors.warning }]}>
                LATEST UPDATE
              </Text>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('NoticeDetails', { notice: latestNotice })}>
              <Card style={[styles.latestCard, { borderColor: theme.colors.warning }]}>
                <View style={styles.newBadge}>
                  <Text style={styles.newBadgeText}>NEW</Text>
                </View>
                <Text style={[styles.latestTitle, { color: theme.colors.text }]}>
                  {latestNotice.title}
                </Text>
                <Text style={[styles.latestContent, { color: theme.colors.textSecondary }]}>
                  {latestNotice.content}
                </Text>
                <View style={styles.latestFooter}>
                  <Text style={[styles.latestDate, { color: theme.colors.textSecondary }]}>
                    {new Date(latestNotice.date).toLocaleDateString()}
                  </Text>
                  <Text style={[styles.latestAuthor, { color: theme.colors.primary }]}>
                    {latestNotice.author}
                  </Text>
                </View>
              </Card>
            </TouchableOpacity>
          </View>

          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Previous Notices
          </Text>
        </>
      }
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 24,
    paddingBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 14,
    marginTop: 8,
  },
  latestSection: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  latestHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  latestLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  latestCard: {
    borderWidth: 2,
    padding: 20,
    position: 'relative',
  },
  newBadge: {
    position: 'absolute',
    top: -10,
    right: 20,
    backgroundColor: '#FF3B30',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },
  newBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  latestTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    paddingRight: 40,
  },
  latestContent: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  latestFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  latestDate: {
    fontSize: 12,
  },
  latestAuthor: {
    fontSize: 12,
    fontWeight: '500',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  listContent: {
    paddingBottom: 24,
  },
  noticeCard: {
    marginHorizontal: 16,
    marginBottom: 12,
  },
  noticeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  noticeTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 8,
  },
  noticeTitle: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  noticeDate: {
    fontSize: 12,
  },
  noticePreview: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  noticeFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryBadge: {
    backgroundColor: '#4A90E220',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '500',
  },
});

export default NoticeBoardScreen;