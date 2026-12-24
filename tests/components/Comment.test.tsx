import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import Comment from "../../src/components/Comment";
import type { Comment as CommentData } from "../../src/types/fetchedData";
import { renderWithProviders } from "../utils/test-utils";

const comment: CommentData = {
  id: "comment-1",
  textOriginal: "A thoughtful explanation.",
  authorDisplayName: "Alex",
  authorProfileImageUrl: "",
  likeCount: 7,
  totalReplyCount: 0,
  publishedAt: new Date().toISOString(),
  listEtag: "etag-1",
};

describe("Comment", () => {
  it("toggles a like and clears it when dislike is selected", async () => {
    const user = userEvent.setup();
    renderWithProviders(<Comment info={comment} />);

    const reactionButtons = screen.getAllByRole("button", { name: "share" });

    expect(screen.getByText("7")).toBeInTheDocument();

    await user.click(reactionButtons[0]);
    expect(screen.getByText("8")).toBeInTheDocument();

    await user.click(reactionButtons[1]);
    expect(screen.getByText("7")).toBeInTheDocument();
  });

  it("adds a reply to Redux state and closes the reply editor", async () => {
    const user = userEvent.setup();
    const { store } = renderWithProviders(<Comment info={comment} />);

    await user.click(screen.getByRole("button", { name: "Reply" }));

    const replyInput = screen.getByPlaceholderText("Add a reply...");
    const replyButtons = screen.getAllByRole("button", { name: "Reply" });
    expect(replyButtons[replyButtons.length - 1]).toBeDisabled();

    await user.type(replyInput, "A useful follow-up.");
    const submitButtons = screen.getAllByRole("button", { name: "Reply" });
    await user.click(submitButtons[submitButtons.length - 1]);

    expect(store.getState().comments.comments["comment-1"]).toHaveLength(1);
    expect(store.getState().comments.comments["comment-1"][0].text).toBe(
      "A useful follow-up.",
    );
    expect(screen.queryByPlaceholderText("Add a reply...")).not.toBeInTheDocument();
  });
});
