<script setup lang="ts">
import { mdiArrowLeft, mdiArrowRight, mdiChevronDown, mdiChevronUp, mdiMagnify } from '@mdi/js';
import { computedWithControl, onKeyStroke, useElementSize, useResizeObserver } from '@vueuse/core';
import Button from 'openvue/button';
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import SvgIcon from '@/components/icons/MdiIcon.vue';
import BookDialog from '@/components/inputs/BookDialog.vue';
import ChapterDialog from '@/components/inputs/ChapterDialog.vue';
import SettingsDialog from '@/components/containment/SettingsDialog.vue';
import TranslationDialog from '@/components/inputs/TranslationDialog.vue';
import { getTargetChapter, type TargetChapter } from '@/logic/util/BibleUtils';
import { useOnMobile } from '@/logic/util/MobileDetection';
import type { Book } from '@/types/bible/book';
import type { Chapter } from '@/types/bible/chapter';
import type { Translation } from '@/types/bible/translation';
import type { TranslationList } from '@/types/bible/translationList';
import MoreActions from './MoreActions.vue';
import MdiIconInline from '../icons/MdiIconInline.vue';
import SearchDialog from '../containment/SearchDialog.vue';

// General variables

const { isOnMobile } = useOnMobile();
const { t } = useI18n();

// Props and emits

defineProps<{
    translations?: TranslationList;
    loading?: boolean;
}>();

const emit = defineEmits<{
    navigate: [TargetChapter];
}>();

const translation = defineModel<Translation>('translation');
const book = defineModel<Book>('book');
const chapter = defineModel<Chapter>('chapter');

// Menu

const expanded = defineModel<boolean>('expanded');
const menuTransition = ref(false);
const toggleMenu = () => {
    // make sure the animation is played
    menuTransition.value = true;
    expanded.value = !expanded.value;
};

// Open/close the menu
const menuElement = ref<HTMLElement>();
const menuStyle = computedWithControl(
    () => [isOnMobile.value, expanded.value],
    () => ({
        transform:
            'translateY('
            + (isOnMobile.value
                ? expanded.value
                    ? '0px'
                    : `${menuElement.value?.clientHeight}px`
                : expanded.value
                  ? '0px'
                  : `-${menuElement.value?.clientHeight}px`)
            + ')',
    }),
);
useResizeObserver(menuElement, () => {
    // disable animation for auto-resize
    menuTransition.value = false;
    menuStyle.trigger();
});

// Menu icon
const menuIconUp = computed(() => {
    return isOnMobile.value ? !expanded.value : expanded.value;
});

// Menu style
const menuClass = computed(() => {
    let classes = '';
    classes += ` ${menuTransition.value ? 'transition-all duration-300' : ''}`;
    classes += ` ${isOnMobile.value ? 'pb-0 bottom-0 border-b-0' : 'flex-col-reverse pt-0 top-0 border-t-0'}`;
    classes += ` ${isOnMobile.value ? (expanded.value ? 'rounded-t-4xl' : '') : expanded.value ? 'rounded-b-4xl' : ''}`;
    return classes;
});

// Navigation

const navigationTargetPrevious = computed(() =>
    getTargetChapter(
        {
            translation: translation.value,
            book: book.value,
            chapter: chapter.value,
        },
        'previous',
    ),
);
const navigationTargetNext = computed(() =>
    getTargetChapter(
        {
            translation: translation.value,
            book: book.value,
            chapter: chapter.value,
        },
        'next',
    ),
);

const canNavigatePrevious = computed(() => navigationTargetPrevious.value !== undefined);
const canNavigateNext = computed(() => navigationTargetNext.value !== undefined);

const navigationLabelPrevious = computed(() => navButtonLabel(navigationTargetPrevious.value));
const navigationLabelNext = computed(() => navButtonLabel(navigationTargetNext.value));

const { width: menuWidth } = useElementSize(menuElement);

