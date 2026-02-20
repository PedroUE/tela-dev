import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image} from 'react-native';
import AntDesign from '@expo/vector-icons/AntDesign';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';


export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.header}> 
        <View style={styles.foto}> 
          <Image source={require("./assets/eu.png")}
          style={styles.foto}
          />
        </View>
      </View>

      <View style={styles.content}>

        <View style={styles.texto}>
          <Text style={styles.title}>Dev Urbano</Text>
          <Text style={styles.sub}>Full Stack Developer</Text>
        </View>

        <View style={styles.icones}>
        <AntDesign name="github" size={24} color="black" />
        <FontAwesome5 name="linkedin" size={24} color="black" />
        <MaterialIcons name="email" size={24} color="black" />
        </View>

      <StatusBar style="auto" />
    </View>
   </View> 
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    width: 20,
    height: 130,
    borderRadius: 15,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'space-around',
    padding: 10,
  },
  icones: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: 150,
    marginTop: 20,
  },
  foto: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  title: {
    color: '#000000',
    fontSize: 23,
    fontWeight: 600,
    marginHorizontal: 15, 
    textAlign: 'center'
  },
  sub: {
    textAlign: 'center',
  }
});
