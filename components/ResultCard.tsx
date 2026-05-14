import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SpeciesInfo } from "../types/species";

interface ResultCardProps {
  data: SpeciesInfo;
  imageUri: string;
}

const { width } = Dimensions.get("window");

export default function ResultCard({ data, imageUri }: ResultCardProps) {
  const getConservationColor = (status: string) => {
    const lowerStatus = status.toLowerCase();
    if (lowerStatus.includes("least concern")) return "#22c55e";
    if (lowerStatus.includes("near threatened")) return "#eab308";
    if (lowerStatus.includes("vulnerable")) return "#f97316";
    if (lowerStatus.includes("endangered")) return "#ef4444";
    if (lowerStatus.includes("critically")) return "#dc2626";
    return "#6b7280";
  };

  const getCategoryIcon = (category: string): "bug" | "paw" | "help-circle" => {
    switch (category) {
      case "insect":
        return "bug";
      case "animal":
        return "paw";
      default:
        return "help-circle";
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: imageUri }} style={styles.image} />
        <View style={styles.categoryBadge}>
          <Ionicons
            name={getCategoryIcon(data.category)}
            size={16}
            color="#fff"
          />
          <Text style={styles.categoryText}>
            {data.category.charAt(0).toUpperCase() + data.category.slice(1)}
          </Text>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.commonName}>{data.commonName}</Text>
          <Text style={styles.scientificName}>{data.scientificName}</Text>
        </View>

        <View
          style={[
            styles.conservationBadge,
            { backgroundColor: getConservationColor(data.conservationStatus) },
          ]}
        >
          <Ionicons name="shield-checkmark" size={14} color="#fff" />
          <Text style={styles.conservationText}>{data.conservationStatus}</Text>
        </View>

        <Text style={styles.description}>{data.description}</Text>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="location" size={20} color="#0ea5e9" />
            <Text style={styles.sectionTitle}>Habitat</Text>
          </View>
          <Text style={styles.sectionContent}>{data.habitat}</Text>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="restaurant" size={20} color="#22c55e" />
            <Text style={styles.sectionTitle}>Diet</Text>
          </View>
          <Text style={styles.sectionContent}>{data.diet}</Text>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="walk" size={20} color="#f97316" />
            <Text style={styles.sectionTitle}>Behavior</Text>
          </View>
          <Text style={styles.sectionContent}>{data.behavior}</Text>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="bulb" size={20} color="#eab308" />
            <Text style={styles.sectionTitle}>Fun Facts</Text>
          </View>
          {data.funFacts.map((fact, index) => (
            <View key={index} style={styles.factItem}>
              <Text style={styles.factBullet}>•</Text>
              <Text style={styles.factText}>{fact}</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  imageContainer: {
    position: "relative",
    width: width,
    height: width * 0.75,
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  categoryBadge: {
    position: "absolute",
    top: 16,
    right: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(15, 23, 42, 0.8)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  categoryText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  content: {
    padding: 20,
  },
  header: {
    marginBottom: 12,
  },
  commonName: {
    fontSize: 28,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 4,
  },
  scientificName: {
    fontSize: 16,
    fontStyle: "italic",
    color: "#64748b",
  },
  conservationBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginBottom: 16,
  },
  conservationText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "600",
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: "#334155",
    marginBottom: 24,
  },
  section: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: "#0f172a",
  },
  sectionContent: {
    fontSize: 15,
    lineHeight: 22,
    color: "#475569",
  },
  factItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    marginBottom: 6,
  },
  factBullet: {
    fontSize: 15,
    color: "#eab308",
    fontWeight: "700",
  },
  factText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
    color: "#475569",
  },
});
