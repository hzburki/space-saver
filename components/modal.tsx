import { colors, shadows } from "@/config/colors";
import { X } from "lucide-react-native";
import { ReactNode } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

interface ModalProps {
  visible: boolean;
  title: string;
  children: ReactNode;
  onClose: () => void;
}

export default function CustomModal({
  visible,
  title,
  children,
  onClose,
}: ModalProps) {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <Pressable style={styles.overlayTouchable} onPress={onClose} />
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>{title}</Text>
            <Pressable
              onPress={onClose}
              style={styles.closeButton}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <X size={24} color={colors.graphite} />
            </Pressable>
          </View>
          <View style={styles.modalBody}>{children}</View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  overlayTouchable: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  modalContent: {
    backgroundColor: colors.white,
    borderRadius: 12,
    width: "100%",
    maxWidth: 400,
    paddingVertical: 8,
    paddingHorizontal: 16,
    ...shadows,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.graphite,
  },
  closeButton: {
    padding: 4,
  },
  modalBody: {
    paddingTop: 12,
  },
});
