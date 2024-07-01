import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';

const TasbihCounterScreen = () => {
  const [count, setCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [is33, setIs33] = useState(true);
  const navigation = useNavigation();


  
  const handleIncrement = () => {
    if (is33 && count < 33) {
      setCount(count + 1);
    } else if (!is33 && count < 99) {
      setCount(count + 1);
    }
    if ((is33 && count + 1 > 33) || (!is33 && count + 1 > 99)) {
      setTotalCount(totalCount + (is33 ? 33 : 99));
      setCount(0);
    }
  };

  const handleReset = () => {
    setCount(0);
    setTotalCount(0);
  };

  return (
    <View style={styles.container}>
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-left" size={25} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Tasbih Counter</Text>
      </View>

      {/* Scrollable Content */}
      <ScrollView contentContainerStyle={styles.contentContainer}>

        {/* Count Option */}
        <View style={styles.optionContainer}>
          <TouchableOpacity 
            style={[styles.optionButton, is33 && styles.selectedButton]} 
            onPress={() => setIs33(true)}
          >
            <Text style={styles.optionText}>Count to 33</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.optionButton, !is33 && styles.selectedButton]} 
            onPress={() => setIs33(false)}
          >
            <Text style={styles.optionText}>Count to 99</Text>
          </TouchableOpacity>
        </View>

        {/* Counter Display */}
        <View style={styles.counterContainer}>
          <Text style={styles.countText}>
            {is33 ? `Count (1-33): ${count}` : `Count (1-99): ${count}`}
          </Text>
        </View>

        {/* Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button} onPress={handleIncrement}>
            <Text style={styles.buttonText}>Increase Count</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.resetButton]} onPress={handleReset}>
            <Text style={styles.buttonText}>Reset Count</Text>
          </TouchableOpacity>
        </View>

        {/* Total Count */}
        <Text style={styles.totalCountText}>
          Total Count: {totalCount + count}
        </Text>

        {/* Tasbih Readings */}
        <View style={styles.readingContainer}>
          <Text style={styles.readingHeader}>Tasbih:</Text>
          <Text style={styles.readingText}>
            1. سُبحَانَ اللَّهِ، وَالحَمدُ للَّهِ، وَلَا إلَهَ إلَّا اللَّهُ، واللَّهُ أَكْبرُ، وَلَا حَولَ وَلاَ قوَّةَ إلَّا باللَّهِ العَليِّ العَظِيمِ
          </Text>
          <Text style={styles.readingText}>
            2. سُبْحَانَ اللهِ وَبِحَمْدِهِ - سُبْحَانَ اللهِ الْعَظِيْمِ وَبِحَمْدِهِ عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ
          </Text>
          <Text style={styles.readingText}>
            3. أشْهَدُ أن لَّا إلَهَ إلَّا اللهُ، وَحدَهُ لاَ شَرِيكَ لَهُ، إلَهًا وَاحِدًا أحَدًا صَمَدًا، لَم يَتَّخِذْ صَاحِبَةً وَلَا وَلَدًا، وَلَم يَكُن لَّهُ كٌفٌوًا أحَدٌ
          </Text>
          <Text style={styles.readingText}>
            4. أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ، وَأَتُوبُ إِلَيْهِ
          </Text>
          <Text style={styles.readingText}>
            5. اَللَّهُمَّ لَكَ الحَمَّد وَالشُّكر كَمَا يَنبَّغِي لِجَلَالِ وَجهِكَ الكَرِيمِ وَعَظِيمِ سُلطَانِك  
          </Text>
          <Text style={styles.readingText}>
            6. اَللَّهُمَّ صَلِّ وَسَلِّم عَلَى نَبِيِّنَا مُحَمَّدٍ وَّعَلَى آلِه وَصَحبِهِ أَجمَعِينَ وَسَلِّم تَسلِيمًا كَثِيراً
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f4f9', // Light background to match other screens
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
  headerText: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },
  contentContainer: {
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  optionButton: {
    backgroundColor: '#3498db',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    marginHorizontal: 10,
    elevation: 5,
  },
  selectedButton: {
    backgroundColor: '#2980b9',
  },
  optionText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  counterContainer: {
    marginBottom: 30,
  },
  countText: {
    fontSize: 28,
    fontWeight: '600',
    color: '#34495e',
  },
  buttonContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#27ae60',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
    marginHorizontal: 10,
    elevation: 5,
  },
  resetButton: {
    backgroundColor: '#e74c3c',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  totalCountText: {
    fontSize: 28,
    fontWeight: '600',
    color: '#2c3e50',
    marginVertical: 20,
  },
  readingContainer: {
    padding: 20,
    borderRadius: 10,
    backgroundColor: '#fff',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    width: '100%',
  },
  readingHeader: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 10,
  },
  readingText: {
    fontSize: 16,
    color: '#34495e',
    marginBottom: 10,
    lineHeight: 24,
  },
});

export default TasbihCounterScreen;
