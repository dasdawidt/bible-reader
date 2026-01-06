<script setup lang="ts">
import { mdiMagnify } from '@mdi/js';
import Button from 'openvue/button';
import Dialog from 'openvue/dialog';
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useOnMobile } from '@/logic/util/MobileDetection';
import MdiIconInline from '../icons/MdiIconInline.vue';

const visible = ref(false);
const { isOnMobile } = useOnMobile();
const { t } = useI18n();
</script>

<template>
    <Button :label="t('prompts.search')" @click="visible = true" v-bind="$attrs" severity="secondary" text rounded>
        <template #icon>
                <MdiIconInline :icon="mdiMagnify" />
            </template>
        </Button>
    <Dialog
        class="w-full max-w-container"
        v-model:visible="visible"
        :closable="false"
        :draggable="false"
        modal
        :header="t('prompts.settings')"
        :position="isOnMobile ? 'bottom' : 'top'"
        dismissable-mask
        :pt="{ content: { class: 'pb-0 pt-2' } }"
    >
        <template #default>
            <div class="flex flex-col gap-4">
                ...
            </div>
        </template>
        <template #footer>
            <Button :label="t('prompts.close')" @click="visible = false" severity="secondary" text fluid />
        </template>
    </Dialog>
</template>
