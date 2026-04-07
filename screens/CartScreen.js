import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';
import { useCart } from '../components/CartContext';
import DATA from '../data/restaurant.json';

const { restaurant } = DATA;

export default function CartScreen({ navigation }) {
  const { cartItems, removeFromCart, clearCart, subtotal } = useCart();

  const delivery = cartItems.length > 0 ? restaurant.deliveryFee : 0;
  const tax = subtotal * restaurant.taxRate;
  const total = subtotal + delivery + tax;

  const handleCheckout = () => {
    Alert.alert(
      '🎉 Order Placed!',
      `Your order of $${total.toFixed(2)} has been placed successfully!\nEstimated delivery: ${restaurant.deliveryTime} mins`,
      [{ text: 'OK', onPress: () => { clearCart(); navigation.navigate('Home'); } }]
    );
  };

  const handleRemove = (cartId, name) => {
    Alert.alert('Remove item?', `Remove ${name} from cart?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => removeFromCart(cartId) },
    ]);
  };

  if (cartItems.length === 0) {
    return (
      <SafeAreaView style={styles.safe}>
        <StatusBar barStyle="dark-content" backgroundColor="#fff" />
        <View style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.backBtnText}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Your Cart</Text>
          <View style={{ width: 36 }} />
        </View>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>🛒</Text>
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptySubtitle}>Add some delicious items from the menu!</Text>
          <TouchableOpacity
            style={styles.browseBtn}
            onPress={() => navigation.navigate('Home')}
          >
            <Text style={styles.browseBtnText}>Browse Menu</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const renderItem = ({ item, index }) => (
    <View style={styles.cartItem}>
      {/* Item Header */}
      <View style={styles.cartItemHeader}>
        <View style={[styles.itemEmojiBox, { backgroundColor: item.product.bgColor }]}>
          <Text style={styles.itemEmoji}>{item.product.emoji}</Text>
        </View>
        <View style={styles.itemInfo}>
          <Text style={styles.itemName}>{item.product.name}</Text>
          <Text style={styles.itemSize}>{item.size.label}</Text>
          {item.addons.length > 0 && (
            <Text style={styles.itemAddons}>
              + {item.addons.map((a) => a.label).join(', ')}
            </Text>
          )}
        </View>
        <TouchableOpacity
          style={styles.removeBtn}
          onPress={() => handleRemove(item.cartId, item.product.name)}
        >
          <Text style={styles.removeBtnText}>✕</Text>
        </TouchableOpacity>
      </View>

      {/* Item Footer */}
      <View style={styles.cartItemFooter}>
        <View style={styles.qtyBadge}>
          <Text style={styles.qtyBadgeText}>×{item.qty}</Text>
        </View>
        <View style={styles.priceBreakdown}>
          {item.addons.length > 0 && (
            <Text style={styles.unitPriceText}>${item.unitPrice.toFixed(2)} each</Text>
          )}
          <Text style={styles.totalPriceText}>${item.totalPrice.toFixed(2)}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backBtnText}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Your Cart ({cartItems.length})</Text>
        <TouchableOpacity onPress={() => Alert.alert('Clear cart?', '', [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Clear', style: 'destructive', onPress: clearCart },
        ])}>
          <Text style={styles.clearText}>Clear</Text>
        </TouchableOpacity>
      </View>

      {/* Delivery Banner */}
      <View style={styles.deliveryBanner}>
        <Text style={styles.deliveryBannerText}>
          🚀  Estimated delivery: {restaurant.deliveryTime} minutes
        </Text>
      </View>

      {/* Cart Items */}
      <FlatList
        data={cartItems}
        renderItem={renderItem}
        keyExtractor={(item) => item.cartId}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListFooterComponent={
          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Order Summary</Text>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <Text style={styles.summaryValue}>${subtotal.toFixed(2)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Delivery fee</Text>
              <Text style={styles.summaryValue}>${delivery.toFixed(2)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Tax (10%)</Text>
              <Text style={styles.summaryValue}>${tax.toFixed(2)}</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
            </View>
          </View>
        }
      />

      {/* Checkout Button */}
      <View style={styles.checkoutBar}>
        <TouchableOpacity style={styles.checkoutBtn} onPress={handleCheckout} activeOpacity={0.85}>
          <View style={styles.checkoutBtnInner}>
            <Text style={styles.checkoutBtnText}>Place Order</Text>
            <View style={styles.checkoutPill}>
              <Text style={styles.checkoutPillText}>${total.toFixed(2)}</Text>
            </View>
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F8F5F0' },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#F0EBE4',
  },
  backBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  backBtnText: { fontSize: 28, color: '#555', lineHeight: 32 },
  headerTitle: { flex: 1, textAlign: 'center', fontSize: 17, fontWeight: '800', color: '#1A1A1A' },
  clearText: { fontSize: 13, color: '#E53935', fontWeight: '700' },

  deliveryBanner: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 16, paddingVertical: 10,
    borderBottomWidth: 1, borderBottomColor: '#C8E6C9',
  },
  deliveryBannerText: { fontSize: 13, color: '#2E7D32', fontWeight: '600' },

  listContent: { padding: 12 },

  cartItem: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#F0EBE4',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  cartItemHeader: { flexDirection: 'row', gap: 12, marginBottom: 10 },
  itemEmojiBox: {
    width: 52, height: 52, borderRadius: 14,
    alignItems: 'center', justifyContent: 'center',
    flexShrink: 0,
  },
  itemEmoji: { fontSize: 28 },
  itemInfo: { flex: 1 },
  itemName: { fontSize: 15, fontWeight: '800', color: '#1A1A1A', marginBottom: 2 },
  itemSize: { fontSize: 12, color: '#888', marginBottom: 2 },
  itemAddons: { fontSize: 12, color: '#4CAF50', fontWeight: '600' },
  removeBtn: {
    width: 28, height: 28, borderRadius: 14,
    backgroundColor: '#FFF0F0',
    alignItems: 'center', justifyContent: 'center',
  },
  removeBtnText: { fontSize: 12, color: '#E53935', fontWeight: '700' },

  cartItemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#F8F5F0',
  },
  qtyBadge: {
    backgroundColor: '#F0F9F0',
    paddingHorizontal: 12, paddingVertical: 4,
    borderRadius: 20, borderWidth: 1, borderColor: '#C8E6C9',
  },
  qtyBadgeText: { fontSize: 13, color: '#2E7D32', fontWeight: '800' },
  priceBreakdown: { alignItems: 'flex-end' },
  unitPriceText: { fontSize: 11, color: '#AAA', marginBottom: 2 },
  totalPriceText: { fontSize: 17, fontWeight: '900', color: '#1A1A1A' },

  summaryCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginTop: 4,
    marginBottom: 8,
    borderWidth: 1, borderColor: '#F0EBE4',
  },
  summaryTitle: { fontSize: 15, fontWeight: '800', color: '#1A1A1A', marginBottom: 14 },
  summaryRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    marginBottom: 10,
  },
  summaryLabel: { fontSize: 14, color: '#666' },
  summaryValue: { fontSize: 14, color: '#333', fontWeight: '600' },
  divider: { height: 1, backgroundColor: '#F0EBE4', marginVertical: 10 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  totalLabel: { fontSize: 18, fontWeight: '900', color: '#1A1A1A' },
  totalValue: { fontSize: 22, fontWeight: '900', color: '#4CAF50' },

  checkoutBar: {
    padding: 12, paddingBottom: 20,
    backgroundColor: '#fff',
    borderTopWidth: 1, borderTopColor: '#F0EBE4',
  },
  checkoutBtn: {
    backgroundColor: '#4CAF50',
    borderRadius: 16, padding: 16,
  },
  checkoutBtnInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  checkoutBtnText: { color: '#fff', fontSize: 17, fontWeight: '900' },
  checkoutPill: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: 12, paddingVertical: 4,
    borderRadius: 20,
  },
  checkoutPillText: { color: '#fff', fontSize: 15, fontWeight: '800' },

  emptyContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  emptyIcon: { fontSize: 72, marginBottom: 16 },
  emptyTitle: { fontSize: 20, fontWeight: '800', color: '#1A1A1A', marginBottom: 8 },
  emptySubtitle: { fontSize: 14, color: '#888', textAlign: 'center', marginBottom: 24 },
  browseBtn: {
    backgroundColor: '#4CAF50', borderRadius: 14,
    paddingHorizontal: 32, paddingVertical: 14,
  },
  browseBtnText: { color: '#fff', fontSize: 15, fontWeight: '800' },
});
