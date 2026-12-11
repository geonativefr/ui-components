<template>
  <div
    ref="container"
    @keydown.esc="hideOptions"
    @keyup="({ code }) => ['ArrowUp', 'ArrowDown'].includes(code) && showOptions()"
  >
    <Combobox as="div" :model-value="selectedItem" @update:model-value="pick">
      <slot name="label">
        <ComboboxLabel v-if="label" class="block text-sm font-medium text-gray-700 mb-1 empty:hidden">{{
          label
        }}</ComboboxLabel>
      </slot>

      <div class="relative">
        <ComboboxInput
          ref="input"
          :display-value="displayValueFn"
          autocomplete="off"
          :aria-label="fieldAriaLabel()"
          v-bind="inputAttrs"
          class="w-full rounded-md border border-gray-300 bg-white py-2 pl-3 pr-10 shadow-sm focus:outline-none focus:ring-1 sm:text-sm"
          @focus="showOptions"
          @click="showOptions"
          @blur="onBlur($event.target)"
          @change="search($event.target.value)"
        />

        <div class="absolute inset-y-0 right-0 flex items-center rounded-r-md px-2 focus:outline-none">
          <button v-if="clearable && null != modelValue" type="button" :aria-label="clearLabel" @click="clear">
            <XMarkIcon name="x" class="h-5 w-5 text-gray-300" aria-hidden="true" />
          </button>
          <button type="button" :aria-label="openLabel" @click="toggle">
            <ChevronUpDownIcon class="h-5 w-5 text-gray-400" aria-hidden="true" />
          </button>
        </div>

        <div v-show="open" class="absolute mt-1 w-full rounded-md bg-white shadow-lg z-10">
          <ComboboxOptions
            :static="!autoHide"
            class="shadow-xs max-h-60 overflow-auto rounded-md py-1 text-base leading-6 focus:outline-none sm:text-sm sm:leading-5"
          >
            <ComboboxOption
              v-for="item of availableItems"
              :key="uniqueKey(item)"
              :value="item"
              :disabled="disabled.includes(uniqueKey(item))"
              v-slot="{ active }"
              @click="() => autoHide && hideOptions()"
            >
              <slot v-bind="{ item, active, selected: isSelected(item), stringify }">
                <li
                  :class="[
                    'relative cursor-pointer select-none py-2 pl-3 pr-9',
                    active ? 'bg-indigo-600 text-white' : 'text-gray-900',
                  ]"
                >
                  <span :class="['block', !active && 'truncate', isSelected(item) && 'font-semibold']">{{
                    stringify(item)
                  }}</span>
                  <span
                    v-if="isSelected(item)"
                    :class="[
                      'absolute inset-y-0 right-0 flex items-center pr-4',
                      active ? 'text-white' : 'text-indigo-600',
                    ]"
                  >
                    <CheckIcon class="h-5 w-5" aria-hidden="true" />
                  </span>
                </li>
              </slot>
            </ComboboxOption>
          </ComboboxOptions>
        </div>
      </div>
    </Combobox>
  </div>
</template>

<script setup>
import { Combobox, ComboboxInput, ComboboxLabel, ComboboxOption, ComboboxOptions } from '@headlessui/vue';
import { CheckIcon, ChevronUpDownIcon, XMarkIcon } from '@heroicons/vue/24/solid';
import { get, onClickOutside, set, syncRef, templateRef } from '@vueuse/core';
import { computed, nextTick, onMounted, reactive, ref, toRefs, useSlots, watch } from 'vue';
import { defaultLabels } from './labels.js';

// eslint-disable-next-line no-undef
const emit = defineEmits(['update:modelValue', 'update:query', 'clear']);

