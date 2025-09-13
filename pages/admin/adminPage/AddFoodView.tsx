import { addNewProduct, deleteProduct, getAllProduct, updateProduct } from "@/service/login/CreateFoodService";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import React, { useEffect, useState } from "react";
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Product type
interface Product {
  productID: number;
  productName: string;
  productPrice: string;
  productCategory: string;
  placeImageData: string | null; // BLOB from MySQL
  productCreateData: string;
  others: string | null;
}

export default function AddFoodView() {
  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState<string | null>(null); // includes "data:image/jpeg;base64," for new uploads
  const [editingId, setEditingId] = useState<number | null>(null);
  const [products, setProducts] = useState<Product[]>([]);

  // Fetch products from backend
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const result = await getAllProduct();
      if (result?.items) {
        setProducts(result.items.map((p: Product) => ({
          ...p,
          placeImageData: p.placeImageData || null,
        })));
      }
    } catch (error) {
      console.log("Fetch error:", error);
    }
  };

  // Pick image from gallery
  const pickImage = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
      base64: true,
    });

    if (!res.canceled) {
      setImage(`data:image/jpeg;base64,${res.assets[0].base64}`); // include prefix
    }
  };

  const productDto = { productName, productPrice: price, productCategory: category };

  // Save or Update
  const handleSubmit = async () => {
    if (!productName || !price || !category) {
      Alert.alert("⚠️ Please fill all fields!");
      return;
    }

    try {
      if (editingId) {
        // UPDATE existing product
        const productToUpdate = products.find(p => p.productID === editingId);

        await updateProduct(
          editingId,
          image
            ? image.split(",")[1] // get pure base64 without "data:image/jpeg;base64,"
            : productToUpdate?.placeImageData ?? null,
          productDto
        );

        setProducts((prev) =>
          prev.map((p) =>
            p.productID === editingId
              ? {
                ...p,
                productName,
                productPrice: price,
                productCategory: category,
                placeImageData: image
                  ? image.replace("data:image/jpeg;base64,", "")
                  : p.placeImageData, // keep old image if not changed
              }
              : p
          )
        );

        setEditingId(null);
        Alert.alert("✏️ Product Updated!");
      } else {
        // ADD new product
        await addNewProduct(image, productDto);
        setProducts((prev) => [
          ...prev,
          {
            productID: Date.now(),
            productName,
            productPrice: price,
            productCategory: category,
            placeImageData: image ? image.replace("data:image/jpeg;base64,", "") : null,
            productCreateData: new Date().toISOString(),
            others: null,
          },
        ]);

        Alert.alert("✅ Product Added!");
      }

      // Reset form
      setProductName("");
      setPrice("");
      setCategory("");
      setImage(null);
    } catch (err) {
      console.log(err);
      Alert.alert("❌ Failed!");
    }
  };

  // Edit product
  const handleEdit = (product: Product) => {
    setEditingId(product.productID);
    setProductName(product.productName);
    setPrice(product.productPrice);
    setCategory(product.productCategory);
    setImage(product.placeImageData ? `data:image/jpeg;base64,${product.placeImageData}` : null);
  };

  // Delete product
  const handleDelete = (id: number) => {
    Alert.alert("Confirm Delete", "Are you sure?", [
      { text: "Cancel" },
      {
        text: "Delete",
        onPress: async () => {
          await deleteProduct(id);
          setProducts(products.filter((p) => p.productID !== id));
          Alert.alert("🗑️ Product Deleted!");
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F4F6FA" }}>
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 50 }}>
        <Text style={styles.title}>{editingId ? "✏️ Edit Product" : "➕ Add New Product"}</Text>

        {/* Inputs */}
        <View style={styles.inputContainer}>
          <Ionicons name="pricetag" size={20} color="#27ae60" style={styles.icon} />
          <TextInput
            style={styles.input}
            placeholder="Enter Product Name"
            value={productName}
            onChangeText={setProductName}
            placeholderTextColor="#888"
          />
        </View>

        <View style={styles.inputContainer}>
          <Ionicons name="cash-outline" size={20} color="#27ae60" style={styles.icon} />
          <TextInput
            style={styles.input}
            placeholder="Enter Price (Per KG)"
            value={price}
            keyboardType="numeric"
            onChangeText={setPrice}
            placeholderTextColor="#888"
          />
        </View>

        <View style={styles.inputContainer}>
          <Ionicons name="list" size={20} color="#27ae60" style={styles.icon} />
          <TextInput
            style={styles.input}
            placeholder="Enter Category"
            value={category}
            onChangeText={setCategory}
            placeholderTextColor="#888"
          />
        </View>

        {/* Image Upload */}
        <TouchableOpacity style={styles.imageUpload} onPress={pickImage}>
          {image ? <Image source={{ uri: image }} style={styles.image} /> : <Text style={styles.uploadText}>📷 Upload Product Image</Text>}
        </TouchableOpacity>

        {/* Submit Button */}
        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Ionicons name="save" size={20} color="white" />
          <Text style={styles.buttonText}>{editingId ? " Update Product" : " Save Product"}</Text>
        </TouchableOpacity>

        {/* Product List */}
        <Text style={styles.subtitle}>📦 Product List</Text>
        <View>
          {products.map((product) => (
            <View key={product.productID} style={styles.card}>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                {product.placeImageData ? (
                  <Image
                    source={{ uri: `data:image/jpeg;base64,${product.placeImageData}` }}
                    style={styles.cardImage}
                  />
                ) : (
                  <Ionicons name="image" size={50} color="#bbb" />
                )}
                <View style={{ marginLeft: 12 }}>
                  <Text style={styles.cardTitle}>{product.productName}</Text>
                  <Text style={styles.cardText}>💰 {product.productPrice} LKR / KG</Text>
                  <Text style={styles.cardText}>📂 {product.productCategory}</Text>
                </View>
              </View>
              <View style={{ flexDirection: "row" }}>
                <TouchableOpacity style={{ marginRight: 15 }} onPress={() => handleEdit(product)}>
                  <Ionicons name="create" size={24} color="#3498db" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => handleDelete(product.productID)}>
                  <Ionicons name="trash" size={24} color="#e74c3c" />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", color: "#27ae60", textAlign: "center", marginBottom: 20 },
  subtitle: { fontSize: 20, fontWeight: "bold", marginVertical: 15, color: "#2c3e50" },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 15,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
  },
  icon: { marginRight: 10 },
  input: { flex: 1, fontSize: 16, color: "#333" },
  imageUpload: {
    backgroundColor: "#E8F5E9",
    borderRadius: 14,
    height: 160,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  uploadText: { color: "#27ae60", fontSize: 16, fontWeight: "500" },
  image: { width: "100%", height: "100%", borderRadius: 14 },
  button: {
    flexDirection: "row",
    backgroundColor: "#27ae60",
    padding: 15,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
    elevation: 3,
  },
  buttonText: { color: "white", fontSize: 16, fontWeight: "bold", marginLeft: 8 },
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 14,
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
  },
  cardImage: { width: 60, height: 60, borderRadius: 10 },
  cardTitle: { fontSize: 16, fontWeight: "bold", color: "#2c3e50" },
  cardText: { fontSize: 14, color: "#555", marginTop: 2 },
});
