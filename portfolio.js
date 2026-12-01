(() => {
  const section = document.querySelector('#samples');
  const list = document.querySelector('#sample-list');
  const conference = document.querySelector('#presentations');
  const conferenceFiles = document.querySelector('#conference-files');
  const { conferenceSlots, sampleHref } = window.portfolioWork;
  const samples = window.portfolioSamples ?? [];

  function appendSample(container, sample) {
    const href = sampleHref(sample);
    if (!href) return;

    const item = document.createElement('li');
    const category = document.createElement('p');
    category.className = 'sample-type';
    category.textContent = sample.source === 'pdf' ? `${sample.category} · PDF` : sample.category;
    const heading = document.createElement('h4');
    const link = document.createElement('a');
    link.className = 'text-link';
    link.href = href;
    link.textContent = sample.title;
    heading.append(link);
    item.append(category, heading);

    if (sample.description) {
      const description = document.createElement('p');
      description.textContent = sample.description;
      item.append(description);
    }
    container.append(item);
  }

  for (const slot of conferenceSlots) {
    const sample = samples.find(entry => entry.slot === slot.id);
    if (sample) appendSample(conferenceFiles, sample);
  }
  for (const sample of samples) {
    if (!sample.slot) appendSample(list, sample);
  }

  conferenceFiles.hidden = conferenceFiles.children.length === 0;
  conference.classList.toggle('has-files', !conferenceFiles.hidden);
  section.hidden = list.children.length === 0;
})();
