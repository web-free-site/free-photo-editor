/**
 * Single source for homepage SEO: visible HTML, FAQ copy, and JSON-LD.
 */

export const SITE_HOST = 'https://free-photo-editor.web-free.site';

export const HOME_H1 =
  'Free Photo Editor — Edit, Crop & Add Filters Online, No Sign-Up';

export const HOME_TITLE =
  'Free Photo Editor — Crop, Filter & Edit Online (No Sign-Up)';

export const HOME_META_DESCRIPTION =
  'Free Photo Editor runs in your browser: open a local image, crop, rotate, apply filters, draw text, and download PNG or JPG. No account, no watermark, no upload.';

/** @type {{ question: string; answer: string }[]} */
export const HOME_FAQ = [
  {
    question: 'Is Free Photo Editor really free?',
    answer:
      'Yes. Free Photo Editor runs entirely in your browser. There is no paid tier, no account, no watermark on exports, and your image files are not uploaded to our servers for editing.',
  },
  {
    question: 'What formats can I export?',
    answer:
      'You can save your work as PNG, JPG, WEBP, GIF, BMP, or TIFF from the File menu. You can also save a layered project as JSON to reopen later in the editor.',
  },
  {
    question: 'Do you store my photos?',
    answer:
      'No. Editing uses HTML5 canvas in your browser. Photos stay on your device unless you choose File → Save as or drag a file in yourself. We do not keep copies on our servers.',
  },
  {
    question: 'What files can I open?',
    answer:
      'You can open common image types (such as PNG, JPG, WEBP, GIF, and BMP) by using File → Open, dragging and dropping onto the page, or pasting from the clipboard. You can also reopen a saved JSON project file with your layers intact.',
  },
  {
    question: 'Can I use it on a phone or offline?',
    answer:
      'Yes on modern phones and tablets with a recent browser — use the same site in mobile view. After the page loads once, core editing can continue offline because processing happens locally on your device.',
  },
];

export function faqPageJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOME_FAQ.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: answer,
      },
    })),
  };
}

export function webApplicationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Free Photo Editor',
    url: `${SITE_HOST}/`,
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'Web browser',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    description:
      'Free browser photo editor: crop, rotate, filters, layers, text, and download. No account, no watermark.',
  };
}

export function homeJsonLdScripts() {
  return [webApplicationJsonLd(), faqPageJsonLd()]
    .map(
      (o) =>
        `<script type="application/ld+json">${JSON.stringify(o)}</script>`,
    )
    .join('\n\t');
}

function faqHtml() {
  const items = HOME_FAQ.map(
    ({ question, answer }) =>
      `<div class="wf-home-faq__item"><h3>${question}</h3><p>${answer}</p></div>`,
  ).join('\n\t\t\t');
  return `<section class="wf-home-faq" aria-labelledby="wf-home-faq-title">
\t\t\t<h2 id="wf-home-faq-title">Frequently asked questions</h2>
\t\t\t${items}
\t\t</section>`;
}

/**
 * Visible homepage guide (~800–1100 words) plus H1 and FAQ.
 */
