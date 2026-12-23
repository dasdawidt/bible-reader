<script setup lang="ts">
import Button from 'openvue/button';
import Dialog from 'openvue/dialog';
import Listbox from 'openvue/listbox';
import { computed, ref } from 'vue';
import { LISTBOX_SCROLL_HEIGHT } from '@/constants';
import { useOnMobile } from '@/logic/util/MobileDetection';
import type { Chapter } from '@/types/bible/chapter';
import DialogSelectButton from './DialogSelectButton.vue';

const props = defineProps<{
    /**
     * A list of `Chapters`s from which to choose one.
     */
    chapters?: Chapter[];
    /**
     * The name of the currently selected `Book`.
     */
    bookName?: string;
}>();

const chapter = defineModel<Chapter>();

const options = new Map<number, HTMLDivElement>();
function scrollToSelection() {
    if (chapter.value) {
        options.get(chapter.value.number)?.parentElement?.scrollIntoView({
            block: 'center',
        });
    }
}

const { isOnMobile } = useOnMobile();
const visible = ref(false);
const disabled = computed(() => props.chapters == null);
</script>

<template>
    <DialogSelectButton @click="visible = true" @keyup.enter="visible = true" :disabled="disabled" v-bind="$attrs">
        <div v-if="chapter && !disabled" class="flex align-items-center">
            <div>
                {{ bookName ?? $t('bible.chapter') }}
                {{ chapter?.number }}
            </div>
        </div>
        <div v-else>{{ $t('prompts.select_chapter') }}...</div>
    </DialogSelectButton>
    <Dialog
        v-model:visible="visible"
        :closable="false"
        :draggable="false"
        modal
        dismissable-mask
        :header="$t('prompts.select_chapter')"
        :position="isOnMobile ? 'bottom' : 'top'"
        class="w-full max-w-container h-"
        @show="scrollToSelection"
    >
        <Listbox
            v-model="chapter"
            :options="chapters"
            :scroll-height="LISTBOX_SCROLL_HEIGHT"
            class="w-full"
            @change="visible = false"
        >
            <template #option="{ option }">
                <div class="flex align-items-center" :ref="(el) => options.set(option.number, el as HTMLDivElement)">
                    <div>
                        {{ bookName ?? $t('prompts.select_chapter') }}
                        {{ option.number }}
                    </div>
                </div>
            </template>
        </Listbox>
        <template #footer>
            <Button :label="$t('prompts.cancel')" @click="visible = false" severity="secondary" text class="w-full" />
        </template>
    </Dialog>
</template>
