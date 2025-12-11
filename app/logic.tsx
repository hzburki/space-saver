import { Text, View } from "react-native";

export default function Logic() {
  return (
    <View>
      <Text>Logic</Text>
    </View>
  );
}

// import { Image } from "expo-image";
// import * as MediaLibrary from "expo-media-library";
// import { useEffect, useState } from "react";
// import {
//   Alert,
//   Pressable,
//   ScrollView,
//   StyleSheet,
//   Text,
//   View,
// } from "react-native";

// export default function Index() {
//   const [permissionResponse, requestPermission] = MediaLibrary.usePermissions();
//   const [assets, setAssets] = useState<MediaLibrary.Asset[]>([]);
//   const [selectedAssets, setSelectedAssets] = useState<Set<string>>(new Set());

//   useEffect(() => {
//     const askPermission = async () => {
//       if (permissionResponse?.status === "denied") {
//         Alert.alert("Permission to access photos was denied");
//       } else if (permissionResponse?.status !== "granted") {
//         await requestPermission();
//       }
//     };

//     askPermission();
//   }, [permissionResponse?.status, requestPermission]);

//   const getDataFromMediaLibrary = async () => {
//     const assetsResult = await MediaLibrary.getAssetsAsync({
//       first: 100,
//       sortBy: [MediaLibrary.SortBy.modificationTime],
//     });

//     console.log(JSON.stringify(assetsResult.assets, null, 2));
//     setAssets(assetsResult.assets);
//   };

//   const toggleAssetSelection = (assetId: string) => {
//     setSelectedAssets((prev) => {
//       const newSet = new Set(prev);
//       if (newSet.has(assetId)) {
//         newSet.delete(assetId);
//       } else {
//         newSet.add(assetId);
//       }
//       return newSet;
//     });
//   };

//   const deleteSelectedAssets = async () => {
//     if (selectedAssets.size === 0) {
//       Alert.alert("No Selection", "Please select assets to delete");
//       return;
//     }

//     const selectedAssetsList = assets.filter((asset) =>
//       selectedAssets.has(asset.id)
//     );

//     Alert.alert(
//       "Delete Multiple Assets",
//       `Are you sure you want to delete ${selectedAssets.size} asset(s)?`,
//       [
//         {
//           text: "Cancel",
//           style: "cancel",
//         },
//         {
//           text: "Delete",
//           style: "destructive",
//           onPress: async () => {
//             try {
//               const deleted = await MediaLibrary.deleteAssetsAsync(
//                 selectedAssetsList
//               );
//               if (deleted) {
//                 // Remove deleted assets from the local state
//                 setAssets((prevAssets) =>
//                   prevAssets.filter((a) => !selectedAssets.has(a.id))
//                 );
//                 // Clear selection
//                 setSelectedAssets(new Set());
//                 Alert.alert(
//                   "Success",
//                   `${selectedAssets.size} asset(s) deleted successfully`
//                 );
//               } else {
//                 Alert.alert("Error", "Failed to delete assets");
//               }
//             } catch (error) {
//               Alert.alert("Error", `Failed to delete assets: ${error}`);
//             }
//           },
//         },
//       ]
//     );
//   };

//   return (
//     <View style={styles.container}>
//       <ScrollView
//         contentContainerStyle={styles.scrollContent}
//         style={styles.scrollView}
//       >
//         <Text>Space Saver App</Text>
//         <Text>Permission: {permissionResponse?.status}</Text>

//         <Pressable
//           style={{
//             marginTop: 10,
//             backgroundColor: "lightblue",
//             padding: 10,
//             borderRadius: 5,
//           }}
//           onPress={getDataFromMediaLibrary}
//         >
//           <Text>Get Data from Media Library</Text>
//         </Pressable>

