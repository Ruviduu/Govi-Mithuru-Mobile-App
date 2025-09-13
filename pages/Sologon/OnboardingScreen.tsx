import React, { useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

const data = [
  {
    id: "1",
    image: require("../../assets/Rating.png"),
    text: "Welcome to Govi Mithuru 🌱\nEmpowering the Future of Agriculture",
  },
  {
    id: "2",
    image: require("../../assets/Rating.png"),
    text: "Seamlessly Connect Farmers, Suppliers & Customers 🤝",
  },
  {
    id: "3",
    image: require("../../assets/Rating.png"),
    text: "Start Smart Farming Today 🚀\nBoost Productivity & Maximize Profits",
  },
];

export default function OnboardingScreen({ navigation }: any) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const handleScroll = (event: any) => {
    const slideIndex = Math.round(event.nativeEvent.contentOffset.x / width);
    setCurrentIndex(slideIndex);
  };

  const handleNext = () => {
    if (currentIndex < data.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
      setCurrentIndex(currentIndex + 1);
    }
  };

  return (
    <>
      <SafeAreaView style={styles.container}>
        <FlatList
          ref={flatListRef}
          data={data}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          onScroll={handleScroll}
          scrollEventThrottle={16}
          renderItem={({ item }) => (
            <View style={styles.page}>
              <Image source={item.image} style={styles.image} />
              <Text style={styles.text}>{item.text}</Text>
            </View>
          )}
        />

        {/* Pagination Dots */}
        <View style={styles.pagination}>
          {data.map((_, index) => (
            <View
              key={index}
              style={[styles.dot, currentIndex === index && styles.activeDot]}
            />
          ))}
        </View>

        {/* Buttons */}
        <View style={styles.buttonWrapper}>
          {currentIndex < data.length - 1 ? (
            <>
              <TouchableOpacity onPress={() => navigation.navigate("SelectRoleView")}>
                <Text style={styles.skip}>Skip</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.nextBtn} onPress={handleNext}>
                <Text style={styles.nextText}>Next</Text>
              </TouchableOpacity>
            </>
          ) : (
            <TouchableOpacity
              style={styles.nextBtn}
              onPress={() => navigation.navigate("SelectRoleView")}
            >
              <Text style={styles.nextText}>Get Started</Text>
            </TouchableOpacity>
          )}
        </View>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  page: {
    width,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  image: {
    width: width * 0.65,
    height: width * 0.65,
    resizeMode: "contain",
    marginBottom: 30,
  },
  text: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    color: "#2c3e50",
    lineHeight: 30,
  },
  pagination: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 15,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#bdc3c7",
    marginHorizontal: 4,
  },
  activeDot: { backgroundColor: "#27ae60", width: 12, height: 12 },
  buttonWrapper: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 30,
    marginBottom: 40,
    alignItems: "center",
  },
  skip: { fontSize: 16, color: "#7f8c8d" },
  nextBtn: {
    backgroundColor: "#27ae60",
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 25,
    elevation: 2,
  },
  nextText: { color: "#fff", fontWeight: "600", fontSize: 16 },
});
