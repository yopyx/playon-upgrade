import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import VideoCard from "../../src/components/VideoCard";
import type { VideoCardData } from "../../src/types/fetchedData";
import { renderWithProviders } from "../utils/test-utils";

const baseVideo: VideoCardData = {
  videoId: "video-1",
  channelId: "channel-1",
  etag: "etag-1",
  listEtag: "list-1",
  title: "Testing React Components",
  channelTitle: "Engineering Channel",
  description: "A test description",
  publishedAt: "2025-01-01T00:00:00.000Z",
  thumbnails: {
    medium: { url: "https://example.com/video.jpg", width: 320, height: 180 },
  },
  channelThumbnails: {
    default: { url: "https://example.com/channel.jpg", width: 88, height: 88 },
  },
  tags: ["React", "Testing"],
  liveBroadcastContent: "none",
  duration: "PT5M30S",
  subscriberCount: "120000",
  statistics: { viewCount: "1250000", likeCount: "100", commentCount: "10" },
  liveStreamingDetails: {},
};

describe("VideoCard", () => {
  it("renders regular video metadata and the formatted duration", () => {
    renderWithProviders(
      <VideoCard info={baseVideo} lightTheme={true} isPriority={true} />,
    );

    expect(screen.getByText("Testing React Components")).toBeInTheDocument();
    expect(screen.getByText("Engineering Channel")).toBeInTheDocument();
    expect(screen.getByText("05:30")).toBeInTheDocument();
    expect(screen.getByText(/1.3M Views/)).toBeInTheDocument();

    const thumbnails = screen.getAllByAltText("Testing React Components");
    expect(thumbnails[0]).toHaveAttribute(
      "src",
      "https://example.com/video.jpg",
    );
    expect(thumbnails[0]).toHaveAttribute("loading", "eager");
  });

  it("renders the live state and concurrent viewer count", () => {
    const liveVideo: VideoCardData = {
      ...baseVideo,
      liveBroadcastContent: "live",
      duration: "P0D",
      liveStreamingDetails: { concurrentViewers: "12000" },
    };

    renderWithProviders(
      <VideoCard info={liveVideo} lightTheme={false} isPriority={false} />,
    );

    expect(screen.getByText("LIVE")).toBeInTheDocument();
    expect(screen.getByText("12K watching")).toBeInTheDocument();
    expect(screen.queryByText(/Views/)).not.toBeInTheDocument();
    expect(screen.queryByText("05:30")).not.toBeInTheDocument();
  });
});
