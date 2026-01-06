<script setup lang="ts">
import { mdiChevronRight, mdiMagnify } from '@mdi/js';
import { InputGroup, InputText } from 'openvue';
import Button from 'openvue/button';
import Dialog from 'openvue/dialog';
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useOnMobile } from '@/logic/util/MobileDetection';
import MdiIconInline from '../icons/MdiIconInline.vue';

const visible = ref(false);
const { isOnMobile } = useOnMobile();
const { t } = useI18n();

const term = ref('');
const isLoading = ref(false);
const results = ref<string[]>([]);

async function onSearch() {
    if (!term.value.length) {
        return;
    }
    isLoading.value = true;
    await new Promise((r) => setTimeout(r, 3000));
    results.value = [term.value, term.value, term.value];
    isLoading.value = false;
}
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
        :header="t('prompts.search')"
        :position="isOnMobile ? 'bottom' : 'top'"
        modal
        dismissable-mask
    >
        <template #default>
            <div class="flex flex-col gap-4">
                <InputGroup>
                    <InputText
                        v-model="term"
                        type="search"
                        :placeholder="`${t('prompts.search')}...`"
                        :disabled="isLoading"
                        @keydown.enter="onSearch"
                    />
                    <Button :loading="isLoading" @click="onSearch">
                        <template #icon>
                            <MdiIconInline :icon="mdiMagnify" />
                        </template>
                    </Button>
                </InputGroup>

                <ul v-if="results.length" class="flex flex-col gap-2">
                    <Button v-for="result of results" as="li" severity="contrast" text fluid>
                        <template #default>
                            <div class="w-full flex flex-row justify-between items-center gap-2">
                                {{ result }}
                                <MdiIconInline :icon="mdiChevronRight" />
                            </div>
                        </template>
                    </Button>
                </ul>
            </div>
        </template>
        <template #footer>
            <Button :label="t('prompts.cancel')" @click="visible = false" severity="secondary" text fluid />
        </template>
    </Dialog>
</template>
