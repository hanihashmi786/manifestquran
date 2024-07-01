import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, SafeAreaView, Image } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';

const WednesdayAzkarScreen = () => {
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
        <Text style={styles.headerTitle}>Wednesday Azkar</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Banner Image */}
        <View style={styles.imageContainer}>
          <Image source={require('./assets/azkar.png')} style={styles.bannerImage} />
        </View>

        {/* Box Containers */}
        <TouchableOpacity style={styles.box} onPress={() => navigateTo('DailyAzkar4Screen')}>
          <View style={styles.textContainer}>
            <Text style={styles.boxTitle}>Wednesday Azkar</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.box} onPress={() => navigateTo('WednesdayScreen')}>
          <View style={styles.textContainer}>
            <Text style={styles.boxTitle}>Wednesday Darood Sharif</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.box} onPress={() => navigateTo('WednesdayAstaghfarScreen')}>
          <View style={styles.textContainer}>
            <Text style={styles.boxTitle}>Wednesday Astaghfar</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.box} onPress={() => navigateTo('WednesdayDuaScreen')}>
          <View style={styles.textContainer}>
            <Text style={styles.boxTitle}>Wednesday Dua</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.box} onPress={() => navigateTo('Istaghasa4Screen')}>
          <View style={styles.textContainer}>
            <Text style={styles.boxTitle}>Wednesday Istaghasa</Text>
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
    backgroundColor: '#fff',
    padding: 20,
    marginBottom: 15,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ddd',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textContainer: {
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

export default WednesdayAzkarScreen;
