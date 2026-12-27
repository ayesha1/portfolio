// One-off: brings the Figma "Design System" frame up to the website's type scale.
// Runs in the Figma desktop app, which can load the locally installed Slussen fonts.
async function run() {
  const root = await figma.getNodeByIdAsync('8:2');
  if (!root) throw new Error('Open the portfolio design system file first.');
  let page = root;
  while (page.type !== 'PAGE') page = page.parent;
  await figma.setCurrentPageAsync(page);

  const load = async (text) => {
    for (const segment of text.getStyledTextSegments(['fontName'])) {
      await figma.loadFontAsync(segment.fontName);
    }
  };

  // [size, line height, layer ids]
  const scale = [
    [24, 31, ['11:120', '8:57']], // intro, was 20/26
    [14, 22, ['8:63', '11:128', '8:79', '8:82', '8:87', '8:90', '8:92', '8:94', '8:96', '8:98', '8:101']], // UI, was 12/18
    [14, 22, ['11:122', '8:66', '8:123', '8:126', '8:135', '8:138']], // card title and client, was 12
    [12, 21, ['11:134', '8:72', '8:114']], // label, was 10/21.2
  ];

  // Load every font before changing anything, so a missing font leaves the file untouched.
  const edits = [];
  for (const [size, height, ids] of scale) {
    for (const id of ids) {
      const text = await figma.getNodeByIdAsync(id);
      if (!text) continue;
      await load(text);
      edits.push({ text, size, height });
    }
  }

  const captions = [
    [/^intro\s+20\/26/, [['20/26', '24/31']]],
    [/^ui\s+12\/18/, [['12/18', '14/22']]],
    [/^caption\s+12\/21\.2/, [['12/21.2', '14/22']]],
    [/^label\s+Mono 10\/21\.2/, [['10/21.2', '12/21']]],
    [/^Title:/, [['Intro 20/26', 'Intro 24/31'], ['Card 12/21.2', 'Card 14/22']]],
    [/^Body:/, [['UI 12/18', 'UI 14/22']]],
    [/^Mono:/, [['Label 10/21.2', 'Label 12/21']]],
  ];
  const notes = [];
  for (const text of root.findAllWithCriteria({ types: ['TEXT'] })) {
    const match = captions.find(([pattern]) => pattern.test(text.characters));
    if (!match) continue;
    await load(text);
    notes.push({ text, swaps: match[1] });
  }

  for (const { text, size, height } of edits) {
    text.fontSize = size;
    text.lineHeight = { unit: 'PIXELS', value: height };
  }
  for (const { text, swaps } of notes) {
    text.characters = swaps.reduce((value, [from, to]) => value.replace(from, to), text.characters);
  }

  const descriptions = [
    ['11:124', 'Intro 20/26, Card 12/21.2', 'Intro 24/31, Card 14/22'],
    ['11:132', 'UI 12/18', 'UI 14/22'],
    ['11:138', 'Label 10/21.2', 'Label 12/21'],
  ];
  for (const [id, from, to] of descriptions) {
    const component = await figma.getNodeByIdAsync(id);
    if (component) component.description = component.description.replace(from, to);
  }

  return `Updated ${edits.length} text layers and ${notes.length} captions.`;
}

run().then(
  (message) => figma.closePlugin(message),
  (error) => figma.closePlugin(`Nothing finished: ${error.message}`),
);
