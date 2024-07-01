import React, { useEffect, useState } from 'react';
import { View, Text, FlatList } from 'react-native';
import quranData from '../quran.json'; // Adjust the path as necessary

const QuranTextScreen = () => {
    const [data, setData] = useState([]);

    useEffect(() => {
        console.log(quranData); // Inspect the data structure
        setData(quranData);
    }, []);

    const renderItem = ({ item }) => (
        <View>
            <Text>{`Verse ${item.number}: ${item.text}`}</Text>
        </View>
    );

    if (!data.length) {
        return <Text>Loading...</Text>; // Fallback for loading state
    }

    return (
        <FlatList
            data={data}
            renderItem={renderItem}
            keyExtractor={(item) => item.number.toString()} // Using 'number' as the key
        />
    );
};

export default QuranTextScreen;
