/**
 * Long-tail how-to pages (600–1000 words) with structured data helpers.
 */

export function buildGuideJsonLd({ title, description, canonical, steps, faq = [] }) {
  const graph = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: title.replace(/\s*\|\s*Free Photo Editor\s*$/i, '').trim(),
      description,
      mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
      inLanguage: 'en',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: title.replace(/\s*\|\s*Free Photo Editor\s*$/i, '').trim(),
      description,
      step: steps.map((s, i) => ({
        '@type': 'HowToStep',
        position: i + 1,
        name: s.name,
        text: s.text,
      })),
    },
  ];
  if (faq.length) {
    graph.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    });
  }
  return graph;
}

export const LONG_TAIL_GUIDES = [
  {
    dir: 'how-to-crop-photo-to-passport-size-online',
    title:
      'How to Crop a Photo to Passport Size Online | Free Photo Editor',
    description:
      'Crop and resize a portrait to common passport photo dimensions in your browser. Step-by-step guide using Free Photo Editor — free, no sign-up, files stay on your device.',
    steps: [
      {
        name: 'Open your portrait in the editor',
        text: 'Go to Free Photo Editor, choose File → Open or drag your photo onto the page.',
      },
      {
        name: 'Frame the head and shoulders with the Crop tool',
        text: 'Select the Crop tool, drag the crop box around your face, then apply the crop.',
      },
      {
        name: 'Set exact pixel dimensions with Image → Resize',
        text: 'Use Image → Resize to match your country’s required width and height in pixels.',
      },
      {
        name: 'Export JPG or PNG',
        text: 'Use File → Save as to download the finished passport-style image.',
      },
    ],
    faq: [
      {
        question: 'What pixel size is a 35×45 mm passport photo?',
        answer:
          'At 300 dpi, 35×45 mm is roughly 413×531 pixels. Always confirm the exact dimensions on your government or visa application page before printing.',
      },
      {
        question: 'Can I make a US 2×2 inch passport photo online?',
        answer:
          'Yes. Crop to a square head shot, then resize to about 600×600 pixels at 300 dpi (2 inches × 300 dpi). Free Photo Editor runs in your browser with no account required.',
      },
      {
        question: 'Does cropping a passport photo upload my picture to a server?',
        answer:
          'No. Free Photo Editor processes images locally in your browser. Your file is not sent to our servers for editing.',
      },
    ],
    body: `<h1>How to crop a photo to passport size online</h1>
<p>Passport and visa applications almost always reject casual selfies because the head size, background, and dimensions are wrong. You can fix a suitable portrait yourself by cropping to the right framing and resizing to the exact pixel or millimeter size your authority lists — and you do not need desktop software or a paid app to do it. <a href="/">Free Photo Editor</a> runs in your web browser, keeps files on your device, and includes crop and resize tools that match what print shops expect.</p>

<h2>Know the size before you crop</h2>
<p>Every country uses slightly different rules. Before you touch the image, read the official photo specification for your passport, ID card, or visa. Note three things: the <strong>width and height</strong> (often in millimeters or inches), the <strong>resolution</strong> (commonly 300 dpi for print), and the <strong>composition</strong> (how much of the frame your head and shoulders should fill).</p>
<p>These examples are typical — always verify with your own application:</p>
<ul>
<li><strong>United States passport:</strong> 2×2 inches (51×51 mm), square format; head height about 1 inch to 1⅜ inches from chin to top of hair.</li>
<li><strong>UK, EU Schengen, and many visa photos:</strong> 35×45 mm (width × height), portrait orientation; face centered with plain light background.</li>
<li><strong>India (often):</strong> 2×2 inches or 51×51 mm square, similar head proportions to the US.</li>
</ul>
<p>If the spec gives millimeters and dpi, convert to pixels: divide mm by 25.4 to get inches, then multiply by dpi. For example, 35 mm ÷ 25.4 × 300 ≈ <strong>413 pixels</strong> wide; 45 mm ÷ 25.4 × 300 ≈ <strong>531 pixels</strong> tall.</p>

<h2>What you need in a source photo</h2>
<p>Start with a recent photo that already meets background and lighting rules if possible (plain wall, even light, no shadows on the face). Higher resolution is better: cropping a 12-megapixel phone photo down still leaves plenty of detail; cropping a tiny thumbnail does not. Face the camera directly, keep eyes open, and leave a little space above the hair — you will tighten that space with the crop box.</p>

<h2>Step-by-step: crop and resize in Free Photo Editor</h2>
<ol>
<li><strong>Open the editor.</strong> Visit <a href="/">Free Photo Editor</a> (no sign-up). Use <strong>File → Open</strong>, press <strong>O</strong>, or drag your image onto the page.</li>
<li><strong>Optional — check orientation.</strong> If the photo is sideways, use <strong>Image → Rotate</strong> until the face is upright.</li>
<li><strong>Frame with the Crop tool.</strong> Click <strong>Crop</strong> in the left toolbar. Drag the crop rectangle so your head and shoulders match your country’s composition rules: face in the center, enough margin above the hair, and minimal empty space beside the ears. Hold <strong>Ctrl</strong> (or <strong>Cmd</strong> on Mac) while dragging if you want to lock the crop to the current canvas aspect ratio. When the frame looks right, confirm the crop so only the selected area remains.</li>
<li><strong>Set exact output dimensions.</strong> Open <strong>Image → Resize</strong>. Enter the target <strong>width</strong> and <strong>height</strong> in pixels (for example 413×531 for 35×45 mm at 300 dpi, or 600×600 for a US 2×2 inch square at 300 dpi). Keep aspect ratio linked if your spec is not square — otherwise unlock width and height only when the official size is fixed. Apply the resize.</li>
<li><strong>Review at 100% zoom.</strong> Use <strong>View</strong> zoom controls to inspect eyes, ears, and edges. If the head is too small or large relative to the frame, press <strong>Edit → Undo</strong>, adjust the crop, and resize again.</li>
<li><strong>Export.</strong> Choose <strong>File → Save as</strong> (or <strong>Shift+S</strong>). Pick <strong>JPG</strong> for smaller files many portals accept, or <strong>PNG</strong> if you need lossless quality. Set JPG quality in the dialog if you are close to a maximum file size limit.</li>
</ol>
<p>Related walkthrough: <a href="/how-to-crop-a-photo/">how to crop a photo</a> covers the crop tool in more general terms.</p>

<h2>Tips for a submission-ready result</h2>
<ul>
<li><strong>Background:</strong> Many rules require white or off-white. If your wall color is wrong, you may need a different source photo or manual retouching; this guide focuses on size and framing.</li>
<li><strong>Glasses and head coverings:</strong> Follow your authority’s rules on glare, frames, and religious headwear — editing cannot fix prohibited styles.</li>
<li><strong>Print vs digital upload:</strong> Some forms cap file size (for example 200 KB). After export, if the file is too large, save again with slightly lower JPG quality or use a dedicated compressor — still without uploading your original to an editor server if you prefer local tools.</li>
<li><strong>Multiple copies:</strong> Save one master at full resolution, then resize down only if a web form requires smaller dimensions.</li>
</ul>

<h2>Why use a browser-based passport crop?</h2>
<p>Cloud “passport photo” services often store uploads on their servers. Free Photo Editor uses HTML5 canvas in your browser, so the crop and resize steps happen on your computer or phone. That suits sensitive ID photos and quick one-off fixes when you already have a compliant portrait and only need correct dimensions.</p>
<p>When you are ready, <a href="/">open Free Photo Editor</a> and follow the steps above. For editing without an account, see <a href="/online-photo-editor-no-sign-up/">online photo editor — no sign-up</a>.</p>`,
  },
  {
    dir: 'how-to-blur-part-of-a-photo-online',
    title:
      'How to Blur Part of a Photo Online (Faces or Text) | Free Photo Editor',
    description:
      'Blur faces, license plates, or sensitive text in a picture for free in your browser. Paint-on blur and selection tips with Free Photo Editor — no account, private local editing.',
    steps: [
      {
        name: 'Open the image',
        text: 'Load your photo in Free Photo Editor via File → Open or drag and drop.',
      },
      {
        name: 'Select the Blur brush tool',
        text: 'Choose the Blur tool from the left toolbar and set brush size and strength.',
      },
      {
        name: 'Paint over areas to hide',
        text: 'Click and drag over faces, text, or other regions until they are unreadable.',
      },
      {
        name: 'Save a copy',
        text: 'Export with File → Save as so your original file stays unchanged on disk.',
      },
    ],
    faq: [
      {
        question: 'How do I blur only one face in a group photo?',
        answer:
          'Use the Blur tool and paint over that face with a brush size slightly larger than the face. Zoom in for cleaner edges. You can undo strokes with Edit → Undo.',
      },
      {
        question: 'Is blurring text enough to redact a document photo?',
        answer:
          'Strong blur makes text unreadable in most cases. Use a high brush strength and cover a margin around the text so nothing shows at the edges. For legal redaction requirements, follow your organization’s policy.',
      },
      {
        question: 'Does Free Photo Editor upload my photo when I blur it?',
        answer:
          'No. The Blur tool runs on the image layer in your browser. Your picture is not sent to our servers for processing.',
      },
    ],
    body: `<h1>How to blur part of a photo online (faces or text)</h1>
<p>Sometimes you need to share a screenshot, classroom photo, or street scene without exposing someone’s identity or private information. Partial blur — covering only faces, name tags, serial numbers, or license plates — is faster than rebuilding the image from scratch. You can do that for free in the browser with <a href="/">Free Photo Editor</a>: open a picture, paint blur where needed, and download the result. No account is required, and editing stays on your device.</p>

<h2>When partial blur is the right choice</h2>
<p>Blur is useful when the rest of the image is fine to show. Journalists and bloggers blur bystanders; teachers hide student names on assignments; sellers obscure house numbers; support teams redact emails or account numbers in screenshots. Full-image blur would ruin context; a local blur keeps the scene readable while hiding sensitive pixels.</p>
<p>Blurring is not always reversible if you export and share the file — treat the blurred export as the public copy and keep an unedited original offline if you still need it.</p>

<h2>Tool overview: paint-on blur in Free Photo Editor</h2>
<p>The editor includes a dedicated <strong>Blur</strong> brush in the left toolbar (the same column as Crop, Brush, and Eraser). It works like a brush: you set a circular size and strength, then click or drag over the area to soften. Each stroke blends pixels in that region, which is ideal for irregular shapes such as faces and handwritten text. The active layer must be a raster image; if you imported a shape or text object, rasterize or merge it first so the blur affects visible pixels.</p>

<h2>Step-by-step: blur faces or text</h2>
<ol>
<li><strong>Open your image.</strong> Go to <a href="/">Free Photo Editor</a> and load the file with <strong>File → Open</strong>, keyboard shortcut <strong>O</strong>, or drag-and-drop.</li>
<li><strong>Zoom in on the target.</strong> Use the zoom controls under <strong>View</strong> or scroll the canvas so the face or text block fills much of the screen. Accurate blur is easier at 200–400% zoom.</li>
<li><strong>Select the Blur tool.</strong> Click <strong>Blur</strong> in the toolbar. In the tool options, increase <strong>size</strong> until the brush circle roughly matches the width of the face or text line, and set <strong>strength</strong> high enough that details disappear after one or two passes.</li>
<li><strong>Paint over sensitive areas.</strong> Click and drag across the face, plate, or text. Overlap strokes slightly so no sharp strip remains at the edges. For long lines of text, use a wide brush and a single horizontal pass, then touch up corners.</li>
<li><strong>Check your work.</strong> Zoom out to 100% and ask whether anything is still readable. If yes, undo the last strokes (<strong>Edit → Undo</strong>) or add another blur pass with higher strength.</li>
<li><strong>Export the redacted image.</strong> Use <strong>File → Save as</strong> and choose PNG or JPG. Saving under a new filename preserves your original file on disk.</li>
</ol>

<h2>Alternative: blur a rectangular block</h2>
<p>For paragraphs of text or a rectangular sign, you can combine selection and effects:</p>
<ol>
<li>Choose the <strong>Select</strong> tool (rectangle) and drag a box around the content.</li>
<li>Open <strong>Effects</strong> and try <strong>Box blur</strong> or other blur effects on the selected region (availability depends on the layer type).</li>
<li>Clear the selection when finished and export.</li>
</ol>
<p>When in doubt, the paint-on <strong>Blur</strong> tool is the most predictable for beginners because you see the result immediately under the cursor.</p>

<h2>Tips for cleaner redaction</h2>
<ul>
<li><strong>Go past the edges:</strong> Extend blur a few pixels beyond the face or text so anti-aliased outlines do not leak readable shapes.</li>
<li><strong>Uniform screenshots:</strong> For UI screenshots, blur both the sensitive field label and value unless only one is private.</li>
<li><strong>Multiple subjects:</strong> Work on one face at a time with a medium brush; large brushes speed up big areas but can blur background you wanted sharp.</li>
<li><strong>Undo freely:</strong> The editor supports undo history — experiment without ruining the source session.</li>
<li><strong>Copy the layer first:</strong> In the Layers panel, duplicate the image layer before heavy blur if you want to compare or blend opacity later.</li>
</ul>

<h2>Limits and responsibility</h2>
<p>Blur hides information visually but is not cryptographic security. Determined someone might infer context from metadata elsewhere in the file. Strip location metadata before sharing if EXIF privacy matters (re-exporting from the editor as a flat JPG often drops some metadata, but verify for your workflow). For regulated data, follow your employer’s redaction standards — blur may need to be paired with cropping or solid color blocks.</p>

<h2>Privacy: why edit in the browser</h2>
<p>Uploading sensitive photos to random online blur websites sends your data to unknown servers. Free Photo Editor processes the image locally in your browser using canvas, which aligns with private family photos, internal screenshots, and client materials you prefer not to cloud-process.</p>
<p>Ready to redact? <a href="/">Open Free Photo Editor</a> and use the Blur tool as described. For broader effect ideas, see <a href="/photo-filters-in-the-browser/">photo filters in the browser</a>.</p>`,
  },
];