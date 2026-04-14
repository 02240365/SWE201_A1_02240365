import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Share,
  TouchableOpacity,
} from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import Card from '../components/Card';
import { useTheme } from '../context/ThemeContext';
import { RootStackParamList } from '../navigation/RootNavigator';

type NoticeDetailsRouteProp = RouteProp<RootStackParamList, 'NoticeDetails'>;

const NoticeDetailsScreen: React.FC = () => {
  const route = useRoute<NoticeDetailsRouteProp>();
  const { notice } = route.params;
  const { theme } = useTheme();

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${notice.title}\n\n${notice.content}\n\nDate: ${new Date(notice.date).toLocaleDateString()}\nAuthor: ${notice.author}`,
        title: notice.title,
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      showsVerticalScrollIndicator={false}
    >
      <Card style={styles.contentCard}>
        <View style={styles.header}>
          <View style={styles.categoryContainer}>
            <View style={[styles.categoryBadge, { backgroundColor: theme.colors.primary + '20' }]}>
              <Text style={[styles.categoryText, { color: theme.colors.primary }]}>
                {notice.category}
              </Text>
            </View>
            {notice.isUrgent && (
              <View style={[styles.urgentBadge, { backgroundColor: theme.colors.error + '20' }]}>
                <Ionicons name="alert-circle" size={14} color={theme.colors.error} />
                <Text style={[styles.urgentText, { color: theme.colors.error }]}>URGENT</Text>
              </View>
            )}
          </View>
          
          <Text style={[styles.title, { color: theme.colors.text }]}>
            {notice.title}
          </Text>
          
          <View style={styles.metaInfo}>
            <View style={styles.metaItem}>
              <Ionicons name="calendar" size={16} color={theme.colors.textSecondary} />
              <Text style={[styles.metaText, { color: theme.colors.textSecondary }]}>
                {new Date(notice.date).toLocaleDateString()}
              </Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="person" size={16} color={theme.colors.textSecondary} />
              <Text style={[styles.metaText, { color: theme.colors.textSecondary }]}>
                {notice.author}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.content}>
          <Text style={[styles.contentText, { color: theme.colors.text }]}>
            {notice.content}
          </Text>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.shareButton, { backgroundColor: theme.colors.primary + '20' }]}
            onPress={handleShare}
          >
            <Ionicons name="share-social" size={20} color={theme.colors.primary} />
            <Text style={[styles.shareText, { color: theme.colors.primary }]}>
              Share Notice
            </Text>
          </TouchableOpacity>
        </View>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentCard: {
    margin: 16,
    padding: 20,
  },
  header: {
    marginBottom: 24,
  },
  categoryContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  categoryBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600',
  },
  urgentBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
  },
  urgentText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  metaInfo: {
    flexDirection: 'row',
    gap: 16,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontSize: 14,
  },
  content: {
    marginBottom: 24,
  },
  contentText: {
    fontSize: 16,
    lineHeight: 24,
  },
  actions: {
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    paddingTop: 20,
  },
  shareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    gap: 8,
  },
  shareText: {
    fontSize: 16,
    fontWeight: '600',
  },
});

export default NoticeDetailsScreen;