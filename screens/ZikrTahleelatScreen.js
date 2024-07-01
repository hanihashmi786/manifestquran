import React from 'react';
import { StyleSheet,Text, TouchableOpacity, View, SafeAreaView } from 'react-native';
import Pdf from 'react-native-pdf';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/FontAwesome';

const ZikrTahleelatScreen = () => {
  const navigation = useNavigation();
  const source = { uri: 'bundle-assets://ZikrTahleelat.pdf' };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header with Back Button */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-left" size={25} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>ZikrTahleelat</Text>
      </View>

      {/* PDF View */}
      <Pdf
        source={source}
        onError={(error) => console.log('PDF Error: ', error)}
        style={styles.pdf}
      />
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
  pdf: {
    flex: 1,
    width: '100%',
  },
});

export default ZikrTahleelatScreen;
