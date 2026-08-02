import type { ReactNode } from "react";

/**
 * Icon library for services, keyed by the `iconName` value stored in Sanity.
 * Kept separate from content so icons stay in code while text lives in the CMS.
 */
export const serviceIcons: Record<string, ReactNode> = {
  branding: (
    <path d="M17.5 12a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0zM4 4l5.5 5.5M20 20l-5.5-5.5" />
  ),
  web: (
    <path d="M12 3v18M3 12h18M3 3l18 18M21 3l-18 18" />
  ),
  dev: (
    <path d="M10 6L6 12l4 6M14 6l4 6-4 6" />
  ),
  growth: (
    <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
  ),
};

/** Fallback icon if a service has no iconName set. */
export const defaultServiceIcon = serviceIcons.web;

/**
 * Resolve an icon for a service.
 * @param iconName   Value from Sanity (branding|web|dev|growth)
 * @param index      0-based position, used to generate the display id ("01").
 */
export function getServiceIcon(iconName?: string): ReactNode {
  return (iconName && serviceIcons[iconName]) || defaultServiceIcon;
}
