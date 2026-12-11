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

describe('ComboBox single selection list', () => {
  const devices = [
    { id: 1, name: 'Citroën' },
    { id: 2, name: 'Peugeot' },
    { id: 3, name: 'Renault' },
  ];

  it('closes its list on a pick, shows the whole list reopened, and filters it on a typed text only', async () => {
    const wrapper = mount(ComboBox, {
      props: {
        items: devices,
        modelValue: null,
        'onUpdate:modelValue': (value) => wrapper.setProps({ modelValue: value }),
      },
      attachTo: document.body,
    });
    const input = wrapper.find('input');
    const listShown = () => wrapper.find('[role="listbox"]').isVisible();
    const options = () => wrapper.findAll('[role="option"]');

    // The focus comes from another element of the page, as with a tab
    wrapper.find('button').element.focus();
    input.element.focus();
    await flushPromises();
    expect(listShown()).toBe(true);

    // The headless option is picked on the press of the mouse, before the click
    const peugeot = options()[1];
    await peugeot.trigger('mousedown', { button: 0 });
    await peugeot.trigger('click', { button: 0 });
    await flushPromises();
    expect(wrapper.props('modelValue')).toBe(2);
    expect(listShown()).toBe(false);

    // The pick leaves the focus in the field: a click in it opens the list again
    await input.trigger('click');
    await flushPromises();
    expect(listShown()).toBe(true);
    expect(options()).toHaveLength(3);

    await input.setValue('ren');
    await flushPromises();
    expect(options()).toHaveLength(1);
    wrapper.unmount();
  });

  // A field holding the choice picked, its list closed by the pick, the focus left in the field
  async function mountPicked(props = {}) {
    const wrapper = mount(ComboBox, {
      props: {
        items: devices,
        modelValue: null,
        'onUpdate:modelValue': (value) => wrapper.setProps({ modelValue: value }),
        ...props,
      },
      attachTo: document.body,
    });
    const input = wrapper.find('input');
    const options = () => wrapper.findAll('[role="option"]');
    const pick = async (name) => {
      const option = options().find((option) => option.text() === name);
      await option.trigger('mousedown', { button: 0 });
      await option.trigger('click', { button: 0 });
      await flushPromises();
    };
    wrapper.find('button[aria-label="Open the list"]').element.focus();
    input.element.focus();
    await flushPromises();
    await pick('Peugeot');
    return {
      wrapper,
      input,
      options,
      pick,
      listShown: () => wrapper.find('[role="listbox"]').isVisible(),
      reopen: async () => {
        await input.trigger('click');
        await flushPromises();
      },
    };
  }

  it('closes its list when the choice already selected is picked again', async () => {
    const { wrapper, listShown, pick, reopen } = await mountPicked();
    await reopen();

    await pick('Peugeot');

    expect(wrapper.props('modelValue')).toBe(2);
    expect(listShown()).toBe(false);
    wrapper.unmount();
  });

  it('shows the whole list reopened after a choice picked by typing its whole label', async () => {
    const { wrapper, input, options, pick, reopen } = await mountPicked();
    await input.setValue('Renault');
    await flushPromises();
    expect(options().map((option) => option.text())).toEqual(['Renault']);

    await pick('Renault');
    await reopen();

    expect(options()).toHaveLength(3);
    wrapper.unmount();
  });

  it('filters its list on a typed text equal to the label of the choice selected', async () => {
    const { wrapper, input, options, reopen } = await mountPicked();
    await reopen();

    await input.setValue('Peugeot');
    await flushPromises();

    expect(options().map((option) => option.text())).toEqual(['Peugeot']);
    wrapper.unmount();
  });

  it('shows the whole list reopened after a typed text left with Escape', async () => {
    const { wrapper, input, options, listShown, reopen } = await mountPicked();
    await input.setValue('ren');
    await flushPromises();
    expect(options()).toHaveLength(1);

    await input.trigger('keydown', { key: 'Escape' });
    await flushPromises();
    expect(listShown()).toBe(false);
    await reopen();

    expect(options()).toHaveLength(3);
    wrapper.unmount();
  });

  it('opens its list closed by a pick on a typed text, without a click', async () => {
    const { wrapper, input, options, listShown } = await mountPicked();

    await input.setValue('ren');
    await flushPromises();

    expect(listShown()).toBe(true);
    expect(options()).toHaveLength(1);
    wrapper.unmount();
  });

  it('opens its list closed by a pick when the choice is cleared', async () => {
    const { wrapper, listShown } = await mountPicked({ clearable: true });

    await wrapper.find('button[aria-label="Clear the selection"]').trigger('click');
    await flushPromises();

    expect(wrapper.props('modelValue')).toBe(null);
    expect(listShown()).toBe(true);
    wrapper.unmount();
  });
});
