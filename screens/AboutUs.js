import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome'; // For back button icon
import { useNavigation } from '@react-navigation/native'; // Navigation

const AboutUsScreen = () => {
  const navigation = useNavigation(); // Navigation hook for back button

  return (
    <View style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={25} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>About Us</Text>
      </View>

      {/* Scrollable Content */}
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.contentContainer}>
          <Text style={styles.introText}>
            Welcome to our Islamic app! I am <Text style={styles.highlight}>Hani Mustafa Hashmi</Text>, 
            the developer behind this project. This app was born out of a deep sense of faith 
            and a personal connection to Islam, guided by my father, whose dedication 
            and vision inspired its creation.
          </Text>

          <Text style={styles.contentText}>
            My father, a man of great knowledge and devotion, gathered essential Islamic resources 
            and sent them to me, encouraging me to build an app that would benefit everyone. 
            His dream was simple but profound: to provide a platform where people could easily read 
            the <Text style={styles.highlight}>Holy Quran</Text> and access other valuable Islamic content 
            from anywhere in the world.
          </Text>

          <Text style={styles.contentText}>
            With this app, we aim to make it easier for Muslims to connect with their faith, 
            read the Quran, and explore Islamic teachings in a user-friendly way. 
            Whether you're looking to recite the Quran, learn more about the deen, 
            or find spiritual guidance, this app is designed to serve as a digital companion 
            on your journey of faith.
          </Text>

          <Text style={styles.closingText}>
            We hope this app becomes a source of blessing and knowledge for you, 
            just as it has been a labor of love for us. Thank you for being a part of this community.
          </Text>

          <Text style={styles.footerText}>May Allah guide us all on the right path.</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9FC', // Light background for a fresh feel
  },
  header: {
    width: '100%',
    height: 60,
    backgroundColor: '#035891', // Calming blue header for consistency
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: 1000,
  },
  backButton: {
    position: 'absolute',
    left: 15,
  },
  headerTitle: {
    fontSize: 22,
    color: '#fff',
    fontWeight: 'bold',
    letterSpacing: 0.5, // Slight letter spacing for a modern look
  },
  scrollContainer: {
    flexGrow: 1,
    padding: 16,
    marginTop: 60, // Adjusted to account for header height
  },
  contentContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 20, // Increased padding for a more spacious layout
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 3,
    marginBottom: 30, // Extra margin for better separation between sections
  },
  introText: {
    fontSize: 16,
    lineHeight: 26,
    color: '#2C3A47', // Darker color for better readability
    marginBottom: 15,
    textAlign: 'justify', // Justify text for a cleaner paragraph structure
  },
  contentText: {
    fontSize: 16,
    lineHeight: 26,
    color: '#2C3A47', // Consistent color for all text
    marginBottom: 20, // More space between paragraphs for clarity
    textAlign: 'justify',
  },
  highlight: {
    fontWeight: 'bold',
    color: '#0284C7', // Consistent with the app's color scheme for highlights
  },
  closingText: {
    fontSize: 16,
    lineHeight: 26,
    color: '#2C3A47',
    marginBottom: 20,
    textAlign: 'justify',
  },
  footerText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0284C7', // Match footer text with the app's primary color
    textAlign: 'center',
  },
});

export default AboutUsScreen;