// eslint-disable-next-line no-undef
const props = defineProps({
  items: {
    type: Array, // Choices of the combobox.
    required: true,
  },
  modelValue: {
    type: [String, Number, Object], // Selected choice of the combobox.
    default: null,
  },
  query: {
    default: '',
  },
  stringify: {
    type: Function, // How to render a choice as a string.
    default: undefined,
  },
  uniqueKey: {
    type: Function, // How to render a choice as a unique ID.
    default: undefined,
  },
  filter: {
    type: Function, // How to filter choices based on query.
    default: undefined,
  },
  inputAttrs: {
    type: Object, // Attributes to pass to the <input> tag.
    default: () => ({}),
  },
  excludeSelected: {
    type: Boolean, // Exclude already selected choices from available items.
    default: false,
  },
  clearable: {
    type: Boolean, // Display a clear button to remove all selected choices.
    default: false,
  },
  label: {
    type: String, // Label to display.
    default: undefined,
  },
  disabled: {
    type: Array, // Choices that are not selectable.
    default: () => [],
  },
  autoHide: {
    type: Boolean, // Hide choices after picking one.
    default: false,
  },
  autofocus: {
    type: Boolean,
    default: false,
  },
  inputLabel: {
    type: String, // Accessible name of the <input> tag, used when there is no visible label.
    default: () => defaultLabels().input,
  },
  openLabel: {
    type: String, // Accessible name of the button that opens the choices.
    default: () => defaultLabels().open,
  },
  clearLabel: {
    type: String, // Accessible name of the button that clears the selected choice.
    default: () => defaultLabels().clear,
  },
});
const slots = useSlots();
// The default ComboboxLabel names the field only when a label is given and the label slot is not overridden.
const fieldAriaLabel = () => (slots.label || !props.label ? props.label || props.inputLabel : undefined);
const open = ref(false);
const toggle = () => set(open, !get(open));
const { items, excludeSelected, modelValue, query: inputQuery } = toRefs(props);
const stringifyFn = props.stringify ?? ((item) => item?.name ?? item ?? undefined);
const stringify = (item) => {
  try {
    const stringified = stringifyFn(item);
    if (null == stringified) {
      throw Error('Cannot stringify nullish value');
    }
    return `${stringified}`;
  } catch (e) {
    console.debug('Unable to stringify item', item, e);
    return '';
  }
};
const uniqueKey = props.uniqueKey ?? ((item) => item?.id ?? item);
const cachedItems = reactive([]);
function getItemByUniqueKey(id) {
  return cachedItems.find((item) => uniqueKey(item) === id) || null;
}

const query = ref(get(inputQuery));
// The text the user typed, the only one the list is filtered on
const typed = ref('');
const selectedItem = ref();
const filter =
  props.filter ??
  (async (query, items) => get(items).filter((item) => stringify(item).toLowerCase().includes(query.toLowerCase())));
const filteredItems = computed(() => get(items).filter((item) => uniqueKey(item) !== uniqueKey(get(modelValue))));
const availableItems = ref(get(items));
const displayValueFn = (item) => (null != item ? stringify(item) : get(query));
const input = templateRef('input');
const showOptions = () => set(open, true);
// A list closed without a pick drops the text typed in it
const hideOptions = () => {
  set(open, false);
  set(typed, '');
};
const focus = () => get(input).$el.focus();

function onBlur(target) {
  if ('' === target.value && '' !== get(query)) {
    target.value = get(query);
  }
}

// Only a text typed opens the list: the label of a picked choice, written in the query, does not
function search(value) {
  set(query, value);
  set(typed, value);
  showOptions();
}

// Every pick closes the list, the choice already selected included
function pick(item) {
  set(selectedItem, item);
  hideOptions();
}

async function clear() {
  set(selectedItem, null);
  set(query, '');
  set(typed, '');
  await nextTick();
  focus();
  showOptions();
  emit('clear');
}

const isSelected = (item) => null != get(selectedItem) && uniqueKey(item) === uniqueKey(get(selectedItem));

const container = templateRef('container');
onClickOutside(container, () => hideOptions());

watch(
  items,
  (items) => {
    items.forEach((item) => {
      if (-1 === cachedItems.findIndex((cachedItem) => uniqueKey(cachedItem) === uniqueKey(item))) {
        cachedItems.push(item);
      }
    });
  },
  { immediate: true }
);
watch(
  cachedItems,
  async () => {
    if (null == get(selectedItem) && null != props.modelValue) {
      set(selectedItem, getItemByUniqueKey(uniqueKey(props.modelValue)));
      await nextTick();
      hideOptions();
    }
  },
  { immediate: true }
);
watch(modelValue, (id) => set(selectedItem, getItemByUniqueKey(id)), { immediate: true });
watch(selectedItem, (item) => {
  if (uniqueKey(item) !== uniqueKey(props.modelValue)) {
    emit('update:modelValue', uniqueKey(item));
  }
});
watch(selectedItem, (item) => {
  if (null == item) {
    set(query, '');
  } else {
    set(query, stringify(item));
  }
});
watch(query, (query) => emit('update:query', query));
// The label of the picked choice filters nothing: reopened after a pick, the list shows every choice
watch([typed, selectedItem], async ([typed]) => {
  const results = await filter(typed, get(excludeSelected) ? get(filteredItems) : get(items));
  set(availableItems, get(results) ?? []);
});
watch(inputQuery, (value) => set(query, null != value ? `${value}` : ''));
watch(selectedItem, () => props.autoHide && hideOptions());
syncRef(items, availableItems, { direction: 'ltr' });
onMounted(() => props.autofocus && focus());
</script>
