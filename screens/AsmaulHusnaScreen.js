import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, ScrollView, ActivityIndicator } from 'react-native';

const AsmaUlHusnaScreen = () => {
  const [asmaList, setAsmaList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAsmaUlHusna = async () => {
      try {
        const asma = [];
        for (let i = 1; i <= 99; i++) {
          const response = await fetch(`http://api.aladhan.com/v1/asmaAlHusna/${i}`);
          const data = await response.json();
          if (data && data.data) {
            asma.push(data.data);
          } else {
            console.warn(`No data for ${i}`);
          }
        }
        console.log('Fetched data:', asma);
        setAsmaList(asma);
      } catch (err) {
        setError('Failed to fetch data.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAsmaUlHusna();
  }, []);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {asmaList.length > 0 ? (
        asmaList.map((asma, index) => (
          <View key={index} style={styles.item}>
            <Text style={styles.number}>Name {asma.number}</Text>
            <Text style={styles.arabic}>{asma.arabic}</Text>
            <Text style={styles.transliteration}>{asma.transliteration}</Text>
            <Text style={styles.meaning}>{asma.meaning}</Text>
          </View>
        ))
      ) : (
        <Text>No data available</Text>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  item: {
    marginBottom: 20,
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  number: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  arabic: {
    fontSize: 24,
    textAlign: 'center',
    marginVertical: 10,
  },
  transliteration: {
    fontSize: 16,
    fontStyle: 'italic',
  },
  meaning: {
    fontSize: 16,
    marginVertical: 5,
  },
  errorText: {
    fontSize: 16,
    color: 'red',
    textAlign: 'center',
  },
});

export default AsmaUlHusnaScreen;
