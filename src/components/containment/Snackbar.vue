<script setup lang="ts">
import Toast, { type ToastPassThroughOptions } from 'openvue/toast';

const passThrough: ToastPassThroughOptions = {
    root: {
        style: {
            right: '0',
            bottom: '0',
            padding: '20px',
            width: '100%',
            maxWidth: '400px',
            pointerEvents: 'none',
        },
    },
};
</script>

<template>
    <Toast position="bottom-right" class="pointer-events-auto" :pt="passThrough" />
</template>
