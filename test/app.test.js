import test from 'node:test';
import assert from 'node:assert/strict';
import { stat, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { scenes, modes } from '../public/data.js';
import { studies } from '../public/studies.js';
import { sourceNote } from '../public/credits.js';
import { selectScenes, selectStudies, parseSaved, toggleSaved } from '../public/model.js';
import { createAppServer } from '../server.js';

const sceneIds = scenes.map(scene => scene.id);
const studyIds = studies.map(study => study.id);
const validIds = [...sceneIds, ...studyIds];

function assertText(value, label) {
  assert.ok(typeof value === 'string' && value.trim().length > 0, label);
}

function assertInPercent(value, label) {
  assert.ok(Number.isFinite(value) && value >= 0 && value <= 100, `${label}: ${value}`);
}

function jpegDimensions(bytes) {
  for (let offset = 2; offset + 8 < bytes.length;) {
    assert.equal(bytes[offset], 0xff, 'JPEG marker');
    const marker = bytes[offset + 1];
    if ([0xc0, 0xc1, 0xc2].includes(marker)) {
      return { width: bytes.readUInt16BE(offset + 7), height: bytes.readUInt16BE(offset + 5) };
    }
    if (marker === 0xda || marker === 0xd9) break;
    const length = bytes.readUInt16BE(offset + 2);
    assert.ok(length >= 2 && offset + 2 + length <= bytes.length, 'JPEG segment length');
    offset += 2 + length;
  }
  return null;
}

test('seven distinct scenes still provide all twenty-one shooting guides', () => {
  assert.deepEqual(sceneIds, ['park', 'coast', 'street', 'mountain', 'architecture', 'field', 'cafe']);
  assert.equal(new Set(sceneIds).size, 7);
  assert.deepEqual(modes.map(mode => mode.id), ['landscape', 'portrait', 'interaction']);
  for (const scene of scenes) {
    assert.equal(scene.tags.length, 2);
    assert.equal(new Set(Object.values(scene.variants).map(variant => variant.title)).size, 3);
    for (const mode of modes) {
      const variant = scene.variants[mode.id];
      for (const key of ['title', 'summary', 'lens', 'distance', 'height', 'composition', 'position', 'direction', 'avoid', 'safety']) {
        assertText(variant[key], `${scene.id}/${mode.id}/${key}`);
      }
      assert.equal(variant.pose.length, 3);
      assert.equal(new Set(variant.pose).size, 3);
      assert.match(variant.lens, /1×/);
    }
  }
});

test('fifteen studies are numbered sequentially and every scene is represented', () => {
  assert.equal(studies.length, 15);
  assert.equal(new Set(studyIds).size, 15);
  assert.deepEqual(studies.map(study => study.no), studies.map((_, index) => index + 1));
  assert.deepEqual(studies.map(study => study.id), studyIds);
  assert.equal(studies[0].id, 'misty-path', 'hero study is the misty path');
  for (const sceneId of sceneIds) {
    assert.ok(studies.some(study => study.sceneId === sceneId), sceneId);
  }
  for (const study of studies) {
    assert.match(study.id, /^[a-z0-9-]+$/);
    assert.ok(sceneIds.includes(study.sceneId), study.id);
    for (const key of ['title', 'oneLiner', 'lesson', 'level', 'alt']) {
      assertText(study[key], `${study.id}/${key}`);
    }
    assert.ok(['入门', '进阶'].includes(study.level), study.id);
    assert.ok(Array.isArray(study.tags) && study.tags.length >= 3, study.id);
    assert.equal(new Set(study.tags).size, study.tags.length, study.id);
    for (const tag of study.tags) assertText(tag, `${study.id}/tag`);
    assert.equal(study.image, `images/study-${study.id}.jpg`);
    assert.ok(Number.isInteger(study.width) && study.width > 0, study.id);
    assert.ok(Number.isInteger(study.height) && study.height > 0, study.id);
  }
  for (const key of ['title', 'oneLiner', 'lesson', 'alt']) {
    assert.equal(new Set(studies.map(study => study[key])).size, 15, `${key} must be study-specific`);
  }
});

test('every study marks exactly three points and one nearby mistake', () => {
  for (const study of studies) {
    assert.ok(Array.isArray(study.annotations) && study.annotations.length === 3, study.id);
    assert.deepEqual(study.annotations.map(point => point.no), [1, 2, 3], study.id);
    for (const point of study.annotations) {
      assertText(point.label, `${study.id}/annotation label`);
      assertText(point.text, `${study.id}/annotation text`);
      const { shape, marker } = point;
      assert.ok(shape && ['line', 'rect'].includes(shape.type), `${study.id}/${point.no}/shape`);
      const coordinates = shape.type === 'line' ? shape.points : shape.rect;
      assert.equal(coordinates.length, 4, `${study.id}/${point.no}`);
      for (const value of coordinates) assertInPercent(value, `${study.id}/${point.no}/coord`);
      if (shape.type === 'line') {
        assert.ok(shape.points[0] !== shape.points[2] || shape.points[1] !== shape.points[3], `${study.id}/${point.no}/line length`);
      } else {
        assert.ok(shape.rect[2] > 0 && shape.rect[3] > 0, `${study.id}/${point.no}/rect size`);
        assert.ok(shape.rect[0] + shape.rect[2] <= 100 && shape.rect[1] + shape.rect[3] <= 100, `${study.id}/${point.no}/rect bounds`);
      }
      assert.ok(Array.isArray(marker) && marker.length === 2, `${study.id}/${point.no}/marker`);
      for (const value of marker) assertInPercent(value, `${study.id}/${point.no}/marker`);
    }
    assert.equal(new Set(study.annotations.map(point => point.label)).size, 3, study.id);
    assert.equal(new Set(study.annotations.map(point => point.text)).size, 3, study.id);
    assertText(study.mistake.text, `${study.id}/mistake`);
    assertText(study.mistake.fix, `${study.id}/fix`);
    if (study.mistake.marker) {
      for (const value of study.mistake.marker) assertInPercent(value, `${study.id}/mistake marker`);
    }
  }
  const labels = studies.flatMap(study => study.annotations.map(point => point.label));
  assert.equal(new Set(labels).size, labels.length, 'annotation labels are study-specific');
  assert.equal(new Set(studies.map(study => study.mistake.fix)).size, 15);
});

test('each drill has three numbers, three steps, and one sentence to say', () => {
  for (const study of studies) {
    const drill = study.drill;
    for (const key of ['distance', 'height', 'lens', 'say', 'check', 'avoid']) {
      assertText(drill[key], `${study.id}/drill/${key}`);
    }
    assert.match(drill.lens, /1×/, study.id);
    assert.equal(drill.steps.length, 3, study.id);
    assert.equal(new Set(drill.steps).size, 3, study.id);
    for (const step of drill.steps) assertText(step, `${study.id}/drill/step`);
  }
  for (const key of ['say', 'check', 'avoid', 'steps']) {
    assert.equal(new Set(studies.map(study => JSON.stringify(study.drill[key]))).size, 15, `${key} must be study-specific`);
  }
});

test('each study credits an Unsplash author with a page, a profile, and the Unsplash License', () => {
  const authors = new Set();
  const pages = new Set();
  for (const study of studies) {
    const credit = study.credit;
    for (const key of ['author', 'licenseLabel']) assertText(credit[key], `${study.id}/${key}`);
    assert.equal(credit.licenseLabel, 'Unsplash License', study.id);
    const page = new URL(credit.pageUrl);
    assert.equal(page.hostname, 'unsplash.com', study.id);
    assert.match(page.pathname, /^\/photos\/[A-Za-z0-9_-]+$/, study.id);
    assert.equal(page.search + page.hash, '', study.id);
    const profile = new URL(credit.authorUrl);
    assert.equal(profile.hostname, 'unsplash.com', study.id);
    assert.match(profile.pathname, /^\/@[A-Za-z0-9_]+$/, study.id);
    assert.equal(profile.search + profile.hash, '', study.id);
    authors.add(credit.author);
    pages.add(credit.pageUrl);
  }
  assert.equal(authors.size, 15);
  assert.equal(pages.size, 15);
});

test('source note separates the site reading from the original photo and its EXIF', () => {
  assertText(sourceNote, 'sourceNote');
  assert.match(sourceNote, /本站基于可见画面/);
  assert.match(sourceNote, /不核实原作\s*EXIF/i);
  assert.match(sourceNote, /不推断实际焦距/);
  assert.match(sourceNote, /不代表原作者的分割或拍摄机位/);
});

test('all fifteen local JPEGs are distinct, small, and match their declared dimensions', async () => {
  const hashes = new Set();
  for (const study of studies) {
    const file = new URL(`../public/${study.image}`, import.meta.url);
    const info = await stat(file);
    assert.ok(info.isFile(), study.id);
    assert.ok(info.size > 0 && info.size < 500_000, `${study.id}: ${info.size} bytes`);
    const bytes = await readFile(file);
    assert.equal(bytes.length, info.size, study.id);
    assert.equal(bytes.readUInt16BE(0), 0xffd8, study.id);
    assert.equal(bytes.readUInt16BE(bytes.length - 2), 0xffd9, study.id);
    assert.deepEqual(jpegDimensions(bytes), { width: study.width, height: study.height }, study.id);
    assert.ok(Math.max(study.width, study.height) <= 1600, `${study.id} served size`);
    hashes.add(createHash('sha256').update(bytes).digest('hex'));
  }
  assert.equal(hashes.size, 15, 'each study uses a different JPEG');
});

test('index preloads the hero image and no longer references retired photo data', async () => {
  const html = await readFile(new URL('../public/index.html', import.meta.url), 'utf8');
  assert.match(html, /<link rel="preload" as="image" href="images\/study-misty-path\.jpg">/);
  assert.match(html, /<script type="module" src="app\.js"><\/script>/);
  for (const retired of ['photos.js', 'image-sources.js', 'study-corridor']) {
    assert.ok(!html.includes(retired), retired);
  }
});

test('scene selection defaults to all, supports filters, search, and their intersection', () => {
  assert.equal(selectScenes(scenes).length, 7);
  assert.deepEqual(selectScenes(scenes, { category: 'coast' }).map(scene => scene.id), ['coast']);
  assert.deepEqual(selectScenes(scenes, { query: '  咖啡  ' }).map(scene => scene.id), ['cafe']);
  assert.equal(selectScenes(scenes, { category: 'coast', query: '咖啡' }).length, 0);
  assert.equal(selectScenes(scenes, { query: '完全不存在的场景' }).length, 0);
  assert.ok(selectScenes(scenes, { query: '包带' }).length > 0);
  assert.equal(selectScenes(scenes, { query: '   ' }).length, 7);
});

test('study selection handles defaults, scene filters, saved view, and search', () => {
  assert.equal(selectStudies(studies).length, 15);
  assert.equal(selectStudies(studies, { category: 'all', query: ' \t\n ', view: 'explore', saved: [] }).length, 15);
  assert.deepEqual(selectStudies([], { category: 'park', query: '树', view: 'saved', saved: studyIds }), []);
  assert.deepEqual(selectStudies(studies, { category: 'unknown' }), []);
  assert.deepEqual(selectStudies(studies, { query: '完全不存在的精读内容' }), []);
  assert.deepEqual(selectStudies(studies, { view: 'saved' }), []);
  assert.deepEqual(selectStudies(studies, { view: 'saved', saved: [] }), []);
  assert.deepEqual(selectStudies(studies, { view: 'saved', saved: [...sceneIds, 'unknown', null, {}, 3] }), []);
  assert.equal(selectStudies(studies, { view: 'explore', saved: ['study-hands'] }).length, 15);
  for (const category of sceneIds) {
    assert.deepEqual(selectStudies(studies, { category }).map(study => study.id), studies.filter(study => study.sceneId === category).map(study => study.id), category);
  }
  assert.deepEqual(selectStudies(studies, { view: 'saved', saved: ['ridge-pair', 'misty-path', 'park'] }).map(study => study.id), ['misty-path', 'ridge-pair']);
  assert.deepEqual(selectStudies(studies, { category: 'park', view: 'saved', saved: ['ridge-pair'] }), []);
});

test('search covers authors, tags, annotations, mistakes, and drill language', () => {
  for (const [query, expected] of [
    ['  Piwnicki  ', ['misty-path']],
    ['光柱', ['misty-path']],
    ['灯串', ['lantern-alley']],
    ['汗毛', []],
    ['窗框', ['cafe-window-night']],
    ['把镜头贴到玻璃上', ['cafe-window-night']],
    ['虚成一层紫雾', ['dusk-field']],
    ['贴肩', ['sea-silhouette']],
    ['大雾', []]
  ]) {
    assert.deepEqual(selectStudies(studies, { query }).map(study => study.id), expected, query);
  }
  assert.ok(selectStudies(studies, { query: '剪影' }).length >= 3);
  assert.ok(selectStudies(studies, { query: 'Marek' }).length === 1);
});

test('study search indexes every reading and drill field independently', () => {
  const paths = [
    ['title'], ['oneLiner'], ['lesson'], ['level'], ['alt'],
    ['tags', 0], ['credit', 'author'],
    ['annotations', 0, 'label'], ['annotations', 1, 'text'],
    ['mistake', 'text'], ['mistake', 'fix'],
    ['drill', 'distance'], ['drill', 'say'], ['drill', 'check'], ['drill', 'avoid'],
    ['drill', 'steps', 0], ['drill', 'steps', 1], ['drill', 'steps', 2]
  ];
  for (const path of paths) {
    const target = structuredClone(studies[0]);
    const other = structuredClone(studies[1]);
    let parent = target;
    for (const key of path.slice(0, -1)) parent = parent[key];
    parent[path.at(-1)] = 'UniqueSearchToken';
    assert.deepEqual(
      selectStudies([target, other], { query: '  uNIQUEsEARCHtOKEN  ' }).map(study => study.id),
      [target.id],
      path.join('.')
    );
  }
});

test('study filters intersect scene, search, and saved IDs while keeping study order', () => {
  const saved = ['ridge-pair', 'misty-path', 'window-light', 'ridge-pair', 'park', 'unknown'];
  assert.deepEqual(selectStudies(studies, { view: 'saved', saved }).map(study => study.id), ['misty-path', 'ridge-pair', 'window-light']);
  assert.deepEqual(selectStudies(studies, { category: 'mountain', query: '剪影' }).map(study => study.id), ['ridge-pair', 'ridge-hiker']);
  assert.deepEqual(selectStudies(studies, { category: 'mountain', view: 'saved', saved }).map(study => study.id), ['ridge-pair']);
  assert.deepEqual(selectStudies(studies, { query: '窗', view: 'saved', saved }).map(study => study.id), ['window-light']);
  assert.deepEqual(selectStudies(studies, { category: 'mountain', query: '窗', view: 'saved', saved: ['window-light'] }), []);
});

test('favorite parsing tolerates corrupt storage and rejects unknown values', () => {
  for (const raw of [null, 'not json', '{}', 'null', '42', '"park"']) assert.deepEqual(parseSaved(raw, validIds), []);
  assert.deepEqual(parseSaved('["park","park","coast","unknown",null,{},3,"<img onerror=alert(1)>"]', validIds), ['park', 'coast']);
  assert.deepEqual(parseSaved(JSON.stringify(['misty-path', 'park', 'misty-path']), validIds), ['misty-path', 'park']);
});

test('toggling favorites is reversible and does not mutate its input', () => {
  const saved = ['park'];
  assert.deepEqual(toggleSaved(saved, 'coast'), ['park', 'coast']);
  assert.deepEqual(toggleSaved(saved, 'park'), []);
  assert.deepEqual(saved, ['park']);
  assert.deepEqual(toggleSaved(toggleSaved(saved, 'coast'), 'coast'), saved);
});

test('selection and toggling do not mutate studies, options, or saved IDs', () => {
  const snapshot = structuredClone(studies);
  const saved = Object.freeze(['ridge-pair', 'misty-path']);
  const options = Object.freeze({ category: 'park', query: '光柱', view: 'saved', saved });
  assert.deepEqual(selectStudies(studies, options).map(study => study.id), ['misty-path']);
  assert.deepEqual(studies, snapshot);
  assert.deepEqual(options, { category: 'park', query: '光柱', view: 'saved', saved: ['ridge-pair', 'misty-path'] });
  assert.deepEqual(saved, ['ridge-pair', 'misty-path']);
});

test('static server delivers the app without exposing files outside public', async t => {
  const server = createAppServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => server.close(resolve)));
  const base = `http://127.0.0.1:${server.address().port}`;
  for (const [path, contentType] of [['/', 'text/html'], ['/app.js', 'text/javascript'], ['/data.js', 'text/javascript'], ['/studies.js', 'text/javascript'], ['/credits.js', 'text/javascript'], ['/style.css', 'text/css'], ['/favicon.svg', 'image/svg+xml'], ['/images/study-misty-path.jpg', 'image/jpeg']]) {
    await t.test(`serves ${path}`, async () => {
      const response = await fetch(`${base}${path}`);
      assert.equal(response.status, 200);
      assert.ok(response.headers.get('content-type').startsWith(contentType));
      assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
      assert.ok(response.headers.get('content-security-policy').includes("script-src 'self'"));
      assert.ok((await response.arrayBuffer()).byteLength > 0);
    });
  }
  await t.test('retired data endpoints are gone', async () => {
    for (const path of ['/photos.js', '/image-sources.js']) {
      const response = await fetch(`${base}${path}`);
      assert.equal(response.status, 404, path);
    }
  });
  await t.test('HEAD returns headers without a response body', async () => {
    const response = await fetch(base, { method: 'HEAD' });
    assert.equal(response.status, 200);
    assert.ok(Number(response.headers.get('content-length')) > 0);
    assert.equal(await response.text(), '');
  });
  await t.test('rejects unsupported methods', async () => {
    const response = await fetch(base, { method: 'POST' });
    assert.equal(response.status, 405);
    assert.equal(response.headers.get('allow'), 'GET, HEAD');
  });
  for (const path of ['/missing', '/package.json', '/images/', '/%2e%2e%2fserver.js', '/.env']) {
    await t.test(`does not expose ${path}`, async () => {
      const response = await fetch(`${base}${path}`);
      assert.ok([403, 404].includes(response.status));
    });
  }
  await t.test('rejects malformed URL encoding', async () => {
    const response = await fetch(`${base}/%E0%A4%A`);
    assert.equal(response.status, 400);
  });
});
