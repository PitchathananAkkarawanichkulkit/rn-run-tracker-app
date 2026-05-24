import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Image,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect } from "react";
import { supabase } from "@/services/supabase";
import Ionicons from "@expo/vector-icons/Ionicons";

export default function RunDetails() {
  // ดึง id ของรายการวิ่งที่ส่งมาจากหน้ารายการวิ่ง เพื่อใช้ในการดึงข้อมูลรายละเอียด และอัปเดตข้อมูล
  const { id } = useLocalSearchParams();
  // สร้าง state เพื่อจัดการกับข้อมูลบน component ที่จะทำงานด้วย
  const [location, setLocation] = React.useState("");
  const [distance, setDistance] = React.useState("");
  const [timeOfDay, setTimeOfDay] = React.useState("เช้า");
  const [imageUri, setImageUri] = React.useState(""); //สำหรับใช้แสดงบน UI

  // ดึงข้อมูลรายละเอียดของรายการวิ่งจาก Supabase เมื่อ component ถูก mount ขึ้นมา
  useEffect(() => {
    const fetchRunDetails = async () => {
      const { data, error } = await supabase
        .from("runs")
        .select("*")
        .eq("id", id)
        .single();

      if (error) {
        Alert.alert(
          "คำเตือน",
          "ไม่สามารถดึงข้อมูลรายละเอียดรายการวิ่งได้ กรุณาลองใหม่",
        );
        return;
      }
      if (data) {
        setLocation(data.location);
        setDistance(data.distance.toString());
        setTimeOfDay(data.time_of_day);
        setImageUri(data.image_url); //กำหนด URL ของรูปภาพที่ดึงมาให้กับ state
      }
    };

    fetchRunDetails();
  }, []);

  // ฟังก์ชันสำหรับอัปเดตรายการวิ่ง
  const handdleUpdateRun = async () => {
    if (!location || !distance) {
      Alert.alert("กรุณาป้อนข้อมูลให้ครบถ้วนด้วยนะคร๊าบบบบบ");
      return;
    }

    const { error } = await supabase
      .from("runs")
      .update({
        location,
        distance: parseFloat(distance),
        time_of_day: timeOfDay,
      })
      .eq("id", id);

    if (error) {
      Alert.alert("คำเตือน", "ไม่สามารถอัปเดตข้อมูลรายการวิ่งได้ กรุณาลองใหม่");
      return;
    }
    Alert.alert("สำเร็จ", "อัปเดตข้อมูลรายการวิ่งเรียบร้อยแล้ว");

    // กลับไปหน้ารายการวิ่ง
    router.back();
  };

  // ฟังก์ชันสำหรับลบรายการวิ่ง
  const handdleDeleteRun = async () => {
    Alert.alert("คำเตือน", "คุณแน่ใจว่าต้องการลบรายการวิ่งนี้หรือไม่?", [
      {
        text: "ยกเลิก",
        style: "cancel",
      },
      {
        text: "ลบ",
        style: "destructive",
        onPress: async () => {
          // ลบรายการวิ่งจาก Supabase
          const { error } = await supabase.from("runs").delete().eq("id", id);
          if (error) {
            Alert.alert("คำเตือน", "ไม่สามารถลบรายการวิ่งได้ กรุณาลองใหม่");
            return;
          }

          // ลบรูปภาพที่เกี่ยวข้องจาก Supabase Storage ด้วย
          const {error: delereImageError} = await supabase.storage.from("run_bk").remove([imageUri.split("/").pop() || ""]);
          if(delereImageError){
            Alert.alert("คำเตือน", "ไม่สามารถลบรูปภาพที่เกี่ยวข้องได้ กรุณาลองใหม่");
            return;
          }
          // แสดงผลลัพธ์การลบ
          Alert.alert("สำเร็จ", "ลบรายการวิ่งเรียบร้อยแล้ว");

          // กลับไปหน้ารายการวิ่ง
          router.back();
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: imageUri }} style={styles.image} />

      <View style={styles.detailContainer}>
        {/* ป้อนสถานที่วิ่ง */}
        <Text style={styles.titleShow}>สถานที่วิ่ง</Text>
        <TextInput
          value={location}
          onChangeText={setLocation}
          placeholder="เช่น สวนลุมพินี"
          style={styles.inputValue}
        />

        {/* ป้อนระยะทาง */}
        <Text style={styles.titleShow}>ระยะทาง (กิโลเมตร)</Text>
        <TextInput
          value={distance}
          onChangeText={setDistance}
          placeholder="เช่น 5.2"
          keyboardType="numeric"
          style={styles.inputValue}
        />
        {/* เลือกช่วงเวลา */}
        <Text style={styles.titleShow}>ช่วงเวลา</Text>
        <View style={{ flexDirection: "row", marginBottom: 20 }}>
          <TouchableOpacity
            style={[
              styles.todBtn,
              { backgroundColor: timeOfDay === "เช้า" ? "#1889da" : "#e6e6e6" },
            ]}
            onPress={() => setTimeOfDay("เช้า")}
          >
            <Text style={{ fontFamily: "Kanit_400Regular", color: "#4d4d4d" }}>
              เช้า
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.todBtn,
              { backgroundColor: timeOfDay === "เย็น" ? "#1889da" : "#e6e6e6" },
            ]}
            onPress={() => setTimeOfDay("เย็น")}
          >
            <Text style={{ fontFamily: "Kanit_400Regular", color: "#4d4d4d" }}>
              เย็น
            </Text>
          </TouchableOpacity>
        </View>
        {/* ปุ่มบันทึก */}
        <TouchableOpacity style={styles.saveBtn} onPress={handdleUpdateRun}>
          <Text style={{ fontFamily: "Kanit_700Bold", color: "#fff" }}>
            บันทึกการแก้ใข้ข้อมูล
          </Text>
        </TouchableOpacity>
        {/* ปุ่มลบ */}

        <TouchableOpacity style={styles.deleteBtn} onPress={handdleDeleteRun}>
          <Ionicons name="trash-bin" size={24} color="red" />
          <Text style={{ fontFamily: "Kanit_400Regular", color: "#bf1616" }}>
            ลบรายการนี้
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  deleteBtn: {
    alignItems: "center",
    marginTop: 10,
    marginBottom: 30,
    flexDirection: "row",
    justifyContent: "center",
  },
  saveBtn: {
    padding: 15,
    backgroundColor: "#1889da",
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
  },
  todBtn: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    marginRight: 10,
  },
  inputValue: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 15,
    marginBottom: 20,
    fontFamily: "Kanit_400Regular",
    backgroundColor: "#EFEFEF",
  },

  titleShow: {
    fontFamily: "Kanit_700Bold",
    marginBottom: 10,
  },

  detailContainer: {
    backgroundColor: "#fff",
    height: "100%",
    marginTop: -30,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 25,
  },
  container: {
    flex: 1,
    padding: 20,
  },
  image: {
    width: "100%",
    height: 300,
    resizeMode: "cover",
  },
});
