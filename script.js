const subjectBoards = {
  9: [
    ['Mathematics', 'Number systems, algebra, geometry, mensuration, statistics, and probability'],
    ['Science', 'Matter, atoms, cells, motion, force, gravitation, work, energy, sound, and natural resources'],
    ['Social Science', 'History, geography, political science, and economics foundation chapters'],
    ['English', 'Beehive, Moments, grammar, writing, and reading practice'],
  ],
  10: [
    ['Mathematics', 'Real numbers, polynomials, linear equations, triangles, trigonometry, circles, statistics, and probability'],
    ['Science', 'Chemical reactions, acids-bases-salts, metals, life processes, electricity, magnetism, light, and environment'],
    ['Social Science', 'India and contemporary world, resources, democratic politics, and economic development'],
    ['English', 'First Flight, Footprints Without Feet, grammar, writing, and board-style reading practice'],
  ],
};

const sharedLinks = [
  ['NCERT book / solution', 'https://ncert.nic.in/textbook.php'],
  ['CBSE syllabus', 'https://cbseacademic.nic.in/curriculum_2027.html'],
  ['PW YouTube videos', 'https://www.youtube.com/@PW-Foundation/playlists'],
  ['Mind map search', 'https://www.youtube.com/results?search_query=class+{class}+{subject}+mind+map+revision'],
  ['Practice questions', 'https://www.youtube.com/results?search_query=class+{class}+{subject}+important+questions+cbse'],
];

function buildCard(classLevel, [subject, description]) {
  const article = document.createElement('article');
  article.className = 'subject-card';
  const subjectQuery = encodeURIComponent(subject.toLowerCase());
  article.innerHTML = `
    <span class="badge">Class ${classLevel}</span>
    <h3>${subject}</h3>
    <small>${description}</small>
    <div class="link-list">
      ${sharedLinks.map(([label, url]) => {
        const href = url
          .replace('{class}', classLevel)
          .replace('{subject}', subjectQuery);
        return `<a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`;
      }).join('')}
    </div>
  `;
  return article;
}

document.querySelectorAll('[data-class-board]').forEach((board) => {
  const classLevel = board.dataset.classBoard;
  subjectBoards[classLevel].forEach((subject) => board.appendChild(buildCard(classLevel, subject)));
});
