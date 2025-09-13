import { getAllProduct, Product } from '@/service/login/CreateFoodService';
import { Feather } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Catagories from '../components/Catagories';
import Foods from '../components/Foods';

export default function CustomerHome() {
  const [searchText, setSearchText] = useState("");
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const products = await getAllProduct();
      setProducts(products?.items ?? []);
    };

    fetchProducts();
  }, []);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 10, paddingBottom:70 }}
      >
        {/* Header */}
        <View style={styles.cusHeader}>
          <View>
            <Text style={styles.customGreeting}>Welcome Back ✌</Text>
            <Text style={styles.customerName}>Ruvindu Dulmi...</Text>
          </View>
          <Image style={styles.customProfilepick} source={require('../../../assets/icon/admin.png')} />
        </View>

        {/* Search Bar */}
        <View style={styles.cusSearchBar}>
          <View style={styles.container}>
            <Feather name="search" size={20} color="#888" style={styles.icon} />
            <TextInput
              style={styles.input}
              placeholder="Search..."
              value={searchText}
              onChangeText={setSearchText}
              placeholderTextColor="#888"
            />
          </View>
          <View style={styles.customSearchIcon}>
            <Feather name="menu" size={25} color="#888" />
          </View>
        </View>

        {/* Banner */}
        <View style={{ marginTop: 15 }}>
          <Image style={{ width: '100%', height: 190, borderRadius: 12 }} source={require('../../../assets/adds.png')} />
        </View>

        {/* Categories */}
        <View style={{ marginTop: 20 }}>
          <View style={styles.categoriesMainWrapper}>
            <Text style={styles.sectionTitle}>Categories</Text>
            <Text style={styles.viewAll}>View All</Text>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            <Catagories nameOfCategories="Fruits" />
            <Catagories nameOfCategories="Veggies" />
            <Catagories nameOfCategories="Meat" />
            <Catagories nameOfCategories="Snacks" />
            <Catagories nameOfCategories="Drinks" />
            <Catagories nameOfCategories="Bakery" />
          </ScrollView>
        </View>

        {/* Products */}
        <View style={{ marginTop: 20,paddingBottom:30 }}>
          <View style={styles.categoriesMainWrapper}>
            <Text style={styles.sectionTitle}>Today Price Of Product</Text>
            <Text style={styles.viewAll}>View All</Text>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            {products.map((product) => (
              <Foods
                key={product.productID}
                productName={product.productName}
                productPrice={product.productPrice}
                productImage={product.placeImageData}
              />
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  customGreeting: {
    fontSize: 20,
  },
  customerName: {
    fontSize: 30,
    fontWeight: "bold"
  },
  customProfilepick: {
    width: 50,
    height: 50,
    borderWidth: 2,
    borderColor: "green",
    borderRadius: 1000,
  },
  cusHeader: {
    flexDirection: "row",
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  cusSearchBar: {
    marginTop: 10,
    flexDirection: "row",
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f1f1',
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    width: '80%'
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  customSearchIcon: {
    width: 50,
    height: 50,
    borderWidth: 2,
    borderColor: "green",
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center'
  },
  categoriesMainWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: "center",
    marginBottom: 10,
  },
  scrollContent: {
    paddingHorizontal: 2,
    gap: 10
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#2c3e50",
  },
  viewAll: {
    fontSize: 14,
    color: "#27ae60",
    fontWeight: "500"
  }
});
