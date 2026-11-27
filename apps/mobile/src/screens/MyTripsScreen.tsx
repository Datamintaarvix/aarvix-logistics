import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { THEME } from '../theme';
import { Package, MapPin, ArrowRight, Calendar, Truck } from 'lucide-react-native';

interface TripItem {
  id: string;
  lane: string;
  from: string;
  to: string;
  vehicle: string;
  date: string;
  fare: string;
  status: 'Delivered' | 'In Transit' | 'Scheduled';
  statusColor: string;
  statusBg: string;
}

const TRIPS_DATA: TripItem[] = [
  {
    id: 'ARVX-8812',
    lane: 'Bengaluru → Chennai',
    from: 'Bengaluru ORR Hub',
    to: 'Chennai Ambattur Hub',
    vehicle: '14 Ft Eicher Pro (4T)',
    date: '21 Oct, 14:30',
    fare: '₹14,850',
    status: 'Delivered',
    statusColor: '#166534',
    statusBg: '#DCFCE7',
  },
  {
    id: 'ARVX-8790',
    lane: 'Chennai → Hyderabad',
    from: 'Chennai Port Container Yard',
    to: 'Hyderabad Uppal Terminal',
    vehicle: 'Tata 407 LCV (2.5T)',
    date: '18 Oct, 09:15',
    fare: '₹19,200',
    status: 'Delivered',
    statusColor: '#166534',
    statusBg: '#DCFCE7',
  },
  {
    id: 'ARVX-8654',
    lane: 'Bengaluru → Coimbatore',
    from: 'Peenya Industrial Area',
    to: 'Coimbatore SIDCO Phase II',
    vehicle: 'Tata Ace (1T)',
    date: '14 Oct, 11:00',
    fare: '₹9,450',
    status: 'Delivered',
    statusColor: '#166534',
    statusBg: '#DCFCE7',
  },
  {
    id: 'ARVX-8921',
    lane: 'Pune → Mumbai',
    from: 'Pune Chakan Zone',
    to: 'JNPT Port Navi Mumbai',
    vehicle: '19 Ft Container (7T)',
    date: 'Today, 08:00',
    fare: '₹12,600',
    status: 'In Transit',
    statusColor: '#1E40AF',
    statusBg: '#DBEAFE',
  },
];

export const MyTripsScreen: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'in_transit' | 'delivered'>('all');

  const filteredTrips = TRIPS_DATA.filter((trip) => {
    if (filter === 'in_transit') return trip.status === 'In Transit';
    if (filter === 'delivered') return trip.status === 'Delivered';
    return true;
  });

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTitleRow}>
          <Package color={THEME.colors.gold} size={24} />
          <Text style={styles.headerTitle}>My Trips</Text>
        </View>
        <Text style={styles.headerSub}>Live tracking & booking history</Text>
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterRow}>
        {(['all', 'in_transit', 'delivered'] as const).map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setFilter(tab)}
            style={[styles.filterTab, filter === tab && styles.filterTabActive]}
          >
            <Text style={[styles.filterText, filter === tab && styles.filterTextActive]}>
              {tab === 'all' ? 'All Trips' : tab === 'in_transit' ? 'In Transit' : 'Delivered'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Trip Cards */}
      {filteredTrips.map((trip) => (
        <View key={trip.id} style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.bookingId}>{trip.id}</Text>
            <View style={[styles.statusBadge, { backgroundColor: trip.statusBg }]}>
              <Text style={[styles.statusText, { color: trip.statusColor }]}>{trip.status}</Text>
            </View>
          </View>

          <View style={styles.routeContainer}>
            <View style={styles.routePoint}>
              <MapPin size={16} color={THEME.colors.forest} />
              <Text style={styles.routeText}>{trip.from}</Text>
            </View>
            <View style={styles.arrowRow}>
              <ArrowRight size={14} color="#87918A" />
            </View>
            <View style={styles.routePoint}>
              <MapPin size={16} color={THEME.colors.gold} />
              <Text style={styles.routeText}>{trip.to}</Text>
            </View>
          </View>

          <View style={styles.footerRow}>
            <View style={styles.metaCol}>
              <View style={styles.metaItem}>
                <Truck size={14} color="#666" />
                <Text style={styles.metaText}>{trip.vehicle}</Text>
              </View>
              <View style={styles.metaItem}>
                <Calendar size={14} color="#666" />
                <Text style={styles.metaText}>{trip.date}</Text>
              </View>
            </View>
            <Text style={styles.fareText}>{trip.fare}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F1',
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  header: {
    backgroundColor: THEME.colors.forestDark,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  headerTitle: {
    color: '#FFF',
    fontSize: 22,
    fontWeight: '800',
  },
  headerSub: {
    color: '#B5C4B9',
    fontSize: 13,
    marginTop: 4,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  filterTab: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#E5E7EB',
  },
  filterTabActive: {
    backgroundColor: THEME.colors.forest,
  },
  filterText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4B5563',
  },
  filterTextActive: {
    color: '#FFF',
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  bookingId: {
    fontFamily: 'monospace',
    fontWeight: '700',
    color: THEME.colors.forestDark,
    fontSize: 14,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
  },
  routeContainer: {
    backgroundColor: '#F9FAFB',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
  routePoint: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  arrowRow: {
    paddingLeft: 20,
    paddingVertical: 4,
  },
  routeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingTop: 10,
  },
  metaCol: {
    gap: 4,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontSize: 12,
    color: '#6B7280',
  },
  fareText: {
    fontSize: 18,
    fontWeight: '800',
    color: THEME.colors.forestDark,
  },
});
