import assert from 'node:assert/strict';
import {chromium} from 'playwright';

const browser = await chromium.launch({headless: true, executablePath: process.env.DT_CHROMIUM || undefined});
try {
  const page = await browser.newPage({viewport: {width: 390, height: 844}, reducedMotion: 'reduce'});
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(process.env.DT_URL || 'http://127.0.0.1:8765/');
  const result = await page.evaluate(async () => {
    const waitForRender = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const issues = [];
    let branches = 0;
    let illustrated = 0;
    const catalog = window.DERMA_TRICHO_DATA;
    for (const disease of catalog) {
      document.querySelector('[data-view="home"]').click();
      document.querySelector(`.disease-card[data-id="${disease.id}"]`).click();
      await waitForRender();
      const flow = document.querySelector('[data-dt-flowchart]');
      const rows = window.DT_DECISION_PIVOTS[disease.name] || [];
      if (!flow || flow.dataset.name !== disease.name || !rows.length) {
        issues.push(`${disease.id}: fluxo ou cenários ausentes`);
        continue;
      }
      const buttons = [...flow.querySelectorAll('[data-flow-index]')];
      if (buttons.length !== rows.length) issues.push(`${disease.id}: contagem de cenários`);
      for (const [i, button] of buttons.entries()) {
        const row = rows[i];
        button.click();
        const selection = flow.querySelector('[data-flow-selected]');
        if (!row?.finding || !row?.action || !row?.source ||
            !selection.textContent.includes(row.action) || !selection.textContent.includes(row.source) ||
            !selection.querySelector('.flow-node.follow') || !selection.querySelector('.flow-node.alert') ||
            flow.querySelectorAll('[aria-pressed="true"]').length !== 1) {
          issues.push(`${disease.id}: cenário ${i + 1}`);
        }
        selection.querySelector('.flow-reset')?.click();
        if (selection.textContent || document.activeElement !== button ||
            button.getAttribute('aria-pressed') !== 'false') issues.push(`${disease.id}: limpar cenário`);
        branches++;
      }
      if (['dress', 'sjs-ten'].includes(disease.id) && !flow.querySelector('.flow-urgent')) {
        issues.push(`${disease.id}: alerta urgente ausente`);
      }
      const figure = document.querySelector('.clinical-figure');
      if (window.DT_CLINICAL_IMAGES[disease.id]) {
        const image = figure?.querySelector('img');
        if (!image) {
          issues.push(`${disease.id}: figura ausente`);
          continue;
        }
        figure.closest('details').open = true;
        image.loading = 'eager';
        await image.decode().catch(() => issues.push(`${disease.id}: imagem indisponível`));
        if (image.width > 390 || !image.alt || figure.querySelectorAll('figcaption a').length !== 2) {
          issues.push(`${disease.id}: tamanho, descrição ou atribuição`);
        }
        illustrated++;
      }
    }
    return {diseases: catalog.length, branches, illustrated, issues};
  });
  assert.equal(result.diseases, 60);
  assert.equal(result.illustrated, 9);
  assert.deepEqual(result.issues, []);
  assert.deepEqual(errors, []);
  console.log(result);
} finally {
  await browser.close();
}
