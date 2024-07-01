import React from 'react';
import { StyleSheet, Dimensions, View, Alert, Text, TextInput, TouchableOpacity, Switch, Modal, FlatList } from 'react-native';
import Pdf from 'react-native-pdf';
import LinearGradient from 'react-native-linear-gradient';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Entypo from 'react-native-vector-icons/Entypo';

export default class QuranScreen extends React.Component {
    pdfRef = React.createRef();

    constructor(props) {
        super(props);
        this.state = {
            pageNumber: '',
            totalPages: 0,
            currentPage: 1,
            bookmarks: [],
            showDropdown: false,
            isNightMode: false,
            searchQuery: '',
            showToC: false,
            toc: [
                { title: 'Chapter 1: Alif-Lam-Meem (الٓمٓ)', page: 1 },
                { title: 'Chapter 2: Sayaqulu (سَيَقُولُ)', page: 20 },
                { title: 'Chapter 3: Tilka ’r-Rusulu (تِلْكَ الرُّسُلُ )', page: 38 },
                { title: 'Chapter 4: Lan Tanaloo (لَنْ تَنَالُوا )', page: 56 },
                { title: 'Chapter 5: Wal Mohsanat (وَالْمُحْصَنَاتُ)', page: 74 },
                { title: 'Chapter 6: La Yuhibbullah ( لَا يُحِبُّ اللَّهُ)', page: 92 },
                { title: 'Chapter 7: Wa Iza Samiu (وَإِذَا سَمِعُوا ) ', page: 110 },
                { title: 'Chapter 8: Wa Lau Annana (وَلَوْ أَنَّنَا )', page: 128 },
                { title: 'Chapter 9: Qalal Malao (قَالَ الْمَلَأُ ) ', page: 146 },
                { title: 'Chapter 10: Wa Alamu (وَاعْلَمُوا) ', page: 164 },
                { title: 'Chapter 11: Yatazeroon (يَعْتَذِرُونَ)', page: 182 },
                { title: 'Chapter 12: Wa Mamin Daabat (وَمَا مِنْ دَابَّةٍ )', page: 200 },
                { title: 'Chapter 13: Wa Ma Ubrioo (وَمَا بَرِّئُ)', page: 218 },
                { title: 'Chapter 14: Rubama (رُبَمَا)', page: 236 },
                { title: 'Chapter 15: Subhanallazi (سُبْحَانَ الَّذِي )', page: 254 },
                { title: 'Chapter 16: Qal Alam ( قَالَ أَلَمْ )', page: 272 },
                { title: 'Chapter 17: Aqtarabo (اقْتَرَبَ) ', page: 290 },
                { title: 'Chapter 18: Qadd Aflaha (قَدْأَفْلَحَ )', page: 308 },
                { title: 'Chapter 19: Wa Qalallazina (وَقَالَ الَّذِينَ )', page: 326 },
                { title: 'Chapter 20: A-man Khalaq (أَمَّنْ خَلَقَ )', page: 344 },
                { title: 'Chapter 21: Utlu Ma Oohi (اتْلُ مَا أُوحِيَ) ', page: 362 },
                { title: 'Chapter 22: Wa Manyaqnut (وَمَنْ يَقْنُتْ )', page: 380 },
                { title: 'Chapter 23: Wa Mali (وَمَا لِيَ )', page: 398 },
                { title: 'Chapter 24: Faman Azlam (فَمَنْ أَظْلَمُ )', page: 416 },
                { title: 'Chapter 25: Elahe Yuruddo (إِلَيْهِ يُرَدُّ )', page: 434 },
                { title: 'Chapter 26: Haa Meem (حم)', page: 452 },
                { title: 'Chapter 27: Qala Fama Khatbukum (قَال فَمَا خَطْبُكُمْ)', page: 470 },
                { title: 'Chapter 28: Qadd Sami Allah (قَدْ سَمِعَ اللَّهُ) ', page: 488 },
                { title: 'Chapter 29: Tabarakallazi (تَبَارَكَ الَّذِي )', page: 508 },
                { title: 'Chapter 30: Amma Yatasaaloon (عَمَّ يَتَسَاءَلُونَ )', page: 528 },
            ],
        };
    }

    goToPage = (pageNum) => {
        if (this.pdfRef.current) {
            this.pdfRef.current.setPage(pageNum);
            this.setState({ currentPage: pageNum });
        }
    };

    handleSearch = () => {
        const { searchQuery, totalPages } = this.state;

        const trimmedQuery = searchQuery.trim();
        const pageNum = parseInt(trimmedQuery, 10);

        if (trimmedQuery === '') {
            Alert.alert('Error', 'Please enter a page number.');
        } else if (isNaN(pageNum)) {
            Alert.alert('Error', 'Please enter a valid number.');
        } else if (pageNum < 1 || pageNum > totalPages) {
            Alert.alert('Error', `Please enter a number between 1 and ${totalPages}.`);
        } else {
            this.goToPage(pageNum);
        }
    };

    addBookmark = () => {
        const { currentPage, bookmarks } = this.state;
        if (!bookmarks.includes(currentPage)) {
            this.setState({ bookmarks: [...bookmarks, currentPage] });
            Alert.alert("Bookmark Added", `Page ${currentPage} has been bookmarked.`);
        }
    };

    goToBookmark = (pageNum) => {
        if (this.pdfRef.current) {
            this.pdfRef.current.setPage(pageNum);
        }
        this.setState({ showDropdown: false });
    };