//         {assets?.map((asset) => {
//           const isSelected = selectedAssets.has(asset.id);
//           return (
//             <View
//               key={asset.id}
//               style={[
//                 styles.assetContainer,
//                 isSelected && styles.selectedAssetContainer,
//               ]}
//             >
//               <View style={styles.assetHeader}>
//                 <Pressable
//                   style={styles.checkbox}
//                   onPress={() => toggleAssetSelection(asset.id)}
//                 >
//                   <View
//                     style={[
//                       styles.checkboxInner,
//                       isSelected && styles.checkboxSelected,
//                     ]}
//                   >
//                     {isSelected && <Text style={styles.checkmark}>✓</Text>}
//                   </View>
//                 </Pressable>
//                 <View style={styles.assetInfo}>
//                   <Text style={styles.filename}>
//                     Filename: {asset.filename}
//                   </Text>
//                   <Text>Type: {asset.mediaType}</Text>
//                   <Text>
//                     Creation Time:{" "}
//                     {new Date(asset.modificationTime).toLocaleString()}
//                   </Text>
//                 </View>
//               </View>

//               {asset.uri && (
//                 <View style={styles.mediaContainer}>
//                   {asset.mediaType === "photo" ? (
//                     <Image
//                       source={{ uri: asset.uri }}
//                       style={styles.image}
//                       contentFit="contain"
//                     />
//                   ) : asset.mediaType === "video" ||
//                     asset.mediaType === "pairedVideo" ? (
//                     <Video
//                       source={{ uri: asset.uri }}
//                       style={styles.video}
//                       useNativeControls
//                       resizeMode={ResizeMode.CONTAIN}
//                       shouldPlay={false}
//                     />
//                   ) : null}
//                 </View>
//               )}
//             </View>
//           );
//         })}
//       </ScrollView>

//       {selectedAssets.size > 0 && (
//         <Pressable
//           style={styles.deleteSelectedButton}
//           onPress={deleteSelectedAssets}
//         >
//           <Text style={styles.deleteButtonText}>
//             Delete Selected ({selectedAssets.size})
//           </Text>
//         </Pressable>
//       )}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   scrollView: {
//     flex: 1,
//   },
//   scrollContent: {
//     padding: 10,
//     paddingBottom: 80, // Add padding at bottom to account for fixed button
//   },
//   assetContainer: {
//     marginTop: 10,
//     padding: 10,
//     borderWidth: 1,
//     borderColor: "lightgray",
//     borderRadius: 5,
//   },
//   selectedAssetContainer: {
//     borderColor: "blue",
//     borderWidth: 2,
//     backgroundColor: "#e6f2ff",
//   },
//   assetHeader: {
//     flexDirection: "row",
//     alignItems: "flex-start",
//   },
//   checkbox: {
//     marginRight: 10,
//     marginTop: 5,
//   },
//   checkboxInner: {
//     width: 24,
//     height: 24,
//     borderWidth: 2,
//     borderColor: "gray",
//     borderRadius: 4,
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   checkboxSelected: {
//     backgroundColor: "blue",
//     borderColor: "blue",
//   },
//   checkmark: {
//     color: "white",
//     fontSize: 16,
//     fontWeight: "bold",
//   },
//   assetInfo: {
//     flex: 1,
//   },
//   filename: {
//     fontWeight: "bold",
//     marginBottom: 5,
//   },
//   mediaContainer: {
//     marginTop: 10,
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   image: {
//     width: "100%",
//     height: 300,
//     borderRadius: 5,
//   },
//   video: {
//     width: "100%",
//     height: 300,
//     borderRadius: 5,
//   },
//   deleteSelectedButton: {
//     position: "absolute",
//     bottom: 0,
//     left: 0,
//     right: 0,
//     backgroundColor: "red",
//     padding: 15,
//     borderRadius: 0,
//     alignItems: "center",
//     borderTopWidth: 1,
//     borderTopColor: "#cc0000",
//   },
//   deleteButtonText: {
//     color: "white",
//     fontWeight: "bold",
//   },
// });
