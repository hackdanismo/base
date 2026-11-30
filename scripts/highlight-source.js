/* Bundle only the languages shown in the dashboard code tabs. */
import hljs from 'highlight.js/lib/core';
import html from 'highlight.js/lib/languages/xml';
import css from 'highlight.js/lib/languages/css';
import javascript from 'highlight.js/lib/languages/javascript';

hljs.registerLanguage('html', html);
hljs.registerLanguage('css', css);
hljs.registerLanguage('javascript', javascript);

/* Highlight.js escapes source markup before adding token spans. */
export function highlightSource(source, language) {
    return hljs.highlight(source, { language, ignoreIllegals: true }).value;
}
