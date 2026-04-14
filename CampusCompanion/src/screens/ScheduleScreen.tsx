import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Card from '../components/Card';
import { scheduleData } from '../data/mockData';
import { Course } from '../types';
import { useTheme } from '../context/ThemeContext';

const ScheduleScreen: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState(scheduleData[0].day);
  const { theme } = useTheme();

  const selectedDayData = scheduleData.find(day => day.day === selectedDay);

  const renderCourseCard = (course: Course) => (
    <Card key={course.id} style={styles.courseCard}>
      <View style={styles.courseHeader}>
        <View>
          <Text style={[styles.courseCode, { color: theme.colors.primary }]}>
            {course.code}
          </Text>
          <Text style={[styles.courseName, { color: theme.colors.text }]}>
            {course.name}
          </Text>
        </View>
        <View style={[styles.timeBadge, { backgroundColor: theme.colors.primary + '20' }]}>
          <Ionicons name="time" size={14} color={theme.colors.primary} />
          <Text style={[styles.timeText, { color: theme.colors.primary }]}>
            {course.time}
          </Text>
        </View>
      </View>
      
      <View style={styles.courseDetails}>
        <View style={styles.detailRow}>
          <Ionicons name="location" size={16} color={theme.colors.textSecondary} />
          <Text style={[styles.detailText, { color: theme.colors.textSecondary }]}>
            {course.venue}
          </Text>
        </View>
        <View style={styles.detailRow}>
          <Ionicons name="person" size={16} color={theme.colors.textSecondary} />
          <Text style={[styles.detailText, { color: theme.colors.textSecondary }]}>
            {course.instructor}
          </Text>
        </View>
      </View>
    </Card>
  );

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.daySelector}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {scheduleData.map((day) => (
            <TouchableOpacity
              key={day.day}
              style={[
                styles.dayTab,
                selectedDay === day.day && {
                  backgroundColor: theme.colors.primary,
                },
              ]}
              onPress={() => setSelectedDay(day.day)}
            >
              <Text
                style={[
                  styles.dayText,
                  { color: selectedDay === day.day ? '#FFFFFF' : theme.colors.text },
                ]}
              >
                {day.day}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.content}>
        <Text style={[styles.scheduleTitle, { color: theme.colors.text }]}>
          {selectedDay}'s Schedule
        </Text>
        {selectedDayData && selectedDayData.courses.length > 0 ? (
          selectedDayData.courses.map(renderCourseCard)
        ) : (
          <Card>
            <Text style={[styles.noClasses, { color: theme.colors.textSecondary }]}>
              No classes scheduled for {selectedDay}
            </Text>
          </Card>
        )}
      </View>

      <Card style={styles.summaryCard}>
        <Text style={[styles.summaryTitle, { color: theme.colors.text }]}>
          Weekly Summary
        </Text>
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={[styles.statNumber, { color: theme.colors.primary }]}>
              {scheduleData.reduce((total, day) => total + day.courses.length, 0)}
            </Text>
            <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
              Total Classes
            </Text>
          </View>
          <View style={styles.statItem}>
            <Text style={[styles.statNumber, { color: theme.colors.primary }]}>
              {scheduleData.length}
            </Text>
            <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
              Days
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
  daySelector: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  dayTab: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    marginHorizontal: 4,
    borderRadius: 20,
  },
  dayText: {
    fontSize: 14,
    fontWeight: '600',
  },
  content: {
    padding: 16,
  },
  scheduleTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  courseCard: {
    marginBottom: 12,
  },
  courseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  courseCode: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  courseName: {
    fontSize: 16,
    fontWeight: '500',
  },
  timeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  timeText: {
    fontSize: 12,
    fontWeight: '500',
  },
  courseDetails: {
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    paddingTop: 12,
    gap: 8,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailText: {
    fontSize: 14,
  },
  noClasses: {
    textAlign: 'center',
    padding: 20,
    fontSize: 16,
  },
  summaryCard: {
    marginTop: 8,
    marginBottom: 24,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
  },
});

export default ScheduleScreen;