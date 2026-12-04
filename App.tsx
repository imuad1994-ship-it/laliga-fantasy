import React, { useState } from "react";
import {
  SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity,
  View
} from "react-native";

type Tab = "الرئيسية" | "المباريات" | "الفانتازي" | "الأخبار" | "حسابي";

const tabs: Tab[] = ["الرئيسية", "المباريات", "الفانتازي", "الأخبار", "حسابي"];

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>("الرئيسية");

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <View>
          <Text style={styles.kicker}>منصة كرة القدم الإسبانية</Text>
          <Text style={styles.brand}>ARENA <Text style={styles.brandAccent}>⚽</Text></Text>
        </View>
        <View style={styles.seasonPill}><Text style={styles.seasonText}>موسم 2026 / 2027</Text></View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {activeTab === "الرئيسية" ? <Home /> : <Section tab={activeTab} />}
      </ScrollView>

      <View style={styles.nav}>
        {tabs.map((tab) => (
          <TouchableOpacity key={tab} style={styles.navItem} onPress={() => setActiveTab(tab)}>
            <Text style={[styles.navLabel, activeTab === tab && styles.navActive]}>{tab}</Text>
            <View style={[styles.navDot, activeTab === tab && styles.navDotActive]} />
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

function Home() {
  return (
    <>
      <View style={styles.hero}>
        <Text style={styles.heroEyebrow}>مرحباً بك في</Text>
        <Text style={styles.heroTitle}>عالم الليغا،{ "\n" }بين يديك.</Text>
        <Text style={styles.heroText}>تابع المباريات، اكتشف أخبار الأندية، ونافس أصدقاءك في الفانتازي.</Text>
        <View style={styles.heroButton}><Text style={styles.heroButtonText}>اكتشف الفانتازي  ←</Text></View>
        <Text style={styles.heroNote}>واجهة تجريبية أولية • البيانات الحية ستُربط لاحقاً</Text>
      </View>

      <View style={styles.sectionHeading}>
        <Text style={styles.sectionTitle}>مركز المباريات</Text>
        <Text style={styles.sectionLink}>كل المباريات</Text>
      </View>
      <View style={styles.matchCard}>
        <View style={styles.matchTop}><Text style={styles.live}>● قادمة</Text><Text style={styles.matchDate}>الجولة القادمة</Text></View>
        <View style={styles.teams}>
          <Team name="ريال مدريد" short="RMA" />
          <View style={styles.vs}><Text style={styles.vsText}>VS</Text><Text style={styles.matchTime}>20:00</Text></View>
          <Team name="برشلونة" short="BAR" />
        </View>
        <Text style={styles.matchFooter}>موعد تجريبي — سيتم ربط جدول المباريات الرسمي</Text>
      </View>

      <View style={styles.sectionHeading}>
        <Text style={styles.sectionTitle}>أقسام المنصة</Text>
        <Text style={styles.sectionLink}>استكشف</Text>
      </View>
      <View style={styles.featureGrid}>
        <Feature icon="🏆" title="الفانتازي" subtitle="كوّن فريقك واجمع النقاط" />
        <Feature icon="📊" title="الإحصائيات" subtitle="أرقام اللاعبين والأندية" />
        <Feature icon="📰" title="الأخبار" subtitle="آخر أخبار الليغا" />
        <Feature icon="🔔" title="التنبيهات" subtitle="لا تفوّت أي لحظة" />
      </View>
    </>
  );
}

function Team({ name, short }: { name: string; short: string }) {
  return <View style={styles.team}><View style={styles.crest}><Text style={styles.crestText}>{short}</Text></View><Text style={styles.teamName}>{name}</Text></View>;
}

function Feature({ icon, title, subtitle }: { icon: string; title: string; subtitle: string }) {
  return <View style={styles.feature}><Text style={styles.featureIcon}>{icon}</Text><Text style={styles.featureTitle}>{title}</Text><Text style={styles.featureSubtitle}>{subtitle}</Text></View>;
}

function Section({ tab }: { tab: Tab }) {
  const descriptions: Record<Tab, string> = {
    "الرئيسية": "",
    "المباريات": "جدول المباريات والنتائج المباشرة وترتيب الدوري.",
    "الفانتازي": "أنشئ تشكيلتك، اختر القائد، تابع النقاط ونافس في الترتيب.",
    "الأخبار": "أخبار الليغا، الانتقالات، الإصابات والتقارير.",
    "حسابي": "إعدادات اللغة والتنبيهات والملف الشخصي. التسجيل والدفع سيضافان في المرحلة الأخيرة."
  };
  return (
    <View style={styles.sectionPage}>
      <Text style={styles.pageEyebrow}>LALIGA FANTASY ARENA</Text>
      <Text style={styles.pageTitle}>{tab}</Text>
      <Text style={styles.pageDescription}>{descriptions[tab]}</Text>
      <View style={styles.comingSoon}><Text style={styles.comingSoonTitle}>هذا القسم قيد التجهيز</Text><Text style={styles.comingSoonText}>سنضيف الوظائف والبيانات الحقيقية ونختبرها قبل الانتقال للقسم التالي.</Text></View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#080D18" },
  header: { paddingHorizontal: 22, paddingTop: 14, paddingBottom: 18, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  kicker: { color: "#91A0B8", fontSize: 11, textAlign: "left", letterSpacing: 1 },
  brand: { color: "#FFFFFF", fontSize: 25, fontWeight: "900", letterSpacing: 2 },
  brandAccent: { color: "#D8FF3E" },
  seasonPill: { borderWidth: 1, borderColor: "#29354A", borderRadius: 20, paddingHorizontal: 11, paddingVertical: 7 },
  seasonText: { color: "#C3CDDA", fontSize: 10 },
  content: { paddingHorizontal: 18, paddingBottom: 26 },
  hero: { backgroundColor: "#17243A", borderRadius: 22, padding: 22, marginBottom: 25, overflow: "hidden" },
  heroEyebrow: { color: "#D8FF3E", fontSize: 12, fontWeight: "700", textAlign: "left" },
  heroTitle: { color: "#FFFFFF", fontSize: 34, fontWeight: "900", lineHeight: 42, textAlign: "left", marginTop: 10 },
  heroText: { color: "#C4CFDF", fontSize: 13, lineHeight: 22, textAlign: "left", marginTop: 10, maxWidth: 280 },
  heroButton: { alignSelf: "flex-start", backgroundColor: "#D8FF3E", borderRadius: 12, paddingHorizontal: 15, paddingVertical: 11, marginTop: 18 },
  heroButtonText: { color: "#111827", fontWeight: "900", fontSize: 12 },
  heroNote: { color: "#8795AA", fontSize: 9, marginTop: 16, textAlign: "left" },
  sectionHeading: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12, marginTop: 3 },
  sectionTitle: { color: "#FFFFFF", fontSize: 17, fontWeight: "800" },
  sectionLink: { color: "#D8FF3E", fontSize: 11 },
  matchCard: { backgroundColor: "#111A2A", borderColor: "#243149", borderWidth: 1, borderRadius: 18, padding: 16, marginBottom: 24 },
  matchTop: { flexDirection: "row", justifyContent: "space-between" },
  live: { color: "#D8FF3E", fontSize: 10, fontWeight: "700" },
  matchDate: { color: "#8795AA", fontSize: 10 },
  teams: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 20, marginBottom: 16 },
  team: { alignItems: "center", width: 90 },
  crest: { width: 44, height: 44, borderRadius: 14, backgroundColor: "#243149", alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: "#3A4963" },
  crestText: { color: "#FFFFFF", fontSize: 11, fontWeight: "900" },
  teamName: { color: "#E8EDF5", fontSize: 11, fontWeight: "700", marginTop: 8 },
  vs: { alignItems: "center" },
  vsText: { color: "#73829A", fontWeight: "900", fontSize: 12 },
  matchTime: { color: "#FFFFFF", fontSize: 17, fontWeight: "900", marginTop: 5 },
  matchFooter: { color: "#7E8CA2", fontSize: 9, textAlign: "center" },
  featureGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  feature: { width: "48%", backgroundColor: "#111A2A", borderRadius: 16, borderWidth: 1, borderColor: "#243149", padding: 14, minHeight: 112 },
  featureIcon: { fontSize: 21, marginBottom: 8 },
  featureTitle: { color: "#FFFFFF", fontSize: 13, fontWeight: "800", textAlign: "left" },
  featureSubtitle: { color: "#8795AA", fontSize: 10, marginTop: 5, textAlign: "left" },
  nav: { flexDirection: "row", justifyContent: "space-around", alignItems: "center", backgroundColor: "#0D1524", borderTopWidth: 1, borderTopColor: "#202C40", paddingTop: 12, paddingBottom: 10 },
  navItem: { alignItems: "center", minWidth: 55 },
  navLabel: { color: "#7E8CA2", fontSize: 10, fontWeight: "600" },
  navActive: { color: "#D8FF3E", fontWeight: "900" },
  navDot: { width: 4, height: 4, borderRadius: 2, backgroundColor: "transparent", marginTop: 5 },
  navDotActive: { backgroundColor: "#D8FF3E" },
  sectionPage: { minHeight: 500, paddingTop: 30 },
  pageEyebrow: { color: "#D8FF3E", fontSize: 10, letterSpacing: 2, textAlign: "left" },
  pageTitle: { color: "#FFFFFF", fontSize: 30, fontWeight: "900", marginTop: 12, textAlign: "left" },
  pageDescription: { color: "#A7B3C5", fontSize: 14, lineHeight: 24, marginTop: 10, textAlign: "left" },
  comingSoon: { backgroundColor: "#111A2A", borderColor: "#243149", borderWidth: 1, borderRadius: 16, padding: 18, marginTop: 28 },
  comingSoonTitle: { color: "#FFFFFF", fontSize: 15, fontWeight: "800", textAlign: "left" },
  comingSoonText: { color: "#8795AA", fontSize: 12, lineHeight: 20, marginTop: 8, textAlign: "left" }
});