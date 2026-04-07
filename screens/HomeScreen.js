import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import DATA from '../data/restaurant.json';
import { useCart } from '../components/CartContext';

const { restaurant, products } = DATA;

export default function HomeScreen({ navigation }) {
  const [activeCategory, setActiveCategory] = useState('Pizza');
  const { totalItems } = useCart();

  const filtered = products.filter((p) => p.category === activeCategory);

  const renderProduct = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={() => navigation.navigate('Order', { product: item })}
    >
      <View style={[styles.cardImageBox, { backgroundColor: item.bgColor }]}>
        <Text style={styles.cardEmoji}>{item.emoji}</Text>
      </View>
      <View style={styles.cardBody}>
        <Text style={styles.cardName} numberOfLines={2}>{item.name}</Text>
        <Text style={styles.cardPrice}>${item.basePrice.toFixed(2)}</Text>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => navigation.navigate('Order', { product: item })}
        >
          <Text style={styles.addBtnText}>Add</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconBtn}>
          <Text style={styles.iconBtnText}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Menu</Text>
        <TouchableOpacity style={styles.iconBtn}>
          <Text style={styles.iconBtnText}>🔍</Text>
        </TouchableOpacity>
      </View>

      {/* Restaurant Banner */}
      <View style={styles.restaurantCard}>
        <View style={styles.logoBox}>
          <Text style={styles.logoEmoji}>{restaurant.logo}</Text>
        </View>
        <View style={styles.restaurantInfo}>
          <Text style={styles.restaurantTagline}>{restaurant.tagline}</Text>
          <Text style={styles.restaurantName}>{restaurant.name}</Text>
          <View style={styles.ratingRow}>
            <Text style={styles.stars}>{'★'.repeat(5)}</Text>
            <Text style={styles.ratingCount}>{restaurant.reviewCount}</Text>
          </View>
          <View style={styles.badgeRow}>
            <View style={[styles.badge, styles.badgeOpen]}>
              <Text style={styles.badgeOpenText}>🏪  Open</Text>
            </View>
            <View style={[styles.badge, styles.badgeTime]}>
              <Text style={styles.badgeTimeText}>⏱  {restaurant.deliveryTime} Mins</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Category Tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryBar}
        contentContainerStyle={styles.categoryBarContent}
      >
        {restaurant.categories.map((cat) => (
          <TouchableOpacity
            key={cat}
            onPress={() => setActiveCategory(cat)}
            style={[styles.categoryTab, activeCategory === cat && styles.categoryTabActive]}
          >
            <Text style={[styles.categoryTabText, activeCategory === cat && styles.categoryTabTextActive]}>
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Product Grid */}
      <FlatList
        data={filtered}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.gridContent}
        columnWrapperStyle={styles.gridRow}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>No items in this category</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F0EBE4',
    backgroundColor: '#fff',
  },
  iconBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  iconBtnText: { fontSize: 22, color: '#555' },
  headerTitle: { flex: 1, textAlign: 'center', fontSize: 17, fontWeight: '800', color: '#1A1A1A' },

  restaurantCard: {
    flexDirection: 'row',
    padding: 14,
    gap: 12,
    borderBottomWidth: 8,
    borderBottomColor: '#F8F5F0',
  },
  logoBox: {
    width: 64, height: 64, borderRadius: 32,
    backgroundColor: '#fff', borderWidth: 2, borderColor: '#E8E0D8',
    alignItems: 'center', justifyContent: 'center',
  },
  logoEmoji: { fontSize: 28 },
  restaurantInfo: { flex: 1 },
  restaurantTagline: { fontSize: 11, color: '#888', marginBottom: 2 },
  restaurantName: { fontSize: 18, fontWeight: '800', color: '#1A1A1A', marginBottom: 4 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 8 },
  stars: { color: '#F4A261', fontSize: 14 },
  ratingCount: { fontSize: 12, color: '#888' },
  badgeRow: { flexDirection: 'row', gap: 8 },
  badge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 12 },
  badgeOpen: { backgroundColor: '#4CAF50' },
  badgeOpenText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  badgeTime: { backgroundColor: '#F0EBE4' },
  badgeTimeText: { color: '#555', fontSize: 11, fontWeight: '700' },

  categoryBar: { borderBottomWidth: 1, borderBottomColor: '#F0EBE4' },
  categoryBarContent: { paddingHorizontal: 8 },
  categoryTab: {
    paddingHorizontal: 16, paddingVertical: 12,
    borderBottomWidth: 2, borderBottomColor: 'transparent',
  },
  categoryTabActive: { borderBottomColor: '#4CAF50' },
  categoryTabText: { fontSize: 14, fontWeight: '500', color: '#888' },
  categoryTabTextActive: { color: '#4CAF50', fontWeight: '800' },

  gridContent: { padding: 12 },
  gridRow: { gap: 12 },
  card: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F0EBE4',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
  },
  cardImageBox: {
    height: 110,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardEmoji: { fontSize: 52 },
  cardBody: { padding: 10 },
  cardName: { fontSize: 13, fontWeight: '700', color: '#1A1A1A', marginBottom: 3, lineHeight: 18 },
  cardPrice: { fontSize: 14, fontWeight: '800', color: '#4CAF50', marginBottom: 8 },
  addBtn: {
    backgroundColor: '#4CAF50',
    borderRadius: 10,
    paddingVertical: 8,
    alignItems: 'center',
  },
  addBtnText: { color: '#fff', fontSize: 13, fontWeight: '800' },

  emptyBox: { flex: 1, alignItems: 'center', padding: 40 },
  emptyText: { color: '#bbb', fontSize: 14 },
});
