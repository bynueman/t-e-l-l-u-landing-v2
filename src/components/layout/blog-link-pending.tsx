"use client";

import { useLinkStatus } from "next/link";

export function BlogLinkPending() {
  const { pending } = useLinkStatus();
  return pending ? <span className="blog-link-pending" aria-hidden="true" /> : null;
}
