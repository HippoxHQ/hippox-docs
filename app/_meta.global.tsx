import { MetaRecord } from "nextra";

const DOCS_ITEMS: MetaRecord = {
  index: 'Quick Started',
  core: 'HippoX Core',
  // desktop: 'HippoX Desktop',
  // terminal: 'HippoX Terminal(TUI)',
  // cli: 'HippoX cli',
}

export default {
  index: {
    type: 'page',
    theme: {
      layout: 'full',
      toc: false,
      timestamp: false,
    }
  },
  docs: {
    type: 'page',
    title: 'Documentation',
    items: DOCS_ITEMS
  },
}
