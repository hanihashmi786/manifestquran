import React from 'react';
import { View, Text, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import Clipboard from '@react-native-clipboard/clipboard';

const ClipboardTest = () => {
  const copyText = () => {
    Clipboard.setString('Hello, Clipboard!');
    Alert.alert('Text copied to clipboard!');
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={copyText} style={styles.button}>
        <Text style={styles.buttonText}>Copy to Clipboard</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    padding: 10,
    backgroundColor: '#007BFF',
    borderRadius: 5,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
  },
});

export default ClipboardTest;
