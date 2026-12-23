const fs = require('fs');
const path = require('path');

const WORKSPACE_DIR = path.resolve(__dirname, '..');

const HTML_FILES = [
    'index.html', 'index-de.html', 'index-it.html',
    'about.html', 'about-de.html', 'about-it.html',
    'air-analyzer.html', 'air-analyzer-de.html', 'air-analyzer-it.html',
    'blog.html', 'blog-de.html', 'blog-it.html',
    'privacy.html', 'privacy-de.html', 'privacy-it.html',
    'beta.html',
    '404.html'
];

// Article pages generated from blog-posts.json (<slug>.html, <slug>-de.html, <slug>-it.html)
const POST_SLUGS = JSON.parse(fs.readFileSync(path.join(WORKSPACE_DIR, 'blog-posts.json'), 'utf8')).map(p => p.slug);
for (const slug of POST_SLUGS) HTML_FILES.push(`${slug}.html`, `${slug}-de.html`, `${slug}-it.html`);

function checkIntegrity() {
    console.log("==================================================");
    console.log("Starting Web Integrity & Broken Link Checker");
    console.log("==================================================");

    let totalErrors = 0;
    let totalWarnings = 0;

    // Cache elements' IDs by file to resolve anchor tags
    const fileIdsMap = {};

    // 1. Read and parse files to build IDs map
    for (const file of HTML_FILES) {
        const filePath = path.join(WORKSPACE_DIR, file);
        if (!fs.existsSync(filePath)) {
            console.error(`❌ HTML File missing: ${file}`);
            totalErrors++;
            continue;
        }

        const content = fs.readFileSync(filePath, 'utf8');
        const ids = new Set();
        
        // Match id="..." or id='...'
        const idRegex = /\bid\s*=\s*['"]([^'"]+)['"]/g;
        let match;
        while ((match = idRegex.exec(content)) !== null) {
            const idVal = match[1];
            if (ids.has(idVal)) {
                console.warn(`⚠️ Warning: Duplicate id "${idVal}" found in ${file}`);
                totalWarnings++;
            }
            ids.add(idVal);
        }

        fileIdsMap[file] = ids;
    }

    // 2. Perform validation on each HTML file
    for (const file of HTML_FILES) {
        const filePath = path.join(WORKSPACE_DIR, file);
        if (!fs.existsSync(filePath)) continue;

        console.log(`\nAnalyzing ${file}...`);
        const content = fs.readFileSync(filePath, 'utf8');
        let fileErrors = 0;

        // Validation A: Anchor links and local pages
        // Matches href="..." or href='...'
        const hrefRegex = /\bhref\s*=\s*['"]([^'"]+)['"]/g;
        let hrefMatch;
        while ((hrefMatch = hrefRegex.exec(content)) !== null) {
            const href = hrefMatch[1].trim();

            // Ignore external links, mailto, whatsapp, phone links, and protocol-relative links
            if (href.startsWith('http://') || href.startsWith('https://') || href.startsWith('mailto:') || href.startsWith('wa.me') || href.startsWith('tel:') || href.startsWith('//')) {
                continue;
            }

            // Ignore blank or placeholder links
            if (href === '#' || href === '') {
                continue;
            }

            // Handle fragments & query strings
            const [urlWithQuery, hashPart] = href.split('#');
            const [urlPart, queryPart] = urlWithQuery.split('?');
            const normalizedUrl = urlPart.replace(/^\/+/, '');
            const targetFile = normalizedUrl === '' ? (urlPart.startsWith('/') ? 'index.html' : file) : normalizedUrl;

            // Resolve target file path
            const targetPath = path.join(WORKSPACE_DIR, targetFile);

            if (!fs.existsSync(targetPath)) {
                console.error(`  ❌ Broken Link: href="${href}" -> Local file "${targetFile}" does not exist!`);
                fileErrors++;
                totalErrors++;
            } else {
                if (hashPart) {
                    if (fileIdsMap[targetFile]) {
                        if (!fileIdsMap[targetFile].has(hashPart)) {
                            console.error(`  ❌ Broken Anchor: href="${href}" -> Element with id="${hashPart}" does not exist in "${targetFile}"!`);
                            fileErrors++;
                            totalErrors++;
                        }
                    } else {
                        console.log(`  ℹ️ Link with hash references non-HTML file: ${href}`);
                    }
                }
                if (queryPart) {
                    const params = new URLSearchParams(queryPart);
                    const postParam = params.get('post');
                    if (postParam) {
                        const postPath = path.join(WORKSPACE_DIR, 'posts', postParam);
                        if (!fs.existsSync(postPath)) {
                            console.error(`  ❌ Broken Post Link: href="${href}" -> "posts/${postParam}" does not exist!`);
                            fileErrors++;
                            totalErrors++;
                        }
                    }
                }
            }
        }

        // Validation B: Local Image/Script Assets
        // Matches src="..." or src='...'
        const srcRegex = /\bsrc\s*=\s*['"]([^'"]+)['"]/g;
        let srcMatch;
        while ((srcMatch = srcRegex.exec(content)) !== null) {
            const src = srcMatch[1].trim();

            // Ignore external images
            if (src.startsWith('http://') || src.startsWith('https://') || src.startsWith('//') || src.startsWith('data:')) {
                continue;
            }

            // Resolve image path (strip query/hash and leading slash if any)
            const cleanSrc = src.split(/[?#]/)[0].replace(/^\/+/, '');
            const imagePath = path.join(WORKSPACE_DIR, cleanSrc);
            if (!fs.existsSync(imagePath)) {
                console.error(`  ❌ Broken Asset: src="${src}" -> File does not exist!`);
                fileErrors++;
                totalErrors++;
            }
        }

        // Validation C: Responsive WebP/images in styles (basic check)
        const styleImageRegex = /url\(['"]?([^'")]+)['"]?\)/g;
        let styleMatch;
        while ((styleMatch = styleImageRegex.exec(content)) !== null) {
            const imgUrl = styleMatch[1].trim();
            if (imgUrl.startsWith('http://') || imgUrl.startsWith('https://') || imgUrl.startsWith('//') || imgUrl.startsWith('data:')) {
                continue;
            }
            const cleanUrl = imgUrl.split(/[?#]/)[0].replace(/^\/+/, '');
            const imgPath = path.join(WORKSPACE_DIR, cleanUrl);
            if (!fs.existsSync(imgPath)) {
                console.error(`  ❌ Broken Background Image in CSS/Style: url("${imgUrl}") -> File does not exist!`);
                fileErrors++;
                totalErrors++;
            }
        }

        if (fileErrors === 0) {
            console.log(`  ✅ Passed all structural integrity checks.`);
        } else {
            console.log(`  ❌ Failed with ${fileErrors} errors.`);
        }
    }

    // 3. Validate styles.css url(...) references
    console.log("\nAnalyzing styles.css url(...) references...");
    const cssPath = path.join(WORKSPACE_DIR, 'styles.css');
    if (fs.existsSync(cssPath)) {
        const cssContent = fs.readFileSync(cssPath, 'utf8');
        const cssUrlRegex = /url\(['"]?([^'")]+)['"]?\)/g;
        let cssMatch;
        let cssErrors = 0;
        while ((cssMatch = cssUrlRegex.exec(cssContent)) !== null) {
            const assetUrl = cssMatch[1].trim();
            if (assetUrl.startsWith('http://') || assetUrl.startsWith('https://') || assetUrl.startsWith('//') || assetUrl.startsWith('data:')) {
                continue;
            }
            const cleanAsset = assetUrl.split(/[?#]/)[0];
            const assetPath = path.join(WORKSPACE_DIR, cleanAsset);
            if (!fs.existsSync(assetPath)) {
                console.error(`  ❌ Broken CSS Asset in styles.css: url("${assetUrl}") -> File does not exist!`);
                cssErrors++;
                totalErrors++;
            }
        }
        if (cssErrors === 0) console.log("  ✅ styles.css asset URLs verified.");
    }

    // 4. Validate sw.js PRECACHE_ASSETS
    console.log("\nAnalyzing sw.js PRECACHE_ASSETS...");
    const swPath = path.join(WORKSPACE_DIR, 'sw.js');
    if (fs.existsSync(swPath)) {
        const swContent = fs.readFileSync(swPath, 'utf8');
        const arrayMatch = swContent.match(/PRECACHE_ASSETS\s*=\s*\[([\s\S]*?)\]/);
        let swErrors = 0;
        if (arrayMatch) {
            const strRegex = /['"]([^'"]+)['"]/g;
            let m;
            while ((m = strRegex.exec(arrayMatch[1])) !== null) {
                const entry = m[1].trim();
                if (entry.startsWith('http://') || entry.startsWith('https://')) continue;
                const rel = entry.replace(/^\.\//, '').replace(/^\//, '');
                const target = rel === '' ? path.join(WORKSPACE_DIR, 'index.html') : path.join(WORKSPACE_DIR, rel);
                if (!fs.existsSync(target)) {
                    console.error(`  ❌ Broken sw.js PRECACHE_ASSETS entry: "${entry}" -> File does not exist!`);
                    swErrors++;
                    totalErrors++;
                }
            }
        }
        if (swErrors === 0) console.log("  ✅ sw.js PRECACHE_ASSETS verified.");
    }

    // 5. Validate manifest.json icons
    console.log("\nAnalyzing manifest.json icons...");
    const manifestPath = path.join(WORKSPACE_DIR, 'manifest.json');
    if (fs.existsSync(manifestPath)) {
        try {
            const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
            let manifestErrors = 0;
            for (const icon of (manifest.icons || [])) {
                const rel = String(icon.src || '').replace(/^\//, '');
                if (!rel || !fs.existsSync(path.join(WORKSPACE_DIR, rel))) {
                    console.error(`  ❌ Broken manifest.json icon: "${icon.src}" -> File does not exist!`);
                    manifestErrors++;
                    totalErrors++;
                }
            }
            if (manifestErrors === 0) console.log("  ✅ manifest.json icons verified.");
        } catch (err) {
            console.error(`  ❌ Invalid JSON in manifest.json: ${err.message}`);
            totalErrors++;
        }
    }

    // 6. Validate blog-posts.json posts/*.md targets
    console.log("\nAnalyzing blog-posts.json targets...");
    const blogJsonPath = path.join(WORKSPACE_DIR, 'blog-posts.json');
    if (fs.existsSync(blogJsonPath)) {
        try {
            const posts = JSON.parse(fs.readFileSync(blogJsonPath, 'utf8'));
            let blogErrors = 0;
            if (!Array.isArray(posts)) {
                console.error("  ❌ blog-posts.json must be a JSON array!");
                blogErrors++;
                totalErrors++;
            } else {
                for (const post of posts) {
                    const postFile = path.join(WORKSPACE_DIR, 'posts', String(post.id || ''));
                    if (!post.id || !fs.existsSync(postFile)) {
                        console.error(`  ❌ Broken blog-posts.json post: "posts/${post.id}" -> File does not exist!`);
                        blogErrors++;
                        totalErrors++;
                    }
                    if (post.files && typeof post.files === 'object') {
                        for (const langKey of ['en', 'de', 'it']) {
                            const variant = post.files[langKey];
                            if (variant) {
                                const variantPath = path.join(WORKSPACE_DIR, 'posts', String(variant));
                                if (!fs.existsSync(variantPath)) {
                                    console.error(`  ❌ Broken blog-posts.json variant (${langKey}): "posts/${variant}" -> File does not exist!`);
                                    blogErrors++;
                                    totalErrors++;
                                }
                            }
                        }
                    }
                }
            }
            if (blogErrors === 0) console.log(`  ✅ blog-posts.json (${posts.length} posts) verified.`);
        } catch (err) {
            console.error(`  ❌ Invalid JSON in blog-posts.json: ${err.message}`);
            totalErrors++;
        }
    }

    // 7. Validate sitemap.xml local file targets
    console.log("\nAnalyzing sitemap.xml local targets...");
    const sitemapPath = path.join(WORKSPACE_DIR, 'sitemap.xml');
    if (fs.existsSync(sitemapPath)) {
        const sitemapContent = fs.readFileSync(sitemapPath, 'utf8');
        const locRegex = /<loc>([^<]+)<\/loc>/g;
        let locMatch;
        let sitemapErrors = 0;
        while ((locMatch = locRegex.exec(sitemapContent)) !== null) {
            const locUrl = locMatch[1].trim();
            try {
                const parsed = new URL(locUrl);
                let pathname = parsed.pathname.replace(/^\//, '');
                if (pathname === '') pathname = 'index.html';
                const targetPath = path.join(WORKSPACE_DIR, pathname);
                if (!fs.existsSync(targetPath)) {
                    console.error(`  ❌ Broken sitemap.xml URL: "${locUrl}" -> Local file "${pathname}" does not exist!`);
                    sitemapErrors++;
                    totalErrors++;
                }
                const postParam = parsed.searchParams.get('post');
                if (postParam) {
                    const mdPath = path.join(WORKSPACE_DIR, 'posts', postParam);
                    if (!fs.existsSync(mdPath)) {
                        console.error(`  ❌ Broken sitemap.xml post query: "${locUrl}" -> "posts/${postParam}" does not exist!`);
                        sitemapErrors++;
                        totalErrors++;
                    }
                }
            } catch (err) {
                console.error(`  ❌ Invalid URL in sitemap.xml: "${locUrl}"`);
                sitemapErrors++;
                totalErrors++;
            }
        }
        if (sitemapErrors === 0) console.log("  ✅ sitemap.xml local targets verified.");
    }

    // 8. Final summary
    console.log("\n==================================================");
    console.log("INTEGRITY SUMMARY");
    console.log("==================================================");
    console.log(`Total Errors (Broken files, links, or anchors): ${totalErrors}`);
    console.log(`Total Warnings (Duplicate IDs or non-critical issues): ${totalWarnings}`);
    console.log("==================================================");

    if (totalErrors > 0) {
        process.exit(1);
    } else {
        console.log("🎉 SUCCESS: The website has 100% integrity!");
        process.exit(0);
    }
}

checkIntegrity();
