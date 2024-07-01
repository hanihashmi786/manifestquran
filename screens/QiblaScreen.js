import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text, PermissionsAndroid, Platform, Image, ActivityIndicator, TouchableOpacity, Alert, ScrollView } from 'react-native';
import Geolocation from 'react-native-geolocation-service';
import CompassHeading from 'react-native-compass-heading';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';

const QiblaDirection = () => {
    const [location, setLocation] = useState(null);
    const [heading, setHeading] = useState(0);
    const [accuracy, setAccuracy] = useState(null);
    const [error, setError] = useState(null);
    const navigation = useNavigation();

    const calculateDistanceToKaaba = (latitude, longitude) => {
        const R = 6371; // Radius of the Earth in kilometers
        const kaabaLat = 21.4225; // Kaaba latitude
        const kaabaLon = 39.8262; // Kaaba longitude

        const dLat = (kaabaLat - latitude) * Math.PI / 180;
        const dLon = (kaabaLon - longitude) * Math.PI / 180;
        const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                  Math.cos(latitude * Math.PI / 180) * Math.cos(kaabaLat * Math.PI / 180) *
                  Math.sin(dLon / 2) * Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        const distance = R * c;

        return distance.toFixed(2); // Returns distance in kilometers
    };

    useEffect(() => {
        const requestLocationPermission = async () => {
            try {
                const alreadyGranted = await PermissionsAndroid.check(PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION);
                if (!alreadyGranted) {
                    const granted = await PermissionsAndroid.request(
                        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
                        {
                            title: 'Location Permission',
                            message: 'This app needs access to your location to show the Qibla direction.',
                            buttonNeutral: 'Ask Me Later',
                            buttonNegative: 'Cancel',
                            buttonPositive: 'OK',
                        }
                    );

                    if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
                        setError('Location permission denied');
                        Alert.alert('Permission Denied', 'You need to grant location access to use this feature.');
                        return;
                    }
                }

                getLocation();
            } catch (err) {
                console.warn(err);
            }
        };

        const getLocation = () => {
            if (Geolocation) {
                Geolocation.getCurrentPosition(
                    (position) => {
                        setLocation({
                            latitude: position.coords.latitude,
                            longitude: position.coords.longitude,
                        });
                    },
                    (error) => {
                        setError(error.message);
                    },
                    {
                        enableHighAccuracy: true,
                        timeout: 15000,
                        maximumAge: 10000,
                    }
                );
            } else {
                setError('Geolocation is not available');
            }
        };

        requestLocationPermission();

        const degree_update_rate = 3;
        CompassHeading.start(degree_update_rate, ({ heading, accuracy }) => {
            setHeading(heading);
            setAccuracy(accuracy);
        });

        return () => {
            CompassHeading.stop();
        };
    }, []);

    const calculateQiblaDirection = (latitude, longitude) => {
        const kaabaLat = 21.4225;
        const kaabaLon = 39.8262;

        const phiK = (kaabaLat * Math.PI) / 180.0;
        const lambdaK = (kaabaLon * Math.PI) / 180.0;
        const phi = (latitude * Math.PI) / 180.0;
        const lambda = (longitude * Math.PI) / 180.0;

        const qibla = (180.0 / Math.PI) * Math.atan2(Math.sin(lambdaK - lambda), Math.cos(phi) * Math.tan(phiK) - Math.sin(phi) * Math.cos(lambdaK - lambda));
        return (qibla + 360) % 360;
    };

    const qiblaDirection = location ? calculateQiblaDirection(location.latitude, location.longitude) : 0;
    const angle = (qiblaDirection - heading + 360) % 360;
    const distanceToKaaba = location ? calculateDistanceToKaaba(location.latitude, location.longitude) : 0;

    const verseOrHadith = `قَدْ نَرٰی تَقَلُّبَ وَجْهِكَ فِی السَّمَآءِ ۚ فَلَنُوَلِّیَنَّكَ قِبْلَةً تَرْضٰىهَا ۪ فَوَلِّ وَجْهَكَ شَطْرَ الْمَسْجِدِ الْحَرَامِ ؕ وَ حَیْثُ مَا كُنْتُمْ فَوَلُّوْا وُجُوْهَكُمْ شَطْرَهٗ ؕ وَ اِنَّ الَّذِیْنَ اُوْتُوا الْكِتٰبَ لَیَعْلَمُوْنَ اَنَّهُ الْحَقُّ مِنْ رَّبِّهِمْ ؕ وَ مَا اللّٰهُ بِغَافِلٍ عَمَّا یَعْمَلُوْنَ۝
    (al-Baqarah, 2 : 144)
    
    (O Beloved!) We have been watching your radiant face turning frequently towards heaven. So We will indeed make you turn towards that Qibla (direction of Prayer) with which you feel pleased. So turn your face towards the Sacred Mosque now. And, wherever you are, (O Muslims,) turn your faces towards it. And those who have been given the Book definitely know that this (commandment of changing the Qibla) is the truth from their Lord. And Allah is not unaware of the works they are doing.`;
    
    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.headerContainer}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Icon name="arrow-back" size={25} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Qibla Direction</Text>
            </View>

            {error && <Text style={styles.error}>Error: {error}</Text>}
            <ScrollView contentContainerStyle={styles.scrollViewContent}>
                {location ? (
                    <View style={styles.compassContainer}>
                        <Image
                            source={require('./assets/compass.png')} // Replace with your compass image
                            style={[styles.compass, { transform: [{ rotate: `${angle}deg` }] }]}
                        />
                        <Text style={styles.qiblaText}>Qibla Direction</Text>
                        <Text style={styles.distanceText}>Distance to Kaaba: {distanceToKaaba} km</Text>
                        <Text style={styles.accuracyText}>Compass Accuracy: {accuracy ? `${accuracy}°` : 'N/A'}</Text>
                        <Text style={styles.verseText}>{verseOrHadith}</Text>
                    </View>
                ) : (
                    <ActivityIndicator size="large" color="#fff" />
                )}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#eaf2f8',
        justifyContent: 'center',
        alignItems: 'center',
    },
    scrollViewContent: {
        flexGrow: 0,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerContainer: {
        width: '100%',
        height: 60,
        backgroundColor: '#035891',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
        paddingHorizontal: 15,
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1,
    },
    backButton: {
        position: 'absolute',
        left: 15,
        top: 18,
    },
    headerTitle: {
        fontSize: 22,
        color: '#fff',
        fontWeight: 'bold',
    },
    compassContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F0F8FF',
        padding: 20,
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.8,
        shadowRadius: 5,
        elevation: 5,
        marginTop: 100,
    },
    compass: {
        width: 200,
        height: 200,
        marginBottom: 20,
    },
    distanceText: {
        fontSize: 16,
        color: '#035891',
        marginBottom: 10,
    },
    qiblaText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#035891',
    },
    accuracyText: {
        fontSize: 14,
        color: '#035891',
    },
    verseText: {
        fontSize: 14,
        color: '#035891',
        textAlign: 'center',
        marginTop: 20,
        paddingHorizontal: 20,
    },
    error: {
        color: 'red',
        fontSize: 16,
        marginBottom: 10,
    },
});

export default QiblaDirection;
