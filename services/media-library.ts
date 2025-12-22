import { db } from "@/config/database";
import * as MediaLibrary from "expo-media-library";

export const getAllMedia= async () => {
  // Query to get the last created record in the media table
  const latestRecord = await db.getFirstAsync<{ created_at: number } | null>(`
    SELECT id, created_at FROM media ORDER BY created_at DESC LIMIT 1  
  `);

  console.log("latestRecord", JSON.stringify(latestRecord, null, 2));

  let endCursor = undefined;
  let hasNextPage = false;
  
  while (hasNextPage) {
    if (!hasNextPage) {
      return { finished: true }
    }

    try {
      const media = await MediaLibrary.getAssetsAsync({
        first: 500,
        sortBy: [['creationTime', true]],
        after: endCursor,
      });
      console.log("media", JSON.stringify(media, null, 2));
      console.log("================================================");
  
      const assets = media.assets;
      
      const mediaObjects = assets.map((asset) => ({
        uri: asset.uri,
        id: asset.id,
        height: asset.height,
        width: asset.width,
        fileName: asset.filename,
        type: asset.mediaType,
        duration: asset.duration,
        modificationTime: new Date(asset.modificationTime).toISOString(),
      }));

      console.log("mediaObjects", JSON.stringify(mediaObjects, null, 2));
      console.log("================================================");
      console.log("endCursor", endCursor);
      console.log("hasNextPage", hasNextPage);
      console.log("================================================");
  
      endCursor = media.endCursor;
      hasNextPage = media.hasNextPage;
    } catch (error) {
      throw error;
    }
  }
}