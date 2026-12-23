import type { Preset } from '@openvue/themes';
import { definePreset } from '@openvue/themes';
import Aura from '@openvue/themes/aura';

// Theme designer share link:
// https://openvue.dev/designer#theme=v1.g.H4sIAAAAAAAAA9VUTYvbMBD9K8v0Koxl-ftWFloKhR5aaEspRbYkR6wlGVkOm4b89yIpyeZjQ_bak_2e3hvNjDTagqaKQwuPy-yMevi24ooDgo7Onn2_WAoImBQC2i3MXFHtZO__hbHqg-Qj82CijEk9_IAW0qQhVWG5AnSgfwa6zPbsrK4sVY3JK5a8rGtP7xCMw4UJJ2lD6ldMh1g775Kz874Vp4zbkwgnGT3gJH7ThOAzxu9rJieNvuF8qfWo_GjNMt2X7xBoupYDPUSXjqu37DIvneJ6-Uw7Pr5pm96Mxn7tw7m2WxjlsAotmRcraB-4IoUW3olGUNEBApxGTEQuSkCQRcwLXnG_TiJmmBXM4zzipqeECkBQRFx2VVangKCMOO-KoiSAoIqYVDkuMCCoI8Yia0gFCJo9xrjOAo75pSStcOZ7MFmpqN341HujnaWze_RVQgvbfVlJuvNKx59Dsf3lcplGgVlzO9IQauYj74O6o_3TYM2i2amliI7JTN50V6cMo-MdlT8fRu3Tf30eoYreqMlort0cSl6ci9faGhNaKnujv-hx810yt4IWsqQ6ew2u13F9vPNx9i8l5DCusY9ST4vzfQ7TRxm7NbVhKpwZhpFf53kqP4b35WnH9S3F2cT56JYrs-YM2l-_g1fIUIEw2v2Z5V__suJ8egYUKUGVHDfQwiftuH1YUwu73T9sHJ3AmgUAAA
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
