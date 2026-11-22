import removeDuplicates from "../helper/removeDuplicates";

const multiline = [
  "-right-[20%]",
  "absolute",
  "top-[8%]",
  "h-[65vw]",
  "w-[65vw]",
  "rounded-full",
  "bg-red-500",
  "absolute",
  "blur-[80px]",
  "max-md:-right-[55%]",
  "[&>span]:text-white",
  "rounded-full",
];
const uniqueClasses = removeDuplicates(multiline);

export { multiline, uniqueClasses };