    toggleDropdown = () => {
        this.setState((prevState) => ({ showDropdown: !prevState.showDropdown }));
    };

    toggleNightMode = () => {
        this.setState((prevState) => ({ isNightMode: !prevState.isNightMode }));
    };

    toggleToC = () => {
        this.setState((prevState) => ({ showToC: !prevState.showToC }));
    };

    render() {
        const { pageNumber, bookmarks, showDropdown, isNightMode, searchQuery, showToC, toc } = this.state;
        const source = { uri: 'bundle-assets://quran.pdf' };
        const containerStyle = isNightMode ? styles.containerNight : styles.container;
        const pdfStyle = isNightMode ? styles.pdfNight : styles.pdf;

        return (
            <View style={containerStyle}>
                <View style={styles.header}>
                    <LinearGradient colors={['#4CAF50', '#1B5E20']} style={styles.gradient}>
                        <View style={styles.controls}>
                            <TextInput
                                style={styles.input}
                                placeholder="Page #"
                                keyboardType="numeric"
                                onChangeText={(text) => this.setState({ searchQuery: text })}
                                value={searchQuery}
                                placeholderTextColor="#aaa"
                            />
                            <TouchableOpacity style={styles.button} onPress={this.handleSearch}>
                                <FontAwesome name="search" size={20} color="#fff" />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.button} onPress={this.addBookmark}>
                                <Entypo name="bookmark" size={20} color="#FFEB3B" />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.button} onPress={this.toggleDropdown}>
                                <Entypo name="bookmarks" size={20} color="#FFC107" />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.button} onPress={this.toggleToC}>
                                <MaterialIcons name="toc" size={20} color="#FFC107" />
                            </TouchableOpacity>
                            <Switch
                                style={styles.switch}
                                value={isNightMode}
                                onValueChange={this.toggleNightMode}
                            />
                        </View>
                    </LinearGradient>
                    {showDropdown && (
                        <View style={styles.bookmarkDropdown}>
                            {bookmarks.length === 0 ? (
                                <Text style={styles.emptyText}>No bookmarks yet.</Text>
                            ) : (
                                bookmarks.map((pageNum, index) => (
                                    <TouchableOpacity key={index} style={styles.bookmarkItem} onPress={() => this.goToBookmark(pageNum)}>
                                        <Text style={styles.bookmarkText}>Page {pageNum}</Text>
                                    </TouchableOpacity>
                                ))
                            )}
                        </View>
                    )}
                    <Modal
                        transparent={true}
                        visible={showToC}
                        onRequestClose={this.toggleToC}
                    >
                        <View style={styles.modalOverlay}>
                            <View style={styles.tocContainer}>
                                <Text style={styles.tocTitle}>Table of Contents</Text>
                                <FlatList
                                    data={toc}
                                    keyExtractor={(item) => item.page.toString()}
                                    renderItem={({ item }) => (
                                        <TouchableOpacity style={styles.tocItem} onPress={() => {
                                            this.goToPage(item.page);
                                            this.toggleToC();
                                        }}>
                                            <Text style={styles.tocText}>{item.title}</Text>
                                        </TouchableOpacity>
                                    )}
                                />
                            </View>
                        </View>
                    </Modal>
                </View>
                <View style={styles.pdfContainer}>
                    <Pdf
                        ref={this.pdfRef}
                        source={source}
                        onLoadComplete={(numberOfPages) => {
                            this.setState({ totalPages: numberOfPages });
                        }}
                        onPageChanged={(page) => {
                            this.setState({ currentPage: page });
                        }}
                        onError={(error) => {
                            console.log(error);
                        }}
                        style={pdfStyle}
                    />
                </View>
            </View>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
    },
    containerNight: {
        flex: 1,
        backgroundColor: '#121212',
    },
    header: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 60,
        zIndex: 1,
    },
    gradient: {
        flex: 1,
        paddingHorizontal: 10,
        paddingVertical: 5,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
    },
    controls: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
    },
    input: {
        flex: 1,
        height: 40,
        borderColor: '#ddd',
        borderWidth: 1,
        borderRadius: 5,
        paddingHorizontal: 10,
        color: '#000',
    },
    button: {
        marginLeft: 10,
    },
    switch: {
        marginLeft: 10,
    },
    bookmarkDropdown: {
        position: 'absolute',
        top: 60,
        right: 0,
        width: 150,
        backgroundColor: '#fff',
        borderColor: '#ddd',
        borderWidth: 1,
        borderRadius: 5,
        elevation: 3,
        zIndex: 2,
    },
    bookmarkItem: {
        padding: 10,
        borderBottomColor: '#ddd',
        borderBottomWidth: 1,
    },
    bookmarkText: {
        color: '#000',
    },
    emptyText: {
        textAlign: 'center',
        padding: 10,
        color: '#aaa',
    },
    modalOverlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    tocContainer: {
        width: '90%',
        height: '35%',
        backgroundColor: '#fff',
        borderRadius: 5,
        padding: 20,
        elevation: 5,
        alignItems: 'center',
    },
    tocTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#333',
    },
    tocItem: {
        paddingVertical: 10,
        borderBottomColor: '#ddd',
        borderBottomWidth: 1,
        width: '100%',
    },
    tocText: {
        fontSize: 16,
        color: '#000', 

    },
    pdfContainer: {
        flex: 1,
        marginTop: 60,
    },
    pdf: {
        flex: 1,
    },
    pdfNight: {
        flex: 1,
        backgroundColor: '#121212',
    },
});
