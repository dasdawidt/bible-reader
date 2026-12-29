import { useLocalStorage } from '@vueuse/core';
import type { BookType } from '@/types/bible/bookType';

export const lastTranslation = useLocalStorage<string | undefined>('last-translation', undefined);
export const lastBook = useLocalStorage<BookType | undefined>('last-book', undefined);
export const lastChapter = useLocalStorage<number | undefined>('last-chapter', undefined);
