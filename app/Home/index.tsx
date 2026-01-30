import { Search, Star } from 'lucide-react-native';
import { Image, Text, TextInput, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={{  flexDirection: "column", padding: 16 }}>
      <Text style={{  flexDirection: "row", alignSelf: "center", fontSize: "48px", fontWeight: 700, color: "white" }}>Météo</Text>
      <View style={{
        borderWidth: 1,
        borderColor: "white",
        marginTop: 12,
        borderRadius: 8,
        padding: 12,
        justifyContent: "space-between",
        flexDirection: "row"
      }}>
        <TextInput style={{ width: "100%", color: "white", outline: "none" }}></TextInput>
        <Search color={"white"} />
      </View>
      <View style={{ marginTop: 12, flexDirection: "row", alignItems: "center", gap: 4 }}>
        <Star color={'#f8f000'} fill={'#f8f000'} />
        <Text style={{ color: "white", fontSize: 28 }}>Favoris</Text>
      </View>
      <View style={{  flexWrap: "wrap",flexDirection: "row", marginTop:12, gap:10 }}>
        <View style={{ width: "48%", padding: 15, height: 200, flexDirection: "column",alignItems:"center", backgroundColor:"#1b2c52", borderRadius: 8 }}>
          <Image source={require("./../../assets/meteo/cloudy.png")} style={{ width: "80%", aspectRatio: 1, height: 150, marginTop: -20 }} resizeMode="contain" />
          <Text style={{color:"white", fontSize:20, marginTop:-8}}>18°C</Text>
          <Text style={{color:"white", fontSize:24, fontWeight:700}}>Lille</Text>
        </View>
        <View style={{ width: "48%", padding: 15, height: 200, flexDirection: "column",alignItems:"center", backgroundColor:"#1b2c52", borderRadius: 8 }}>
          <Image source={require("./../../assets/meteo/sun.png")} style={{ width: "80%", aspectRatio: 1, height: 150, marginTop: -20  }} resizeMode="contain" />
           <Text style={{color:"white", fontSize:20, marginTop:-8}}>16°C</Text>
          <Text style={{color:"white", fontSize:24, fontWeight:700}}>Paris</Text>
        </View>
      </View>
    </View>
  );
}
