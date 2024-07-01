import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './screens/HomeScreen';
import AboutUs from './screens/AboutUs';
import AllahNamesScreen from './screens/AllahNamesScreen';
import ProphetNamesScreen from './screens/ProphetNamesScreen';
import QuranScreen from './screens/QuranScreen';
import DuaScreen from './screens/DuaScreen';
import DaroodScreen from './screens/DaroodScreen';
import QiblaScreen from './screens/QiblaScreen';
import IstaghasaScreen from './screens/IstaghasaScreen'; 
import DailyAzkar from './screens/DailyAzkar'; 
import Duas from './screens/Duas';
import ThanknessDua from './screens/ThanknessDua'; 
import AstagfharScreen from './screens/AstaghfarScreen'; 
import Istaghasa1Screen from './screens/Istaghasa1Screen';
import Istaghasa2Screen from './screens/Istaghasa2Screen';
import Istaghasa3Screen from './screens/Istaghasa3Screen';
import Istaghasa4Screen from './screens/Istaghasa4Screen';
import Istaghasa5Screen from './screens/Istaghasa5Screen';
import Istaghasa6Screen from './screens/Istaghasa6Screen';
import Istaghasa7Screen from './screens/Istaghasa7Screen';
import WeeklyDaroodScreen from './screens/WeeklyDaroodScreen';
import DaroodETajScreen from './screens/DaroodETajScreen';
import DaroodETanjeenaScreen from './screens/DaroodETanjeenaScreen';
import DaroodSharif from './screens/DaroodSharif';
import SundayScreen from './screens/SundayScreen';
import MondayScreen from './screens/MondayScreen';
import TuesdayScreen from './screens/TuesdayScreen';
import WednesdayScreen from './screens/WednesdayScreen';
import ThursdayScreen from './screens/ThursdayScreen';
import FridayScreen from './screens/FridayScreen';
import SaturdayScreen from './screens/SaturdayScreen';
import DailyAzkar1Screen from './screens/DailyAzkar1Screen';
import DailyAzkar2Screen from './screens/DailyAzkar2Screen';
import DailyAzkar3Screen from './screens/DailyAzkar3Screen';
import DailyAzkar4Screen from './screens/DailyAzkar4Screen';
import DailyAzkar5Screen from './screens/DailyAzkar5Screen';
import DailyAzkar6Screen from './screens/DailyAzkar6Screen';
import DailyAzkar7Screen from './screens/DailyAzkar7Screen';
import DailyAzkar8Screen from './screens/DailyAzkar8Screen';
import DailyAzkar9Screen from './screens/DailyAzkar9Screen';
import DailyAzkar10Screen from './screens/DailyAzkar10Screen';
import DailyAzkar11Screen from './screens/DailyAzkar11Screen';
import DailyAzkar12Screen from './screens/DailyAzkar12Screen';
import DailyAzkar13Screen from './screens/DailyAzkar13Screen';
import DailyAzkar14Screen from './screens/DailyAzkar14Screen';
import DailyAzkar15Screen from './screens/DailyAzkar15Screen';
import DailyAzkar16Screen from './screens/DailyAzkar16Screen';
import DailyAzkar17Screen from './screens/DailyAzkar17Screen';
import DailyAzkar18Screen from './screens/DailyAzkar18Screen';
import DailyAzkar19Screen from './screens/DailyAzkar19Screen';
import DailyAzkar20Screen from './screens/DailyAzkar20Screen';
import DailyAzkar21Screen from './screens/DailyAzkar21Screen';
import DailyAzkar22Screen from './screens/DailyAzkar22Screen';
import DailyAzkar23Screen from './screens/DailyAzkar23Screen';
import DailyAzkar24Screen from './screens/DailyAzkar24Screen';
import DailyAzkar25Screen from './screens/DailyAzkar25Screen';
import DailyAzkar26Screen from './screens/DailyAzkar26Screen';
import DailyAzkar27Screen from './screens/DailyAzkar27Screen';
import DailyAzkar28Screen from './screens/DailyAzkar28Screen';
import DailyAzkar29Screen from './screens/DailyAzkar29Screen';
import DailyAzkar30Screen from './screens/DailyAzkar30Screen';
import SundayAzkarScreen from './screens/SundayAzkarScreen';
import MondayAzkarScreen from './screens/MondayAzkarScreen';
import TuesdayAzkarScreen from './screens/TuesdayAzkarScreen';
import WednesdayAzkarScreen from './screens/WednesdayAzkarScreen';
import ThursdayAzkarScreen from './screens/ThursdayAzkarScreen';
import FridayAzkarScreen from './screens/FridayAzkarScreen';
import SaturdayAzkarScreen from './screens/SaturdayAzkarScreen';
import QuranTextScreen from './screens/QuranTextScreen';
import TasbihCounterScreen from './screens/TasbihCounterScreen';
import ZakatCalculatorScreen from './screens/ZakatCalculatorScreen';
import AsmaulHusnaScreen from './screens/AsmaulHusnaScreen';
import SundayDuaScreen from './screens/SundayDuaScreen';
import MondayDuaScreen from './screens/MondayDuaScreen';
import TuesdayDuaScreen from './screens/TuesdayDuaScreen';
import WednesdayDuaScreen from './screens/WednesdayDuaScreen';
import ThursdayDuaScreen from './screens/ThursdayDuaScreen';
import FridayDuaScreen from './screens/FridayDuaScreen';
import SaturdayDuaScreen from './screens/SaturdayDuaScreen';
import SundayAstaghfarScreen from './screens/SundayAstaghfarScreen';
import MondayAstaghfarScreen from './screens/MondayAstaghfarScreen';
import TuesdayAstaghfarScreen from './screens/TuesdayAstaghfarScreen';
import WednesdayAstaghfarScreen from './screens/WednesdayAstaghfarScreen';
import ThursdayAstaghfarScreen from './screens/ThursdayAstaghfarScreen';
import FridayAstaghfarScreen from './screens/FridayAstaghfarScreen';
import SaturdayAstaghfarScreen from './screens/SaturdayAstaghfarScreen';
import FortyAstaghfarScreen from './screens/FortyAstaghfarScreen'; 
import ZikarAllahScreen from './screens/ZikarAllahScreen'; 
import AllahAkbarScreen from './screens/AllahAkbarScreen';
import DuaRikaabScreen from './screens/DuaRikaabScreen';
import RabbanaScreen from './screens/RabbanaScreen';
import SubhanAllahScreen from './screens/SubhanAllahScreen';
import TaoozBillahScreen from './screens/TaoozBillahScreen';
import ZikrTahleelatScreen from './screens/ZikrTahleelatScreen';
import Quran from './screens/Quran';
import FiveSurahScreen from './screens/FiveSurahScreen';
import SurahYasinScreen from './screens/SurahYasinScreen';
import SurahAlRahmanScreen from './screens/SurahAlRahmanScreen';
import SurahAlKahfScreen from './screens/SurahAlKahfScreen';
import SurahAlMuzzammilScreen from './screens/SurahAlMuzzammilScreen';
import SurahAlMulkScreen from './screens/SurahAlMulkScreen';
const Stack = createStackNavigator();