export function homeSeoSectionHtml() {
  return `<article id="wf-home-seo" class="wf-home-seo">
\t\t<h1>${HOME_H1}</h1>
\t\t<p class="wf-home-seo__lead">Free Photo Editor is a full-featured image editor that runs in your web browser. Open a picture from your computer or phone, adjust it with familiar tools, and download the result — without creating an account or sending your files to a remote server.</p>

\t\t<h2>What you can do in this browser photo editor</h2>
\t\t<p>The editor is built for everyday photo tasks: trimming awkward edges, fixing orientation, improving color, adding labels, and preparing images for social posts, slide decks, listings, or print. Unlike lightweight filter apps, it supports <strong>layers</strong>, so you can stack adjustments, text, and shapes and still edit each piece independently. Use the Layers panel on the right to show or hide items, reorder them, merge them, or flatten when you are ready to export.</p>
\t\t<p>The left toolbar includes selection tools, drawing brushes, erasers, shapes, gradients, clone stamp, crop, blur, sharpen, and dedicated text. Menus across the top add image transforms, effects, file operations, and view options such as zoom, rulers, and guides. Whether you need a quick one-layer crop or a multi-step composite, the same interface scales to both.</p>

\t\t<h2>How to edit a photo step by step</h2>
\t\t<ol>
\t\t\t<li><strong>Open your image.</strong> Choose <strong>File → Open</strong>, drag and drop a file onto the page, or paste image data from the clipboard. You can also start a blank canvas from <strong>File → New</strong> if you are designing from scratch.</li>
\t\t\t<li><strong>Crop and straighten.</strong> Select the <strong>Crop</strong> tool, drag the handles to frame the area you want to keep, then apply the crop. For rotation or flipping, use <strong>Image → Rotate</strong> or <strong>Image → Flip</strong> and pick the angle or axis you need.</li>
\t\t\t<li><strong>Resize when required.</strong> Open <strong>Image → Resize</strong> to change pixel dimensions or fit a maximum width and height. This is useful before uploading to websites that enforce size limits.</li>
\t\t\t<li><strong>Adjust color and tone.</strong> Try <strong>Image → Color corrections</strong> or <strong>Image → Auto adjust</strong> for exposure and color balance. You can also tweak brightness, contrast, hue, saturation, and related controls from the effects menu when you want finer control.</li>
\t\t\t<li><strong>Apply filters and effects.</strong> Open <strong>Effects → Effects browser</strong> to preview looks on your image. Options include blur, sharpen, emboss, vignette, black and white, sepia, vintage styles, Instagram-inspired presets, oil paint, pencil sketch, mosaic, tilt-shift, and many more. Click a thumbnail to apply it to the active layer.</li>
\t\t\t<li><strong>Retouch and draw.</strong> Use the <strong>Brush</strong> or <strong>Pencil</strong> for freehand marks, the <strong>Eraser</strong> or <strong>Magic eraser</strong> to remove areas, and the <strong>Clone</strong> tool to copy texture from one region to another. The <strong>Fill</strong> tool and <strong>Gradient</strong> tool help with backgrounds and overlays.</li>
\t\t\t<li><strong>Add text and shapes.</strong> Pick the <strong>Text</strong> tool, click on the canvas, and type your caption. Choose fonts, size, bold, italic, underline, stroke, and color from the tool options. Use <strong>Shapes</strong> for rectangles, ellipses, arrows, stars, and other objects — handy for callouts and simple diagrams.</li>
\t\t\t<li><strong>Review with layers.</strong> Rename layers for clarity, toggle visibility while you compare versions, and use <strong>Edit → Undo</strong> (or the undo button) if you need to step backward through changes.</li>
\t\t\t<li><strong>Export your work.</strong> When you are satisfied, use <strong>File → Save as</strong> to download a flat image, or <strong>File → Save</strong> to store a JSON project you can reopen later. Pick the format that fits your workflow: PNG for transparency, JPG for smaller photos, WEBP for modern web use, GIF for simple animation, BMP or TIFF when a client asks for those types.</li>
\t\t</ol>

\t\t<h2>Supported formats and export options</h2>
\t\t<p>You can open standard raster images the browser accepts (including PNG, JPEG, WEBP, GIF, and BMP) plus JSON project files that store layer data. Saving supports PNG, JPG, WEBP, GIF, BMP, TIFF, and JSON. Quality and compression settings appear in the save dialog for formats where that matters, so you can balance file size and visual fidelity before download.</p>

\t\t<h2>Privacy: local editing, no sign-up</h2>
\t\t<p>Your photos are processed on your own device with HTML5 canvas technology. The editor does not require registration, and it does not need to upload your pictures to complete edits under normal use. If you open an image from a URL you paste yourself, that request goes from your browser to the host you specify — we do not archive it. This local-first model suits private documents, family photos, and client work where cloud uploads are undesirable.</p>

\t\t<h2>Tips and common use cases</h2>
\t\t<ul>
\t\t\t<li><strong>Social graphics:</strong> Crop to square or story proportions, boost saturation slightly, then add bold text with a contrasting stroke.</li>
\t\t\t<li><strong>Product listings:</strong> Trim backgrounds with the magic eraser, clone small dust spots, and export JPG at moderate quality to keep file sizes small.</li>
\t\t\t<li><strong>Documents and slides:</strong> Resize wide screenshots, add arrows with the shape tools, and export PNG to preserve sharp edges.</li>
\t\t\t<li><strong>Quick fixes:</strong> Rotate a phone photo that saved sideways, use auto adjust, then save — often under a minute.</li>
\t\t\t<li><strong>Non-destructive experiments:</strong> Duplicate a layer before heavy effects so you can compare or blend back with opacity.</li>
\t\t\t<li><strong>Keyboard shortcuts:</strong> Press <strong>O</strong> to open a file and <strong>S</strong> to save or export (Shift+S for export), matching common desktop editors.</li>
\t\t</ul>
\t\t<section class="wf-home-guides" aria-labelledby="wf-home-guides-title">
\t\t\t<h2 id="wf-home-guides-title">Guides</h2>
\t\t\t<ul>
\t\t\t\t<li><a href="/online-photo-editor-no-sign-up/">Online photo editor — no sign-up</a></li>
\t\t\t\t<li><a href="/how-to-crop-a-photo/">How to crop a photo</a></li>
\t\t\t\t<li><a href="/how-to-crop-photo-to-passport-size-online/">How to crop a photo to passport size online</a></li>
\t\t\t\t<li><a href="/how-to-blur-part-of-a-photo-online/">How to blur part of a photo (faces or text)</a></li>
\t\t\t\t<li><a href="/photo-filters-in-the-browser/">Photo filters in the browser</a></li>
\t\t\t</ul>
\t\t</section>
\t\t${faqHtml()}
\t</article>`;
}

