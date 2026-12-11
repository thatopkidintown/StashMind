import type { BookData } from "./types";
import { buildBookFromEntry } from "./catalog/builder";
import { CATALOG_ENTRIES } from "./catalog/books";

// All 100 books use the same template: 7 discussions, each with 4 cards and a 4-question quiz.
export const SEED_BOOKS: BookData[] = CATALOG_ENTRIES.map(buildBookFromEntry);
