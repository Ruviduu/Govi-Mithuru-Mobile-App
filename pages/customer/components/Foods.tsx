import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

export default function Foods(props: any) {
  return (
    <View style={styles.card}>
      <Image
        style={styles.productImage}
        source={{ uri: `data:image/jpeg;base64,${props.productImage}` }}
      />
      <Text style={styles.productName}>{props.productName}</Text>
      <Text style={styles.productPrice}>Rs. {props.productPrice} <Text style={styles.unit}>(1KG)</Text></Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 12,
    backgroundColor: '#ffffff',
    width: 180,
    height: 220,
    borderRadius: 20,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5,
  },
  productImage: {
    width: 110,
    height: 110,
    borderRadius: 12,
    resizeMode: 'cover',
    marginBottom: 10,
  },
  productName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2c3e50',
    textAlign: 'center',
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: '500',
    color: '#27ae60',
    textAlign: 'center',
  },
  unit: {
    fontSize: 14,
    color: '#7f8c8d',
  },
});
