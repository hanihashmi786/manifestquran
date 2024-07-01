import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/FontAwesome';

const DaroodScreen = () => {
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
        <Text style={styles.headerTitle}>Darood Sharif (ﷺ)</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Banner Image */}
        <View style={styles.imageContainer}>
          <Image source={require('./assets/medina.jpg')} style={styles.bannerImage} />
        </View>

        {/* Box Containers */}
        <TouchableOpacity style={styles.box} onPress={() => navigateToScreen('WeeklyDaroodScreen')}>
          <View style={styles.numberContainer}>
            <Text style={styles.number}>1</Text>
          </View>
          <View style={styles.separator} />
          <View style={styles.textContainer}>
            <Text style={styles.boxTitle}>Weekly Darood</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.box} onPress={() => navigateToScreen('DaroodETajScreen')}>
          <View style={styles.numberContainer}>
            <Text style={styles.number}>2</Text>
          </View>
          <View style={styles.separator} />
          <View style={styles.textContainer}>
            <Text style={styles.boxTitle}>Darood e Taj</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.box} onPress={() => navigateToScreen('DaroodETanjeenaScreen')}>
          <View style={styles.numberContainer}>
            <Text style={styles.number}>3</Text>
          </View>
          <View style={styles.separator} />
          <View style={styles.textContainer}>
            <Text style={styles.boxTitle}>Darood e Tanjeena</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.box} onPress={() => navigateToScreen('DaroodSharif')}>
          <View style={styles.numberContainer}>
            <Text style={styles.number}>4</Text>
          </View>
          <View style={styles.separator} />
          <View style={styles.textContainer}>
            <Text style={styles.boxTitle}>Darood Sharif & Dua</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.box} onPress={() => navigateToScreen('ProphetNames')}>
          <View style={styles.numberContainer}>
            <Text style={styles.number}>5</Text>
          </View>
          <View style={styles.separator} />
          <View style={styles.textContainer}>
            <Text style={styles.boxTitle}>Prophet (ﷺ)Names</Text>
          </View>
        </TouchableOpacity>
      </ScrollView>

      {/* Bottom Menu */}
      <View style={styles.bottomMenu}>
        <TouchableOpacity onPress={() => navigation.navigate('Quran')}>
          <Icon name="book" size={30} color="#fff" />
          <Text style={styles.iconText}>Quran</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Dua')}>
          <Icon name="hand-paper-o" size={30} color="#fff" />
          <Text style={styles.iconText}>Supplications</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Home')}>
          <Icon name="home" size={30} color="#fff" />
          <Text style={styles.iconText}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Qibla')}>
        <Image source={require('./assets/kabahicon.png')} style={{ width: 75, height: 30 }} />
          <Text style={styles.iconText}>Qibla</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Darood')}>
          <Image source={require('./assets/durood.jpg')} style={{ width: 30, height: 30 }} />
          <Text style={styles.iconText}>Darood</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eaf2f8', 
  },
  header: {
    height: 60,
    backgroundColor: '#035891', 
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  backButton: {
    position: 'absolute',
    left: 15,
  },
  headerTitle: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold',
  },
  content: {
    padding: 20,
    alignItems: 'center',
    flexGrow: 1,
  },
  imageContainer: {
    width: '100%',
    height: 250, // Fixed height for the container
    overflow: 'hidden', // Hide overflowed parts of the image
    borderRadius: 0, // Optional: Rounded corners
    marginBottom: 20, // Space below the image
  },
  bannerImage: {
    width: '100%', // Make the image width match the container
    height: '100%', // Make the image height match the container
    resizeMode: 'cover', // Ensure the image covers the container while maintaining aspect ratio
  },
  box: {
    flexDirection: 'row',
    backgroundColor: '#fff', // White background for boxes
    padding: 15,
    marginBottom: 15,
    borderRadius: 10,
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
    color: '#007acc', 
  },
  bottomMenu: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 10,
    backgroundColor: '#333',
  },
  iconText: {
    fontSize: 12,
    color: '#fff',
    textAlign: 'center',
  },
});

export default DaroodScreen;