const App = () => (
  <NavigationContainer>
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
      <Stack.Screen name="QuranScreen" component={QuranScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Dua" component={DuaScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Darood" component={DaroodScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Qibla" component={QiblaScreen} options={{ headerShown: false }} />
      <Stack.Screen name="AllahNames" component={AllahNamesScreen} options={{ headerShown: false }}/>
      <Stack.Screen name ="AboutUs" component = {AboutUs} options={{ headerShown: false }}/>
      <Stack.Screen name="ProphetNames" component={ProphetNamesScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="IstaghasaScreen" component={IstaghasaScreen} options={{ headerShown: false }} />
      <Stack.Screen name="DailyAzkar" component={DailyAzkar} options={{ headerShown: false }} />
      <Stack.Screen name="Duas" component={Duas} options={{ headerShown: false }} />
      <Stack.Screen name="ThanknessDua" component={ThanknessDua} options={{ headerShown: false }} />
      <Stack.Screen name="AstagfharScreen" component={AstagfharScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Istaghasa1Screen" component={Istaghasa1Screen} options={{ headerShown: false }} />
      <Stack.Screen name="Istaghasa2Screen" component={Istaghasa2Screen} options={{ headerShown: false }} />
      <Stack.Screen name="Istaghasa3Screen" component={Istaghasa3Screen} options={{ headerShown: false }} />
      <Stack.Screen name="Istaghasa4Screen" component={Istaghasa4Screen} options={{ headerShown: false }} />
      <Stack.Screen name="Istaghasa5Screen" component={Istaghasa5Screen} options={{ headerShown: false }} />
      <Stack.Screen name="Istaghasa6Screen" component={Istaghasa6Screen} options={{ headerShown: false }} />
      <Stack.Screen name="Istaghasa7Screen" component={Istaghasa7Screen} options={{ headerShown: false }} />
      <Stack.Screen name="WeeklyDaroodScreen" component={WeeklyDaroodScreen} options={{ headerShown: false }} />
      <Stack.Screen name="DaroodETajScreen" component={DaroodETajScreen} options={{ headerShown: false }} />
      <Stack.Screen name="DaroodETanjeenaScreen" component={DaroodETanjeenaScreen} options={{ headerShown: false }} />
      <Stack.Screen name="DaroodSharif" component={DaroodSharif} options={{ headerShown: false }} />
      <Stack.Screen name="SundayScreen" component={SundayScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="MondayScreen" component={MondayScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="TuesdayScreen" component={TuesdayScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="WednesdayScreen" component={WednesdayScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="ThursdayScreen" component={ThursdayScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="FridayScreen" component={FridayScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="SaturdayScreen" component={SaturdayScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="DailyAzkar1Screen" component={DailyAzkar1Screen} options={{ headerShown: false }}/>
      <Stack.Screen name="DailyAzkar2Screen" component={DailyAzkar2Screen} options={{ headerShown: false }}/>
      <Stack.Screen name="DailyAzkar3Screen" component={DailyAzkar3Screen} options={{ headerShown: false }}/>
      <Stack.Screen name="DailyAzkar4Screen" component={DailyAzkar4Screen} options={{ headerShown: false }}/>
      <Stack.Screen name="DailyAzkar5Screen" component={DailyAzkar5Screen} options={{ headerShown: false }}/>
      <Stack.Screen name="DailyAzkar6Screen" component={DailyAzkar6Screen} options={{ headerShown: false }}/>
      <Stack.Screen name="DailyAzkar7Screen" component={DailyAzkar7Screen} options={{ headerShown: false }}/>
      <Stack.Screen name="DailyAzkar8Screen" component={DailyAzkar8Screen} options={{ headerShown: false }}/>
      <Stack.Screen name="DailyAzkar9Screen" component={DailyAzkar9Screen} options={{ headerShown: false }}/>
      <Stack.Screen name="DailyAzkar10Screen" component={DailyAzkar10Screen} options={{ headerShown: false }}/>
      <Stack.Screen name="DailyAzkar11Screen" component={DailyAzkar11Screen} options={{ headerShown: false }}/>
      <Stack.Screen name="DailyAzkar12Screen" component={DailyAzkar12Screen} options={{ headerShown: false }}/>
      <Stack.Screen name="DailyAzkar13Screen" component={DailyAzkar13Screen} options={{ headerShown: false }}/>
      <Stack.Screen name="DailyAzkar14Screen" component={DailyAzkar14Screen} options={{ headerShown: false }}/>
      <Stack.Screen name="DailyAzkar15Screen" component={DailyAzkar15Screen} options={{ headerShown: false }}/>
      <Stack.Screen name="DailyAzkar16Screen" component={DailyAzkar16Screen} options={{ headerShown: false }}/>
      <Stack.Screen name="DailyAzkar17Screen" component={DailyAzkar17Screen} options={{ headerShown: false }}/>
      <Stack.Screen name="DailyAzkar18Screen" component={DailyAzkar18Screen} options={{ headerShown: false }}/>
      <Stack.Screen name="DailyAzkar19Screen" component={DailyAzkar19Screen} options={{ headerShown: false }}/>
      <Stack.Screen name="DailyAzkar20Screen" component={DailyAzkar20Screen} options={{ headerShown: false }}/>
      <Stack.Screen name="DailyAzkar21Screen" component={DailyAzkar21Screen} options={{ headerShown: false }}/>
      <Stack.Screen name="DailyAzkar22Screen" component={DailyAzkar22Screen}options={{ headerShown: false }} />
      <Stack.Screen name="DailyAzkar23Screen" component={DailyAzkar23Screen} options={{ headerShown: false }}/>
      <Stack.Screen name="DailyAzkar24Screen" component={DailyAzkar24Screen} options={{ headerShown: false }}/>
      <Stack.Screen name="DailyAzkar25Screen" component={DailyAzkar25Screen} options={{ headerShown: false }}/>
      <Stack.Screen name="DailyAzkar26Screen" component={DailyAzkar26Screen} options={{ headerShown: false }}/>
      <Stack.Screen name="DailyAzkar27Screen" component={DailyAzkar27Screen} options={{ headerShown: false }}/>
      <Stack.Screen name="DailyAzkar28Screen" component={DailyAzkar28Screen}options={{ headerShown: false }} />
      <Stack.Screen name="DailyAzkar29Screen" component={DailyAzkar29Screen} options={{ headerShown: false }}/>
      <Stack.Screen name="DailyAzkar30Screen" component={DailyAzkar30Screen} options={{ headerShown: false }}/>
      <Stack.Screen name="MondayAzkarScreen" component={MondayAzkarScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="TuesdayAzkarScreen" component={TuesdayAzkarScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="WednesdayAzkarScreen" component={WednesdayAzkarScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="ThursdayAzkarScreen" component={ThursdayAzkarScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="FridayAzkarScreen" component={FridayAzkarScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="SaturdayAzkarScreen" component={SaturdayAzkarScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="SundayAzkarScreen" component={SundayAzkarScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="QuranTextScreen" component={QuranTextScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="TasbihCounterScreen" component={TasbihCounterScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="ZakatCalculatorScreen" component={ZakatCalculatorScreen}  options={{ headerShown: false }}/>
      <Stack.Screen name="AsmaulHusnaScreen" component={AsmaulHusnaScreen}  options={{ headerShown: false }}/>
      <Stack.Screen name="SundayDuaScreen" component={SundayDuaScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="MondayDuaScreen" component={MondayDuaScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="TuesdayDuaScreen" component={TuesdayDuaScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="WednesdayDuaScreen" component={WednesdayDuaScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="ThursdayDuaScreen" component={ThursdayDuaScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="FridayDuaScreen" component={FridayDuaScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="SaturdayDuaScreen" component={SaturdayDuaScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="SundayAstaghfarScreen" component={SundayAstaghfarScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="MondayAstaghfarScreen" component={MondayAstaghfarScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="TuesdayAstaghfarScreen" component={TuesdayAstaghfarScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="WednesdayAstaghfarScreen" component={WednesdayAstaghfarScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="ThursdayAstaghfarScreen" component={ThursdayAstaghfarScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="FridayAstaghfarScreen" component={FridayAstaghfarScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="SaturdayAstaghfarScreen" component={SaturdayAstaghfarScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="FortyAstaghfar" component={FortyAstaghfarScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="ZikarAllahScreen" component={ZikarAllahScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="AllahAkbar" component={AllahAkbarScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="DuaRikaab" component={DuaRikaabScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="Rabbana" component={RabbanaScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="SubhanAllah" component={SubhanAllahScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="TaoozBillah" component={TaoozBillahScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="ZikrTahleelat" component={ZikrTahleelatScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Quran" component={Quran} options={{ headerShown: false }} />
      <Stack.Screen name="FiveSurah" component={FiveSurahScreen} options={{ headerShown: false }} />
      <Stack.Screen name="SurahYasinScreen" component={SurahYasinScreen} options={{ headerShown: false }} />
      <Stack.Screen name="SurahAlRahmanScreen" component={SurahAlRahmanScreen} options={{ headerShown: false }} />
      <Stack.Screen name="SurahAlKahfScreen" component={SurahAlKahfScreen} options={{ headerShown: false }} />
      <Stack.Screen name="SurahAlMuzzammilScreen" component={SurahAlMuzzammilScreen} options={{ headerShown: false }} />
      <Stack.Screen name="SurahAlMulkScreen" component={SurahAlMulkScreen} options={{ headerShown: false }} />

    </Stack.Navigator>
  </NavigationContainer>
);

export default App;
