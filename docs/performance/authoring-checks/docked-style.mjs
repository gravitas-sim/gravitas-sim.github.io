// The docked strip: the checks line pinned to the foot of the window. Injected
// into the page as it is by captures.mjs and docked.mjs; no file of the site holds it.
export const DOCKED = `
[data-checks-line] {
  position: fixed;
  inset-inline: 0;
  bottom: 0;
  z-index: 30;
  margin: 0;
  padding: var(--space-2) var(--space-4);
  background: var(--surface-1);
  border-top: 1px solid var(--border);
}
`;

// The same strip with the room a keyboard reader needs: the window keeps
// scroll-padding at its foot, so a focused control is scrolled clear of it.
export const DOCKED_PADDED = `${DOCKED}
html {
  scroll-padding-bottom: 4rem;
}
`;
