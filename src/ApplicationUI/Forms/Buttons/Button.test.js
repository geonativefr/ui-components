import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { mount } from '@vue/test-utils';
import { h } from 'vue';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Button from './Button.vue';

const WARNING = '[ui-components] Button has no accessible name';

describe('Button accessible name warning', () => {
  let warn;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
  });

  afterEach(() => {
    warn.mockRestore();
    vi.unstubAllEnvs();
  });

  it('warns once with its message when an icon-only button has no accessible name', () => {
    mount(Button, {
      slots: { icon: '<svg data-test="icon"></svg>' },
    });

    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining(WARNING));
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
  ])('does not warn when the button has a non-empty %s', (_name, attrs) => {
    mount(Button, {
      attrs,
      slots: { icon: '<svg></svg>' },
    });

    expect(warn).not.toHaveBeenCalled();
  });

  it.each([
    ['an empty aria-label', { 'aria-label': '' }],
    ['a blank aria-label', { 'aria-label': '   ' }],
    ['an empty aria-labelledby', { 'aria-labelledby': '' }],
    ['a blank title', { title: '   ' }],
  ])('warns when the button has %s', (_name, attrs) => {
    mount(Button, {
      attrs,
      slots: { icon: '<svg></svg>' },
    });

    expect(warn).toHaveBeenCalledWith(expect.stringContaining(WARNING));
  });

  it('warns when the text slot only holds spaces', () => {
    mount(Button, {
      slots: { default: () => '   ' },
    });

    expect(warn).toHaveBeenCalledWith(expect.stringContaining(WARNING));
  });

  it('warns when the icon slot holds text, since the icon is not a name', () => {
    mount(Button, {
      slots: { icon: '<span>×</span>' },
    });

    expect(warn).toHaveBeenCalledWith(expect.stringContaining(WARNING));
  });

  it('does not warn outside development', () => {
    vi.stubEnv('NODE_ENV', 'production');

    mount(Button, {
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

  it('keeps the warning in the published build, left for the consumer bundler to strip', () => {
    const bundle = readFileSync(resolve(__dirname, '../../../../dist/ui-components.es.js'), 'utf8');

    expect(bundle).toContain(WARNING);
    expect(bundle).toContain('process.env.NODE_ENV');
  });

  it.each([
    ['a fragment', { render: () => [h('span', 'a'), h('span', 'b')] }],
    ['an empty render', { render: () => null }],
  ])('does not throw when the custom component renders %s as its root', (_name, component) => {
    expect(() =>
      mount(Button, {
        props: { as: component },
        slots: { icon: '<svg></svg>' },
      })
    ).not.toThrow();
  });
});
