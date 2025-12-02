// Import necessary React and React Native components
import React from 'react';
import { StyleSheet, Text, View, Image, ScrollView, Linking } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
// Import FontAwesome icons from Expo vector icons library
import { FontAwesome5 } from '@expo/vector-icons';

// Define the structure for each pillar item
type PillarItem = {
  id: string;
  icon: string;
  color: string;
  title: string;
  description: string;
}

export default function Index() {
  // Data array containing all 6 pillars with their respective icons and descriptions
  const pillars: PillarItem[] = [
    {
      id: '1',
      icon: 'graduation-cap',
      color: '#FF8200',
      title: 'Academic Development',
      description: 'Supporting students with resources and workshops to excel academically'
    },
    {
      id: '2',
      icon: 'users',
      color: '#86DC3D',
      title: 'Career Development',
      description: 'Building community and actively through events that strengthen chapter culture'
    },
    {
      id: '3',
      icon: 'hands-helping',
      color: '#041E42',
      title: 'Community Outreach',
      description: 'Giving back to El Paso through volunteering and STEM education initiatives'
    },
    {
      id: '4',
      icon: 'chart-line',
      color: '#FF8200',
      title: 'Leadership Development',
      description: 'Providing opportunities for members to grow as leaders, capable leaders'
    },
    {
      id: '5',
      icon: 'briefcase',
      color: '#86DC3D',
      title: 'Professional Development',
      description: 'Connecting students to industry professionals and career resources'
    },
    {
      id: '6',
      icon: 'laptop-code',
      color: '#041E42',
      title: 'Technical Development',
      description: 'Cultivating technical skills through workshops, coding sessions and innovation labs'
    }
  ];

  return (
    // SafeAreaView ensures content doesn't overlap with device notches/status bars
    <SafeAreaView style={styles.container}>
      {/* ScrollView allows the content to be scrollable */}
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* HEADER SECTION - Logo and Organization Name */}
        <View style={styles.headerSection}>
          <Image
            source={require('../../shpemaes-logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.university}>THE UNIVERSITY OF TEXAS AT EL PASO</Text>
        </View>

        {/* MISSION SECTION */}
        <View style={styles.textSection}>
          <View style={styles.sectionHeader}>
            <FontAwesome5 name="bullseye" size={20} color="#002649" solid />
            <Text style={styles.sectionTitle}>Our Mission</Text>
          </View>
          <Text style={styles.bodyText}>
            Engage UTEP and El Paso students through academic, leadership, professional, and
            service opportunities in support of their growth as STEM professionals.
          </Text>
        </View>

        {/* VISION SECTION */}
        <View style={styles.textSection}>
          <View style={styles.sectionHeader}>
            <FontAwesome5 name="eye" size={20} color="#86DC3D" solid />
            <Text style={styles.sectionTitle}>Our Vision</Text>
          </View>
          <Text style={styles.bodyText}>
            To be the model organization that develops socially responsible STEM professionals who
            make a lasting impact and serve as role models within their communities.
          </Text>
        </View>

        {/* 6 PILLARS SECTION HEADER */}
        <View style={styles.pillarsHeaderContainer}>
          <Text style={styles.pillarsHeader}>Our 6 Pillars</Text>
        </View>

        {/* Map through each pillar and render individual cards */}
        {pillars.map((pillar) => (
          <View key={pillar.id} style={styles.pillarSection}>
            <View style={styles.pillarCard}>
              {/* Icon container with dynamic background color */}
              <View style={[styles.iconContainer, { backgroundColor: pillar.color + '20' }]}>
                <FontAwesome5
                  name={pillar.icon}
                  size={32}
                  color={pillar.color}
                  solid
                />
              </View>
              {/* Pillar title and description */}
              <View style={styles.pillarContent}>
                <Text style={styles.pillarTitle}>{pillar.title}</Text>
                <Text style={styles.pillarDescription}>{pillar.description}</Text>
              </View>
            </View>
          </View>
        ))}

        {/* FOOTER SECTION - Organization tagline */}
        <View style={styles.footer}>
          <Text style={styles.footerTitle}>SHPE/MAES</Text>
          <Text style={styles.footerSubtitle}>
            Leading Hispanics in STEM at The University of Texas at El Paso
          </Text>

          {/* SOCIAL MEDIA ICONS - Static (non-functional) */}
          <View style={styles.socialContainer}>
            <FontAwesome5 name="instagram" size={24} color="#666" brands />
            <FontAwesome5 name="linkedin" size={24} color="#666" brands style={styles.socialIcon} />
            <FontAwesome5 name="whatsapp" size={24} color="#666" brands style={styles.socialIcon} />
          </View>
        </View>

        {/* BOTTOM TAB BAR SPACER */}
        <View style={styles.bottomSpacer} />

      </ScrollView>
    </SafeAreaView>
  );
}

// Stylesheet defining all visual styles for the component
const styles = StyleSheet.create({
  // Main container with gradient-like background
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA'
  },

  // Header section containing logo and org name
  headerSection: {
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 20,
    backgroundColor: 'linear-gradient(135deg, #E8F4F8 0%, #F0F8E8 100%)',
  },

  // Logo image styling
  logo: {
    width: 200,
    height: 100,
    marginBottom: 15,
  },

  // Organization name text
  orgName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#002649',
    marginBottom: 5,
  },

  // University name text
  university: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#666',
    letterSpacing: 1,
  },

  // Generic section container
  section: {
    backgroundColor: 'white',
    marginHorizontal: 15,
    marginTop: 15,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  // Text section without container (for Mission/Vision)
  textSection: {
    backgroundColor: '#F8F9FA',
    marginHorizontal: 15,
    marginTop: 15,
    padding: 20,
    borderRadius: 15,
  },

  // Section header with icon and title
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  // Section title text
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#002649',
    marginLeft: 10,
  },

  // Body text for mission/vision
  bodyText: {
    fontSize: 14,
    lineHeight: 22,
    color: '#444',
  },

  // "Our 6 Pillars" header container
  pillarsHeaderContainer: {
    paddingHorizontal: 15,
    paddingTop: 20,
    paddingBottom: 5,
  },

  // "Our 6 Pillars" header
  pillarsHeader: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#002649',
    textAlign: 'center',
  },

  // Individual pillar section (white card container)
  pillarSection: {
    backgroundColor: 'white',
    marginHorizontal: 15,
    marginTop: 15,
    padding: 15,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  // Individual pillar card content
  pillarCard: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  // Icon container with colored background
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },

  // Pillar text content container
  pillarContent: {
    flex: 1,
  },

  // Pillar title
  pillarTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#002649',
    marginBottom: 4,
  },

  // Pillar description
  pillarDescription: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
  },

  // Footer section
  footer: {
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 20,
  },

  // Footer title
  footerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#002649',
    marginBottom: 5,
  },

  // Footer subtitle
  footerSubtitle: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },

  // Social media icons container
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Spacing between social icons
  socialIcon: {
    marginLeft: 20,
  },

  // Bottom spacer for tab bar
  bottomSpacer: {
    height: 20,
  },
});
