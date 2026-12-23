<script setup lang="ts">
import { mdiDotsVertical, mdiFullscreen, mdiFullscreenExit, mdiPrinter } from '@mdi/js';
import { useFullscreen } from '@vueuse/core';
import Button from 'openvue/button';
import Dialog from 'openvue/dialog';
import Menu from 'openvue/menu';
import type { MenuItem } from 'openvue/menuitem';
import { computed, ref } from 'vue';
import SvgIcon from '@/components/icons/MdiIcon.vue';
import { LISTBOX_SCROLL_HEIGHT } from '@/constants';
import { useOnMobile } from '@/logic/util/MobileDetection';

const { isOnMobile } = useOnMobile();
const { isSupported, isFullscreen, toggle } = useFullscreen();
const visible = ref(false);

const items = computed<MenuItem[]>(() => [
    {
        messageCode: 'prompts.print_chapter',
        icon: mdiPrinter,
        command: window.print,
    },
    {
        messageCode: isFullscreen.value ? 'prompts.fullscreen_exit' : 'prompts.fullscreen_enter',
        disabled: !isSupported.value,
        icon: isFullscreen.value ? mdiFullscreenExit : mdiFullscreen,
        command: toggle,
    },
]);

let selectedCommand: (() => void) | undefined;
function runSelectedCommand() {
    if (selectedCommand !== undefined) {
        selectedCommand();
        selectedCommand = undefined;
    }
}
function selectCommand(originalEvent: Event, item: MenuItem) {
    const command = item.command;
    if (command !== undefined) {
        selectedCommand = () => command({ originalEvent, item });
        visible.value = false;
    }
}
</script>

<template>
    <Button severity="secondary" v-bind="$attrs" rounded text @click="visible = true">
        <template #icon>
            <SvgIcon :icon="mdiDotsVertical" />
        </template>
    </Button>
    <Dialog
        @after-hide="runSelectedCommand"
        v-model:visible="visible"
        :closable="false"
        :draggable="false"
        modal
        dismissable-mask
        :header="$t('prompts.more_actions')"
        :position="isOnMobile ? 'bottom' : 'top'"
        class="w-full max-w-container"
        pt:content:class="overflow-hidden"
    >
        <Menu :model="items" pt:root:class="overflow-auto" :style="`max-height: ${LISTBOX_SCROLL_HEIGHT}`">
            <template #item="{ item }">
                <!-- biome-ignore lint/a11y/useSemanticElements: button is styled and resetting the style is too complex -->
                <div
                    role="button"
                    tabindex="0"
                    class="w-full flex flex-row gap-4 items-center cursor-pointer p-[0.4688rem_0.625rem]"
                    @click="(e) => selectCommand(e, item)"
                    @keydown.enter="(e) => selectCommand(e, item)"
                >
                    <SvgIcon class="opacity-40" :icon="item.icon" />
                    {{ $t(item.messageCode) }}
                </div>
            </template>
        </Menu>
        <template #footer>
            <Button class="w-full" :label="$t('prompts.cancel')" @click="visible = false" severity="secondary" text />
        </template>
    </Dialog>
</template>
