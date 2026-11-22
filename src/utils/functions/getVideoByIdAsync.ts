import { VideoCardData, WatchedVideoWithStatus } from "../../types/fetchedData";
const getVideoByIdAsync = async (vidId: string) => {
  const url = `/api/watch_video?videoId=${vidId}`;
  // import.meta.env.VITE_ENVIRONMENT == "development"
  //   ? `/api/watch_video?videoId=${vidId}`
  //   : `https://playon-auth.runasp.net/api/watch_video?videoId=${vidId}`;
  const response = await fetch(url, {
    credentials: "include",
  });

  if (response.status !== 200) {
    return {
      videoData: {} as VideoCardData,
      status: response.status,
    } as WatchedVideoWithStatus;
  }

  const videoData = (await response.json()) as VideoCardData;
  return {
    videoData,
    status: response.status,
  } as WatchedVideoWithStatus;
};

export default getVideoByIdAsync;
