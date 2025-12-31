import { getDatabase } from "@/config/database";
import * as MediaLibrary from "expo-media-library";

export const getAllMedia = async () => {
  const db = getDatabase();

  // Query to get the last created record in the media table
  const latestRecord = await db.getFirstAsync<{ id: number; created_at: number } | null>(
    `SELECT id, created_at FROM media ORDER BY created_at DESC LIMIT 1`
  );

  console.log("latestRecord", JSON.stringify(latestRecord, null, 2));

  let endCursor = undefined;
  let hasNextPage = true;

    if (!hasNextPage) {
      console.log("No more assets to fetch, emptying the media table");
      // Empty the media table before fetching new assets
      // await db.execAsync("DELETE FROM media;");
      return;
    } 

  while (hasNextPage) {
    try {
      const media = await MediaLibrary.getAssetsAsync({
        first: 20,
        sortBy: [['creationTime', true]],
        after: endCursor,
      });

      const assets = media.assets;

      console.log("assets", JSON.stringify(assets, null, 2));
      console.log("================================================");
      // const mediaObjects = assets.map((asset) => ({
      //   url: asset.uri,
      //   type: asset.mediaType,
      //   duration: asset.duration,
      //   size_in_bytes: asset.fileSize,
      //   timestamp: asset.modificationTime,
      //   status: 'pending',
      //   created_at: new Date(),
      //   updated_at: new Date(),
      // }));      
      

      // console.log("mediaObjects", JSON.stringify(mediaObjects, null, 2));
      // console.log("================================================");
      console.log("endCursor", media.endCursor);
      console.log("hasNextPage", media.hasNextPage);
      console.log("================================================");
  
      endCursor = media.endCursor;
      hasNextPage = false;
    } catch (error) {
      throw error;
    }
  }
}