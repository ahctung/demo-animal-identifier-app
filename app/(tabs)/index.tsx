import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import ResultCard from "@/components/ResultCard";
import { pickFromGallery, takePhoto } from "@/services/imagePicker";
import { SpeciesInfo } from "@/types/species";

const { width } = Dimensions.get("window");

// Dummy data for demonstration
const DUMMY_SPECIES_DATA: SpeciesInfo = {
  category: "animal",
  commonName: "Red Fox",
  scientificName: "Vulpes vulpes",
  description:
    "The red fox is the largest of the true foxes and one of the most widely distributed members of the order Carnivora, being present across the entire Northern Hemisphere including most of North America, Europe and Asia, plus parts of North Africa.",
  habitat:
    "Red foxes are highly adaptable and can thrive in a wide variety of habitats including forests, grasslands, mountains, deserts, and urban areas. They prefer mixed vegetation communities and edge habitats where different ecosystems meet.",
  diet: "Red foxes are omnivorous and opportunistic feeders. Their diet includes small mammals (especially rodents), rabbits, birds, insects, fruits, and berries. In urban areas, they may also scavenge human food waste.",
  behavior:
    "Red foxes are primarily nocturnal or crepuscular hunters, though they may be active during the day in areas with little human disturbance. They are solitary hunters and use a characteristic high pounce to catch prey hidden in vegetation or snow.",
  funFacts: [
    "Red foxes can hear a mouse squeak from 100 feet away",
    "They use Earth's magnetic field to hunt prey under snow",
    "A fox's tail helps them balance and keeps them warm in winter",
    "They have excellent night vision and can see in near-total darkness",
  ],
  conservationStatus: "Least Concern",
};

type AppScreen = "home" | "preview" | "result";

