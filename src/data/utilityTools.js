import { gpa, finalGrade, breakEven, utm, wordCount, jsonFormat, contrast, tiles, dates, statistics, aspectRatio, percentageChange } from '../tools/utility/calculations';

const field = (id, label, initial, options = {}) => ({ id, label, initial, ...options });
const text = (id, label, initial, help) => field(id, label, initial, { type: 'textarea', help, maxLength: 200000 });
const choice = (id, label, initial, choices) => field(id, label, initial, { type: 'select', choices });

export const utilityTools = [
  {
    slug: 'gpa-calculator', category: 'Study', name: 'GPA Calculator',
    description: 'Calculate your credit-weighted semester GPA from course grade points and credit hours on your own grading scale.',
    calculate: gpa,
    fields: [field('scale', 'Maximum grade-point scale', '4', { help: 'Use the scale your institution publishes.' }), text('courses', 'Courses (grade points, credits)', '4, 3\n3.3, 4\n3.7, 3', 'Enter one course per line. Example: 3.7, 3 for 3.7 points and 3 credits.')],
    method: 'Multiply each course’s grade points by credit hours, sum the quality points, and divide by total credits. The calculator uses the points you enter and does not convert letter grades or apply university-specific repeat policies.',
    source: ['University of Illinois GPA calculation', 'https://www.registrar.illinois.edu/courses-grades/calculate-your-gpa/'],
  },
  {
    slug: 'final-grade-calculator', category: 'Study', name: 'Final Grade Calculator',
    description: 'Find the average you need on remaining coursework to reach a target grade using scores and assessment weights.',
    calculate: finalGrade,
    fields: [text('coursework', 'Completed assessments (score %, weight %)', '82, 25\n90, 35', 'One completed assessment per line, using percentages from 0 to 100.'), field('target', 'Target course grade (%)', '85')],
    method: 'Each completed score contributes score × weight ÷ 100 points. Subtract those earned points from the target and divide by the remaining weight as a fraction. Follow the assessment weights in your own syllabus.',
  },
  {
    slug: 'break-even-calculator', category: 'Business', name: 'Break-even Calculator',
    description: 'Estimate whole-unit break-even sales, contribution margin and profit from fixed costs, selling price and variable unit cost.',
    calculate: breakEven,
    fields: [field('fixed', 'Fixed costs per period', '1200.00'),field('price','Selling price per unit','50.00'),field('variable','Variable cost per unit','30.00'),field('units','Planned unit sales per period','75')],
    method: 'Contribution per unit equals selling price less variable cost. Divide fixed costs by contribution per unit and round upward to the first whole unit that covers costs. Use the same currency throughout.',
    source: ['U.S. Small Business Administration break-even formula', 'https://www.sba.gov/counseling/plan-your-business/break-even-point-calculator/'],
  },
  {
    slug: 'utm-builder', category: 'Marketing', name: 'UTM Link Builder',
    description: 'Build campaign URLs with UTM source, medium, campaign, term and content while keeping existing query parameters.',
    calculate: utm,
    fields: [
      field('url','Destination URL','https://example.com/services?plan=basic#quote',{type:'url', full: true}),
      field('source','Campaign source','linkedin',{type:'text'}),
      field('medium','Campaign medium','social',{type:'text'}),
      field('campaign','Campaign name','december-launch',{type:'text'}),
      field('term','Campaign term (optional)','',{type:'text'}),
      field('content','Campaign content (optional)','checklist-post',{type:'text'}),
    ],
    method: 'UTM parameters label the source, medium and campaign associated with a website visit. Use a consistent naming convention and a destination where analytics is configured. Existing UTM parameters are replaced with your current selections.',
    source: ['Google Analytics campaign URL guidance', 'https://support.google.com/analytics/answer/10917952'],
  },
  {
    slug: 'word-counter', category: 'Writing', name: 'Word & Character Counter',
    description: 'Count words, Unicode characters, paragraphs and approximate reading time for essays, articles and marketing copy.',
    calculate: wordCount,
    fields: [text('text','Your text','A clear headline helps readers find the answer.\n\nUse short paragraphs and specific examples.','Paste or type your own text.'),field('speed','Reading speed (words/minute)','220')],
    method: 'The browser’s Unicode word and grapheme segmentation counts words and user-perceived characters, including multi-code-point emoji. Reading time equals word count divided by reading speed. Different platforms may count punctuation or whitespace differently.',
    source: ['MDN Unicode text segmentation', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter'],
  },
  {
    slug: 'json-formatter', category: 'Development', name: 'JSON Formatter & Validator',
    description: 'Validate and format JSON with two-space or four-space indentation, or minify it while preserving original numeric literals.',
    calculate: jsonFormat,
    fields: [text('text','JSON input','{"project":"Wyklive","items":[{"id":9007199254740993,"active":true}]}','Paste JSON only. Trailing commas and comments are invalid.'),choice('indent','Formatting style','2',[['2','2 spaces'],['4','4 spaces'],['0','Compact / minified']])],
    method: 'Validate the syntax with the browser’s JSON parser, then change whitespace between tokens without rebuilding the parsed values. The formatter preserves numeric literals, key order and escaped strings. Do not paste production secrets.',
    source: ['MDN JSON reference','https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON'],
  },
  {
    slug: 'color-contrast-checker', category: 'Design', name: 'WCAG Color Contrast Checker',
    description: 'Check contrast between opaque hex colors against WCAG AA and AAA text thresholds, with a readable live preview.',
    calculate: contrast,
    fields: [field('foreground','Text color (hex)','#0F172A',{type:'text',help:'For example #123 or #0F172A.'}),field('background','Background color (hex)','#FEF2E4',{type:'text'})],
    method: 'Convert each sRGB channel to linear light and calculate relative luminance. The contrast ratio is (lighter + 0.05) / (darker + 0.05). Compare the unrounded result to the applicable WCAG text threshold.',
    source: ['W3C understanding minimum contrast', 'https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html'],
  },
  {
    slug: 'tile-calculator', category: 'Home improvement', name: 'Tile Quantity Calculator',
    description: 'Estimate rectangular floor area, tiles and whole boxes using room dimensions, tile size and a chosen waste allowance.',
    calculate: tiles,
    fields: [field('length','Room length (m)','4'),field('width','Room width (m)','3'),field('tileLength','Tile length (cm)','60'),field('tileWidth','Tile width (cm)','60'),field('waste','Waste allowance (%)','10'),field('perBox','Tiles per box','4')],
    method: 'Multiply room dimensions to obtain area, add your selected waste allowance, then divide by individual tile area. Round upward to whole tiles and then to complete boxes. Check real tile-pack coverage and your layout before ordering.',
  },
  {
    slug: 'date-duration-calculator', category: 'Planning', name: 'Date Duration Calculator',
    description: 'Calculate calendar days, full weeks, remaining days and Monday-to-Friday days between two dates, with an inclusive option.',
    calculate: dates,
    fields: [field('start','Start date','2026-12-14',{type:'date'}),field('end','End date','2026-12-21',{type:'date'}),choice('inclusive','Include end date','no',[['no','Exclude end date'],['yes','Include both dates']])],
    method: 'Subtract UTC midnight dates so local daylight-saving changes cannot alter the day count. By default the start date is included and the end date is excluded. The inclusive option counts both. Weekdays exclude Saturdays and Sundays but include public holidays.',
  },
  {
    slug: 'statistics-calculator', category: 'Data analysis', name: 'Descriptive Statistics Calculator',
    description: 'Calculate mean, median, minimum, maximum, population and sample standard deviation from comma-separated or multiline data.',
    calculate: statistics,
    fields: [text('data','Dataset','2, 4, 4, 4, 5, 5, 7, 9','Separate numeric values using commas, semicolons, spaces or line breaks.')],
    method: 'The mean is the sum divided by the count. The median is the middle value of sorted data (or the average of two middle values). Population standard deviation divides squared deviations by n; the sample version uses n−1.',
    source: ['NIST measures of location', 'https://www.itl.nist.gov/div898/handbook/eda/section3/eda351.htm'],
  },

  {
    slug: 'aspect-ratio-calculator', category: 'Design', name: 'Aspect Ratio Calculator',
    description: 'Reduce image dimensions to their aspect ratio and calculate a new width or height in pixels without stretching the image.',
    calculate: aspectRatio,
    fields: [field('width','Original width (px)','1920'),field('height','Original height (px)','1080'),choice('dimension','Set the new dimension','width',[['width','Width'],['height','Height']]),field('target','New dimension (px)','1280')],
    method: 'Divide both original dimensions by their greatest common divisor to find the reduced aspect ratio. Multiply the chosen dimension by the corresponding ratio to calculate the other; round to the nearest whole pixel. Inputs and output dimensions must be between 1 and 1,000,000 pixels. This tool calculates dimensions; it does not edit the actual image.',
    source: ['Adobe guide to resizing images', 'https://helpx.adobe.com/photoshop/using/resizing-image.pdf'],
  },
  {
    slug: 'percentage-change-calculator', category: 'Data analysis', name: 'Percentage Change Calculator',
    description: 'Calculate the signed percentage increase or decrease between an original positive value and a new non-negative value, with the absolute difference.',
    calculate: percentageChange,
    fields: [field('original','Original value','80',{help:'Positive number from 0.000001 to 1 trillion.'}),field('updated','New value','100',{help:'Non-negative number, using the same unit.'})],
    method: 'Subtract the original value from the new value, divide by the original value, then multiply by 100. For example, 80 to 100 is a 25% increase; 100 to 80 is a 20% decrease. A zero starting value has no defined percentage change. Negative starting or ending values are outside this tool’s scope.',
    source: ['Pearson percentage change learning materials', 'https://qualifications.pearson.com/content/dam/pdf/Functional-skills/teaching-support/Maths%20Level%202_Chapter%202%20Learner%20Materials.pdf#page=24'],
  },
];
