import { mount } from '@vue/test-utils';
import { h } from 'vue';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Button from './Button.vue';

describe('Button accessible name warning', () => {
  let warn;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
  });

  afterEach(() => {
    warn.mockRestore();
  });

  it('warns once when an icon-only button has no accessible name', () => {
    mount(Button, {
      slots: { icon: '<svg data-test="icon"></svg>' },
    });

    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn.mock.calls[0][0]).toContain('Button');
  });

  it('does not warn when the button has a text slot', () => {
    mount(Button, {
      slots: { icon: '<svg></svg>', default: 'Enregistrer' },
    });

    expect(warn).not.toHaveBeenCalled();
  });

  it('does not warn when the text slot is rendered inside a nested element', () => {
    mount(Button, {
      slots: { default: '<span class="sr-only">Fermer</span>' },
    });

    expect(warn).not.toHaveBeenCalled();
  });

  it.each([
    ['aria-label', { 'aria-label': 'Fermer' }],
    ['aria-labelledby', { 'aria-labelledby': 'label-fermer' }],
    ['title', { title: 'Fermer' }],
  ])('does not warn when the button has %s', (_name, attrs) => {
    mount(Button, {
      attrs,
      slots: { icon: '<svg></svg>' },
    });

    expect(warn).not.toHaveBeenCalled();
  });

  it('warns for an icon-only button rendered as a custom component', () => {
    const Link = {
      render() {
        return h('a', this.$slots.default?.());
      },
    };

    mount(Button, {
      props: { as: Link },
      slots: { icon: '<svg></svg>' },
    });

    expect(warn).toHaveBeenCalledTimes(1);
  });
});
