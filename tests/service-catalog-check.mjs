import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { services, getService, engagementExamples } from '../src/lib/service-catalog.ts';

test('five existing service routes retain unique scope and acceptance requirements', () => {
  assert.deepEqual(services.map(s => s.slug).sort(), ['app-development','graphics-design','seo-service','software-development','web-development']);
  for (const service of services) {
    assert.equal(getService(service.slug), service);
    assert.ok(service.summary && service.scope.length && service.deliverables.length && service.acceptance.length);
  }
  for (const example of engagementExamples) assert.ok(getService(example.service));
  assert.equal(getService('__proto__'), undefined);
  assert.equal(getService('unknown'), undefined);
});

function files(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const p = join(dir, entry.name);
    return entry.isDirectory() ? files(p) : /\.(ts|tsx|css)$/.test(p) ? [p] : [];
  });
}
test('source contains no imported third-party clone assets or remote logging injection', () => {
  for (const path of files('src')) {
    const source = readFileSync(path, 'utf8');
    assert.doesNotMatch(source, /test-clones\/|orchids-browser-logs|VisualEditsMessenger/, path);
  }
  const config = readFileSync('next.config.ts','utf8');
  assert.doesNotMatch(config,/hostname:\s*['"]\*\*|ignoreBuildErrors:\s*true|ignoreDuringBuilds:\s*true/);
  assert.doesNotMatch(config,/protocol:\s*['"]http['"]/);
});
test('examples and contact are transparent about their status', () => {
  assert.match(readFileSync('src/components/sections/portfolio.tsx','utf8'),/illustrative engagement ideas, not completed client projects/);
  assert.match(readFileSync('src/components/sections/contact-us-content.tsx','utf8'),/does not send or store your details/);
});
