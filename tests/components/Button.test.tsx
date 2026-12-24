import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Outlet, Route, Routes } from "react-router";
import { describe, expect, it, vi } from "vitest";

import Button from "../../src/components/Button";
import type { UiProps } from "../../src/types/props";
import { renderWithProviders } from "../utils/test-utils";

const category = { id: "category-42", title: "Science" };

const uiContext: UiProps = {
  lightTheme: true,
  sidebarState: {
    mainContainerPage: { collapseSidebar: false },
    resultsPage: { collapseSidebar: false },
    watchPage: { collapseSidebar: true },
    historyPage: { collapseSidebar: false },
  },
};

describe("Button", () => {
  it("updates the selected category and category details when clicked on the home route", async () => {
    const user = userEvent.setup();
    const setClicked = vi.fn();
    const { store } = renderWithProviders(
      <Routes>
        <Route path="/" element={<Outlet context={uiContext} />}>
          <Route
            index
            element={
              <Button
                categoryData={category}
                title="Science"
                clicked={false}
                setClicked={setClicked}
              />
            }
          />
        </Route>
      </Routes>,
    );

    Object.defineProperty(window, "scrollTo", {
      configurable: true,
      value: vi.fn(),
    });

    await user.click(screen.getByText("Science"));

    expect(setClicked).toHaveBeenCalledWith("Science");
    expect(store.getState().videoCategory.selectedCategory).toBe("Science");
    expect(store.getState().videoCategory.categoryDetails).toEqual(category);
  });
});
