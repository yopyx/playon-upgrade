import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import NewComment from "../../src/components/NewComment";
import { renderWithProviders } from "../utils/test-utils";

describe("NewComment", () => {
  it("requires text before posting and adds a new comment", async () => {
    const user = userEvent.setup();
    const { store } = renderWithProviders(<NewComment />);

    const input = screen.getByPlaceholderText("Add a comment...");
    await user.click(input);

    expect(screen.getByRole("button", { name: "Comment" })).toBeDisabled();

    await user.type(input, "This is a useful comment.");
    await user.click(screen.getByRole("button", { name: "Comment" }));

    expect(store.getState().comments.newComments).toHaveLength(1);
    expect(store.getState().comments.newComments[0].text).toBe(
      "This is a useful comment.",
    );
    expect(screen.getByText("This is a useful comment.")).toBeInTheDocument();
    expect(input).toHaveValue("");
  });

  it("clears the draft when Cancel is selected", async () => {
    const user = userEvent.setup();
    const { store } = renderWithProviders(<NewComment />);

    const input = screen.getByPlaceholderText("Add a comment...");
    await user.click(input);
    await user.type(input, "Draft comment");
    await user.click(screen.getByRole("button", { name: "Cancel" }));

    expect(input).toHaveValue("");
    expect(store.getState().comments.newComments).toHaveLength(0);
    expect(screen.queryByRole("button", { name: "Comment" })).not.toBeInTheDocument();
  });
});
