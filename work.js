(() => {
  const conferenceSlots = Object.freeze([
    { id: 'single-biomolecules-poster', category: 'Conference poster', title: 'Single Biomolecules conference poster' },
    { id: 'single-biomolecules-slides', category: 'Presentation slides', title: 'Single Biomolecules talk slides' },
  ]);
  const formats = Object.freeze([
    'Plain-language summary',
    'Evidence brief',
    'Congress abstract',
    'Conference poster',
    'Presentation slides',
    'Poster or slide deck',
    'Patient education',
    'Other writing sample',
  ]);
  const prefix = 'window.portfolioSamples = ';
  const sampleId = /^[a-f0-9]{32}$/;

  function sampleHref(sample) {
    if (sample.source === 'pdf' && sampleId.test(sample.id)) return `samples/${sample.id}.pdf`;
    if (sample.source !== 'link') return null;
    try {
      const url = new URL(sample.url);
      return url.protocol === 'https:' && !url.username && !url.password ? url.href : null;
    } catch {
      return null;
    }
  }

  function serialize(samples) {
    return `${prefix}${JSON.stringify(samples, null, 2)};\n`;
  }

  function parse(source) {
    const text = source.trim();
    if (!text.startsWith(prefix) || !text.endsWith(';')) throw new Error('The sample list could not be read.');
    const samples = JSON.parse(text.slice(prefix.length, -1));
    if (!Array.isArray(samples) || !samples.every(sample => sample && sampleId.test(sample.id)
      && typeof sample.title === 'string' && typeof sample.description === 'string'
      && formats.includes(sample.category) && sampleHref(sample)
      && (!sample.slot || conferenceSlots.some(slot => slot.id === sample.slot && slot.category === sample.category)))) {
      throw new Error('The sample list contains an invalid entry.');
    }
    return samples;
  }

  window.portfolioWork = Object.freeze({ conferenceSlots, formats, sampleHref, parse, serialize });
})();
