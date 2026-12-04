import { useEffect } from "react";

/**
 * Storybook's preview toolbar (grid, background, outline, zoom), found by its
 * own heading. Docs pages have no use for it.
 *
 * Not the first `.sb-bar` in the manager: on a phone that is the bottom bar
 * that opens the navigation menu, and hiding it left no way to reach any page.
 */
const getPreviewToolbar = () =>
  window.parent.document.getElementById("sb-preview-toolbar-title")?.closest<HTMLElement>(".sb-bar") ?? null;

/** Hides Storybook's preview toolbar while a docs page is open. */
export const HideSbBar = () => {
  useEffect(() => {
    setTimeout(() => {
      const toolbar = getPreviewToolbar();
      if (toolbar) toolbar.style.display = "none";
    });

    return () => {
      setTimeout(() => {
        const toolbar = getPreviewToolbar();
        if (toolbar) toolbar.style.removeProperty("display");
      });
    };
  }, []);
  return null;
};
