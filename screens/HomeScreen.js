import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Modal, Animated, ImageBackground, Image } from 'react-native';
import { toHijri } from 'hijri-converter';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient'; 
import Icon from 'react-native-vector-icons/FontAwesome';

const HomeScreen = () => {
  const [currentTime, setCurrentTime] = useState('');
  const [currentDate, setCurrentDate] = useState('');
  const [hijriDate, setHijriDate] = useState('');
  const [isSidebarVisible, setIsSidebarVisible] = useState(false);


  const navigation = useNavigation();
  const animation = useRef(new Animated.Value(-300)).current; // Start off-screen
  const opacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString());
      setCurrentDate(now.toLocaleDateString());
      const hijri = toHijri(now.getFullYear(), now.getMonth() + 1, now.getDate());
      setHijriDate(`${hijri.hd} ${getHijriMonthName(hijri.hm)} ${hijri.hy}`);
    };
    
    updateDateTime();
    const interval = setInterval(updateDateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    Animated.timing(animation, {
      toValue: isSidebarVisible ? 0 : -300, // Slide in/out
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [isSidebarVisible]);

  const getHijriMonthName = (monthNumber) => {
    const months = [
      'Muharram', 'Safar', 'Rabi Al-Awwal', 'Rabi Al-Thani',
      'Jumada Al-Awwal', 'Jumada Al-Thani', 'Rajab',
      'Shaaban', 'Ramadan', 'Shawwal', 'Dhul-Qadah', 'Dhul-Hijjah'
    ];
    return months[monthNumber - 1];
  };

  const toggleSidebar = () => {
    setIsSidebarVisible(!isSidebarVisible);
  };

  const getDayName = (dayIndex) => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return days[dayIndex];
  };

  const navigateToDailyScreen = () => {
    const today = new Date().getDay();
    const screens = [
      'SundayAzkarScreen', 'MondayAzkarScreen', 'TuesdayAzkarScreen', 'WednesdayAzkarScreen', 'ThursdayAzkarScreen', 'FridayAzkarScreen', 'SaturdayAzkarScreen'
    ];
    navigation.navigate(screens[today]);
  };
  const navigateToZikarAllah = () => {
    navigation.navigate('ZikarAllahScreen');
  };
  const navigateToTasbihCounter = () => {
    navigation.navigate('TasbihCounterScreen');
  };

  const navigateToAllah99Names = () => {
    navigation.navigate('Allah99Names');
  };

  const navigateToProphet99Names = () => {
    navigation.navigate('Prophet99Names');
  };

  const todayDayName = getDayName(new Date().getDay());
  
  const navigateToZakatCalculator = () => {
    navigation.navigate('ZakatCalculatorScreen');
  };
  const navigateToAsmaUlHusna = () => {
    navigation.navigate('AsmaulHusnaScreen');
  };
  
  return (
    <View style={styles.container}>
      {/* Sidebar */}
      <Modal
        visible={isSidebarVisible}
        transparent={true}
        animationType="none" // Using custom animation
        onRequestClose={toggleSidebar}
      >
        <TouchableOpacity style={styles.modalOverlay} onPress={toggleSidebar}>
          <Animated.View style={[styles.sidebar, { transform: [{ translateX: animation }] }]}>
            <TouchableOpacity onPress={toggleSidebar} style={styles.sidebarCloseButton}>
              <Text style={styles.sidebarClose}>Close</Text>
            </TouchableOpacity>
            <View style={styles.sidebarItems}>
              <TouchableOpacity onPress={() => navigation.navigate('AboutUs')}>
                <Text style={styles.sidebarText}>About Us</Text>
              </TouchableOpacity>
              <View style={styles.divider} />
              <TouchableOpacity>
                <Text style={styles.sidebarText}>Rate Rujo illallah</Text>
              </TouchableOpacity>
              <View style={styles.divider} />
              <TouchableOpacity>
                <Text style={styles.sidebarText}>Share Application</Text>
              </TouchableOpacity>
              <View style={styles.divider} />
              <TouchableOpacity>
                <Text style={styles.sidebarText}>Follow Us</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </TouchableOpacity>
      </Modal>

      <ScrollView>
        {/* Header */}
        <View style={styles.header}>
          <LinearGradient
            colors={['#8e9eab', '#eef2f3']} // Gradient colors
            style={styles.gradientBackground}
          >
            <TouchableOpacity style={styles.menuButton} onPress={toggleSidebar}>
              <Text style={styles.menuButtonText}>☰</Text>
            </TouchableOpacity>
            <Image source={require('./assets/khanakabah.png')} style={styles.headerImage} />
            <View style={styles.headerTextContainer}>
              <Text style={styles.headerText}>{currentTime}</Text>
              <Text style={styles.headerText}>{currentDate}</Text>
              <Text style={styles.headerText}>{hijriDate}</Text>
            </View>
          </LinearGradient>
        </View>

        <View style={styles.content}>
    <Text style={styles.contentTitle}>رجوع اِلَی اللّٰہ</Text>
    <View style={styles.row}>
            <TouchableOpacity style={styles.itemContainer} onPress={navigateToDailyScreen}>
              <Image source={require('./assets/todaysazkar.jpg')} style={styles.itemImage} />
              <Text style={styles.itemTitle}>Today's Azkar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.itemContainer} onPress={navigateToZikarAllah}>
              <Image source={require('./assets/zikarAllah.jpg')} style={styles.itemImage} />
              <Text style={styles.itemTitle}>Zikar Allah</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.row}>
            <TouchableOpacity style={styles.itemContainer} onPress={navigateToZakatCalculator}>
              <Image source={require('./assets/zakatcalculator.jpg')} style={styles.itemImage} />
              <Text style={styles.itemTitle}>Zakat Calculator</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.itemContainer} onPress={navigateToTasbihCounter}>
              <Image source={require('./assets/tasbihcounter.jpg')} style={styles.itemImage} />
              <Text style={styles.itemTitle}>Tasbih Counter</Text>
            </TouchableOpacity>
          </View>
  </View>
      </ScrollView>

      {/* Static Icons at Bottom */}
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
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    marginBottom: 20,
  },
  containerBox: {
    backgroundColor: '#fff',
    flex: 1,
    marginHorizontal: 10, // Adds space between the boxes
    borderRadius: 0,
    overflow: 'hidden', // Ensures image stays inside the box with rounded corners
    justifyContent: 'center',
    alignItems: 'center',
    height: 150, // Increased height for better image fit
  
  },
  boxImage: {
    width: '100%', 
    height: '100%', 
    resizeMode: 'cover', 
  },
  header: {
    height: 333, // Adjust height as needed
    justifyContent: 'center',
    alignItems: 'center',
  },
  gradientBackground: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    
  },
  menuButton: {
    position: 'absolute',
    top: 20,
    left: 10,
    zIndex: 1000,
  },
  menuButtonText: {
    fontSize: 30,
    color: '#fff',
    fontFamily: 'TimesNewRoman', // Use your font name here

  },
  headerImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
    opacity: 0.4, // Reduced opacity for overlay effect
  },
  headerTextContainer: {
    position: 'absolute',
    top: 60,
    left: 10,
    padding: 10,
  },
  headerText: {
    fontSize: 15,
    fontWeight: 'bold',
    fontFamily: "Hanuman-Black",
    color: '#fff', // Changed color to white for better contrast
  },
  itemContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 5,
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 10,
    overflow: 'hidden',
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  itemTitle: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
    textAlign: 'center',
    marginTop: 5,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    padding: 20,
  },
  contentTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#007acc',
    marginBottom: 20,
    fontFamily: 'Angsau',
  },
  azkarButton: {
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
  azkarButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007acc',
  },
  quranTextButton: {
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
  quranTextButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007acc',
  },
  zikarAllahButton: {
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
  zikarAllahButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007acc',
  },
  tasbihCounterButton: {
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
  tasbihCounterButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007acc',
  },
  zakatButton: {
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
  zakatButtonText: {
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
    color: '#fff',
    fontSize: 12,
    textAlign: 'center',
  },
  sidebar: {
    width: 250,
    height: '100%',
    backgroundColor: '#2c3e50',
    padding: 20,
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: 1000,
    elevation: 10,
  },
  sidebarCloseButton: {
    alignSelf: 'flex-end',
  },
  sidebarClose: {
    fontSize: 20,
    color: '#fff',
  },
  sidebarItems: {
    marginTop: 50,
  },
  sidebarText: {
    color: '#fff',
    fontSize: 18,
    marginBottom: 10,
  },
  divider: {
    height: 1,
    backgroundColor: '#fff',
    marginVertical: 10,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default HomeScreen;