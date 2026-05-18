const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  const pages = ['index.html', 'solucoes.html', 'carreiras.html', 'contato.html'];
  const seoIssues = [];
  
  console.log('🔍 ANÁLISE SEO - NOOMA DIGITAL\n');
  console.log('=' .repeat(50));
  
  for (const pageName of pages) {
    console.log(`\n📄 Analisando: ${pageName}`);
    console.log('-'.repeat(30));
    
    await page.goto(`http://localhost:8000/${pageName}`);
    await page.waitForLoadState('networkidle');
    
    // Title Tag
    const title = await page.title();
    console.log(`✓ Title: ${title} (${title.length} chars)`);
    if (title.length > 60) seoIssues.push(`${pageName}: Title muito longo (${title.length} chars)`);
    if (title.length < 30) seoIssues.push(`${pageName}: Title muito curto (${title.length} chars)`);
    
    // Meta Description
    const metaDesc = await page.getAttribute('meta[name="description"]', 'content');
    if (metaDesc) {
      console.log(`✓ Meta Description: ${metaDesc.substring(0, 50)}... (${metaDesc.length} chars)`);
      if (metaDesc.length > 160) seoIssues.push(`${pageName}: Meta description muito longa`);
      if (metaDesc.length < 120) seoIssues.push(`${pageName}: Meta description muito curta`);
    } else {
      console.log(`✗ Meta Description: AUSENTE`);
      seoIssues.push(`${pageName}: Meta description ausente`);
    }
    
    // H1 Tags
    const h1Count = await page.locator('h1').count();
    const h1Text = h1Count > 0 ? await page.locator('h1').first().textContent() : null;
    console.log(`✓ H1 Tags: ${h1Count} encontradas`);
    if (h1Count === 0) seoIssues.push(`${pageName}: Sem tag H1`);
    if (h1Count > 1) seoIssues.push(`${pageName}: Múltiplas tags H1 (${h1Count})`);
    if (h1Text) console.log(`  Conteúdo: "${h1Text}"`);
    
    // Images without alt
    const images = await page.locator('img').all();
    let imagesWithoutAlt = 0;
    for (const img of images) {
      const alt = await img.getAttribute('alt');
      if (!alt || alt.trim() === '') imagesWithoutAlt++;
    }
    console.log(`✓ Imagens: ${images.length} total, ${imagesWithoutAlt} sem alt text`);
    if (imagesWithoutAlt > 0) seoIssues.push(`${pageName}: ${imagesWithoutAlt} imagens sem alt text`);
    
    // Internal Links
    const internalLinks = await page.locator('a[href^="/"], a[href^="index"], a[href^="solucoes"], a[href^="carreiras"], a[href^="contato"], a[href^="#"]').count();
    console.log(`✓ Links Internos: ${internalLinks}`);
    
    // External Links
    const externalLinks = await page.locator('a[href^="http"]:not([href*="nooma.digital"])').count();
    console.log(`✓ Links Externos: ${externalLinks}`);
    
    // Headings Structure
    const h2Count = await page.locator('h2').count();
    const h3Count = await page.locator('h3').count();
    console.log(`✓ Estrutura de Headings: H2(${h2Count}), H3(${h3Count})`);
    
    // Open Graph Tags
    const ogTitle = await page.getAttribute('meta[property="og:title"]', 'content');
    const ogDesc = await page.getAttribute('meta[property="og:description"]', 'content');
    const ogImage = await page.getAttribute('meta[property="og:image"]', 'content');
    
    if (!ogTitle) seoIssues.push(`${pageName}: Sem Open Graph title`);
    if (!ogDesc) seoIssues.push(`${pageName}: Sem Open Graph description`);
    if (!ogImage) seoIssues.push(`${pageName}: Sem Open Graph image`);
    
    // Canonical URL
    const canonical = await page.getAttribute('link[rel="canonical"]', 'href');
    if (!canonical) seoIssues.push(`${pageName}: Sem URL canônica`);
    
    // Mobile Viewport
    const viewport = await page.getAttribute('meta[name="viewport"]', 'content');
    if (!viewport) seoIssues.push(`${pageName}: Sem meta viewport`);
  }
  
  // Performance Check
  console.log('\n⚡ ANÁLISE DE PERFORMANCE');
  console.log('-'.repeat(30));
  
  await page.goto('http://localhost:8000/index.html');
  
  // Measure load time
  const startTime = Date.now();
  await page.reload();
  await page.waitForLoadState('networkidle');
  const loadTime = Date.now() - startTime;
  console.log(`✓ Tempo de carregamento: ${loadTime}ms`);
  if (loadTime > 3000) seoIssues.push(`Performance: Tempo de carregamento alto (${loadTime}ms)`);
  
  // Check for minification
  const cssSize = await page.evaluate(() => {
    const links = document.querySelectorAll('link[rel="stylesheet"]');
    return links.length;
  });
  console.log(`✓ Arquivos CSS: ${cssSize}`);
  
  const jsSize = await page.evaluate(() => {
    const scripts = document.querySelectorAll('script[src]');
    return scripts.length;
  });
  console.log(`✓ Arquivos JS: ${jsSize}`);
  
  // PROBLEMAS ENCONTRADOS
  console.log('\n❌ PROBLEMAS SEO ENCONTRADOS');
  console.log('-'.repeat(30));
  if (seoIssues.length === 0) {
    console.log('✅ Nenhum problema crítico encontrado!');
  } else {
    seoIssues.forEach((issue, index) => {
      console.log(`${index + 1}. ${issue}`);
    });
  }
  
  // RECOMENDAÇÕES
  console.log('\n💡 RECOMENDAÇÕES PRIORITÁRIAS');
  console.log('-'.repeat(30));
  console.log('1. Adicionar meta tags Open Graph em todas as páginas');
  console.log('2. Implementar URLs canônicas');
  console.log('3. Criar sitemap.xml');
  console.log('4. Adicionar Schema Markup (LocalBusiness)');
  console.log('5. Otimizar alt text das imagens com palavras-chave');
  console.log('6. Implementar breadcrumbs');
  console.log('7. Adicionar favicon');
  console.log('8. Criar robots.txt');
  console.log('9. Implementar lazy loading para imagens');
  console.log('10. Minificar CSS e JS');
  
  await browser.close();
  console.log('\n✅ Análise SEO concluída!');
})();