import React, { useEffect, useMemo, useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

const routes = [
  {
    id: 'sahil',
    title: 'Sahil Eskizi',
    category: 'Sakin',
    duration: '35 dk',
    color: '#68d5c8',
    description: 'Gün batımı, açık renkler ve sade kartlardan ilham alan kısa yürüyüş rotası.',
    stops: ['Sahil yolu', 'Küçük kahve noktası', 'Fotoğraf molası']
  },
  {
    id: 'atolye',
    title: 'Atölye Günü',
    category: 'Yaratıcı',
    duration: '50 dk',
    color: '#ffb454',
    description: 'Mood board tarafındaki üretken ve sıcak renk hissini günlük plana taşır.',
    stops: ['Eskiz defteri', 'Malzeme alışverişi', 'Mini üretim molası']
  },
  {
    id: 'kampus',
    title: 'Kampüs Odak',
    category: 'Odak',
    duration: '25 dk',
    color: '#a7c7ff',
    description: 'Daha düzenli, net ve çalışmaya uygun bir mikro rota önerisi.',
    stops: ['Sessiz alan', 'Not çıkarma', 'Kısa yürüyüş']
  }
];

function NavButton({ active, label, onPress }) {
  return (
    <Pressable onPress={onPress} style={[styles.navButton, active && styles.navButtonActive]}>
      <Text style={[styles.navText, active && styles.navTextActive]}>{label}</Text>
    </Pressable>
  );
}

function RouteCard({ route, onPress }) {
  return (
    <Pressable onPress={onPress} style={styles.routeCard}>
      <View style={[styles.routeAccent, { backgroundColor: route.color }]} />
      <View style={styles.routeContent}>
        <View style={styles.routeHeader}>
          <Text style={styles.routeTitle}>{route.title}</Text>
          <Text style={styles.routeDuration}>{route.duration}</Text>
        </View>
        <Text style={styles.routeCategory}>{route.category}</Text>
        <Text style={styles.routeDescription}>{route.description}</Text>
      </View>
    </Pressable>
  );
}

function HomeScreen({ loading, hasError, onRetry, onOpenDetail }) {
  if (loading) {
    return (
      <View style={styles.stateBox}>
        <Text style={styles.stateTitle}>Rotalar yükleniyor</Text>
        <Text style={styles.stateText}>Mood board renkleri ve örnek rotalar hazırlanıyor.</Text>
      </View>
    );
  }

  if (hasError) {
    return (
      <View style={styles.stateBox}>
        <Text style={styles.stateTitle}>Bir şey ters gitti</Text>
        <Text style={styles.stateText}>Mock veri akışı hata durumunu göstermek için durduruldu.</Text>
        <Pressable onPress={onRetry} style={styles.secondaryButton}>
          <Text style={styles.secondaryButtonText}>Tekrar Dene</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <Text style={styles.sectionTitle}>Önerilen Rotalar</Text>
      <Text style={styles.bodyText}>
        Pinterest panosundaki renk, tempo ve yaşam tarzı hissi küçük günlük rotalara çevrildi.
      </Text>
      <View style={styles.routeList}>
        {routes.map((route) => (
          <RouteCard key={route.id} route={route} onPress={() => onOpenDetail(route)} />
        ))}
      </View>
    </ScrollView>
  );
}

function DetailScreen({ route, onBack }) {
  if (!route) {
    return (
      <View style={styles.stateBox}>
        <Text style={styles.stateTitle}>Henüz rota seçilmedi</Text>
        <Pressable onPress={onBack} style={styles.secondaryButton}>
          <Text style={styles.secondaryButtonText}>Keşfe Dön</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <Pressable onPress={onBack} style={styles.backButton}>
        <Text style={styles.backButtonText}>Geri</Text>
      </Pressable>
      <View style={[styles.detailHero, { borderColor: route.color }]}>
        <View style={[styles.detailDot, { backgroundColor: route.color }]} />
        <Text style={styles.detailTitle}>{route.title}</Text>
        <Text style={styles.routeCategory}>{route.category} / {route.duration}</Text>
        <Text style={styles.detailText}>{route.description}</Text>
      </View>
      <Text style={styles.sectionTitle}>Akış</Text>
      {route.stops.map((stop, index) => (
        <View key={stop} style={styles.stopRow}>
          <Text style={styles.stopIndex}>{index + 1}</Text>
          <Text style={styles.stopText}>{stop}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

function PlanScreen({ plans, onAddPlan }) {
  const [note, setNote] = useState('');

  const submit = () => {
    const cleanNote = note.trim();
    if (!cleanNote) {
      return;
    }
    onAddPlan(cleanNote);
    setNote('');
  };

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <Text style={styles.sectionTitle}>Kendi Planım</Text>
      <Text style={styles.bodyText}>Form ekranı, kullanıcıdan kısa bir rota notu alır ve listeye ekler.</Text>
      <TextInput
        value={note}
        onChangeText={setNote}
        placeholder="Örn: kampüste 20 dakikalık odak yürüyüşü"
        placeholderTextColor="#737d8b"
        style={styles.input}
      />
      <Pressable onPress={submit} style={styles.primaryButton}>
        <Text style={styles.primaryButtonText}>Plan Ekle</Text>
      </Pressable>

      <View style={styles.planList}>
        {plans.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>Henüz plan yok</Text>
            <Text style={styles.emptyText}>Bu alan empty state göstermek için boş başlıyor.</Text>
          </View>
        ) : (
          plans.map((plan) => (
            <View key={plan.id} style={styles.planItem}>
              <Text style={styles.planText}>{plan.text}</Text>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

export default function App() {
  const [activeScreen, setActiveScreen] = useState('home');
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [plans, setPlans] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);

  const summary = useMemo(() => `${routes.length} rota / ${plans.length} kişisel plan`, [plans.length]);

  const openDetail = (route) => {
    setSelectedRoute(route);
    setActiveScreen('detail');
  };

  const retry = () => {
    setHasError(false);
    setLoading(true);
    setTimeout(() => setLoading(false), 500);
  };

  const addPlan = (text) => {
    setPlans((currentPlans) => [{ id: Date.now().toString(), text }, ...currentPlans]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.kicker}>Challenge 01</Text>
          <Text style={styles.title}>MoodTrail</Text>
          <Text style={styles.subtitle}>{summary}</Text>
        </View>

        <View style={styles.nav}>
          <NavButton active={activeScreen === 'home'} label="Keşif" onPress={() => setActiveScreen('home')} />
          <NavButton active={activeScreen === 'detail'} label="Detay" onPress={() => setActiveScreen('detail')} />
          <NavButton active={activeScreen === 'plan'} label="Plan" onPress={() => setActiveScreen('plan')} />
        </View>

        <Pressable onPress={() => setHasError(true)} style={styles.errorToggle}>
          <Text style={styles.errorToggleText}>Hata durumunu simüle et</Text>
        </Pressable>

        {activeScreen === 'home' ? (
          <HomeScreen loading={loading} hasError={hasError} onRetry={retry} onOpenDetail={openDetail} />
        ) : null}
        {activeScreen === 'detail' ? (
          <DetailScreen route={selectedRoute} onBack={() => setActiveScreen('home')} />
        ) : null}
        {activeScreen === 'plan' ? <PlanScreen plans={plans} onAddPlan={addPlan} /> : null}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#111318'
  },
  container: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 36
  },
  header: {
    paddingBottom: 16
  },
  kicker: {
    color: '#68d5c8',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0,
    textTransform: 'uppercase'
  },
  title: {
    color: '#f7f4ec',
    fontSize: 34,
    fontWeight: '900',
    letterSpacing: 0,
    marginTop: 5
  },
  subtitle: {
    color: '#aeb6c2',
    fontSize: 14,
    marginTop: 6
  },
  nav: {
    backgroundColor: '#1a1f28',
    borderRadius: 8,
    flexDirection: 'row',
    gap: 5,
    padding: 5
  },
  navButton: {
    alignItems: 'center',
    borderRadius: 6,
    flex: 1,
    paddingVertical: 10
  },
  navButtonActive: {
    backgroundColor: '#2a3442'
  },
  navText: {
    color: '#8d98a8',
    fontSize: 13,
    fontWeight: '800'
  },
  navTextActive: {
    color: '#f7f4ec'
  },
  errorToggle: {
    alignSelf: 'flex-start',
    borderColor: '#384250',
    borderRadius: 8,
    borderWidth: 1,
    marginTop: 12,
    paddingHorizontal: 12,
    paddingVertical: 8
  },
  errorToggleText: {
    color: '#ffbd77',
    fontSize: 12,
    fontWeight: '800'
  },
  screen: {
    paddingBottom: 30,
    paddingTop: 18
  },
  sectionTitle: {
    color: '#f7f4ec',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 0
  },
  bodyText: {
    color: '#aeb6c2',
    fontSize: 14,
    lineHeight: 21,
    marginTop: 7
  },
  routeList: {
    gap: 12,
    marginTop: 16
  },
  routeCard: {
    backgroundColor: '#1a1f28',
    borderColor: '#2d3542',
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    overflow: 'hidden'
  },
  routeAccent: {
    width: 8
  },
  routeContent: {
    flex: 1,
    padding: 14
  },
  routeHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  routeTitle: {
    color: '#f7f4ec',
    flex: 1,
    fontSize: 17,
    fontWeight: '900'
  },
  routeDuration: {
    color: '#ffbd77',
    fontSize: 12,
    fontWeight: '800'
  },
  routeCategory: {
    color: '#68d5c8',
    fontSize: 12,
    fontWeight: '900',
    marginTop: 5,
    textTransform: 'uppercase'
  },
  routeDescription: {
    color: '#aeb6c2',
    fontSize: 13,
    lineHeight: 19,
    marginTop: 8
  },
  stateBox: {
    backgroundColor: '#1a1f28',
    borderColor: '#2d3542',
    borderRadius: 8,
    borderWidth: 1,
    marginTop: 18,
    padding: 18
  },
  stateTitle: {
    color: '#f7f4ec',
    fontSize: 19,
    fontWeight: '900'
  },
  stateText: {
    color: '#aeb6c2',
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8
  },
  secondaryButton: {
    alignItems: 'center',
    backgroundColor: '#2a3442',
    borderRadius: 8,
    marginTop: 14,
    paddingVertical: 12
  },
  secondaryButtonText: {
    color: '#f7f4ec',
    fontSize: 14,
    fontWeight: '900'
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 12
  },
  backButtonText: {
    color: '#68d5c8',
    fontSize: 14,
    fontWeight: '900'
  },
  detailHero: {
    backgroundColor: '#1a1f28',
    borderRadius: 8,
    borderWidth: 1,
    padding: 18
  },
  detailDot: {
    borderRadius: 8,
    height: 16,
    width: 16
  },
  detailTitle: {
    color: '#f7f4ec',
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 0,
    marginTop: 16
  },
  detailText: {
    color: '#c5ccd6',
    fontSize: 15,
    lineHeight: 23,
    marginTop: 14
  },
  stopRow: {
    alignItems: 'center',
    backgroundColor: '#1a1f28',
    borderColor: '#2d3542',
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 12,
    marginTop: 10,
    padding: 13
  },
  stopIndex: {
    color: '#111318',
    backgroundColor: '#68d5c8',
    borderRadius: 8,
    fontSize: 13,
    fontWeight: '900',
    overflow: 'hidden',
    paddingHorizontal: 9,
    paddingVertical: 5
  },
  stopText: {
    color: '#f7f4ec',
    flex: 1,
    fontSize: 14,
    fontWeight: '800'
  },
  input: {
    backgroundColor: '#1a1f28',
    borderColor: '#2d3542',
    borderRadius: 8,
    borderWidth: 1,
    color: '#f7f4ec',
    fontSize: 14,
    marginTop: 16,
    padding: 14
  },
  primaryButton: {
    alignItems: 'center',
    backgroundColor: '#68d5c8',
    borderRadius: 8,
    marginTop: 10,
    paddingVertical: 14
  },
  primaryButtonText: {
    color: '#111318',
    fontSize: 15,
    fontWeight: '900'
  },
  planList: {
    gap: 10,
    marginTop: 16
  },
  emptyBox: {
    backgroundColor: '#1a1f28',
    borderColor: '#2d3542',
    borderRadius: 8,
    borderWidth: 1,
    padding: 16
  },
  emptyTitle: {
    color: '#f7f4ec',
    fontSize: 17,
    fontWeight: '900'
  },
  emptyText: {
    color: '#aeb6c2',
    fontSize: 13,
    marginTop: 6
  },
  planItem: {
    backgroundColor: '#1a1f28',
    borderColor: '#68d5c8',
    borderRadius: 8,
    borderWidth: 1,
    padding: 14
  },
  planText: {
    color: '#f7f4ec',
    fontSize: 14,
    fontWeight: '800'
  }
});
