const LABELS = {
  fr: {
    input: 'Rechercher',
    open: 'Ouvrir la liste',
    clear: 'Effacer la sélection',
    remove: 'Retirer',
  },
  en: {
    input: 'Search',
    open: 'Open the list',
    clear: 'Clear the selection',
    remove: 'Remove',
  },
};

/*
 * Default accessible names of the combobox controls. They follow the language of the page and
 * fall back to English; consumers translate them through the matching props.
 */
export function defaultLabels() {
  const lang =
    (typeof document !== 'undefined' && document.documentElement.lang) ||
    (typeof navigator !== 'undefined' && navigator.language) ||
    'en';

  return lang.toLowerCase().startsWith('fr') ? LABELS.fr : LABELS.en;
}
