<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import Snackbar from '@/components/containment/Snackbar.vue';

const { locale } = useI18n();
</script>

<template>
    <Snackbar class="print:hidden" :lang="locale" />
    <div class="w-full h-dvh print:contents scrollbar-gutter-stable overflow-auto">
        <main class="max-w-container m-auto" :lang="locale">
            <RouterView />
        </main>
    </div>
</template>