function navButtonLabel(navigationTarget: TargetChapter | undefined) {
    return navigationTarget === undefined
        ? t('bible.eternity')
        : menuWidth.value < 280
          ? ''
          : menuWidth.value < 500
            ? `${navigationTarget.book?.abbreviation?.toUpperCase()} ${navigationTarget.chapter?.number}`
            : `${navigationTarget.book?.name} ${navigationTarget.chapter?.number}`;
}

const navigatePrevious = () => navigate(navigationTargetPrevious.value);
const navigateNext = () => navigate(navigationTargetNext.value);

function navigate(navigationTarget: TargetChapter | undefined) {
    if (navigationTarget !== undefined) {
        book.value = navigationTarget.book;
        chapter.value = navigationTarget.chapter;
        emit('navigate', navigationTarget);
    }
}

onKeyStroke('ArrowRight', navigateNext);
onKeyStroke('ArrowLeft', navigatePrevious);
</script>

<template>
    <aside
        class="flex flex-col items-center z-10 p-2 gap-2 fixed shadow-md -left-px -right-px border border-solid border-surface bg-(--p-overlay-modal-background)"
        :class="menuClass"
        :style="menuStyle"
    >
        <div class="absolute w-full h-0 z-20">
            <div
                class="relative top-2.5 w-full flex flex-col gap-2 justify-start items-center p-4 pointer-events-none *:pointer-events-auto"
                :class="{ 'top-auto bottom-28': isOnMobile }"
            >
                <slot name="toast-stack" />
            </div>
        </div>

        <!-- Navigation bar (always visible) -->
        <nav
            class="flex flex-row justify-between gap-2 w-full max-w-full transition-max-width"
            :class="{ 'max-w-container!': expanded }"
        >
            <div class="w-full flex flex-row justify-start">
                <Button
                    class="whitespace-nowrap"
                    :label="navigationLabelPrevious"
                    :disabled="!canNavigatePrevious"
                    @click="navigatePrevious"
                    rounded
                    text
                    :pt="{
                        root: { class: 'flex flex-row gap-2.5' },
                        label: { class: 'text-ellipsis overflow-hidden' },
                    }"
                >
                    <template #icon>
                        <SvgIcon class="size-4! scale-150" :icon="mdiArrowLeft" />
                    </template>
                </Button>
            </div>
            <!-- Menu toggle button -->
            <Button class="shrink-0" rounded @click="toggleMenu" :text="!isOnMobile">
                <template #icon>
                    <SvgIcon v-show="menuIconUp" class="size-6! scale-150" :icon="mdiChevronUp" />
                    <SvgIcon v-show="!menuIconUp" class="size-6! scale-150" :icon="mdiChevronDown" />
                </template>
            </Button>
            <div class="w-full flex flex-row justify-end">
                <Button
                    class="whitespace-nowrap"
                    icon-pos="right"
                    :label="navigationLabelNext"
                    :disabled="!canNavigateNext"
                    @click="navigateNext"
                    rounded
                    text
                    :pt="{
                        root: { class: 'flex flex-row-reverse gap-2.5' },
                        label: { class: 'text-ellipsis overflow-hidden' },
                    }"
                >
                    <template #icon>
                        <SvgIcon class="size-4! scale-150" :icon="mdiArrowRight" />
                    </template>
                </Button>
            </div>
        </nav>

        <!-- Toggleable menu -->
        <menu
            class="m-0 p-0 list-none flex w-full gap-2 items-center max-w-container"
            :class="isOnMobile ? 'flex-col-reverse pb-2.5 pt-px' : 'flex-col pt-2.5 pb-px'"
            ref="menuElement"
        >
            <div class="w-full flex flex-row-reverse justify-between items-center">
                <MoreActions />
                <SearchDialog />
                <SettingsDialog />
            </div>
            <div class="grid grid-flow-row grid-cols-1 md:grid-cols-3 gap-2 w-full">
                <TranslationDialog v-model="translation" :translations="translations" :loading="loading === true" />
                <BookDialog v-model="book" :books="translation?.books" />
                <ChapterDialog v-model="chapter" :chapters="book?.chapters" :book-name="book?.name" />
            </div>
        </menu>
    </aside>
</template>
