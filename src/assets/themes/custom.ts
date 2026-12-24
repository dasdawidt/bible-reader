import type { Preset } from '@openvue/themes';
import { definePreset } from '@openvue/themes';
import Aura from '@openvue/themes/aura';

// Theme designer share link:
// https://openvue.dev/designer#theme=v1.g.H4sIAAAAAAAAA9VUy4rbMBT9leF2K4xl-b0rAy2FQhcttKWUIluSI8aSjCyHSUP-vUhK0rymmW1X8Tk65-o-crUFTRWHFh6X2Rn18GXFFQcEHZ09-3axFBAwKQS0W5i5otrJ3n8LY9U7yUfmwUQZk3r4Bi2kSUOqwnIF6EB_D3SZ7dlZXVmqGpMblrysa0_vEIzDhQknaUPqG6ZDrJ13ydl534pTxu1JhJOMHnASf9OE4DPG32smJ41-wfm31qPyvTXLdF--Q6DpWg70EF06rl5zy7x0iuvlI-34-KprejMa-7kPc223MMphFVoyL1bQPnBFCi28EY2gogMEOI2YiFyUgCCLmBe84v6cRMwwK5jHecRNTwkVgKCIuOyqrE4BQRlx3hVFSQBBFTGpclxgQFBHjEXWkAoQNHuMcZ0FHPNLSVrhzPdgslJRu_Gp90Y7S2f36KuEFrb7spJ055WOP4di-8vjMo0Cs-Z2pCHUzEfeB3VH-6fBmkWzU0sRHZOZvOmuThlGxzsqPx9G7dN_Pg8_BK7_0bpmX23Qqslort0c5Itz8f9vjQkBZG_0Jz1uvkrmVtBCllRnz8b1Oa6PyxEfiUsJOex1bLjU0-J8jmFNKWMvrXdYH2eGYeTXeZ7Kj-HPWnFDcbaaPrrlyqw5g_bHz-AVMlQgjHa_ZvnbP8E4n54BRUpQJccNtPBBO24f1tTCbvcH6lBWCcMFAAA
const overrides = {
    semantic: {
        formField: {
            paddingX: '0.9375rem',
            paddingY: '0.625rem',
            sm: {
                paddingX: '0.7813rem',
                paddingY: '0.4688rem',
            },
            lg: {
                paddingX: '1.0938rem',
                paddingY: '0.7813rem',
            },
        },
        list: {
            header: {
                padding: '0.625rem 1.25rem 0.3125rem 1.25rem',
            },
            option: {
                padding: '0.625rem 0.9375rem',
            },
            optionGroup: {
                padding: '0.625rem 0.9375rem',
            },
        },
        navigation: {
            item: {
                padding: '0.625rem 0.9375rem',
            },
            submenuLabel: {
                padding: '0.625rem 0.9375rem',
            },
        },
        colorScheme: {
            light: {
                surface: {
                    '50': '#f9fafb',
                    '100': '#f3f4f6',
                    '200': '#e5e7eb',
                    '300': '#d1d5db',
                    '400': '#9ca3af',
                    '500': '#6b7280',
                    '600': '#4b5563',
                    '700': '#374151',
                    '800': '#1f2937',
                    '900': '#111827',
                    '950': '#030712',
                },
                primary: {
                    contrastColor: '{surface.0}',
                },
                text: {
                    color: '{surface.600}',
                },
                overlay: {
                    select: {
                        background: '{surface.50}',
                    },
                    popover: {
                        background: '{surface.50}',
                    },
                    modal: {
                        background: '{surface.50}',
                    },
                },
            },
            dark: {
                surface: {
                    '50': '#f9fafb',
                    '100': '#f3f4f6',
                    '200': '#e5e7eb',
                    '300': '#d1d5db',
                    '400': '#9ca3af',
                    '500': '#6b7280',
                    '600': '#4b5563',
                    '700': '#374151',
                    '800': '#1f2937',
                    '900': '#111827',
                    '950': '#030712',
                },
                content: {
                    background: '{surface.950}',
                },
            },
        },
    },
    components: {
        button: {
            root: {
                iconOnlyWidth: '2.75rem',
                sm: {
                    iconOnlyWidth: '2.1875rem',
                },
                lg: {
                    iconOnlyWidth: '3.3125rem',
                },
            },
        },
        inputgroup: {
            addon: {
                padding: '0.625rem',
            },
        },
        togglebutton: {
            root: {
                padding: '0.3125rem',
            },
            content: {
                padding: '0.3125rem 0.9375rem',
            },
        },
    },
} satisfies Preset;

export const CustomTheme = definePreset(Aura, overrides);

export default CustomTheme;
