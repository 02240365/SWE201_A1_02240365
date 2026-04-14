import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import Card from '../components/Card';
import ThemeToggle from '../components/ThemeToggle';
import { useTheme } from '../context/ThemeContext';
import { RootTabParamList } from '../navigation/BottomTabNavigator';

type HomeScreenNavigationProp = BottomTabNavigationProp<RootTabParamList, 'Home'>;

const { width } = Dimensions.get('window');

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const { theme } = useTheme();
  const [logoError, setLogoError] = useState(false);

  const navigationCards = [
    {
      title: 'Contacts',
      icon: 'call',
      color: '#4A90E2',
      screen: 'Contacts',
      description: 'Important contacts',
    },
    {
      title: 'Schedule',
      icon: 'calendar',
      color: '#34C759',
      screen: 'Schedule',
      description: 'Weekly timetable',
    },
    {
      title: 'Notices',
      icon: 'megaphone',
      color: '#FF9500',
      screen: 'Notices',
      description: 'Latest announcements',
    },
  ];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <View>
          <Text style={[styles.greeting, { color: theme.colors.text }]}>
            Welcome to
          </Text>
          <Text style={[styles.appTitle, { color: theme.colors.primary }]}>
            Campus Companion
          </Text>
        </View>
        <ThemeToggle />
      </View>

      <View style={styles.logoContainer}>
        {!logoError ? (
          <Image
            source={require('../../assets/images/logo.png')}
            style={styles.logo}
            resizeMode="contain"
            onError={() => setLogoError(true)}
          />
        ) : (
          <View style={[styles.logoPlaceholder, { backgroundColor: theme.colors.primary }]}>
            <Ionicons name="school" size={50} color="#FFFFFF" />
          </View>
        )}
        <Text style={[styles.collegeName, { color: theme.colors.text }]}>
          College of Science and Technology
        </Text>
        <Text style={[styles.tagline, { color: theme.colors.textSecondary }]}>
          Royal University of Bhutan
        </Text>
      </View>

      <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
        Quick Access
      </Text>
      <View style={styles.cardsContainer}>
        {navigationCards.map((card) => (
          <TouchableOpacity
            key={card.title}
            style={[styles.navCard, { backgroundColor: theme.colors.card }]}
            onPress={() => navigation.navigate(card.screen as any)}
          >
            <View style={[styles.iconCircle, { backgroundColor: card.color + '20' }]}>
              <Ionicons name={card.icon as any} size={28} color={card.color} />
            </View>
            <Text style={[styles.cardTitle, { color: theme.colors.text }]}>
              {card.title}
            </Text>
            <Text style={[styles.cardDesc, { color: theme.colors.textSecondary }]}>
              {card.description}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Card>
        <View style={styles.infoContent}>
          <Ionicons name="information-circle" size={24} color={theme.colors.primary} />
          <View style={styles.infoTextContainer}>
            <Text style={[styles.infoTitle, { color: theme.colors.text }]}>
              Campus Information
            </Text>
            <Text style={[styles.infoText, { color: theme.colors.textSecondary }]}>
              Rinchending, Phuentsholing • Established 2001
            </Text>
          </View>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 24,
    paddingTop: 48,
  },
  greeting: {
    fontSize: 14,
  },
  appTitle: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  logoContainer: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  logo: {
    width: 200,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
  },
  logoPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  collegeName: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
  tagline: {
    fontSize: 14,
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 16,
  },
  cardsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 8,
    gap: 16,
  },
  navCard: {
    width: (width - 48) / 3,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  iconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  cardDesc: {
    fontSize: 10,
    textAlign: 'center',
  },
  infoContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoTextContainer: {
    marginLeft: 12,
    flex: 1,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  infoText: {
    fontSize: 14,
  },
});

export default HomeScreen;