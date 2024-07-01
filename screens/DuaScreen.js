import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, SafeAreaView, Image } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';

const DuaScreen = () => {
  const navigation = useNavigation();

  const navigateTo = (screen) => {
    navigation.navigate(screen);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header with Back Icon */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-left" size={25} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Dua Screen</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Banner Image */}
        <View style={styles.imageContainer}>
          <Image source={require('./assets/dua.png')} style={styles.bannerImage} />
        </View>
        {/* Section Containers */}
        <TouchableOpacity style={styles.box} onPress={() => navigateTo('IstaghasaScreen')}>
          <View style={styles.numberContainer}>
            <Text style={styles.number}>1</Text>
          </View>
          <View style={styles.separator} />
          <View style={styles.textContainer}>
            <Text style={styles.boxTitle}>Istaghasa</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.box} onPress={() => navigateTo('DailyAzkar')}>
          <View style={styles.numberContainer}>
            <Text style={styles.number}>2</Text>
          </View>
          <View style={styles.separator} />
          <View style={styles.textContainer}>
            <Text style={styles.boxTitle}>Daily Azkar</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.box} onPress={() => navigateTo('Duas')}>
          <View style={styles.numberContainer}>
            <Text style={styles.number}>3</Text>
          </View>
          <View style={styles.separator} />
          <View style={styles.textContainer}>
            <Text style={styles.boxTitle}>Duas</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.box} onPress={() => navigateTo('ThanknessDua')}>
          <View style={styles.numberContainer}>
            <Text style={styles.number}>4</Text>
          </View>
          <View style={styles.separator} />
          <View style={styles.textContainer}>
            <Text style={styles.boxTitle}>Thankness Dua</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.box} onPress={() => navigateTo('AstagfharScreen')}>
          <View style={styles.numberContainer}>
            <Text style={styles.number}>5</Text>
          </View>
          <View style={styles.separator} />
          <View style={styles.textContainer}>
            <Text style={styles.boxTitle}>Astaghfar</Text>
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
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#061f69', // Light blue background
  },
  header: {
    height: 50,
    backgroundColor: '#035891', 
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: 12,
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
    backgroundColor: '#eaf2f8',
  },
  imageContainer: {
    width: '100%',
    height: 230,
    overflow: 'hidden',
    borderRadius: 10,
    marginBottom: 20,
  },
  bannerImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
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
    width: '100%', // Ensures the box takes full width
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
    backgroundColor: '#333333',
  },
  iconText: {
    color: '#fff',
    fontSize: 12,
    textAlign: 'center',
  },
});

export default DuaScreen;
