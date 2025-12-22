import * as MediaLibrary from "expo-media-library";

export const getAllMedia= async () => {
  console.log("here 1");
  let endCursor = undefined;
  let hasNextPage = true;
  
  while (hasNextPage) {
    console.log("here 2");
    if (!hasNextPage) {
      return { finished: true }
    }

    try {
      const media = await MediaLibrary.getAssetsAsync({
        first: 500,
        sortBy: [['creationTime', true]],
        after: endCursor,
      });
      console.log("media", media);
      console.log("here loop");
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