export const HOME_SEO_STYLES = `
.wf-home-seo,.wf-home-seo *{box-sizing:border-box}
.wf-home-seo{max-width:52rem;margin:0 auto;padding:1.75rem 1.25rem 5rem;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-size:16px;line-height:1.65;color:#1a1a1a;background:#f8f9fb;border-top:1px solid rgba(0,0,0,.08)}
.wf-home-seo h1{margin:0 0 .75rem;font-size:clamp(1.35rem,2.5vw,1.75rem);line-height:1.25;font-weight:700}
.wf-home-seo h2{margin:1.75rem 0 .6rem;font-size:1.15rem;font-weight:700}
.wf-home-seo__lead{margin:0 0 1rem;font-size:1.05rem;color:#333}
.wf-home-seo p{margin:0 0 .85rem}
.wf-home-seo ol,.wf-home-seo ul{margin:0 0 1rem;padding-left:1.35rem}
.wf-home-seo li{margin:.35rem 0}
.wf-home-seo a{color:#0b57d0}
.wf-home-guides{margin-top:1.75rem;padding:1rem 1.1rem;background:rgba(255,255,255,.55);border:1px solid rgba(0,0,0,.08);border-radius:8px}
.wf-home-guides h2{margin:0 0 .5rem;font-size:1.05rem}
.wf-home-guides ul{margin:0;padding-left:1.25rem}
.wf-home-faq{margin-top:2rem;padding-top:1.5rem;border-top:1px solid rgba(0,0,0,.1)}
.wf-home-faq h2{margin:0 0 1rem;font-size:1.2rem}
.wf-home-faq__item{margin-bottom:1.1rem}
.wf-home-faq__item h3{margin:0 0 .35rem;font-size:1rem;font-weight:600}
.wf-home-faq__item p{margin:0;color:#333}
body.wf-home-guide .wrapper{position:relative;top:auto;bottom:auto;left:0;right:0;height:min(82vh,920px);min-height:420px;max-height:none}
body.wf-home-guide #wf-ad-mobile{position:relative;bottom:auto}
@media (prefers-color-scheme:dark){
  .wf-home-seo{background:#16181c;color:#e8e8e8;border-top-color:rgba(255,255,255,.12)}
  .wf-home-seo__lead,.wf-home-faq__item p{color:#c8c8c8}
  .wf-home-seo a{color:#8ab4f8}
  .wf-home-guides{background:rgba(255,255,255,.04);border-color:rgba(255,255,255,.12)}
}
`;