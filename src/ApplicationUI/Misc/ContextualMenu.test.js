import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import ContextualMenu from './ContextualMenu.vue';

describe('ContextualMenu button focus ring', () => {
  it('draws its ring on keyboard focus only, not on every focus (a touch focuses the button too)', () => {
    const classes = mount(ContextualMenu).find('button').classes();

    expect(classes).toContain('focus-visible:ring-2');
    expect(classes.filter((name) => name.startsWith('focus:ring'))).toEqual([]);
  });
});
