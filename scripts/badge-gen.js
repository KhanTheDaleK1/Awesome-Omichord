#!/usr/bin/env node
/**
 * Quick-Copy Badge Generator & Resource Counter Utility for Awesome Omnichord
 */

const fs = require('fs');
const path = require('path');

const readmePath = path.join(__dirname, '../README.md');
const content = fs.readFileSync(readmePath, 'utf8');

// Count links
const linkMatches = content.match(/https?:\/\/[^\s)]+/g) || [];
console.log(`[Awesome-Omichord] Total resource links detected: ${linkMatches.length}`);

// Generate badge markdown snippet
const badgeMarkdown = `[![Awesome Omnichord Resources](https://img.shields.io/badge/Resources-${linkMatches.length}-brightgreen.svg)](https://github.com/KhanTheDaleK1/Awesome-Omichord)`;
console.log(`[Badge Generator] Quick-Copy Markdown Badge:\n${badgeMarkdown}`);
