import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import LiveComment from "../../src/components/LiveComment";

describe("LiveComment", () => {
  it("renders the author, message, and profile image", () => {
    render(
      <LiveComment
        info={{
          id: "live-comment-1",
          publishedAt: new Date().toISOString(),
          displayMessage: "The explanation is clear.",
          displayName: "Viewer One",
          profileImageUrl: "https://example.com/viewer.jpg",
          listEtag: "list-1",
        }}
        lightTheme={true}
      />,
    );

    expect(screen.getByText("Viewer One")).toBeInTheDocument();
    expect(screen.getByText("The explanation is clear.")).toBeInTheDocument();
    expect(screen.getByAltText("Viewer One")).toHaveAttribute(
      "src",
      "https://example.com/viewer.jpg",
    );
  });
});
