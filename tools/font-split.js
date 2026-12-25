import fs from 'node:fs/promises';
import path from 'node:path';
import subsetFont from 'subset-font';

const SUBSETS = {
    'cyrillic-ext': 'U+0460-052F,U+1C80-1C8A,U+20B4,U+2DE0-2DFF,U+A640-A69F,U+FE2E-FE2F',
    cyrillic: 'U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116',
    'greek-ext': 'U+1F00-1FFF',
    greek: 'U+0370-0377,U+037A-037F,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03FF',
    vietnamese:
        'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB',
    'latin-ext':
        'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF',
    latin: 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD',
};

const SOURCES = {
    italic: 'InterVariable-Italic.woff2',
    normal: 'InterVariable.woff2',
};

const OUT_DIR = 'inter-split';

// Converts "U+0000-00FF,U+0131" into a string containing every Unicode character in those ranges
function expandUnicodeRange(rangeStr) {
    let chars = '';
    for (const part of rangeStr.split(',')) {
        const clean = part.trim().replace(/^U\+/i, '');
        if (clean.includes('-')) {
            const [start, end] = clean.split('-').map((hex) => parseInt(hex, 16));
            for (let cp = start; cp <= end; cp++) {
                chars += String.fromCodePoint(cp);
            }
        } else {
            chars += String.fromCodePoint(parseInt(clean, 16));
        }
    }
    return chars;
}

await fs.mkdir(OUT_DIR, { recursive: true });
const cssBlocks = [];

for (const [style, srcFile] of Object.entries(SOURCES)) {
    const fontBuffer = await fs.readFile(srcFile);

    for (const [name, unicodeRange] of Object.entries(SUBSETS)) {
        const outName = `inter-${style}-${name}.woff2`;
        const outPath = path.join(OUT_DIR, outName);

        // subset-font preserves OpenType layout features (cv02-cv11, ss03, etc.) by default
        const subsetBuffer = await subsetFont(fontBuffer, expandUnicodeRange(unicodeRange), {
            targetFormat: 'woff2',
        });

        await fs.writeFile(outPath, subsetBuffer);
        console.log(`Created ${outName} (${(subsetBuffer.length / 1024).toFixed(1)} KB)`);

        cssBlocks.push(`/* ${name} */
@font-face {
    font-family: "Inter";
    font-style: ${style};
    font-weight: 100 900;
    font-display: swap;
    src: url(@/assets/fonts/inter/${outName}) format("woff2");
    unicode-range: ${unicodeRange.replaceAll(',', ', ')};
}`);
    }
}

await fs.writeFile(path.join(OUT_DIR, 'inter.css'), cssBlocks.join('\n\n'));
console.log('\nDone! Copy the files from ./inter-split/ into @/assets/fonts/inter/');
