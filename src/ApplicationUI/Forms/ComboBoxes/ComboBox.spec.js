// @vitest-environment happy-dom
import { flushPromises, mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import ComboBox from './ComboBox.vue';

const items = [
  { id: 1, name: 'foo' },
  { id: 2, name: 'bar' },
];
const namesOf = (wrapper) => wrapper.findAll('button').map((button) => button.attributes('aria-label'));

describe('ComboBox accessible names', () => {
  it('names the field and the buttons of a single selection, in English by default', () => {
    const wrapper = mount(ComboBox, { props: { items, modelValue: 1, clearable: true } });

    expect(wrapper.find('input').attributes('aria-label')).toBe('Search');
    expect(namesOf(wrapper)).toEqual(['Clear the selection', 'Open the list']);
  });

  it('names the field and the buttons of a multiple selection, with the props given by the consumer', () => {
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

    expect(wrapper.find('input').attributes('aria-label')).toBe('Chercher un appareil');
    expect(namesOf(wrapper)).toEqual(['Retirer foo', 'Tout effacer', 'Ouvrir']);
  });

  it('keeps the visible label as the name of the field', async () => {
    const wrapper = mount(ComboBox, { props: { items, modelValue: 1, label: 'Device' } });
    await flushPromises();
    const input = wrapper.find('input');

    expect(input.attributes('aria-label')).toBeUndefined();
    expect(wrapper.find(`#${input.attributes('aria-labelledby')}`).text()).toBe('Device');
  });
});
