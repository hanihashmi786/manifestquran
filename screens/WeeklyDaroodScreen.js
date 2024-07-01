import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/FontAwesome';

const WeeklyDaroodScreen = () => {
  const navigation = useNavigation();

  const navigateToScreen = (screenName) => {
    navigation.navigate(screenName);
  };

  return (
    <View style={styles.container}>
      {/* Header with Back Button */}
      <View style={styles.header}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={25} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Weekly Darood Sharif</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map((day, index) => (
          <TouchableOpacity
            key={index}
            style={styles.box}
            onPress={() => navigateToScreen(`${day}Screen`)}
          >
            <View style={styles.numberContainer}>
              <Text style={styles.number}>{index + 1}</Text>
            </View>
            <View style={styles.separator} />
            <View style={styles.textContainer}>
              <Text style={styles.boxTitle}>{`${day} - Darood Sharif`}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eaf2f8', // Match the background color with other screens
  },
  header: {
    height: 60,
    backgroundColor: '#035891', // Match the header background color
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    left: 15,
  },
  backButtonText: {
    fontSize: 18,
    color: '#fff',
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold',
  },
  content: {
    padding: 20,
    flexGrow: 1,
  },
  box: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 10, // Rounded edges for consistency
    padding: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    width: '100%',
  },
  numberContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 40,
    marginRight: 10,
  },
  number: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007acc', // Blue color for the number
  },
  separator: {
    width: 1,
    backgroundColor: '#ddd',
    marginRight: 10,
  },
  textContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  boxTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007acc', // Blue color for the title
  },
});

export default WeeklyDaroodScreen;
