import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, SafeAreaView, Image } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';

const FiveSurah = () => {
  const navigation = useNavigation();

  const navigateTo = (screen) => {
    navigation.navigate(screen);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header with Back Button */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-left" size={25} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>5 Surahs</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Banner Image */}
        <View style={styles.imageContainer}>
          <Image source={require('./assets/surah_banner.jpg')} style={styles.bannerImage} />
        </View>

        {/* Box Containers with Numbers */}
        {[
          { title: 'Surah Yasin', screen: 'SurahYasinScreen', number: 1 },
          { title: 'Surah al-Rahman', screen: 'SurahAlRahmanScreen', number: 2 },
          { title: 'Surah al-Kahf', screen: 'SurahAlKahfScreen', number: 3 },
          { title: 'Surah al-Muzzammil', screen: 'SurahAlMuzzammilScreen', number: 4 },
          { title: 'Surah al-Mulk', screen: 'SurahAlMulkScreen', number: 5 },
        ].map(({ title, screen, number }) => (
          <TouchableOpacity 
            key={number} 
            style={styles.box} 
            onPress={() => navigateTo(screen)}
          >
            <View style={styles.numberContainer}>
              <Text style={styles.number}>{number}</Text>
            </View>
            <View style={styles.separator} />
            <View style={styles.textContainer}>
              <Text style={styles.boxTitle}>{title}</Text>
            </View>
          </TouchableOpacity>
        ))}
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
    height: 200,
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
    backgroundColor: '#fff',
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
    color: '#007acc', // Color for the number
  },
  separator: {
    width: 1,
    backgroundColor: '#ddd',
    marginRight: 10,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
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

export default FiveSurah;
