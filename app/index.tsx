import { Text, View, StyleSheet, Image, ActivityIndicator } from "react-native";
import React, {useEffect} from "react";
import { router } from "expo-router";


const trainingImage = require("@/assets/images/training.png");
export default function Index() {

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/run");
    }, 3000);

   
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Image source={trainingImage} style={styles.trainingImage} />
      <Text style={styles.runtitle1}>Run Tracker</Text>
      <Text style={styles.runtitle2}>วิ่งเพื่อสุขภาพ</Text>
      <ActivityIndicator 
      size="large" 
      color="#0000ff" 
      style={{ marginTop: 20 }}
       />
    </View>
  );
}

const styles = StyleSheet.create({
  runtitle1: {
    fontSize: 30,
    fontFamily: "kanit_700Regular",
    color: "#3e3e3e",
  },
  runtitle2: {
    fontSize: 20,
    fontFamily: "kanit_400Regular",
    color: "#3e3e3e",
  },

  trainingImage: {
    width: 200,
    height: 200,
  },

  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
