export const monthColors: Record<number, string> = {
  0: "#FF6B6B", // January - Bright coral/rose
  1: "#4ECDC4", // February - Bright teal/cyan
  2: "#FFE66D", // March - Bright yellow
  3: "#C77DFF", // April - Bright violet/purple (changed from mint green)
  4: "#FF8C42", // May - Bright orange (changed from green)
  5: "#FFB6C1", // June - Bright pink
  6: "#FFA07A", // July - Bright salmon/orange
  7: "#DDA15E", // August - Bright tan/brown
  8: "#95E1D3", // September - Bright mint green (moved from April)
  9: "#FFD93D", // October - Bright gold/yellow
  10: "#6BCAE2", // November - Bright sky blue
  11: "#5B8FA8", // December - Bright blue
};

/**
 * @description Take month and year and return a human readable month and year name e.g. July 2022
 * @param month - The month number (0-11)
 * @param year - The year
 * @returns A human readable month and year name e.g. July 2022
 */
export const getMonthYearName = (month: number, year: number) => {
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${monthNames[month]} ${year}`;
};