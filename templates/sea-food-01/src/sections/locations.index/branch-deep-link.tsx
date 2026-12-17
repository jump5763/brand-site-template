"use client";

import { useEffect } from "react";
import { scrollToSection } from "@/lib/utils";

type BranchDeepLinkProps = {
  ids: string[];
};

/**
 * Keeps existing `?branch=<id>` links (for example from `locations.preview`) working
 * now that every room is rendered on the page: jump to the room, then drop the param.
 */
export function BranchDeepLink({ ids }: BranchDeepLinkProps) {
  // A primitive keeps the effect dependency stable instead of a fresh array each render.
  const idList = ids.join("|");

  useEffect(() => {
    const branchIds = idList.split("|");
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("branch");
    if (!requested || !branchIds.includes(requested)) return;

    const target = document.getElementById(requested);
    if (target) scrollToSection(target);

    params.delete("branch");
    const search = params.toString();
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${search ? `?${search}` : ""}${window.location.hash}`,
    );
  }, [idList]);

  return null;
}
