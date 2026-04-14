import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Linking,
  TouchableOpacity,
} from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import Card from '../components/Card';
import { Contact } from '../types';
import { useTheme } from '../context/ThemeContext';
import { RootStackParamList } from '../navigation/RootNavigator';

type ContactDetailsRouteProp = RouteProp<RootStackParamList, 'ContactDetails'>;

const ContactDetailsScreen: React.FC = () => {
  const route = useRoute<ContactDetailsRouteProp>();
  const { contact } = route.params;
  const { theme } = useTheme();

  const handleCall = (phone: string) => {
    Linking.openURL(`tel:${phone}`);
  };

  const handleEmail = (email: string) => {
    Linking.openURL(`mailto:${email}`);
  };

  const infoSections = [
    { icon: 'call', label: 'Phone', value: contact.phone, onPress: () => handleCall(contact.phone) },
    { icon: 'mail', label: 'Email', value: contact.email, onPress: () => handleEmail(contact.email) },
    { icon: 'business', label: 'Office', value: contact.office },
    { icon: 'people', label: 'Department', value: contact.department },
  ];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.header, { backgroundColor: theme.colors.primary }]}>
        <View style={styles.iconCircle}>
          <Ionicons name={contact.icon as any} size={60} color={theme.colors.primary} />
        </View>
        <Text style={styles.headerName}>{contact.name}</Text>
        <Text style={styles.headerRole}>{contact.role}</Text>
      </View>

      <Card style={styles.detailsCard}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Contact Information
        </Text>
        {infoSections.map((section, index) => (
          <TouchableOpacity
            key={index}
            style={styles.infoRow}
            onPress={section.onPress}
            disabled={!section.onPress}
            activeOpacity={0.7}
          >
            <Ionicons name={section.icon as any} size={24} color={theme.colors.primary} />
            <View style={styles.infoTextContainer}>
              <Text style={[styles.infoLabel, { color: theme.colors.textSecondary }]}>
                {section.label}
              </Text>
              <Text style={[styles.infoValue, { color: theme.colors.text }]}>
                {section.value}
              </Text>
            </View>
            {section.onPress && (
              <Ionicons name="open-outline" size={20} color={theme.colors.primary} />
            )}
          </TouchableOpacity>
        ))}
      </Card>

      <Card>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Quick Actions
        </Text>
        <View style={styles.actionsContainer}>
          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: theme.colors.primary + '20' }]}
            onPress={() => handleCall(contact.phone)}
          >
            <Ionicons name="call" size={24} color={theme.colors.primary} />
            <Text style={[styles.actionText, { color: theme.colors.primary }]}>Call</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: theme.colors.primary + '20' }]}
            onPress={() => handleEmail(contact.email)}
          >
            <Ionicons name="mail" size={24} color={theme.colors.primary} />
            <Text style={[styles.actionText, { color: theme.colors.primary }]}>Email</Text>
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
  header: {
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  iconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  headerRole: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  detailsCard: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  infoTextContainer: {
    flex: 1,
    marginLeft: 16,
  },
  infoLabel: {
    fontSize: 12,
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '500',
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 8,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    marginHorizontal: 8,
    borderRadius: 12,
    gap: 8,
  },
  actionText: {
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ContactDetailsScreen;