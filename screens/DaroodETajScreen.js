import React from 'react';
import { StyleSheet,Text, TouchableOpacity, View, SafeAreaView , Dimensions} from 'react-native';
import Pdf from 'react-native-pdf';
import Icon from 'react-native-vector-icons/FontAwesome';

const DaroodETajScreen = ({ navigation }) => {
  // Reference to the PDF file
  const source = { uri: 'bundle-assets://DaroodTaj.pdf' };

  return (
    
    <SafeAreaView style={styles.container}>
    {/* Header with Back Button */}
    <View style={styles.header}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <Icon name="arrow-left" size={25} color="#fff" />
      </TouchableOpacity>
      <Text style={styles.headerTitle}>Darood-e-Taj</Text>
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
    backgroundColor: '#f8f8f8',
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
  backButtonText: {
    fontSize: 18,
    color: '#007BFF',
    fontWeight: 'bold',
  },
  pdf: {
    flex: 1, // Make the PDF viewer take the full available space
    width: Dimensions.get('window').width, // Full width of the screen
    height: Dimensions.get('window').height, // Full height of the screen
  },
});

export default DaroodETajScreen;
