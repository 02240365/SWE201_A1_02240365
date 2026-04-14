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
import { contactsData } from '../data/mockData';
import { Contact } from '../types';
import { useTheme } from '../context/ThemeContext';
import { RootStackParamList } from '../navigation/RootNavigator';

type ContactsScreenNavigationProp = StackNavigationProp<RootStackParamList, 'ContactDetails'>;

const ContactsScreen: React.FC = () => {
  const navigation = useNavigation<ContactsScreenNavigationProp>();
  const { theme } = useTheme();

  const renderContactItem = ({ item }: { item: Contact }) => (
    <TouchableOpacity
      onPress={() => navigation.navigate('ContactDetails', { contact: item })}
    >
      <Card>
        <View style={styles.contactItem}>
          <View style={[styles.iconContainer, { backgroundColor: theme.colors.primary + '20' }]}>
            <Ionicons name={item.icon as any} size={24} color={theme.colors.primary} />
          </View>
          <View style={styles.contactInfo}>
            <Text style={[styles.contactName, { color: theme.colors.text }]}>
              {item.name}
            </Text>
            <Text style={[styles.contactRole, { color: theme.colors.textSecondary }]}>
              {item.role}
            </Text>
            <Text style={[styles.contactDept, { color: theme.colors.textSecondary }]}>
              {item.department}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={theme.colors.textSecondary} />
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <FlatList
        data={contactsData}
        keyExtractor={(item) => item.id}
        renderItem={renderContactItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={[styles.title, { color: theme.colors.text }]}>
              Important Contacts
            </Text>
            <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
              Tap any contact to view details
            </Text>
          </View>
        }
      />
    </View>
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
  listContent: {
    paddingBottom: 24,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  contactRole: {
    fontSize: 14,
    marginBottom: 2,
  },
  contactDept: {
    fontSize: 12,
  },
});

export default ContactsScreen;