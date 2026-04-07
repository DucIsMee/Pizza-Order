import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';
import { useCart } from '../components/CartContext';

export default function OrderScreen({ route, navigation }) {
  const { product } = route.params;
  const { addToCart } = useCart();

  const defaultSize = product.sizes.find((s) => s.id === 'l') || product.sizes[0];
  const [selectedSize, setSelectedSize] = useState(defaultSize);
  const [selectedAddons, setSelectedAddons] = useState({});
  const [qty, setQty] = useState(1);

  const toggleAddon = (addon) => {
    setSelectedAddons((prev) => {
      const next = { ...prev };
      if (next[addon.id]) delete next[addon.id];
      else next[addon.id] = addon;
      return next;
    });
  };

  const addonsTotal = useMemo(
    () => Object.values(selectedAddons).reduce((s, a) => s + a.price, 0),
    [selectedAddons]
  );
  const unitPrice = selectedSize.price + addonsTotal;
  const totalPrice = unitPrice * qty;

  const handleAddToCart = () => {
    const item = {
      product,
      size: selectedSize,
      addons: Object.values(selectedAddons),
      qty,
      unitPrice,
      totalPrice,
    };
    addToCart(item);
    Alert.alert(
      '✅ Added to Cart!',
      `${product.name} (${qty}×) — $${totalPrice.toFixed(2)}`,
      [
        { text: 'View Cart', onPress: () => navigation.navigate('Cart') },
        { text: 'Continue', onPress: () => navigation.goBack() },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.closeBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.closeBtnText}>✕</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <View style={[styles.hero, { backgroundColor: product.bgColor }]}>
          <Text style={styles.heroEmoji}>{product.emoji}</Text>
        </View>

        {/* Product Info */}
        <View style={styles.body}>
          <Text style={styles.productName}>{product.name}</Text>
          <Text style={styles.productDesc}>{product.description}</Text>

          {/* Ingredients */}
          <View style={styles.tagsRow}>
            {product.ingredients.map((ing) => (
              <View key={ing} style={styles.tag}>
                <Text style={styles.tagText}>{ing}</Text>
              </View>
            ))}
          </View>

          {/* Size Selection */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionLabel}>Select Size</Text>
          </View>
          {product.sizes.map((size) => {
            const active = selectedSize.id === size.id;
            return (
              <TouchableOpacity
                key={size.id}
                style={[styles.optionRow, active && styles.optionRowActive]}
                onPress={() => setSelectedSize(size)}
                activeOpacity={0.7}
              >
                <View style={styles.optionLeft}>
                  <View style={[styles.radioOuter, active && styles.radioOuterActive]}>
                    {active && <View style={styles.radioInner} />}
                  </View>
                  <Text style={[styles.optionLabel, active && styles.optionLabelActive]}>
                    {size.label}
                  </Text>
                </View>
                <Text style={[styles.optionPrice, active && styles.optionPriceActive]}>
                  ${size.price.toFixed(2)}
                </Text>
              </TouchableOpacity>
            );
          })}

          {/* Add-ons */}
          <View style={[styles.sectionHeader, { marginTop: 8 }]}>
            <Text style={styles.sectionLabel}>Choose Add Ons</Text>
            <Text style={styles.sectionSubLabel}>Optional</Text>
          </View>
          {product.addons.map((addon) => {
            const active = !!selectedAddons[addon.id];
            return (
              <TouchableOpacity
                key={addon.id}
                style={[styles.optionRow, active && styles.optionRowActive]}
                onPress={() => toggleAddon(addon)}
                activeOpacity={0.7}
              >
                <View style={styles.optionLeft}>
                  <View style={[styles.checkboxOuter, active && styles.checkboxOuterActive]}>
                    {active && <Text style={styles.checkmark}>✓</Text>}
                  </View>
                  <Text style={[styles.optionLabel, active && styles.optionLabelActive]}>
                    {addon.label}
                  </Text>
                </View>
                <Text style={[styles.optionPrice, active && styles.optionPriceActive]}>
                  {addon.price === 0 ? 'Free' : `+$${addon.price.toFixed(2)}`}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Bottom spacer for the fixed bar */}
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Bottom Action Bar */}
      <View style={styles.bottomBar}>
        {/* Quantity */}
        <View style={styles.qtyControl}>
          <TouchableOpacity
            style={styles.qtyBtn}
            onPress={() => setQty((q) => Math.max(1, q - 1))}
          >
            <Text style={styles.qtyBtnText}>−</Text>
          </TouchableOpacity>
          <Text style={styles.qtyNum}>{qty}</Text>
          <TouchableOpacity style={styles.qtyBtn} onPress={() => setQty((q) => q + 1)}>
            <Text style={styles.qtyBtnText}>+</Text>
          </TouchableOpacity>
        </View>

        {/* Add Button */}
        <TouchableOpacity style={styles.addBtn} onPress={handleAddToCart} activeOpacity={0.85}>
          <Text style={styles.addBtnText}>Add  (${totalPrice.toFixed(2)})</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F0EBE4',
  },
  closeBtn: {
    width: 36, height: 36,
    alignItems: 'center', justifyContent: 'center',
  },
  closeBtnText: { fontSize: 20, color: '#555' },

  scroll: { flex: 1 },
  hero: {
    height: 220,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroEmoji: { fontSize: 100 },

  body: { padding: 16 },
  productName: { fontSize: 24, fontWeight: '900', color: '#1A1A1A', marginBottom: 8 },
  productDesc: { fontSize: 13, color: '#777', lineHeight: 20, marginBottom: 12 },

  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 4 },
  tag: {
    backgroundColor: '#F0F9F0',
    paddingHorizontal: 10, paddingVertical: 4,
    borderRadius: 20, borderWidth: 1, borderColor: '#C8E6C9',
  },
  tagText: { fontSize: 11, color: '#2E7D32', fontWeight: '600' },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F8F5F0',
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginHorizontal: -16,
    marginTop: 16,
    marginBottom: 4,
  },
  sectionLabel: { fontSize: 13, fontWeight: '800', color: '#555', textTransform: 'uppercase', letterSpacing: 0.5 },
  sectionSubLabel: { fontSize: 11, color: '#AAA', fontWeight: '600' },

  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginVertical: 2,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  optionRowActive: { backgroundColor: '#F0F9F0', borderColor: '#4CAF50' },
  optionLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },

  radioOuter: {
    width: 22, height: 22, borderRadius: 11,
    borderWidth: 2, borderColor: '#CCC',
    alignItems: 'center', justifyContent: 'center',
  },
  radioOuterActive: { borderColor: '#4CAF50' },
  radioInner: { width: 12, height: 12, borderRadius: 6, backgroundColor: '#4CAF50' },

  checkboxOuter: {
    width: 22, height: 22, borderRadius: 5,
    borderWidth: 2, borderColor: '#CCC',
    alignItems: 'center', justifyContent: 'center',
  },
  checkboxOuterActive: { borderColor: '#4CAF50', backgroundColor: '#4CAF50' },
  checkmark: { color: '#fff', fontSize: 13, fontWeight: '900' },

  optionLabel: { fontSize: 14, color: '#444', fontWeight: '600' },
  optionLabelActive: { color: '#1A1A1A', fontWeight: '700' },
  optionPrice: { fontSize: 14, color: '#888', fontWeight: '600' },
  optionPriceActive: { color: '#4CAF50', fontWeight: '800' },

  bottomBar: {
    flexDirection: 'row',
    padding: 12,
    paddingBottom: 20,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0EBE4',
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  qtyControl: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    borderRadius: 14,
    overflow: 'hidden',
  },
  qtyBtn: { width: 40, height: 48, alignItems: 'center', justifyContent: 'center' },
  qtyBtnText: { color: '#fff', fontSize: 20, fontWeight: '700' },
  qtyNum: { width: 32, textAlign: 'center', color: '#fff', fontSize: 16, fontWeight: '800' },
  addBtn: {
    flex: 1, backgroundColor: '#4CAF50',
    borderRadius: 14, height: 48,
    alignItems: 'center', justifyContent: 'center',
  },
  addBtnText: { color: '#fff', fontSize: 16, fontWeight: '800', letterSpacing: 0.3 },
});
