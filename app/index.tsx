import { colors } from "@/config/colors";
import { getAllMedia } from "@/services/media-library";
import * as MediaLibrary from "expo-media-library";
import { useRouter } from "expo-router";
import {
  AlertTriangle,
  FolderOpen,
  ImageIcon,
  Shield,
} from "lucide-react-native";
import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type PermissionStatus =
  | "loading"
  | "undetermined"
  | "granted"
  | "limited"
  | "denied";

export default function Index() {
  const router = useRouter();
  const [permissionStatus, setPermissionStatus] =
    useState<PermissionStatus>("loading");

  const checkPermission = useCallback(async () => {
    const { status, accessPrivileges } =
      await MediaLibrary.getPermissionsAsync();

    if (status === "granted") {
      // Check if user granted full or limited access
      if (accessPrivileges === "limited") {
        setPermissionStatus("limited");
      } else {
        console.log("getting media");
        setPermissionStatus("granted");
        // Navigate to home after a brief moment
        // setTimeout(() => {
        //   router.replace("/home");
        // }, 500);

        getAllMedia();
      }
    } else if (status === "denied") {
      setPermissionStatus("denied");
    } else {
      setPermissionStatus("undetermined");
    }
  }, []);

  useEffect(() => {
    checkPermission();
  }, [checkPermission]);

  const requestPermission = async () => {
    setPermissionStatus("loading");

    const { status, accessPrivileges } =
      await MediaLibrary.requestPermissionsAsync();

    if (status === "granted") {
      if (accessPrivileges === "limited") {
        setPermissionStatus("limited");
      } else {
        setPermissionStatus("granted");
        router.replace("/home");
      }
    } else {
      setPermissionStatus("denied");
    }
  };

  const openSettings = () => {
    Linking.openSettings();
  };

  if (permissionStatus === "loading") {
    return (
      <View style={styles.pageContainer}>
        <ActivityIndicator size="large" color={colors.lightBlue} />
        <Text style={styles.loadingText}>Checking permissions...</Text>
      </View>
    );
  }

  if (permissionStatus === "granted") {
    return (
      <View style={styles.pageContainer}>
        <ActivityIndicator size="large" color={colors.green} />
        <Text style={styles.loadingText}>Loading your media...</Text>
      </View>
    );
  }

  if (permissionStatus === "limited") {
    return (
      <View style={styles.pageContainer}>
        <View style={styles.iconContainer}>
          <View style={[styles.iconCircle, styles.warningIconCircle]}>
            <AlertTriangle size={64} color={colors.yellow} strokeWidth={1.5} />
          </View>
        </View>

        <Text style={styles.title}>Limited Access Detected</Text>

        <Text style={styles.description}>
          You have only granted access to selected photos. Space Saver requires
          access to all photos and videos to help you organize and free up
          storage space effectively.
        </Text>

        <View style={styles.warningBox}>
          <AlertTriangle size={20} color={colors.yellow} />
          <Text style={styles.warningBoxText}>
            The app cannot function properly with limited media access. Please
            grant full access to continue.
          </Text>
        </View>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={openSettings}
          activeOpacity={0.8}
        >
          <Text style={styles.primaryButtonText}>Open Settings</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={checkPermission}
          activeOpacity={0.8}
        >
          <Text style={styles.secondaryButtonText}>Check Again</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.pageContainer}>
      <View style={styles.iconContainer}>
        <View style={styles.iconCircle}>
          <FolderOpen size={64} color={colors.lightBlue} strokeWidth={1.5} />
        </View>
      </View>

      <Text style={styles.title}>Access Your Photos & Videos</Text>

      <Text style={styles.description}>
        Space Saver needs access to your media library to help you organize and
        free up storage space on your device.
      </Text>

      <View style={styles.featureList}>
        <View style={styles.featureItem}>
          <ImageIcon size={24} color={colors.darkBlue} />
          <Text style={styles.featureText}>
            View and organize photos by month
          </Text>
        </View>
        <View style={styles.featureItem}>
          <Shield size={24} color={colors.darkBlue} />
          <Text style={styles.featureText}>
            Your media stays private and secure
          </Text>
        </View>
      </View>

      {permissionStatus === "undetermined" ? (
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={requestPermission}
          activeOpacity={0.8}
        >
          <Text style={styles.primaryButtonText}>Allow Access</Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.deniedContainer}>
          <Text style={styles.deniedText}>
            Permission was denied. Please enable access in your device settings
            to use this app.
          </Text>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={openSettings}
            activeOpacity={0.8}
          >
            <Text style={styles.primaryButtonText}>Open Settings</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={checkPermission}
            activeOpacity={0.8}
          >
            <Text style={styles.secondaryButtonText}>Check Again</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  pageContainer: {
    flex: 1,
    backgroundColor: colors.white,
    paddingHorizontal: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  iconContainer: {
    marginBottom: 32,
  },
  iconCircle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: colors.superWhite,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: colors.graphite,
    textAlign: "center",
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: colors.graphite,
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 32,
    opacity: 0.8,
  },
  featureList: {
    width: "100%",
    marginBottom: 40,
    gap: 16,
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    paddingHorizontal: 16,
  },
  featureText: {
    fontSize: 15,
    color: colors.graphite,
    flex: 1,
  },
  primaryButton: {
    backgroundColor: colors.lightBlue,
    paddingVertical: 16,
    paddingHorizontal: 48,
    borderRadius: 12,
    width: "100%",
    alignItems: "center",
  },
  primaryButtonText: {
    color: colors.superWhite,
    fontSize: 18,
    fontWeight: "600",
  },
  secondaryButton: {
    paddingVertical: 16,
    paddingHorizontal: 48,
    width: "100%",
    alignItems: "center",
  },
  secondaryButtonText: {
    color: colors.lightBlue,
    fontSize: 16,
    fontWeight: "500",
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: colors.graphite,
    opacity: 0.7,
  },
  deniedContainer: {
    width: "100%",
    alignItems: "center",
  },
  deniedText: {
    fontSize: 14,
    color: colors.red,
    textAlign: "center",
    marginBottom: 24,
    lineHeight: 20,
  },
  warningIconCircle: {
    backgroundColor: colors.backgroundYellow,
  },
  warningBox: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: colors.backgroundYellow,
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
    width: "100%",
    gap: 12,
    borderWidth: 1,
    borderColor: colors.yellow,
  },
  warningBoxText: {
    flex: 1,
    fontSize: 14,
    color: colors.graphite,
    lineHeight: 20,
  },
});
