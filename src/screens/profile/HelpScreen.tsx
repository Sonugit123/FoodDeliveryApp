import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, TouchableOpacity } from 'react-native';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import { DrawerParamList } from '../../types/navigation';
import { Header } from '../../components/Header';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, SIZES, SHADOWS } from '../../constants/theme';

type DrawerProp = DrawerNavigationProp<DrawerParamList, 'Help'>;

interface FaqItem {
  id: string;
  q: string;
  a: string;
}

const FAQS: FaqItem[] = [
  { id: '1', q: 'How long does a refund take?', a: 'Refunds are typically processed in 3-5 business days depending on your bank and original payment method.' },
  { id: '2', q: 'My active order is delayed. What should I do?', a: 'You can check real-time delivery status under active orders. If the courier is stuck, feel free to contact support using the chat tool.' },
  { id: '3', q: 'Can I change my delivery address mid-order?', a: 'Once a restaurant starts preparing your order, the address cannot be changed. Please cancel and re-order if absolutely necessary.' }
];

export const HelpScreen = () => {
  const navigation = useNavigation<DrawerProp>();

  const renderFaqCard = ({ item }: { item: FaqItem }) => (
    <View style={styles.faqCard}>
      <Text style={styles.questionText}>❓ {item.q}</Text>
      <Text style={styles.answerText}>{item.a}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Header
        title="Help & Support"
        rightComponent={
          <TouchableOpacity
            onPress={() => {
              /*
                1. PROGRAMMATIC NAVIGATION DEMO: navigation.openDrawer()
              */
              navigation.openDrawer();
            }}
            activeOpacity={0.7}
            style={styles.menuButton}
          >
            <Ionicons name="menu" size={24} color={COLORS.primary} />
          </TouchableOpacity>
        }
      />

      <FlatList
        data={FAQS}
        keyExtractor={(item) => item.id}
        renderItem={renderFaqCard}
        ListHeaderComponent={() => (
          <View style={styles.topInfo}>
            <Text style={styles.supportEmoji}>💬</Text>
            <Text style={styles.supportTitle}>Need Help?</Text>
            <Text style={styles.supportSubtitle}>Check our FAQ guides below or contact our 24/7 customer helpline.</Text>
          </View>
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  menuButton: {
    padding: SPACING.xs,
  },
  topInfo: {
    alignItems: 'center',
    backgroundColor: COLORS.cardBackground,
    padding: SPACING.xl,
    borderRadius: 16,
    marginHorizontal: SPACING.md,
    marginTop: SPACING.md,
    marginBottom: SPACING.lg,
    ...SHADOWS.light,
  },
  supportEmoji: {
    fontSize: 48,
    marginBottom: SPACING.sm,
  },
  supportTitle: {
    fontSize: SIZES.h2,
    fontWeight: 'bold',
    color: COLORS.secondary,
  },
  supportSubtitle: {
    fontSize: SIZES.body2,
    color: COLORS.textLight,
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 20,
  },
  listContent: {
    paddingBottom: SPACING.lg,
  },
  faqCard: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    padding: SPACING.md,
    marginHorizontal: SPACING.md,
    marginVertical: SPACING.xs,
    ...SHADOWS.light,
  },
  questionText: {
    fontSize: SIZES.body1,
    fontWeight: 'bold',
    color: COLORS.secondary,
  },
  answerText: {
    fontSize: SIZES.body2,
    color: COLORS.text,
    marginTop: SPACING.sm,
    lineHeight: 20,
  },
});
export default HelpScreen;
