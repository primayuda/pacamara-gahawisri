// Display labels for post tags (posts keep their short English keys in frontmatter).
export const tagLabels = {
    organization: 'organisasi',
    training: 'pelatihan',
    history: 'sejarah',
};

export const tagLabel = (tag) => tagLabels[tag] ?? tag;
