// --inset is referenced family-wide and defined nowhere: the --k-inset bug
export const S = () => <div style={{ background: 'var(--inset)', color: 'var(--ink)' }} />;
