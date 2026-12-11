<template>
  <Component ref="root" :is="as" :disabled="disabled || loading" :type="type" :class="classes">
    <SpinnerIcon v-if="loading" :class="iconClasses" />
    <span v-else ref="iconElement" :class="iconClasses">
      <slot name="icon" />
    </span>
    <span v-if="loading">{{ loadingText }}</span>
    <slot v-else />
  </Component>
</template>

<script setup>
import SpinnerIcon from '@/ApplicationUI/Icons/SpinnerIcon.vue';
import { computed, onMounted, ref } from 'vue';
import { get } from '@vueuse/core';

const props = defineProps({
  as: {
    type: [String, Object],
    default: () => 'button',
  },
  type: {
    type: String,
    default: undefined,
  },
  noFlex: {
    type: Boolean,
    default: false,
  },
  noPadding: {
    type: Boolean,
    default: false,
  },
  noBorder: {
    type: Boolean,
    default: false,
  },
  noShadow: {
    type: Boolean,
    default: false,
  },
  noRound: {
    type: Boolean,
    default: false,
  },
  noRing: {
    type: Boolean,
    default: false,
  },
  theme: {
    type: String,
    default: 'default',
    validator: (value) => ['default', 'primary', 'danger', 'cancel'].includes(value),
  },
  iconRight: {
    type: Boolean,
    default: false,
  },
  loading: {
    type: Boolean,
    default: false,
  },
  loadingText: {
    type: String,
    default: undefined,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
});

const baseClasses = ref(['group', 'disabled:opacity-80', 'disabled:cursor-default']);

const flexClasses = computed(() => {
  if (props.noFlex) {
    return [];
  }
  return ['inline-flex', 'items-center', 'justify-center', 'gap-2'];
});

const paddingClasses = computed(() => {
  if (props.noPadding) {
    return [];
  }
  return ['py-2', 'px-4'];
});

const borderClasses = computed(() => {
  if (props.noBorder) {
    return [];
  }
  return ['border'];
});

const shadowClasses = computed(() => {
  if (props.noShadow) {
    return [];
  }
  return ['shadow-sm'];
});

const roundClasses = computed(() => {
  if (props.noRound) {
    return [];
  }
  return ['rounded-md'];
});

const ringClasses = computed(() => {
  if (props.noRing) {
    return [];
  }
  return ['focus:outline-none', 'focus:ring-2', 'focus:ring-offset-2'];
});

const iconClasses = computed(() => {
  return [props.iconRight ? '-mr-1 order-last' : '-ml-1', 'h-4 w-4 empty:hidden'];
});

const themeClasses = computed(() => {
  const themes = {
    default: ['enabled:hover:bg-gray-50'],
    primary: ['text-white', 'bg-primary-700', 'enabled:hover:bg-primary-800', 'enabled:focus:ring-primary-500'],
    danger: ['text-white', 'bg-red-600', 'enabled:hover:bg-red-700', 'enabled:focus:ring-red-500'],
    cancel: [
      'text-gray-700',
      'bg-white',
      'enabled:hover:bg-gray-600 enabled:hover:text-white enabled:hover:border-gray-200',
      'enabled:focus:ring-primary-500',
    ],
  };

  if ('button' !== props.as) {
    for (const theme of Object.keys(themes)) {
      const themeClasses = themes[theme];
      for (const index in themeClasses) {
        themeClasses[index] = themeClasses[index].replaceAll('enabled:', '');
      }
    }
  }

  return themes[props.theme] ?? themes.default;
});

const classes = computed(() => [
  ...get(baseClasses),
  ...get(flexClasses),
  ...get(paddingClasses),
  ...get(borderClasses),
  ...get(shadowClasses),
  ...get(roundClasses),
  ...get(ringClasses),
  ...get(themeClasses),
]);

const loadingText = computed(() => props.loadingText ?? 'Please wait...');
const type = computed(() => ('button' === props.as ? (props.type ?? 'button') : undefined));

const root = ref(null);
const iconElement = ref(null);

// Text inside the element, leaving out the icon container: a glyph in the icon slot is not a name.
const hasText = (node, excluded) => {
  if (node === excluded) {
    return false;
  }
  if (node.nodeType === Node.TEXT_NODE) {
    return node.textContent.trim() !== '';
  }
  return Array.from(node.childNodes).some((child) => hasText(child, excluded));
};

const hasAccessibleName = (element) => {
  if (hasText(element, iconElement.value)) {
    return true;
  }
  return ['aria-label', 'aria-labelledby', 'title'].some(
    (attribute) => (element.getAttribute(attribute) ?? '').trim() !== ''
  );
};

/*
 * Development only: an icon-only button without a name is invisible to screen readers. The library
 * build leaves process.env.NODE_ENV in dist/, for the consumer's bundler to strip in production.
 */
onMounted(() => {
  if (process.env.NODE_ENV === 'production') {
    return;
  }
  const element = root.value?.$el ?? root.value;
  // A fragment or an empty root has no element of its own to check.
  if (!(element instanceof Element)) {
    return;
  }
  if (!hasAccessibleName(element)) {
    console.warn(
      '[ui-components] Button has no accessible name: add text to its default slot, or an aria-label, aria-labelledby or title attribute.'
    );
  }
});
</script>
