import clsx from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * A utility function that merges multiple class names into a single string.
 * @param {...string} classes A variable number of class names to merge.
 * @returns {string} A string containing all the class names, separated by spaces.
 * @example
 * cn('bg-blue-500', 'text-white') // "bg-blue-500 text-white"
 * cn('bg-blue-500', {'text-white': true}) // "bg-blue-500 text-white"
 * cn('bg-blue-500', {'text-white': false}) // "bg-blue-500"
 */
export default function cn(...classes) {
    return twMerge(clsx(...classes));
}