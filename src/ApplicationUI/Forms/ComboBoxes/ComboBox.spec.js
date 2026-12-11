// @vitest-environment happy-dom
import { flushPromises, mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { h } from 'vue';
import ComboBox from './ComboBox.vue';

const items = [
  { id: 1, name: 'foo' },
  { id: 2, name: 'bar' },
];
const namesOf = (wrapper) => wrapper.findAll('button').map((button) => button.attributes('aria-label'));

describe('ComboBox accessible names', () => {
  it('names the field and the buttons of a single selection, in English by default', async () => {
    const wrapper = mount(ComboBox, { props: { items, modelValue: 1, clearable: true } });
    await flushPromises();

    expect(wrapper.find('input').attributes('aria-label')).toBe('Search');
    expect(wrapper.find('input').attributes('aria-labelledby')).toBeUndefined();
    expect(namesOf(wrapper)).toEqual(['Clear the selection', 'Open the list']);
  });

  it('names the field and the buttons of a multiple selection, with the props given by the consumer', async () => {
    const wrapper = mount(ComboBox, {
      props: {
        items,
        modelValue: [1],
        clearable: true,
        inputLabel: 'Chercher un appareil',
        openLabel: 'Ouvrir',
        clearLabel: 'Tout effacer',
        removeLabel: 'Retirer',
      },
    });
    await flushPromises();

    expect(wrapper.find('input').attributes('aria-label')).toBe('Chercher un appareil');
    expect(wrapper.find('input').attributes('aria-labelledby')).toBeUndefined();
    expect(namesOf(wrapper)).toEqual(['Retirer foo', 'Tout effacer', 'Ouvrir']);
  });

  it('keeps the visible label as the name of the field', async () => {
    const wrapper = mount(ComboBox, { props: { items, modelValue: 1, label: 'Device' } });
    await flushPromises();
    const input = wrapper.find('input');

    expect(input.attributes('aria-label')).toBeUndefined();
    expect(wrapper.find(`#${input.attributes('aria-labelledby')}`).text()).toBe('Device');
  });

  it.each([
    ['single', 1],
    ['multiple', [1]],
  ])('names the field with the label when the label slot of a %s selection is overridden', async (_, modelValue) => {
    const wrapper = mount(ComboBox, {
      props: { items, modelValue, label: 'Device' },
      slots: { label: () => h('span', 'Custom label') },
    });
    await flushPromises();
    const input = wrapper.find('input');

    expect(input.attributes('aria-label')).toBe('Device');
    expect(input.attributes('aria-labelledby')).toBeUndefined();
  });

  it('does not submit the form of the page when a selected choice is removed', () => {
    const wrapper = mount(ComboBox, { props: { items, modelValue: [1] } });

    expect(wrapper.find('button[aria-label="Remove foo"]').attributes('type')).toBe('button');
  });

  it.each([
    ['single', undefined],
    ['multiple', []],
  ])('has no clear button when nothing is selected in a %s selection', (_, modelValue) => {
    const wrapper = mount(ComboBox, { props: { items, modelValue, clearable: true } });

    expect(namesOf(wrapper)).toEqual(['Open the list']);
  });
});
