const codeLines = [
  "px-5",
  "dark:bg-zinc-950",
  "items-center",
  "rounded-xl",
  "flex",
  "bg-white",
  "justify-between",
  "px-5",
  "py-3",
  "border",
];

const cleanResult =
  "px-5 dark:bg-zinc-950 items-center rounded-xl flex bg-white justify-between py-3 border";

const sortedResult =
  "flex items-center justify-between rounded-xl border bg-white px-5 py-3 dark:bg-zinc-950";

const colors = [
  "text-[#9A6B00] dark:text-brand-yellow",
  "text-[#667D00] dark:text-brand-lime",
  "text-[#557E13] dark:text-brand-lime-green",
  "text-[#317A27] dark:text-brand-green",
  "text-[#A66C00] dark:text-brand-gold",
  "text-[#317A27] dark:text-brand-green",
  "text-[#557E13] dark:text-brand-lime-green",
  "text-[#9A6B00] dark:text-brand-yellow",
  "text-[#317A27] dark:text-brand-green",
  "text-[#2D7025] dark:text-brand-deep-green",
];

export { codeLines, cleanResult, sortedResult, colors };
