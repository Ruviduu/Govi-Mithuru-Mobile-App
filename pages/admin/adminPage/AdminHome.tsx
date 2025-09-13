import { Feather } from '@expo/vector-icons';
import React, { useState } from 'react';
import { FlatList, Image, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

export default function AdminHome() {
  const [searchText, setSearchText] = useState("");

  const stats = [
    { id: "1", title: "Total Users", value: "05", icon: "account-group", color: "#4CAF50" },
    { id: "2", title: "Total Products", value: "07", icon: "shopping", color: "#2196F3" },
    { id: "3", title: "Economic Officers", value: "1", icon: "account-tie", color: "#FF9800" },
    { id: "4", title: "Revenue", value: "$0K", icon: "cash-multiple", color: "#9C27B0" },
  ];

  const products = [
    { id: "1", name: "Rice", price: "120 Rs", stock: "200 KG", icon: "rice" },
    { id: "2", name: "Potato", price: "180 Rs", stock: "150 KG", icon: "food-apple" },
    { id: "3", name: "Carrot", price: "200 Rs", stock: "90 KG", icon: "carrot" },
    { id: "4", name: "Onion", price: "150 Rs", stock: "120 KG", icon: "food-variant" },
  ];

  const officers = [
    { id: "1", name: "Mr. Silva", role: "Chief Officer", phone: "077-1234567" },
    { id: "2", name: "Ms. Perera", role: "Field Officer", phone: "071-9876543" },
  ];

  const messages = [
    { id: "1", user: "Nuwan", text: "Need help with product order" },
    { id: "2", user: "Sandeepa", text: "Can you update rice stock?" },
    { id: "3", user: "Kumari", text: "Price list request for vegetables" },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Welcome Back ✌</Text>
            <Text style={styles.userName}>ADMIN</Text>
          </View>
          <Image style={styles.profilePic} source={require('../../../assets/icon/admin.png')} />
        </View>

        {/* Search Bar */}
        <View style={styles.searchBarWrapper}>
          <View style={styles.searchBar}>
            <Feather name="search" size={20} color="#888" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search..."
              value={searchText}
              onChangeText={setSearchText}
              placeholderTextColor="#888"
            />
          </View>
          <View style={styles.filterBtn}>
            <Feather name="menu" size={24} color="#fff" />
          </View>
        </View>

        {/* Stats */}
        <Text style={styles.sectionTitle}>📊 Dashboard Stats</Text>
        <View style={styles.statsContainer}>
          {stats.map((item) => (
            <View key={item.id} style={[styles.statCard, { backgroundColor: item.color }]}>
              <Icon name={item.icon} size={28} color="#fff" />
              <Text style={styles.statValue}>{item.value}</Text>
              <Text style={styles.statTitle}>{item.title}</Text>
            </View>
          ))}
        </View>

        {/* Products */}
        <Text style={styles.sectionTitle}>🛒 Products & Prices</Text>
        <FlatList
          data={products}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <View style={styles.productCard}>
              <Icon name={item.icon} size={26} color="#4CAF50" />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.productName}>{item.name}</Text>
                <Text style={styles.productStock}>{item.stock}</Text>
              </View>
              <Text style={styles.productPrice}>{item.price} / KG</Text>
            </View>
          )}
        />

        {/* Officers */}
        <Text style={styles.sectionTitle}>👨‍💼 Officers</Text>
        <FlatList
          data={officers}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <View style={styles.officerCard}>
              <Icon name="account" size={28} color="#FF9800" />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.officerName}>{item.name}</Text>
                <Text style={styles.officerRole}>{item.role}</Text>
              </View>
              <Text style={styles.officerPhone}>{item.phone}</Text>
            </View>
          )}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F5F6FA" },
  container: { padding: 16 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  greeting: { fontSize: 20, color: "#555" },
  userName: { fontSize: 28, fontWeight: "bold", color: "#111" },
  profilePic: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: "#4CAF50",
  },
  searchBarWrapper: { flexDirection: "row", marginBottom: 20, alignItems: "center" },
  searchBar: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 8,
    marginRight: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,
  },
  searchInput: { flex: 1, fontSize: 16, marginLeft: 8, color: "#333" },
  filterBtn: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "#4CAF50",
    justifyContent: "center",
    alignItems: "center",
  },
  sectionTitle: { fontSize: 18, fontWeight: "bold", marginVertical: 12 },
  statsContainer: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  statCard: {
    width: "48%",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
  },
  statValue: { fontSize: 22, fontWeight: "bold", color: "#fff", marginTop: 6 },
  statTitle: { fontSize: 14, color: "#fff", marginTop: 4, textAlign: "center" },
  productCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 12,
    marginVertical: 6,
    borderRadius: 12,
    elevation: 2,
  },
  productName: { fontSize: 16, fontWeight: "500" },
  productStock: { fontSize: 14, color: "#888", marginTop: 2 },
  productPrice: { fontSize: 15, fontWeight: "bold", color: "#2196F3" },
  officerCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 12,
    marginVertical: 6,
    borderRadius: 12,
    elevation: 2,
  },
  officerName: { fontSize: 16, fontWeight: "500" },
  officerRole: { fontSize: 14, color: "#666", marginTop: 2 },
  officerPhone: { fontSize: 14, fontWeight: "bold", color: "#4CAF50" },
  messageCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#fff",
    padding: 12,
    marginVertical: 6,
    borderRadius: 12,
    elevation: 2,
  },
  messageUser: { fontSize: 15, fontWeight: "600" },
  messageText: { fontSize: 14, color: "#555", marginTop: 2 },
});
