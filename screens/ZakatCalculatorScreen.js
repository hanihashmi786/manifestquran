import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome'; // For back button icon
import { useNavigation } from '@react-navigation/native'; // For navigation

const ZakatCalculator = () => {
  const [cash, setCash] = useState('');
  const [gold, setGold] = useState('');
  const [silver, setSilver] = useState('');
  const [tradeGoods, setTradeGoods] = useState('');
  const [liabilities, setLiabilities] = useState('');
  const [netWorth, setNetWorth] = useState(0);
  const [zakatPayable, setZakatPayable] = useState(0);

  // Nisab thresholds
  const nisabGold = 1473000; // Rs. 1,473,000 for gold
  const nisabSilver = 114713; // Rs. 114,713 for silver

  const navigation = useNavigation(); // Hook for navigation

  const validateInputs = (input) => {
    const numericValue = parseFloat(input);
    if (isNaN(numericValue)) {
      return 0; // Default to 0 if input is not valid
    }
    return numericValue;
  };

  const calculateNetWorth = () => {
    // Validate and parse inputs
    const totalCash = validateInputs(cash);
    const totalGold = validateInputs(gold);
    const totalSilver = validateInputs(silver);
    const totalTradeGoods = validateInputs(tradeGoods);
    const totalLiabilities = validateInputs(liabilities);

    const totalAssets = totalCash + totalGold + totalSilver + totalTradeGoods;
    const totalNetWorth = totalAssets - totalLiabilities;

    // Debugging logs
    console.log("Total Assets:", totalAssets);
    console.log("Total Liabilities:", totalLiabilities);
    console.log("Total Net Worth:", totalNetWorth);

    setNetWorth(totalNetWorth);

    // Zakat is 2.5% if the total net worth exceeds the Nisab (use the lower value of gold/silver)
    const nisab = Math.min(nisabGold, nisabSilver);

    if (totalNetWorth >= nisab) {
      const zakat = totalNetWorth * 0.025;
      console.log("Zakat Payable:", zakat);
      setZakatPayable(zakat);
    } else {
      console.log("Below Nisab, no Zakat payable.");
      setZakatPayable(0);
      // Show an alert if the net worth is below Nisab
      Alert.alert(
        "Below Nisab",
        "Your total net worth is below the Nisab threshold. No Zakat is payable."
      );
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={25} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Zakat Calculator</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.contentWrapper}>
          <Text style={styles.infoText}>Nisab Thresholds:</Text>
          <Text style={styles.infoText}>Value of Gold: Rs. 1,473,000</Text>
          <Text style={styles.infoText}>Value of Silver: Rs. 114,713</Text>

          <Text style={styles.label}>Cash</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter total cash (Rs.)"
            placeholderTextColor="#ccc"
            keyboardType="numeric"
            value={cash}
            onChangeText={setCash}
          />

          <Text style={styles.label}>Gold Value</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter value of gold (Rs.)"
            placeholderTextColor="#ccc"
            keyboardType="numeric"
            value={gold}
            onChangeText={setGold}
          />

          <Text style={styles.label}>Silver Value</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter value of silver (Rs.)"
            placeholderTextColor="#ccc"
            keyboardType="numeric"
            value={silver}
            onChangeText={setSilver}
          />

          <Text style={styles.label}>Trade Goods</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter value of trade goods (Rs.)"
            placeholderTextColor="#ccc"
            keyboardType="numeric"
            value={tradeGoods}
            onChangeText={setTradeGoods}
          />

          <Text style={styles.label}>Liabilities</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter total liabilities (Rs.)"
            placeholderTextColor="#ccc"
            keyboardType="numeric"
            value={liabilities}
            onChangeText={setLiabilities}
          />

          <TouchableOpacity style={styles.button} onPress={calculateNetWorth}>
            <Text style={styles.buttonText}>Calculate Zakat</Text>
          </TouchableOpacity>

          {/* Display results */}
          <Text style={styles.result}>Total Net Worth: Rs. {netWorth.toFixed(2)}</Text>
          <Text style={styles.result}>Zakat Payable: Rs. {zakatPayable.toFixed(2)}</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F0F0', // Update this color to match your app's background color
  },
  header: {
    width: '100%',
    height: 60,
    backgroundColor: '#035891', // Header color
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: 1000,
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
  scrollContainer: {
    flexGrow: 1,
    padding: 16,
    paddingBottom: 40, // Add extra padding to make sure scrolling works
    marginTop: 60, // Adjusted to account for header height
  },
  contentWrapper: {
    paddingBottom: 40, // To ensure all content is scrollable
  },
  infoText: {
    fontSize: 16,
    marginBottom: 8,
    color: '#101820', // Dark color for info text
    textAlign: 'center',
  },
  label: {
    fontSize: 18,
    marginBottom: 8,
    color: '#101820', // Dark color for labels
  },
  input: {
    borderWidth: 1,
    borderColor: '#035891', // Update to match your border color
    padding: 10,
    marginBottom: 16,
    borderRadius: 5,
    color: '#101820', // Dark text in input
    fontSize: 16,
  },
  button: {
    backgroundColor: '#035891', // Button color
    padding: 12,
    borderRadius: 5,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonText: {
    fontSize: 18,
    color: '#fff', // White text on button
    fontWeight: 'bold',
  },
  result: {
    fontSize: 18,
    color: '#101820', // Dark color for result text
    marginTop: 16,
    textAlign: 'center',
  },
});

export default ZakatCalculator;