export default function App() {
  const [screen, setScreen] = useState<AppScreen>("home");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleCamera = async () => {
    const result = await takePhoto();
    if (result.success && result.uri) {
      setSelectedImage(result.uri);
      setScreen("preview");
    }
  };

  const handleGallery = async () => {
    const result = await pickFromGallery();
    if (result.success && result.uri) {
      setSelectedImage(result.uri);
      setScreen("preview");
    }
  };

  const handleIdentify = () => {
    setIsAnalyzing(true);
    // Simulate API call delay
    setTimeout(() => {
      setIsAnalyzing(false);
      setScreen("result");
    }, 1500);
  };

  const handleReset = () => {
    setScreen("home");
    setSelectedImage(null);
  };

  const handleRetake = () => {
    setSelectedImage(null);
    setScreen("home");
  };

  // Result Screen
  if (screen === "result" && selectedImage) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="dark" />
        <View style={styles.resultHeader}>
          <TouchableOpacity style={styles.backButton} onPress={handleReset}>
            <Ionicons name="arrow-back" size={24} color="#0f172a" />
          </TouchableOpacity>
          <Text style={styles.resultHeaderTitle}>Identification Result</Text>
          <View style={styles.headerSpacer} />
        </View>
        <ResultCard data={DUMMY_SPECIES_DATA} imageUri={selectedImage} />
        <View style={styles.resultFooter}>
          <TouchableOpacity style={styles.newScanButton} onPress={handleReset}>
            <Ionicons name="scan" size={20} color="#fff" />
            <Text style={styles.newScanButtonText}>Identify Another</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // Preview Screen (after selecting image, before identifying)
  if (screen === "preview" && selectedImage) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="dark" />
        <View style={styles.resultHeader}>
          <TouchableOpacity style={styles.backButton} onPress={handleRetake}>
            <Ionicons name="arrow-back" size={24} color="#0f172a" />
          </TouchableOpacity>
          <Text style={styles.resultHeaderTitle}>Confirm Image</Text>
          <View style={styles.headerSpacer} />
        </View>

        <View style={styles.previewContainer}>
          <Image source={{ uri: selectedImage }} style={styles.previewImage} />
        </View>

        <View style={styles.previewActions}>
          <TouchableOpacity
            style={styles.retakeButton}
            onPress={handleRetake}
            disabled={isAnalyzing}
          >
            <Ionicons name="refresh" size={20} color="#64748b" />
            <Text style={styles.retakeButtonText}>Retake</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.identifyButton, isAnalyzing && styles.buttonDisabled]}
            onPress={handleIdentify}
            disabled={isAnalyzing}
          >
            {isAnalyzing ? (
              <>
                <ActivityIndicator size="small" color="#fff" />
                <Text style={styles.identifyButtonText}>Analyzing...</Text>
              </>
            ) : (
              <>
                <Ionicons name="search" size={20} color="#fff" />
                <Text style={styles.identifyButtonText}>Identify Species</Text>
              </>
            )}
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // Home Screen
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Ionicons name="leaf" size={32} color="#22c55e" />
        </View>
        <Text style={styles.appTitle}>Species Identifier</Text>
        <Text style={styles.appSubtitle}>
          Discover animals and insects with AI
        </Text>
      </View>

      <View style={styles.mainContent}>
        <View style={styles.illustrationContainer}>
          <View style={styles.illustrationCircle}>
            <View style={styles.iconRow}>
              <Ionicons name="bug" size={40} color="#f97316" />
              <Ionicons name="paw" size={48} color="#22c55e" />
              <Ionicons name="fish" size={40} color="#0ea5e9" />
            </View>
          </View>
        </View>

        <Text style={styles.instructions}>
          Take a photo or select an image from your gallery to identify any
          animal or insect species.
        </Text>

        <View style={styles.features}>
          <View style={styles.featureItem}>
            <Ionicons name="checkmark-circle" size={20} color="#22c55e" />
            <Text style={styles.featureText}>Scientific classification</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="checkmark-circle" size={20} color="#22c55e" />
            <Text style={styles.featureText}>Habitat and diet info</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="checkmark-circle" size={20} color="#22c55e" />
            <Text style={styles.featureText}>Conservation status</Text>
          </View>
        </View>
      </View>

      <View style={styles.actionButtons}>
        <TouchableOpacity style={styles.cameraButton} onPress={handleCamera}>
          <Ionicons name="camera" size={28} color="#fff" />
          <Text style={styles.cameraButtonText}>Take Photo</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.galleryButton} onPress={handleGallery}>
          <Ionicons name="images" size={24} color="#0ea5e9" />
          <Text style={styles.galleryButtonText}>Choose from Gallery</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  header: {
    alignItems: "center",
    paddingTop: 40,
    paddingBottom: 20,
  },
  logoContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#dcfce7",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  appTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 4,
  },
  appSubtitle: {
    fontSize: 16,
    color: "#64748b",
  },
  mainContent: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: "center",
  },
  illustrationContainer: {
    alignItems: "center",
    marginBottom: 32,
  },
  illustrationCircle: {
    width: width * 0.5,
    height: width * 0.5,
    borderRadius: (width * 0.5) / 2,
    backgroundColor: "#e0f2fe",
    justifyContent: "center",
    alignItems: "center",
  },
  iconRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  instructions: {
    fontSize: 16,
    color: "#475569",
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 24,
  },
  features: {
    gap: 12,
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    justifyContent: "center",
  },
  featureText: {
    fontSize: 15,
    color: "#334155",
  },
  actionButtons: {
    padding: 24,
    gap: 12,
  },
  cameraButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    backgroundColor: "#0ea5e9",
    height: 56,
    borderRadius: 16,
    shadowColor: "#0ea5e9",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  cameraButtonText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#fff",
  },
  galleryButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    backgroundColor: "#e0f2fe",
    height: 56,
    borderRadius: 16,
  },
  galleryButtonText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#0ea5e9",
  },
  resultHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#f1f5f9",
    justifyContent: "center",
    alignItems: "center",
  },
  resultHeaderTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#0f172a",
  },
  headerSpacer: {
    width: 44,
  },
  resultFooter: {
    padding: 20,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#e2e8f0",
  },
  newScanButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#0ea5e9",
    height: 52,
    borderRadius: 14,
  },
  newScanButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
  previewContainer: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
  },
  previewImage: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
  },
  previewActions: {
    flexDirection: "row",
    padding: 20,
    gap: 12,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#e2e8f0",
  },
  retakeButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#f1f5f9",
    height: 52,
    borderRadius: 14,
  },
  retakeButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#64748b",
  },
  identifyButton: {
    flex: 2,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#22c55e",
    height: 52,
    borderRadius: 14,
  },
  identifyButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
  buttonDisabled: {
    opacity: 0.7,
  },
});
