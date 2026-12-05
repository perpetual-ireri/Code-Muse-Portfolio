export interface Metric {
  label: string;
  value: string;
  verified: boolean;
}

/**
 * Only include metrics you can defend.
 * Any metric with verified: false is hidden in the UI.
 * Leave the array empty to hide the Achievements section entirely.
 */
export const metrics: Metric[] = [];
