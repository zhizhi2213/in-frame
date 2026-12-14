export function selectScenes(scenes, { category = 'all', query = '', view = 'explore', saved = [] } = {}) {
  const term = query.trim().toLocaleLowerCase();
  return scenes.filter(scene => {
    const content = [scene.category, scene.title, scene.subtitle, ...scene.tags, ...Object.values(scene.variants).flatMap(variant => [variant.title, ...variant.pose])].join(' ').toLocaleLowerCase();
    return (category === 'all' || scene.id === category) && (view !== 'saved' || saved.includes(scene.id)) && (!term || content.includes(term));
  });
}

export function selectStudies(studies, { category = 'all', query = '', view = 'explore', saved = [] } = {}) {
  const term = query.trim().toLocaleLowerCase();
  return studies.filter(study => {
    const content = [
      study.title, study.oneLiner, study.lesson, study.level, study.alt, ...study.tags,
      study.credit.author,
      ...study.annotations.flatMap(point => [point.label, point.text]),
      ...(study.mistake ? [study.mistake.text, study.mistake.fix] : []),
      ...Object.values(study.drill).flat()
    ].join(' ').toLocaleLowerCase();
    return (category === 'all' || study.sceneId === category) && (view !== 'saved' || saved.includes(study.id)) && (!term || content.includes(term));
  });
}

export function parseSaved(raw, validIds) {
  try {
    const data = JSON.parse(raw);
    return Array.isArray(data) ? [...new Set(data.filter(id => typeof id === 'string' && validIds.includes(id)))] : [];
  } catch {
    return [];
  }
}

export function toggleSaved(saved, id) {
  return saved.includes(id) ? saved.filter(item => item !== id) : [...saved, id];
}
