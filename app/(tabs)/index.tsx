import React from 'react';
import { StyleSheet, ScrollView, Alert, TouchableOpacity, View, Image, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ThemedText } from '@/components/themed-text';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface Skill {
  id: string;
  name: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
}

interface Project {
  id: string;
  title: string;
  description: string;
  tech: string;
}

const SKILLS: Skill[] = [
  { id: '1', name: 'Java',        icon: 'language-java' },
  { id: '2', name: 'Python',      icon: 'language-python' },
  { id: '3', name: 'PHP',         icon: 'language-php' },
  { id: '4', name: 'Laravel',     icon: 'laravel' },
  { id: '5', name: 'HTML & CSS',  icon: 'language-html5' },
  { id: '6', name: 'JavaScript',  icon: 'language-javascript' },
];

const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Barangay E-Services System',
    description: 'A Python-based management system following OOP principles to streamline local government services.',
    tech: 'Python • OOP • GUI',
  },
  {
    id: '2',
    title: 'Fisherman Management Dashboard',
    description: 'An interactive web dashboard featuring dynamic charts, maps, and real-time data visualization.',
    tech: 'PHP • Web',
  },
  {
    id: '3',
    title: 'Bakery Management System',
    description: 'A collaborative school project built with Laravel Blade templating for a comprehensive web system.',
    tech: 'Blade • Laravel • PHP',
  },
  {
    id: '4',
    title: 'YouTube Clone',
    description: 'A YouTube interface clone created with vanilla HTML and CSS to demonstrate frontend design skills.',
    tech: 'HTML • CSS',
  },
  {
    id: '5',
    title: 'Web System Tech',
    description: 'School activities and technical projects deployed with GitHub Pages.',
    tech: 'HTML • Web',
  },
  {
    id: '6',
    title: 'Feed System',
    description: 'A PHP-based system for managing and organizing data feeds.',
    tech: 'PHP',
  },
  {
    id: '7',
    title: 'IT Project Management Tool',
    description: 'An IT project management tool for tracking and coordinating development tasks.',
    tech: 'PHP',
  }
];

export default function HomeScreen() {
  const handleContactPress = () => {
    Alert.alert(
      'Get in Touch',
      'Feel free to reach out for collaborations or just a friendly chat!',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Send Email', onPress: () => Alert.alert('Email', 'neilcarlo.delmo@thebatelecian.edu.ph') },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

        <View style={styles.header}>
          <View style={styles.profileWrapper}>
            <View style={styles.profileGlow} />
            <Image
              source={require('@/assets/images/profile.png')}
              style={styles.profileImage}
            />
          </View>
          <ThemedText type="title" style={styles.name}>Neil Carlo M. Delmo</ThemedText>
          <View style={styles.taglineRow}>
            <View style={styles.taglineDot} />
            <ThemedText type="default" style={styles.tagline}>No bugs, no glory.</ThemedText>
            <View style={styles.taglineDot} />
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionTitleRow}>
            <Text style={styles.sectionBracket}>[</Text>
            <ThemedText type="subtitle" style={styles.sectionTitle}>About Me</ThemedText>
          </View>
          <ThemedText type="default" style={styles.bodyText}>
            I'm an IT student passionate about software development and building practical applications. 
            My experience spans across desktop and web development, leveraging technologies like Python, 
            PHP, Laravel, and core web technologies. I enjoy solving problems through code and am constantly 
            learning and refining my skills with every new project I build.
          </ThemedText>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionTitleRow}>
            <Text style={styles.sectionBracket}>[</Text>
            <ThemedText type="subtitle" style={styles.sectionTitle}>Skills</ThemedText>
          </View>
          <View style={styles.skillsContainer}>
            {SKILLS.map((skill) => (
              <View key={skill.id} style={styles.skillChip}>
                <MaterialCommunityIcons name={skill.icon} size={15} color="#6C63FF" />
                <ThemedText type="defaultSemiBold" style={styles.skillText}>{skill.name}</ThemedText>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionTitleRow}>
            <Text style={styles.sectionBracket}>[</Text>
            <ThemedText type="subtitle" style={styles.sectionTitle}>Projects</ThemedText>
          </View>
          {PROJECTS.map((project) => (
            <View key={project.id} style={styles.projectCard}>
              <ThemedText type="defaultSemiBold" style={styles.projectTitle}>{project.title}</ThemedText>
              <ThemedText type="default" style={styles.projectDesc}>{project.description}</ThemedText>
              <ThemedText type="defaultSemiBold" style={styles.projectTech}>{project.tech}</ThemedText>
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.contactButton} onPress={handleContactPress} activeOpacity={0.8}>
          <MaterialCommunityIcons name="email-outline" size={18} color="#fff" style={{ marginRight: 8 }} />
          <Text style={styles.contactButtonText}>Contact Me</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  profileWrapper: {
    position: 'relative',
    marginBottom: 14,
  },
  profileGlow: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#6C63FF',
    opacity: 0.12,
    top: -5,
    left: -5,
  },
  profileImage: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 2,
    borderColor: '#6C63FF',
  },
  name: {
    textAlign: 'center',
    marginBottom: 8,
    letterSpacing: 0.3,
  },
  taglineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  taglineDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#6C63FF',
    opacity: 0.5,
  },
  tagline: {
    textAlign: 'center',
    opacity: 0.6,
    fontStyle: 'italic',
    fontSize: 13,
  },
  section: {
    marginBottom: 28,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionBracket: {
    fontSize: 22,
    fontWeight: '600',
    color: '#6C63FF',
    marginRight: 6,
    opacity: 0.9,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  bodyText: {
    fontSize: 15,
    lineHeight: 25,
    opacity: 0.85,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  skillChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(108, 99, 255, 0.08)',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(108, 99, 255, 0.25)',
  },
  skillText: {
    fontSize: 13,
    color: '#6C63FF',
  },
  projectCard: {
    padding: 16,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(150, 150, 150, 0.15)',
    borderLeftWidth: 3,
    borderLeftColor: '#6C63FF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },
  projectTitle: {
    fontSize: 15,
    marginBottom: 5,
    letterSpacing: 0.1,
  },
  projectDesc: {
    fontSize: 13,
    lineHeight: 19,
    opacity: 0.75,
    marginBottom: 10,
  },
  projectTech: {
    fontSize: 11,
    color: '#6C63FF',
    opacity: 0.75,
    letterSpacing: 0.3,
  },
  contactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#6C63FF',
    paddingVertical: 15,
    borderRadius: 10,
    marginTop: 6,
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  contactButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    letterSpacing: 0.5,
    fontWeight: '600',
  },
});