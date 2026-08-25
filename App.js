import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  TextInput,
  Alert,
  FlatList,
} from 'react-native';

const categories = ['All', 'Keto', 'High-Protein', 'Vegetarian'];

const foods = [
  { id: 1, name: 'Chicken Bowl', type: 'High-Protein', price: 180, calories: 450, protein: 35 },
  { id: 2, name: 'Avocado Salad', type: 'Keto', price: 150, calories: 280, protein: 12 },
  { id: 3, name: 'Paneer Bowl', type: 'Vegetarian', price: 160, calories: 380, protein: 28 },
  { id: 4, name: 'Egg & Chicken Meal', type: 'High-Protein', price: 200, calories: 520, protein: 42 },
  { id: 5, name: 'Spinach & Tofu', type: 'Vegetarian', price: 140, calories: 250, protein: 18 },
  { id: 6, name: 'Grilled Fish', type: 'Keto', price: 220, calories: 380, protein: 38 },
];

export default function App() {
  const [selected, setSelected] = useState('All');
  const [cart, setCart] = useState([]);
  const [cartModalVisible, setCartModalVisible] = useState(false);
  const [checkoutModalVisible, setCheckoutModalVisible] = useState(false);
  const [userName, setUserName] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [userAddress, setUserAddress] = useState('');

  const filteredFoods =
    selected === 'All'
      ? foods
      : foods.filter(item => item.type === selected);

  const addToCart = (food) => {
    const existingItem = cart.find(item => item.id === food.id);
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === food.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...food, quantity: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const updateQuantity = (id, quantity) => {
    if (quantity === 0) {
      removeFromCart(id);
    } else {
      setCart(cart.map(item =>
        item.id === id ? { ...item, quantity } : item
      ));
    }
  };

  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  const handleCheckout = () => {
    if (!userName.trim() || !userPhone.trim() || !userAddress.trim()) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }
    if (cart.length === 0) {
      Alert.alert('Error', 'Your cart is empty');
      return;
    }
    Alert.alert('Success', `Order placed! Total: ₹${cartTotal}\nDelivery to: ${userAddress}`);
    setCart([]);
    setUserName('');
    setUserPhone('');
    setUserAddress('');
    setCheckoutModalVisible(false);
    setCartModalVisible(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.title}>FitFood 🍽️</Text>
              <Text style={styles.subtitle}>Healthy food made simple</Text>
            </View>
            <TouchableOpacity
              style={styles.cartBadge}
              onPress={() => setCartModalVisible(true)}
            >
              <Text style={styles.cartBadgeText}>{cartCount}</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Choose your diet</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoryScroll}
        >
          {categories.map(category => (
            <TouchableOpacity
              key={category}
              style={[
                styles.category,
                selected === category && styles.selectedCategory,
              ]}
              onPress={() => setSelected(category)}
            >
              <Text
                style={[
                  styles.categoryText,
                  selected === category && styles.selectedText,
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Text style={styles.sectionTitle}>Popular Meals</Text>

        {filteredFoods.length > 0 ? (
          filteredFoods.map((food, index) => (
            <View style={styles.card} key={index}>
              <View style={styles.foodInfo}>
                <Text style={styles.foodName}>{food.name}</Text>
                <Text style={styles.foodType}>{food.type}</Text>
                <Text style={styles.nutrition}>🔥 {food.calories} cal | 🥩 {food.protein}g protein</Text>
                <Text style={styles.price}>₹{food.price}</Text>
              </View>

              <TouchableOpacity
                style={styles.orderButton}
                onPress={() => addToCart(food)}
              >
                <Text style={styles.orderText}>Add +</Text>
              </TouchableOpacity>
            </View>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No meals found for this category</Text>
          </View>
        )}

        <View style={styles.bottomCard}>
          <Text style={styles.bottomTitle}>Today's Goal 🎯</Text>
          <Text style={styles.bottomText}>
            Eat healthy. Stay active. Feel better.
          </Text>
        </View>
      </ScrollView>

      {/* Cart Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={cartModalVisible}
        onRequestClose={() => setCartModalVisible(false)}
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setCartModalVisible(false)}>
              <Text style={styles.closeButton}>✕</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Your Cart</Text>
            <Text style={styles.modalTitle}></Text>
          </View>

          {cart.length > 0 ? (
            <>
              <FlatList
                data={cart}
                renderItem={({ item }) => (
                  <View style={styles.cartItem}>
                    <View style={styles.cartItemInfo}>
                      <Text style={styles.cartItemName}>{item.name}</Text>
                      <Text style={styles.cartItemPrice}>₹{item.price}</Text>
                    </View>
                    <View style={styles.quantityControl}>
                      <TouchableOpacity
                        style={styles.quantityButton}
                        onPress={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        <Text style={styles.quantityButtonText}>−</Text>
                      </TouchableOpacity>
                      <Text style={styles.quantityText}>{item.quantity}</Text>
                      <TouchableOpacity
                        style={styles.quantityButton}
                        onPress={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        <Text style={styles.quantityButtonText}>+</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                )}
                keyExtractor={(item) => item.id.toString()}
              />
              <View style={styles.cartTotal}>
                <Text style={styles.totalLabel}>Total:</Text>
                <Text style={styles.totalAmount}>₹{cartTotal}</Text>
              </View>
              <TouchableOpacity
                style={styles.checkoutButton}
                onPress={() => setCheckoutModalVisible(true)}
              >
                <Text style={styles.checkoutButtonText}>Proceed to Checkout</Text>
              </TouchableOpacity>
            </>
          ) : (
            <View style={styles.emptyCart}>
              <Text style={styles.emptyCartText}>Your cart is empty</Text>
            </View>
          )}
        </SafeAreaView>
      </Modal>

      {/* Checkout Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={checkoutModalVisible}
        onRequestClose={() => setCheckoutModalVisible(false)}
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setCheckoutModalVisible(false)}>
              <Text style={styles.closeButton}>✕</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Checkout</Text>
            <Text style={styles.modalTitle}></Text>
          </View>

          <ScrollView style={styles.checkoutForm}>
            <Text style={styles.formLabel}>Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your name"
              value={userName}
              onChangeText={setUserName}
            />

            <Text style={styles.formLabel}>Phone Number</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your phone"
              value={userPhone}
              onChangeText={setUserPhone}
              keyboardType="phone-pad"
            />

            <Text style={styles.formLabel}>Delivery Address</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Enter your address"
              value={userAddress}
              onChangeText={setUserAddress}
              multiline
            />

            <View style={styles.orderSummary}>
              <Text style={styles.summaryTitle}>Order Summary</Text>
              {cart.map(item => (
                <View key={item.id} style={styles.summaryItem}>
                  <Text style={styles.summaryItemName}>{item.name} x {item.quantity}</Text>
                  <Text style={styles.summaryItemPrice}>₹{item.price * item.quantity}</Text>
                </View>
              ))}
              <View style={styles.summaryTotal}>
                <Text style={styles.summaryTotalLabel}>Total Amount:</Text>
                <Text style={styles.summaryTotalAmount}>₹{cartTotal}</Text>
              </View>
            </View>
          </ScrollView>

          <TouchableOpacity
            style={styles.placeOrderButton}
            onPress={handleCheckout}
          >
            <Text style={styles.placeOrderButtonText}>Place Order</Text>
          </TouchableOpacity>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F8FA',
  },

  header: {
    padding: 25,
    backgroundColor: '#2E7D32',
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },

  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
  },

  subtitle: {
    fontSize: 16,
    color: 'white',
    marginTop: 5,
  },

  cartBadge: {
    backgroundColor: '#FF6B6B',
    width: 45,
    height: 45,
    borderRadius: 22.5,
    justifyContent: 'center',
    alignItems: 'center',
  },

  cartBadgeText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },

  sectionTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    margin: 20,
    marginBottom: 10,
    color: '#222',
  },

  categoryScroll: {
    paddingLeft: 20,
  },

  category: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 20,
    backgroundColor: 'white',
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },

  selectedCategory: {
    backgroundColor: '#2E7D32',
    borderColor: '#2E7D32',
  },

  categoryText: {
    fontSize: 14,
    color: '#333',
  },

  selectedText: {
    color: 'white',
    fontWeight: 'bold',
  },

  card: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginBottom: 15,
    padding: 18,
    borderRadius: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 3,
  },

  foodInfo: {
    flex: 1,
  },

  foodName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
  },

  foodType: {
    fontSize: 14,
    color: '#777',
    marginTop: 4,
  },

  nutrition: {
    fontSize: 12,
    color: '#666',
    marginTop: 6,
  },

  price: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginTop: 8,
  },

  orderButton: {
    backgroundColor: '#2E7D32',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginLeft: 10,
  },

  orderText: {
    color: 'white',
    fontWeight: 'bold',
  },

  emptyState: {
    padding: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },

  emptyText: {
    fontSize: 16,
    color: '#999',
  },

  bottomCard: {
    margin: 20,
    padding: 20,
    backgroundColor: '#E8F5E9',
    borderRadius: 15,
  },

  bottomTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#2E7D32',
  },

  bottomText: {
    marginTop: 8,
    color: '#555',
  },

  // Modal styles
  modalContainer: {
    flex: 1,
    backgroundColor: '#F7F8FA',
  },

  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#2E7D32',
  },

  closeButton: {
    fontSize: 28,
    color: 'white',
    fontWeight: 'bold',
  },

  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
  },

  cartItem: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginVertical: 10,
    padding: 15,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
  },

  cartItemInfo: {
    flex: 1,
  },

  cartItemName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
  },

  cartItemPrice: {
    fontSize: 14,
    color: '#2E7D32',
    marginTop: 5,
    fontWeight: 'bold',
  },

  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },

  quantityButton: {
    paddingHorizontal: 10,
    paddingVertical: 5,
  },

  quantityButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E7D32',
  },

  quantityText: {
    fontSize: 14,
    fontWeight: 'bold',
    marginHorizontal: 10,
    color: '#333',
  },

  cartTotal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 20,
    marginVertical: 20,
    padding: 15,
    backgroundColor: '#E8F5E9',
    borderRadius: 12,
  },

  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
  },

  totalAmount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2E7D32',
  },

  checkoutButton: {
    backgroundColor: '#2E7D32',
    marginHorizontal: 20,
    marginBottom: 20,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },

  checkoutButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },

  emptyCart: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  emptyCartText: {
    fontSize: 16,
    color: '#999',
  },

  checkoutForm: {
    flex: 1,
    padding: 20,
  },

  formLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 8,
    marginTop: 15,
  },

  input: {
    backgroundColor: 'white',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    fontSize: 14,
    color: '#333',
  },

  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },

  orderSummary: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    marginVertical: 20,
  },

  summaryTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 12,
  },

  summaryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },

  summaryItemName: {
    fontSize: 14,
    color: '#555',
  },

  summaryItemPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2E7D32',
  },

  summaryTotal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 2,
    borderTopColor: '#2E7D32',
  },

  summaryTotalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
  },

  summaryTotalAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E7D32',
  },

  placeOrderButton: {
    backgroundColor: '#2E7D32',
    marginHorizontal: 20,
    marginBottom: 20,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },

  placeOrderButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
