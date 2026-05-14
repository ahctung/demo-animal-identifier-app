import * as ImagePicker from "expo-image-picker";
import { Alert } from "react-native";

export interface ImagePickerResult {
  success: boolean;
  uri?: string;
  base64?: string;
  mimeType?: string;
  error?: string;
}

async function requestPermissions(
  type: "camera" | "library"
): Promise<boolean> {
  if (type === "camera") {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        "Camera Permission Required",
        "Please allow camera access to take photos of animals and insects.",
        [{ text: "OK" }]
      );
      return false;
    }
  } else {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        "Photo Library Permission Required",
        "Please allow photo library access to select images of animals and insects.",
        [{ text: "OK" }]
      );
      return false;
    }
  }
  return true;
}

const imagePickerOptions: ImagePicker.ImagePickerOptions = {
  mediaTypes: ["images"],
  allowsEditing: true,
  aspect: [4, 3],
  quality: 0.8,
  base64: true,
};

export async function takePhoto(): Promise<ImagePickerResult> {
  const hasPermission = await requestPermissions("camera");
  if (!hasPermission) {
    return { success: false, error: "Camera permission denied" };
  }

  try {
    const result = await ImagePicker.launchCameraAsync(imagePickerOptions);

    if (result.canceled) {
      return { success: false, error: "Camera cancelled" };
    }

    const asset = result.assets[0];
    return {
      success: true,
      uri: asset.uri,
      base64: asset.base64 || undefined,
      mimeType: asset.mimeType || "image/jpeg",
    };
  } catch (error) {
    console.error("Camera error:", error);
    return {
      success: false,
      error: "Failed to take photo. Please try again.",
    };
  }
}

export async function pickFromGallery(): Promise<ImagePickerResult> {
  const hasPermission = await requestPermissions("library");
  if (!hasPermission) {
    return { success: false, error: "Photo library permission denied" };
  }

  try {
    const result = await ImagePicker.launchImageLibraryAsync(imagePickerOptions);

    if (result.canceled) {
      return { success: false, error: "Selection cancelled" };
    }

    const asset = result.assets[0];
    return {
      success: true,
      uri: asset.uri,
      base64: asset.base64 || undefined,
      mimeType: asset.mimeType || "image/jpeg",
    };
  } catch (error) {
    console.error("Gallery error:", error);
    return {
      success: false,
      error: "Failed to select image. Please try again.",
    };
  }
}
