import React from 'react';
import {
  GuideTabs,
  GuideTab,
  GuideFrame,
  GuidePrompt,
  GuideColumns,
  GuideAccordionGroup,
  GuideAccordion,
  GuideCallout,
  GuideCodeBlock,
  GuideImage,
} from '../../components/guide';

const CDN = 'https://res.cloudinary.com/dc8nheiuw/image/upload/guides/flux-3-1';
const img = (file) => `${CDN}/${file}`;

const SOURCE_URL = 'https://docs.bfl.ai/guides/prompting_summary';

const PROSE = 'prose prose-lg prose-invert max-w-none prose-headings:text-white prose-p:text-white/80 prose-strong:text-white prose-code:bg-white/10 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-sm prose-code:text-white/90 prose-code:before:content-none prose-code:after:content-none prose-pre:bg-white/10 prose-pre:text-white/90 prose-a:text-[#6dadeb] prose-blockquote:border-[#6dadeb] prose-blockquote:text-white/70 prose-hr:border-white/20 prose-li:text-white/80 prose-th:text-white/90 prose-td:text-white/70 prose-thead:border-white/20 prose-tr:border-white/10';

/* ── Data ─────────────────────────────────────────────────────────── */

const PHOTO_STYLES = [
  {
    title: 'Modern photorealism',
    file: 'modern-photorealism.webp',
    ratio: '1600 / 1060',
    alt: 'Soaking-wet tiger cub sheltering under a banana leaf in a rainy jungle',
    prompt: 'A close-up wildlife photo of a soaking-wet tiger cub sheltering beneath a broad banana leaf in a rainy jungle. The leaf arches just above the cub, raindrops gather along its edge, and the wet fur clumps into fine strands around the eyes and muzzle. Soft daylight filtered through the canopy lights the face, and the deeper green foliage falls out of focus behind it. The face and front paws stay clearly visible under the leaf.',
  },
  {
    title: '2000s digicam',
    file: '2000s-digicam.webp',
    ratio: '1600 / 898',
    alt: 'Sloth at a busy street table in Bangkok at night, lit by direct flash',
    prompt: 'Sloth out drinking in Bangkok at night in a street full of party folks, 2000s digicam style, people in the background fading',
  },
  {
    title: '80s vintage',
    file: '80s-vintage.webp',
    ratio: '1600 / 898',
    alt: 'Baby penguins bouncing in a trampoline park in faded 1980s colors',
    prompt: 'A group of baby penguins in a trampoline park, having the time of their lives, 80s vintage photo',
  },
  {
    title: 'Analog photography',
    file: 'analog-photography.webp',
    ratio: '1600 / 898',
    alt: 'Faded, creased print of a family of five outside a wooden farmhouse',
    prompt: 'An old faded family portrait photograph from the early 2000s showing a family of five standing stiffly in front of their modest wooden farmhouse',
  },
];

const LIGHTING = [
  {
    title: 'Portrait',
    prompts: [
      ['Rembrandt lighting (45° key light): a triangle of light on the face for dramatic portraits.', 'Portrait with Rembrandt lighting, key light at 45 degrees, dramatic chiaroscuro effect'],
      ['Split lighting (90° side light): half the face lit, for high contrast.', 'Artistic portrait, split lighting, strong side illumination, dramatic contrast'],
    ],
    pairs: [
      ['rembrandt-lighting.jpg', 'Rembrandt lighting'],
      ['split-lighting.png', 'Split lighting'],
    ],
  },
  {
    title: 'Environmental',
    prompts: [],
    pairs: [
      ['window-light.jpg', 'Window light: soft, even illumination'],
      ['golden-hour.jpg', 'Golden hour: warm and soft'],
      ['blue-hour.jpg', 'Blue hour: cool and moody'],
      ['overhead-artificial-light.jpg', 'Overhead artificial: harsh and dramatic'],
    ],
  },
  {
    title: 'Cinematic',
    prompts: [
      ['Chiaroscuro: high-contrast light and shadow for drama.', 'Film noir detective scene, single practical desk lamp, strong chiaroscuro lighting'],
      ['Practical lighting: light sources visible in the scene, for realism.', 'Cyberpunk street scene, neon signs and LED strips providing atmospheric lighting'],
    ],
    pairs: [
      ['chiaroscuro.jpg', 'Chiaroscuro'],
      ['practical-lighting.jpg', 'Practical lighting'],
    ],
  },
];

// Each launch poster's text blocks: box id, where the caption places it, and what its desc says.
const LAYOUT_TEXT = [
  {
    title: 'Tokyo poster',
    file: 'tokyo-poster.jpg',
    ratio: '927 / 1400',
    caption: 'FLUX 3 result, 2:3. Japanese and English text, generated with a layout',
    alt: 'Flat anime-style poster with large red vertical Japanese text, a red seal, and a small caption',
    rows: [
      ['Ja_Text_1', 'runs down the left side of the frame', 'Large, bold red kanji and katakana arranged vertically, with distressed, spray-paint-like edges, reading "ストリート\\n悪魔"'],
      ['Ja_Text_2', 'in the upper right section', 'Large, bold red kanji arranged vertically, reading "東京"'],
      ['Ja_Text_3', 'a square seal in the lower right corner', 'A red square seal like a traditional Japanese hanko stamp, reading "印"'],
      ['Ja_Text_4', 'a line of bright text at the bottom center', '"たうのさん" written horizontally in a vibrant yellow, clean, flat sans-serif'],
      ['Unknown_Text_1', 'a smaller line of text below Ja_Text_4', 'A line of small, less legible white text reading "ORIGINAL ARTWORK"'],
    ],
    note: '\\n inside the quoted string marks a line break, and "arranged vertically" sets the reading direction.',
  },
  {
    title: 'Title over a photo',
    file: 'title-over-a-photo.jpg',
    ratio: '1050 / 1400',
    caption: 'FLUX 3 result, 3:4. A serif title in the sky of a photograph, generated with a layout',
    alt: 'Twilight photo of a glowing dome by the sea with a thin cream serif title in the sky',
    rows: [
      ['Fr_Text_1', 'a cream-colored title centered at the top', '"LE FESTIVAL DU SOLEIL" in a thin, elegant serif typeface in light cream'],
    ],
    note: 'One short row is enough when the title has a quiet part of the frame to itself. The box [40, 200, 100, 800] is a thin band across the sky, so the title sits above the mountains instead of over the dome.',
  },
  {
    title: 'Bilingual stamp panels',
    file: 'bilingual-stamp-panels.jpg',
    ratio: '1050 / 1400',
    caption: 'FLUX 3 result, 3:4. Five lines of English and Japanese on two panels, generated with a layout',
    alt: 'Two ukiyo-e stamp panels with white English and Japanese text at the top, middle, and bottom',
    rows: [
      ['En_Text_1, En_Text_2', 'white text at the top and bottom of the left panel', 'White sans-serif reading "i could stay here with you\\n愛してる" (English above the Japanese) and "永遠 forever and ever"'],
      ['En_Text_3 to En_Text_5', 'white text at the top, middle, and bottom of the right panel', '"Someday You’ll Find Me\\nどこか", "Somewhere Quiet\\n静か", and "In the Peace & Tranquil\\n平和"'],
    ],
    note: 'Five text blocks, five boxes, each with its own quoted string and the same type description. The rows say which script sits on top, and the caption says which panel and band each block belongs in. Use the same pattern for any long run of text.',
  },
  {
    title: 'Cabin, Sauna',
    file: 'cabin-sauna.jpg',
    ratio: '1400 / 927',
    caption: 'FLUX 3 result, 3:2. Signage over a photograph, generated with a layout',
    alt: 'Forest photo with chartreuse signs reading Cabin and Sauna with arrows',
    rows: [
      ['En_Text_1', 'a solid chartreuse square on the far right holding a black directional sign', 'A thin black right-pointing arrow centered above the word "Cabin" in a clean black sans-serif'],
      ['En_Text_2', 'a solid chartreuse square on the far left holding another sign', 'A thin black left-pointing arrow centered above the word "Sauna" in a clean black sans-serif'],
    ],
    note: 'Describe the graphics that belong to the text, here the arrow and its direction, in the same box as the words.',
  },
];

const PLAIN_TEXT = [
  {
    title: 'Neon sign',
    file: 'neon-sign.png',
    ratio: '1600 / 895',
    alt: 'Sushi restaurant entrance with OPEN in red neon above the door',
    prompt: "The entry of a sushi restaurant. The text 'OPEN' appears in red neon letters above the door",
  },
  {
    title: 'Retro poster',
    file: 'retro-poster.png',
    ratio: '1456 / 1920',
    alt: 'Groovy 70s poster with bold red and pink lettering on cream',
    prompt: 'Groovy retro poster with the quote "If you love me let me sleep". Bold 70s typography in deep red and warm pink tones. Cream background and a bold orange doodle around the text. Funky layout with a playful shadow. Style: bold vintage aesthetic, dopamine decor',
  },
];

// Every example in the catalog is an edit of a single input image.
const EDIT_TYPES = [
  {
    title: 'Background replacement',
    intro: 'Change or replace the background while keeping the subject intact. Describe the new setting and its lighting so the subject fits into it.',
    examples: [
      { title: 'Can on a black surface', model: 'FLUX.2', name: 'can-on-a-black-surface', before: 'jpg', after: 'png', ratio: '1440 / 944', prompt: 'Place this can on top of a minimalistic black shiny surface on a black background' },
      { title: 'Bottle in strawberries', model: 'FLUX 3', name: 'bottle-in-strawberries', before: 'jpg', after: 'webp', ratio: '1 / 1', prompt: 'A professional high-end product shot of this bottle in a pile of fresh wet strawberries on a white background, studio lighting' },
      { title: 'Scene replacement', model: 'FLUX.2', name: 'scene-replacement', before: 'png', after: 'png', ratio: '752 / 1360', prompt: 'Replace the background with a warm cozy home environment.' },
    ],
  },
  {
    title: 'Style transfer',
    intro: 'Change the visual style or medium, from illustration to photorealism or from photo to painting. Say what should keep its shape: "keep the proportions and layout exactly as in the illustration."',
    examples: [
      { title: 'Photo to oil painting', model: 'FLUX.2', name: 'photo-to-oil-painting', before: 'png', after: 'png', ratio: '656 / 736', prompt: 'Turn the image into an oil painting with thick, textured brushstrokes' },
      { title: 'Illustration to photorealism', model: 'FLUX.2', name: 'illustration-to-photorealism', before: 'jpg', after: 'png', ratio: '992 / 624', prompt: 'Turn the architectural illustration from image 1 into a fully realistic house: natural lighting, real textures for the walls, windows, and roof, realistic landscaping around the house, accurate shadows, and real materials such as wood, stone, and glass. High-resolution photorealism with a clean perspective. Keep the proportions and layout exactly as in the illustration while turning every element into a believable real-world version.' },
      { title: 'Reskin to mountain vista', model: 'FLUX.2', name: 'reskin-to-mountain-vista', before: 'jpg', after: 'jpg', ratio: '624 / 1104', prompt: 'Reskin this into a realistic mountain vista' },
    ],
  },
  {
    title: 'Object manipulation',
    intro: 'Add, remove, or replace objects in a scene. Be specific about what changes and what stays. If the object is one of several similar ones, point at it by position.',
    examples: [
      { title: 'Remove object', model: 'FLUX.2', name: 'remove-object', before: 'jpg', after: 'png', ratio: '1440 / 960', prompt: 'Remove all of the sprinkles while keeping the rest of the image unchanged' },
      { title: 'Replace object', model: 'FLUX.2', name: 'replace-object', before: 'png', after: 'png', ratio: '496 / 736', prompt: 'Replace the flower in image 1 with a slice of lemon' },
      { title: 'Add object', model: 'FLUX.2', name: 'add-object', before: 'png', after: 'png', ratio: '496 / 736', prompt: 'Add small goblins climbing the right wall of the gorge' },
      { title: 'Replace subject', model: 'FLUX.2', name: 'replace-subject', before: 'png', after: 'png', ratio: '1440 / 960', prompt: 'Replace the DJ with a polar bear without headphones' },
      { title: 'Selective replacement', model: 'FLUX.2', name: 'selective-replacement', before: 'png', after: 'png', ratio: '1 / 1', prompt: 'Replace the cherries in the right-most jar with multi-colored sprinkles. Change nothing else' },
      { title: 'Remove vegetation', model: 'FLUX.2', name: 'remove-vegetation', before: 'jpg', after: 'png', ratio: '1072 / 1920', prompt: 'Remove all vegetation, moss, and greenery from the statues. Keep only the original stone structure, with no plants, no moss, no algae, and no green tint. Reveal the raw stone texture with visible small cracks and natural erosion.' },
      { title: 'Object swap: bike to horse', model: 'FLUX.2', name: 'object-swap-bike-to-horse', before: 'jpg', after: 'jpg', ratio: '752 / 944', prompt: 'Replace the bike with a rearing black horse' },
      { title: 'Element replacement: feathers to petals', model: 'FLUX.2', name: 'element-replacement-feathers-t', before: 'jpg', after: 'jpg', ratio: '688 / 1024', prompt: 'Replace all the feathers with rose petals' },
    ],
  },
  {
    title: 'Color and material changes',
    intro: 'Recolor specific elements or transform materials. Use a hex code for a target color, then check the result.',
    examples: [
      { title: 'Recolor with hex codes', model: 'FLUX 3', name: 'recolor-with-hex-codes', before: 'png', after: 'webp', ratio: '1060 / 1600', prompt: "Recolor only the cow's white and black FUR. White fur becomes a light, muted green-teal #8bc4bb, and black fur patches become a warm red-orange #de4528. Keep the exact patch shapes, fur texture, original shadows, and grazing pose. The smooth bare nose and muzzle keep their ORIGINAL pale pink-beige color; leave them out of the recolor completely. Keep the dark eyes, nostrils, collar, yellow ear tag, and hooves unchanged. On the legs and ears, recolor only fur that is white or black, not the bare skin. Preserve the whole pasture, tree line, sky, camera framing, and lighting." },
      { title: 'Material transformation: silver', model: 'FLUX.2', name: 'material-transformation-silver', before: 'png', after: 'png', ratio: '960 / 1440', prompt: 'The butterfly is now made of shiny silver' },
      { title: 'Material transformation: ice', model: 'FLUX 3', name: 'material-transformation-ice', before: 'png', after: 'webp', ratio: '1060 / 1600', prompt: "Change only the butterfly's material to transparent frozen water. Its wings and body are clear ice, with pale internal ice fractures and distinct rounded melt-water droplets, and every wing surface shows the blue sky behind it. Preserve the original wing shape, antennae, legs, position, size in the frame, and the cloudy background." },
    ],
  },
  {
    title: 'Lighting, weather, and season changes',
    intro: 'Shift the time of day, season, or weather with a short instruction. Name the new condition plainly: "Change it to Night," "Change this to Winter."',
    examples: [
      { title: 'Time of day: night, mountain village', model: 'FLUX.2', name: 'time-of-day-night-mountain-vil', before: 'png', after: 'jpg', ratio: '1549 / 1033', prompt: 'Change it to Night' },
      { title: 'Season change: winter', model: 'FLUX.2', name: 'season-change-winter', before: 'png', after: 'png', ratio: '1440 / 816', prompt: 'Change this to Winter' },
      { title: 'Time of day: night, car on a salt flat', model: 'FLUX.2', name: 'time-of-day-night-car-on-a-sal', before: 'png', after: 'png', ratio: '1440 / 1008', prompt: 'Change it to Night' },
      { title: 'Lighting and color mood', model: 'FLUX.2', name: 'lighting-and-color-mood', before: 'png', after: 'png', ratio: '592 / 736', prompt: 'Fix the lighting and make the entire scene appear in warm autumn colors with sunlight' },
    ],
  },
  {
    title: 'Text editing',
    intro: 'Add, replace, or change text in an image, from simple swaps to full ad layouts. Put the exact words in quotes and say where they go and how they should look.',
    examples: [
      { title: 'Handwritten text on a photo', model: 'FLUX.2', name: 'handwritten-text-on-a-photo', before: 'png', after: 'png', ratio: '624 / 736', prompt: 'On the top polaroid photo, diagonally, write in handwritten pink marker: "2020 <3"' },
      { title: 'Simple text replacement', model: 'FLUX.2', name: 'simple-text-replacement', before: 'jpg', after: 'png', ratio: '944 / 1440', prompt: 'Change the text to Flux.2' },
      { title: 'Neon sign text', model: 'FLUX 3', name: 'neon-sign-text', before: 'png', after: 'webp', ratio: '1600 / 1060', prompt: 'Change only the wording on the neon sign to the exact text "zum Schlappen". Keep the original sign\'s placement, mounting, glow color, and perspective, and the nighttime street around it. The new letters are continuous neon tubing and stay readable, with a lowercase "zum" and an uppercase "S" in "Schlappen".' },
      { title: 'Sign replacement + scene edit', model: 'FLUX.2', name: 'sign-replacement-scene-edit', before: 'png', after: 'png', ratio: '752 / 1440', prompt: "Replace the shop sign with a red-orange neon sign that says 'Night Bloom', and add a green traffic light on the left side of the frame." },
      { title: 'Ad creation with text overlay', model: 'FLUX.2', name: 'ad-creation-with-text-overlay', before: 'png', after: 'png', ratio: '496 / 736', prompt: "Use this image to create an ad. Add the text 'Black Friday hasta -50%' on the right side, making sure it does not overlay the clothes. Add a call-to-action button that says 'Take me there'" },
    ],
  },
  {
    title: 'Virtual try-on and clothing',
    intro: 'Change outfits, add accessories, or adjust clothing colors. Useful for fashion and e-commerce.',
    examples: [
      { title: 'Outfit change', model: 'FLUX 3', name: 'outfit-change', before: 'jpg', after: 'webp', ratio: '1060 / 1600', prompt: "Change the woman's outfit to a bold fuchsia pink dress against a green studio gradient background." },
      { title: 'Add accessories with hex colors', model: 'FLUX.2', name: 'add-accessories-with-hex-color', before: 'png', after: 'png', ratio: '496 / 736', prompt: 'Add a short fluffy jacket on her colored #778899, and a hat in the same fluffy style, colored #98AFC7. Keep her pose' },
      { title: 'Dress recoloring with detail preservation', model: 'FLUX.2', name: 'dress-recoloring-with-detail-p', before: 'jpg', after: 'png', ratio: '960 / 1440', prompt: "Change the woman's lace wedding dress to sky blue (light blue, #87CEEB) while keeping every lace embroidery detail white and fully visible. Preserve the original fabric texture, transparency, patterns, highlights, and natural folds." },
    ],
  },
  {
    title: 'Pose and expression changes',
    intro: 'Adjust a subject’s gaze, body pose, or facial expression.',
    examples: [
      { title: 'Eye/detail correction', model: 'FLUX 3', name: 'eye-detail-correction', before: 'jpg', after: 'webp', ratio: '1 / 1', prompt: "Open the owl's eyes naturally. Preserve its identity, head position, feather pattern, pose, lighting, and the rest of the scene. Both eyes have this owl's natural iris color and round dark pupils, sit correctly within the existing eyelids, and carry small reflections that match the source lighting." },
      { title: 'Gaze direction', model: 'FLUX.2', name: 'gaze-direction', before: 'png', after: 'png', ratio: '1120 / 736', prompt: 'The woman is now looking at the camera' },
      { title: 'Pose change', model: 'FLUX.2', name: 'pose-change', before: 'png', after: 'png', ratio: '1072 / 1920', prompt: "Change the woman's pose to a model-style pose." },
    ],
  },
];

/* ── Small helpers ────────────────────────────────────────────────── */

// Tables inside tabs and accordions sit outside the prose styles, so they carry their own.
const MiniTable = ({ head, rows }) => (
  <div className="overflow-x-auto guide-scroll my-3">
    <table className="w-full text-left text-sm border-collapse">
      <thead>
        <tr className="border-b border-white/20">
          {head.map((h) => (
            <th key={h} className="py-2 pr-4 font-semibold text-white/90 align-bottom">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.join('|')} className="border-b border-white/10">
            {row.map((cell, i) => (
              <td key={i} className="py-2 pr-4 text-white/70 align-top">{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const List = ({ items }) => (
  <ul className="list-disc pl-5 space-y-1 mt-3">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

const Pair = ({ before, after, ratio, beforeCaption = 'Before', afterCaption = 'After', alt }) => (
  <GuideColumns cols={2}>
    <GuideFrame caption={beforeCaption}>
      <GuideImage className="w-full" src={before} alt={`${alt}: before`} aspectRatio={ratio} />
    </GuideFrame>
    <GuideFrame caption={afterCaption}>
      <GuideImage className="w-full" src={after} alt={`${alt}: after`} aspectRatio={ratio} />
    </GuideFrame>
  </GuideColumns>
);

const EditExample = ({ example }) => (
  <>
    <Pair
      before={img(`${example.name}-before.${example.before}`)}
      after={img(`${example.name}-after.${example.after}`)}
      ratio={example.ratio}
      afterCaption={`After (${example.model} example)`}
      alt={example.title}
    />
    <GuidePrompt description={example.prompt} />
  </>
);

/* ── Guide ────────────────────────────────────────────────────────── */

const FluxGuide = () => (
  <article className={PROSE}>
    <h1 className="gradient-knockout">FLUX 3.1 Prompting Guide</h1>
    <p>
      <em>
        Describe the image you want: the subject, setting, style, lighting, and composition. Refer to
        input images by position (&ldquo;image 1,&rdquo; &ldquo;image 2&rdquo;), and add bounding boxes
        when you need to say where elements go. This guide covers writing for text-to-image, styling
        and lighting, rendering text, technical settings, laying out a frame, and editing images.
      </em>
    </p>

    <GuideCallout variant="info">
      <strong>No negative prompts:</strong> FLUX 3.1 has no negative prompt field. Describe what you want to see rather than what you don&rsquo;t. See <em>Working Without Negative Prompts</em> below.
    </GuideCallout>

    {/* ──────────────── 1. Basics ──────────────── */}
    <h2>1. Prompting Basics</h2>
    <p>
      A prompt describes what appears in the image, how it looks, and its mood or style. On FLUX 3.1
      the prompt carries everything you want to control: there is no <code>negative_prompt</code>,{' '}
      <code>guidance</code>, or <code>seed</code> field, and bounding boxes, when you use them, go at
      the end of the prompt.
    </p>

    <GuidePrompt description="Two red pandas resting on bamboo beams, one looking relaxed and the other asleep. Their reddish-brown fur and white facial markings stand out against the soft, blurred natural background, suggesting a peaceful, sunny environment." />
    <GuideFrame caption="FLUX 3 result">
      <GuideImage className="w-full" src={img('red-pandas.jpg')} alt="Two red pandas on a bamboo beam, one awake and one asleep" aspectRatio="16 / 9" />
    </GuideFrame>

    <h3>Short Prompts and Detailed Captions</h3>
    <p>
      A short prompt works: FLUX expands it into a detailed description before it generates. Write
      more only for the details you want to control, such as positions, light, or text. When BFL
      expanded a short launch prompt (men crossing a plaza, seen from above) into a full caption, the
      caption added:
    </p>
    <ul>
      <li><strong>Medium first:</strong> &ldquo;High-angle black and white photograph with a grainy film texture&rdquo; sets the look before the subjects.</li>
      <li><strong>Positions:</strong> &ldquo;in the right foreground,&rdquo; &ldquo;to the left,&rdquo; &ldquo;the background&rdquo; say where each part sits.</li>
      <li><strong>Pose and appearance:</strong> the men walk mid-stride toward the right edge of the building, almost entirely silhouettes.</li>
      <li><strong>Small details:</strong> cars and buses as small dark shapes, a faint haze, skyscrapers with repeating grids of windows.</li>
      <li><strong>Light and its effect:</strong> long, sharp diagonal shadows under harsh, directional light, with the left side in deep darkness and the right in bright sun.</li>
      <li><strong>Only what&rsquo;s visible:</strong> no &ldquo;beautiful,&rdquo; &ldquo;iconic,&rdquo; or &ldquo;masterpiece.&rdquo; Every phrase names something you could point to.</li>
    </ul>
    <p>Most images don&rsquo;t need a caption that long. Start with the subject, then add the details you want to control.</p>

    <h3>What a Prompt Can Look Like</h3>
    <p>There is no single correct format. A useful starting template, not a strict formula:</p>
    <GuideCodeBlock language="text">{`[Subject], [location], [style], [camera settings], [lighting], [colors], [effect], [additional elements]`}</GuideCodeBlock>
    <GuideCallout variant="tip">
      Keep it short, expand individual slots, or skip the ones that don&rsquo;t apply. The FLUX 3 launch captions follow roughly this order: medium and style first, then the subjects and where they sit, then light, color, and background.
    </GuideCallout>

    <ul>
      <li><strong>Use natural language:</strong> Sentences explain relationships: who holds what, what stands behind what, and where the light comes from. Short phrases are fine for style, color, and lighting.</li>
      <li><strong>Quote text to render:</strong> Put the exact words in quotation marks, then say where they go and how they look. Text in another script works the same way: an English prompt can quote Japanese directly, as in <code>The text reads &quot;東京&quot;.</code> More in <em>Text and Typography</em> below.</li>
    </ul>

    <h3>Refine as You Go</h3>
    <p>Strong prompts usually come from iteration, not from writing the perfect prompt first time. A practical loop:</p>
    <ol>
      <li>Start with a simple version.</li>
      <li>Check what FLUX got right and wrong.</li>
      <li>Adjust one important detail at a time.</li>
    </ol>
    <p>
      If the image is close, tweak the subject, framing, lighting, or style before rewriting
      everything. There is no seed, so two runs of the same prompt can differ: look at more than one
      result before you decide a change didn&rsquo;t help. Editing suits this loop too: send each
      result back with one change, and FLUX keeps the rest of the image the same, so you can see what
      each instruction did.
    </p>

    <h3>Image Input</h3>
    <p>
      FLUX 3.1 takes up to 10 reference images, each at least 256&times;256 pixels and at most 16
      megapixels. With images attached, the prompt says what to do with them: edit, restyle, or
      combine them. Refer to them by position, &ldquo;image 1&rdquo; for the first and &ldquo;image
      2&rdquo; for the second, and say what each is for. Here image 1 is the subject and image 2 the
      style:
    </p>
    <GuidePrompt description="Turn Image 1 in the Style of Image 2" />

    {/* ──────────────── 2. Building ──────────────── */}
    <h2>2. Building a Good Prompt</h2>
    <p>
      Write a description of the finished image: name the subject, setting, light, and framing, then
      add the details that matter for your use. Start with a sentence and add detail as you review
      results. A longer prompt helps with several subjects, a specific layout, or text in the image.
      Leave out quality tags like &ldquo;masterpiece.&rdquo;
    </p>

    <h3>Structure Helps</h3>
    <p>A clear structure matters more than length. This order is a useful starting point:</p>
    <ol>
      <li><strong>Image type and medium:</strong> one opening sentence that sets the look. <code>High-angle black and white photograph with a grainy film texture</code></li>
      <li><strong>Subject:</strong> who or what, and what they are doing. <code>Two red pandas resting on bamboo beams, one looking relaxed and the other asleep</code></li>
      <li><strong>Setting:</strong> where it happens and what surrounds the subject. <code>a fog-drenched coastal highway, cliffs on one side, turquoise sea on the other</code></li>
      <li><strong>Light:</strong> the source, direction, quality, and color. <code>soft golden rim light</code></li>
      <li><strong>Framing and detail:</strong> shot size, angle, lens, depth of field, and the small details that make it specific. <code>ultra-wide shot</code>, <code>shallow depth of field</code></li>
    </ol>
    <p>The order is a habit, not a rule: put first whatever matters most. Here is the job each phrase does in two FLUX 3 prompts from this guide:</p>

    <table>
      <thead>
        <tr>
          <th>Job</th>
          <th>Coastal road (21:9)</th>
          <th>Red pandas (16:9)</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><strong>Subject</strong></td><td>&ldquo;a single vintage car with headlights on&rdquo;</td><td>&ldquo;Two red pandas resting on bamboo beams, one looking relaxed and the other asleep&rdquo;</td></tr>
        <tr><td><strong>Setting</strong></td><td>&ldquo;a fog-drenched coastal highway at dawn, cliffs on one side, turquoise sea on the other&rdquo;</td><td>&ldquo;soft, blurred natural background&rdquo;</td></tr>
        <tr><td><strong>Light</strong></td><td>&ldquo;soft golden rim light&rdquo;</td><td>&ldquo;a peaceful, sunny environment&rdquo;</td></tr>
        <tr><td><strong>Framing</strong></td><td>&ldquo;Ultra-wide cinematic shot&rdquo;</td><td>Not stated. The blurred background implies a shallow depth of field</td></tr>
        <tr><td><strong>Style</strong></td><td>&ldquo;cinematic&rdquo;</td><td>Not stated. The result is a photograph</td></tr>
      </tbody>
    </table>
    <p>The red panda prompt also spends a sentence on appearance (the fur and facial markings) and on how the two subjects relate (one relaxed, one asleep). Describe relationships directly when they matter.</p>

    <h3>From Idea to Detailed Caption</h3>
    <p>One FLUX 3 launch image started as a 16-word idea:</p>
    <GuideCodeBlock language="text">{`Three ballerinas dancing Swan Lake, seen from the wings past the dark silhouettes of people watching.`}</GuideCodeBlock>
    <p>The model received a 186-word caption, plus a bounding box per element. Every sentence in it does a job you can name:</p>
    <table>
      <thead>
        <tr>
          <th>Job</th>
          <th>What the caption specifies</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><strong>Image type and style</strong></td><td>A full-color indoor photograph with the grain of mid-20th-century color film</td></tr>
        <tr><td><strong>Framing</strong></td><td>Eye level from the dark wings of the stage, with the foreground heavily blurred by a shallow depth of field</td></tr>
        <tr><td><strong>Subject</strong></td><td>Three ballerinas performing in stark white classical tutus</td></tr>
        <tr><td><strong>Setting</strong></td><td>A brightly lit stage, two observers standing in deep shadow, dark vertical curtains</td></tr>
        <tr><td><strong>Light</strong></td><td>A strong central spotlight casting long, soft shadows and catching the stiff tulle of the costumes</td></tr>
        <tr><td><strong>Colors</strong></td><td>A cool, muted palette of deep purple and black shadows</td></tr>
        <tr><td><strong>Additional elements</strong></td><td>Small glowing white orbs suspended near the dancers&rsquo; raised hands</td></tr>
        <tr><td><strong>Effect</strong></td><td>One bright stage light shining through the gloom with a slight lens flare</td></tr>
      </tbody>
    </table>
    <p>The caption makes choices the short idea leaves open, and it describes visible details instead of leaning on the name &ldquo;Swan Lake.&rdquo;</p>

    <h3>Add Specific Details</h3>
    <p>Start with the core subject (<code>a cat</code>, <code>a family on a beach</code>, <code>autumn foliage in a park</code>), then add the details that make the image yours:</p>
    <ul>
      <li><strong>What the subject is doing:</strong> <code>looking up</code>, <code>playing</code>, <code>running</code></li>
      <li><strong>How the action feels:</strong> <code>joyfully</code>, <code>fearfully</code>, <code>boldly</code></li>
      <li><strong>The mood of the image:</strong> <code>ominous morning rain</code>, <code>dangerous sunset mountains</code>, <code>nostalgic coffee table</code></li>
    </ul>
    <p>Compare a simple prompt with a directed one:</p>

    <GuideColumns cols={2}>
      <div>
        <GuideFrame caption="Simple prompt (FLUX 3)">
          <GuideImage className="w-full" src={img('dog-simple.webp')} alt="A dog sitting in a sunny park" aspectRatio="1600 / 1060" />
        </GuideFrame>
        <GuidePrompt description="A dog sitting in a sunny park" />
      </div>
      <div>
        <GuideFrame caption="Directed prompt (FLUX 3)">
          <GuideImage className="w-full" src={img('dog-directed.webp')} alt="Golden retriever leaping after a tennis ball indoors, muddy paw prints behind it" aspectRatio="1600 / 1060" />
        </GuideFrame>
        <GuidePrompt description="A golden retriever in mid-leap chasing a tennis ball across a sunlit hardwood floor in a cozy living room, a trail of muddy paw prints behind it leading back toward the open doorway, warm afternoon light streaming through sheer curtains, shallow depth of field, candid pet photography, 35mm lens" />
      </div>
    </GuideColumns>

    <GuideCallout variant="warning">Describe the visible details that distinguish your subject.</GuideCallout>

    <h3>The Prompt Components</h3>
    <table>
      <thead>
        <tr>
          <th>Component</th>
          <th>What it controls</th>
          <th>Example</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><strong>Image type</strong></td><td>The overall category or framing</td><td><code>portrait</code>, <code>landscape</code>, <code>macro</code></td></tr>
        <tr><td><strong>Subject</strong></td><td>The main thing you want to see</td><td><code>a young woman with curly red hair</code></td></tr>
        <tr><td><strong>Location</strong></td><td>The setting or environment</td><td><code>in a futuristic space station</code></td></tr>
        <tr><td><strong>Style</strong></td><td>The artistic or visual direction</td><td><code>editorial photography</code>, <code>anime illustration</code></td></tr>
        <tr><td><strong>Camera settings</strong></td><td>Lens, framing, depth of field, shot style</td><td><code>85mm lens, shallow depth of field</code></td></tr>
        <tr><td><strong>Lighting</strong></td><td>How the image is lit</td><td><code>soft window light</code>, <code>golden hour sunlight</code></td></tr>
        <tr><td><strong>Colors</strong></td><td>The dominant palette</td><td><code>muted earth tones</code>, <code>deep green and cream</code></td></tr>
        <tr><td><strong>Effect</strong></td><td>Extra visual treatment</td><td><code>motion blur</code>, <code>film grain</code>, <code>soft bloom</code></td></tr>
        <tr><td><strong>Additional elements</strong></td><td>Supporting details that enrich the scene</td><td><code>wind-blown fabric, falling leaves</code></td></tr>
      </tbody>
    </table>

    <p>Open a component for more examples:</p>
    <GuideAccordionGroup>
      <GuideAccordion title="Image type">
        <p className="mt-3">The image type tells the model what kind of image to make, and it shapes composition before you describe the subject.</p>
        <List items={['Portrait: a close-up or medium shot of a person or character', 'Landscape: a wide scene of nature, architecture, or an environment', "Bird's-eye view: top-down, as if seen from high above", 'Macro: an extreme close-up of fine detail', 'Abstract: a composition driven by shape, color, or texture']} />
        <p className="mt-3">Launch captions open with the type and medium in one sentence, such as &ldquo;Minimalist graphic illustration.&rdquo; When you&rsquo;re learning, start with a simple type like <code>portrait</code> so the effect of each later addition is easy to see.</p>
      </GuideAccordion>
      <GuideAccordion title="Subject">
        <p className="mt-3">The main focus. Clear subjects render more consistently than vague ones. With FLUX 3.1 you can describe several subjects and how they relate in full sentences: who faces whom, who is in focus, who is asleep.</p>
        <List items={['a young woman with curly red hair', 'an elderly man with a long white beard', 'a cyberpunk teenager with neon blue hair', 'a Siamese cat with a blue collar', 'a single red rose']} />
      </GuideAccordion>
      <GuideAccordion title="Location">
        <p className="mt-3">The location sets the scene and changes the mood even when the subject stays the same. Changing only the location is one of the fastest ways to explore variations.</p>
        <List items={['in a bustling city street', 'on a serene beach at sunset', 'in a futuristic space station', 'inside a dimly lit jazz club', 'in a dense forest after rain']} />
      </GuideAccordion>
      <GuideAccordion title="Style and art form">
        <p className="mt-3">The style sets the visual language. If it&rsquo;s central, mention it early and keep it concrete: &ldquo;the grainy texture of mid-20th-century color film&rdquo; says more than &ldquo;vintage.&rdquo; For a specific effect, name both the art form and the style:</p>
        <List items={[
          'Photography (realism, with control of framing, light, lens, and depth of field): "A child playing on a sunny beach, building a sandcastle, action photography, high shutter speed, soft warm light"',
          'Painting (texture and brushwork; combine a technique, a movement, or an artist reference): "Impressionist oil painting of a small robot in a garden"',
          'Illustration (drawn or stylized): "Illustration of dinosaurs drawn in a childlike style, cute and playful"',
          'Digital art (graphic and contemporary): "An isolated convenience store in the desert at sunset, lo-fi digital art, nostalgic atmosphere"',
          'Film still (cinematic and emotional): "Buildings on fire, old film still, smoky atmosphere, dramatic contrast"',
        ]} />
        <p className="mt-3">You can also try sculpture, collage, street art, textile art, installation art, ceramic art, and lithography. Mixing forms can work well if the combination stays coherent.</p>
      </GuideAccordion>
      <GuideAccordion title="Camera settings and framing">
        <p className="mt-3">Camera settings matter most for photographic results; skip them if the exact camera look isn&rsquo;t important.</p>
        <List items={['85mm lens', 'wide-angle shot', 'close-up framing', 'shallow depth of field', 'shot from a low angle']} />
        <p className="mt-3">Useful framing words: close-up, medium shot, wide shot, overhead view, point-of-view shot, dutch angle, low-angle shot. If a result keeps pulling back further than you want, put the subject and framing first and the environment later:</p>
        <List items={['Wider than intended: "Person standing inside a forest fire, strong determined attitude, close-up shot, realistic"', 'More control: "Person with a strong determined expression, forest fire in the background, close-up shot, realistic"']} />
        <p className="mt-3">You can also say where things sit in plain words (&ldquo;on the far right,&rdquo; &ldquo;in the lower-left foreground&rdquo;), or add bounding boxes for exact positions.</p>
      </GuideAccordion>
      <GuideAccordion title="Lighting">
        <p className="mt-3">Lighting shapes contrast, mood, depth, and realism. Name the source and say what the light does:</p>
        <List items={['soft window light', 'golden hour sunlight', 'harsh direct flash', 'overcast daylight', 'neon backlighting', 'a small candle that provides a warm orange point of light', 'a Japanese pine tree illuminated by a cool, artificial green light']} />
        <p className="mt-3">Shorter terms work too: soft light, hard light, dramatic lighting, morning light, sunset light, golden hour.</p>
      </GuideAccordion>
      <GuideAccordion title="Colors">
        <p className="mt-3">Colors define the palette and keep the image coherent. Lighting already influences color, but explicit palette direction keeps it consistent.</p>
        <List items={['muted beige and forest green tones', 'deep blue and silver', 'warm orange and pink sunset colors', 'monochrome black and white', 'desaturated pastel palette', 'A futuristic busy city, purple and green color scheme']} />
        <p className="mt-3">Some launch captions end with a palette sentence, such as one contrasting the deep cool blues of twilight with the warm oranges and yellows of city lights.</p>
      </GuideAccordion>
      <GuideAccordion title="Effect and additional elements">
        <p className="mt-3">Effects add treatment on top of the scene. Use one or two strong ones; too many make the image feel unfocused.</p>
        <List items={['film grain', 'soft bloom', 'motion blur', 'bokeh', 'double exposure effect']} />
        <p className="mt-3">Additional elements are the supporting details that make an image feel complete:</p>
        <List items={['floating dust particles', 'wind-blown fabric', 'falling leaves', 'glowing reflections on wet pavement', 'scattered flowers on the table']} />
      </GuideAccordion>
      <GuideAccordion title="Detail and realism">
        <p className="mt-3">Generic quality words like &ldquo;highly detailed&rdquo; or &ldquo;ultrarealistic&rdquo; add little that a concrete description doesn&rsquo;t. For realism, describe what a real camera would record. If you do use a generic realism cue, one is enough.</p>
        <List items={['visible grain', 'slight chromatic aberration at the edges', 'the foreground rendered in an atmospheric blur', 'sharp texture detail on the bark']} />
      </GuideAccordion>
    </GuideAccordionGroup>

    <h3>Build One Prompt Step by Step</h3>
    <p>The same idea, expanded one layer at a time:</p>

    <GuideTabs>
      <GuideTab title="1. Type + subject">
        <GuideCodeBlock language="text">{`portrait, a young woman with curly red hair`}</GuideCodeBlock>
        <GuideFrame caption="FLUX 3 result">
          <GuideImage className="w-full" src={img('build-step1.webp')} alt="Portrait of a young woman with curly red hair" aspectRatio="1600 / 898" />
        </GuideFrame>
      </GuideTab>
      <GuideTab title="2. + Location">
        <GuideCodeBlock language="text">{`portrait, a young woman with curly red hair, in a bustling city street`}</GuideCodeBlock>
        <GuideFrame caption="FLUX 3 result">
          <GuideImage className="w-full" src={img('build-step2.webp')} alt="The same woman on a busy city street" aspectRatio="1600 / 898" />
        </GuideFrame>
      </GuideTab>
      <GuideTab title="3. + Visual direction">
        <GuideCodeBlock language="text">{`portrait, a young woman with curly red hair, in a bustling city street, fashion editorial photography, 85mm lens, soft golden hour light`}</GuideCodeBlock>
        <GuideFrame caption="FLUX 3 result">
          <GuideImage className="w-full" src={img('build-step3.webp')} alt="Fashion editorial portrait in golden hour light" aspectRatio="1600 / 898" />
        </GuideFrame>
      </GuideTab>
      <GuideTab title="4. + Color and detail">
        <GuideCodeBlock language="text">{`portrait, a young woman with curly red hair, in a bustling city street, fashion editorial photography, 85mm lens, soft golden hour light, warm amber and charcoal tones, subtle film grain, wind-blown hair and blurred city lights`}</GuideCodeBlock>
        <GuideFrame caption="FLUX 3 result">
          <GuideImage className="w-full" src={img('build-step4.webp')} alt="Final portrait with warm tones, grain, and wind-blown hair" aspectRatio="1600 / 898" />
        </GuideFrame>
      </GuideTab>
    </GuideTabs>

    <p>For FLUX 3.1 you can write the finished list as sentences in the order from <em>Structure Helps</em>. Sentences connect details such as where the light falls and what is in focus:</p>
    <GuideCodeBlock language="text">{`A young woman with curly red hair stands on a bustling city street, her hair blown sideways by the wind. Behind her, the city lights blur into soft circles. Soft golden hour light falls on her face from the left. Portrait framing at eye level with an 85mm lens and a shallow depth of field. Fashion editorial photography in warm amber and charcoal tones, with subtle film grain.`}</GuideCodeBlock>

    <h3>Practical Advice</h3>
    <ul>
      <li>Start with the subject and what it is doing.</li>
      <li>Add the setting, light, and framing next. Describe the light as something that happens in the scene.</li>
      <li>Name the style concretely: a medium, an era, a film stock.</li>
      <li>Use colors for stronger visual cohesion. In an edit, a hex code sets an exact target color.</li>
      <li>Add effects and additional elements last. They refine the image; they aren&rsquo;t its foundation.</li>
      <li>Write long when it helps, but remove any sentence that doesn&rsquo;t describe something visible.</li>
      <li>To fix element positions, add bounding boxes (see <em>Layout Prompts</em>).</li>
    </ul>

    <GuideCallout variant="warning">
      The component list isn&rsquo;t a checklist to fill out every time. Strong prompts are specific, not necessarily long.
    </GuideCallout>

    {/* ──────────────── 3. Style & lighting ──────────────── */}
    <h2>3. Style and Lighting</h2>
    <p>
      Specify the medium, texture, and lighting: a flash snapshot, a grainy night photograph, an anime
      poster. Concrete descriptions give more direction than labels like &ldquo;aesthetic&rdquo; or
      &ldquo;professional.&rdquo;
    </p>

    <h3>Photorealistic Styles</h3>
    <p>Describe the photograph you want: the era, the camera or film stock, and what that look does to the image (grain, color cast, flash, focus).</p>

    <table>
      <thead>
        <tr>
          <th>Style</th>
          <th>Key descriptors</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><strong>Modern digital</strong></td><td>&ldquo;shot on Sony A7IV, clean sharp, high dynamic range&rdquo;</td></tr>
        <tr><td><strong>2000s digicam</strong></td><td>&ldquo;early digital camera, slight noise, flash photography, candid, 2000s digicam style&rdquo;</td></tr>
        <tr><td><strong>80s vintage</strong></td><td>&ldquo;film grain, warm color cast, soft focus, 80s vintage photo&rdquo;</td></tr>
        <tr><td><strong>Analog film</strong></td><td>&ldquo;shot on Kodak Portra 400, natural grain, organic colors&rdquo;</td></tr>
      </tbody>
    </table>

    <GuideTabs>
      {PHOTO_STYLES.map((s) => (
        <GuideTab key={s.title} title={s.title}>
          <GuidePrompt description={s.prompt} />
          <GuideFrame caption="FLUX 3 result">
            <GuideImage className="w-full" src={img(s.file)} alt={s.alt} aspectRatio={s.ratio} />
          </GuideFrame>
        </GuideTab>
      ))}
    </GuideTabs>

    <GuideCallout variant="tip">
      Name the camera, lens, or film stock instead of writing &ldquo;professional photo&rdquo; (&ldquo;Shot on Fujifilm X-T5, 35mm f/1.4&rdquo;), then describe what it looks like: visible grain, a warm color cast, slight chromatic aberration at the edges.
    </GuideCallout>

    <h3>Camera and Lens Simulation</h3>
    <p>Be specific about camera settings:</p>
    <GuideCodeBlock language="text">{`Shot on Hasselblad X2D, 80mm lens, f/2.8, natural lighting`}</GuideCodeBlock>
    <GuideCodeBlock language="text">{`Canon 5D Mark IV, 24-70mm at 35mm, golden hour, shallow depth of field`}</GuideCodeBlock>

    <h3>Art Styles and Illustration</h3>
    <p>
      FLUX 3.1 renders a wide range of styles beyond photographs. Name the style specifically and
      describe its visual traits. These FLUX 3 launch captions open with the medium and style:
    </p>
    <ul>
      <li><strong>Tokyo poster:</strong> a stylized digital illustration in a flat, graphic anime style, like a modern pop-art poster with uniform, non-directional lighting.</li>
      <li><strong>Tiger poster:</strong> a full-color scan of a flat, vertical graphic poster with a minimalist, mid-century Japanese look and a two-dimensional, screen-printed quality.</li>
      <li><strong>Character sheet:</strong> a digital illustration model sheet on plain white, with clean, thick linework in red, green, and cream.</li>
      <li><strong>Design categories:</strong> a flat-color digital illustration of a minimalist graphic design on solid black.</li>
    </ul>
    <p><strong>Style fusion:</strong> combine two styles with a unifying palette (an earlier FLUX model example):</p>
    <GuidePrompt description="Ancient Greek marble statue precision and anatomical detail, infused with cyberpunk neon lighting, holographic overlays, and electric blue/magenta glow effects, set against dark futuristic environments" />
    <p><strong>Style and mood annotations</strong> (documented for FLUX.2 [klein]): add explicit tags at the end of the prompt for a consistent look:</p>
    <GuideCodeBlock language="text">{`[Scene description]. Style: Country chic meets luxury lifestyle editorial.
Mood: Serene, romantic, grounded.`}</GuideCodeBlock>
    <GuideCodeBlock language="text">{`[Scene description]. Shot on 35mm film (Kodak Portra 400) with shallow
depth of field: subject razor-sharp, background softly blurred.`}</GuideCodeBlock>

    <h3>Style from a Reference Image</h3>
    <p>When a style is hard to put into words, send an image of it and refer to it by position. Here image 1 is the subject and image 2 is the style:</p>
    <GuidePrompt description="Turn Image 1 in the Style of Image 2" />
    <GuideFrame caption="FLUX 3 result: the temple keeps its architecture and takes the speckled night sky and textured paper look of image 2">
      <GuideImage className="w-full" src={img('temple-style-transfer.jpg')} alt="Temple rendered in a textured paper and night-sky style" aspectRatio="1248 / 832" />
    </GuideFrame>

    <h3>Lighting</h3>
    <p>Name the light&rsquo;s source, direction, and quality: &ldquo;soft window light from the left&rdquo; says more than &ldquo;good lighting.&rdquo; What to describe:</p>
    <ul>
      <li><strong>Source:</strong> natural, artificial, ambient</li>
      <li><strong>Quality:</strong> soft, harsh, diffused, direct</li>
      <li><strong>Direction:</strong> side, back, overhead, fill</li>
      <li><strong>Temperature:</strong> warm, cool, golden, blue</li>
      <li><strong>Interaction:</strong> catches, filters, reflects on surfaces</li>
    </ul>
    <p>The FLUX 3 launch prompts name the source and say what the light does, for example:</p>
    <ul>
      <li>harsh, direct camera flash that casts sharp shadows against the background</li>
      <li>a strong spotlight on the center of the stage, casting long, soft shadows and catching the stiff tulle of the costumes</li>
      <li>dappled sunlight filtering through trees, with bright highlights against earthy brown and deep green shadows</li>
      <li>flat, even, studio-style lighting</li>
    </ul>

    <GuideTabs>
      {LIGHTING.map((group) => (
        <GuideTab key={group.title} title={group.title}>
          {group.prompts.map(([label, prompt]) => (
            <GuidePrompt key={label} description={prompt}>{label}</GuidePrompt>
          ))}
          <GuideColumns cols={2}>
            {group.pairs.map(([file, caption]) => (
              <GuideFrame key={file} caption={caption}>
                <GuideImage className="w-full" src={img(file)} alt={caption} aspectRatio="1392 / 752" />
              </GuideFrame>
            ))}
          </GuideColumns>
        </GuideTab>
      ))}
    </GuideTabs>
    <p className="text-sm">The lighting examples were made with an earlier FLUX model.</p>

    {/* ──────────────── 4. Text ──────────────── */}
    <h2>4. Text and Typography</h2>
    <p>FLUX 3.1 renders anything from one word on a sign to multi-line posters and Japanese script. For every block of text, give three things:</p>
    <ol>
      <li><strong>Quote the exact words</strong> with the capitalization and punctuation you want: <code>&quot;東京&quot;</code>, <code>&quot;Cabin&quot;</code>, <code>&quot;LE FESTIVAL DU SOLEIL&quot;</code>.</li>
      <li><strong>Say where it goes:</strong> &ldquo;runs down the left side of the frame,&rdquo; &ldquo;a line of bright text at the bottom center, directly above a smaller line.&rdquo;</li>
      <li><strong>Describe the type:</strong> weight, case, color, and character, such as &ldquo;large, bold red kanji and katakana arranged vertically, with distressed, spray-paint-like edges&rdquo; or &ldquo;a clean, sans-serif black font.&rdquo;</li>
    </ol>
    <p>For posters, packaging, and signage, give each text block its own box in a layout: quote the words in the box&rsquo;s <code>desc</code>, and cite the box in the caption where the text belongs.</p>

    <h3>How the FLUX 3 Examples Specify Text</h3>
    <p>Each of these launch images came from a caption plus an element table with one box per text block. The tables show where the caption places each block and what its <code>desc</code> says:</p>

    <GuideTabs>
      {LAYOUT_TEXT.map((t) => (
        <GuideTab key={t.title} title={t.title}>
          <GuideFrame caption={t.caption} maxWidth={t.ratio.startsWith('1400') ? undefined : 420}>
            <GuideImage className="w-full" src={img(t.file)} alt={t.alt} aspectRatio={t.ratio} />
          </GuideFrame>
          <MiniTable head={['Box', 'Placement (caption)', 'Words and type (desc)']} rows={t.rows} />
          <p className="text-white/70 text-sm leading-relaxed">{t.note}</p>
        </GuideTab>
      ))}
    </GuideTabs>

    <h3>Short Text in a Plain Prompt</h3>
    <p>A word or a short line doesn&rsquo;t need a layout. Quote it and say where it goes, for example <code>a paper poster on the wall that reads &quot;OPEN LATE&quot;</code>. These FLUX.2 examples use the same pattern:</p>

    <GuideTabs>
      {PLAIN_TEXT.map((t) => (
        <GuideTab key={t.title} title={t.title}>
          <GuidePrompt description={t.prompt} />
          <GuideFrame caption="FLUX.2 example" maxWidth={t.ratio.startsWith('1456') ? 420 : undefined}>
            <GuideImage className="w-full" src={img(t.file)} alt={t.alt} aspectRatio={t.ratio} />
          </GuideFrame>
        </GuideTab>
      ))}
    </GuideTabs>

    <h3>Text Rendering Tips</h3>
    <ul>
      <li><strong>Use quotation marks</strong> around the exact text, with the case and punctuation you want.</li>
      <li><strong>Mark line breaks and direction:</strong> <code>\n</code> inside the quoted text, &ldquo;arranged vertically,&rdquo; &ldquo;arranged in two centered lines.&rdquo;</li>
      <li><strong>Describe the type:</strong> weight, case, color, and texture. A font name works as a comparison: &ldquo;a bold, white sans-serif typeface reminiscent of Helvetica or Inter.&rdquo;</li>
      <li><strong>Describe color and effects:</strong> &ldquo;red neon letters,&rdquo; &ldquo;gold serif lettering,&rdquo; &ldquo;chalk on blackboard.&rdquo;</li>
      <li><strong>Pick the font character:</strong> serif is traditional and formal, sans-serif modern, script elegant, display bold and loud.</li>
      <li><strong>Give each text block its own box</strong> when placement matters (see <em>Layout Prompts</em>).</li>
      <li><strong>Split long text into blocks:</strong> one box per line or row, as in the stamp panels.</li>
      <li><strong>Proofread every quoted string</strong> in the output before you publish, especially small print and long lines.</li>
    </ul>

    <table>
      <thead>
        <tr>
          <th>Style</th>
          <th>Effect</th>
          <th>Example</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><strong>3D text</strong></td><td>Dimensional, impactful</td><td>&ldquo;raised chrome letters with realistic metal reflections&rdquo;</td></tr>
        <tr><td><strong>Neon effects</strong></td><td>Atmospheric, glowing</td><td>&ldquo;glowing neon text with electric blue light&rdquo;</td></tr>
        <tr><td><strong>Vintage signs</strong></td><td>Authentic, weathered</td><td>&ldquo;weathered painted text with chipped paint and rust&rdquo;</td></tr>
        <tr><td><strong>Environmental</strong></td><td>Integrated into the scene</td><td>&ldquo;carved directly into the ancient stone wall&rdquo;</td></tr>
        <tr><td><strong>Object-based</strong></td><td>Printed on props</td><td>&ldquo;printed on a newspaper being read by the character&rdquo;</td></tr>
      </tbody>
    </table>

    {/* ──────────────── 5. Colors ──────────────── */}
    <h2>5. Exact Colors with Hex Codes</h2>
    <p>
      A hex code names an exact color. In one FLUX 3 edit of a flock of black birds, this prompt
      turned one bird pink and left the rest of the flock black:
    </p>
    <GuidePrompt description="change the color of only one bird in the middle to #e01075" />
    <p>
      Tie each hex code to one named object (&ldquo;only one bird in the middle&rdquo;) so the model
      knows where the color goes. You&rsquo;ll find more hex-code edits in the catalog under{' '}
      <em>Color and material changes</em>.
    </p>

    {/* ──────────────── 6. Technical ──────────────── */}
    <h2>6. Aspect Ratio, Resolution, and Negatives</h2>

    <h3>Aspect Ratio</h3>

    <GuideCallout variant="note">
      <strong>Art/official currently generates all images in a 1:1 square format. Any aspect-ratio requests in your prompt will not be considered.</strong>
    </GuideCallout>

    <p>
      FLUX 3.1 takes one of 15 fixed ratios, from 21:9 to 9:21, or <code>auto</code>. Auto follows
      the first reference image; with no reference it produces 1:1, so set the ratio yourself for any
      text-to-image request that isn&rsquo;t square. Choose the frame for the subject and where the
      image will be used:
    </p>

    <table>
      <thead>
        <tr>
          <th>Ratio</th>
          <th>Shape</th>
          <th>Suits</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><code>21:9</code>, <code>2:1</code></td><td>Ultra-wide</td><td>Cinematic landscapes, panoramas, website banners</td></tr>
        <tr><td><code>16:9</code></td><td>Widescreen</td><td>Scenes with horizontal movement, web headers, slides, video thumbnails</td></tr>
        <tr><td><code>3:2</code>, <code>7:5</code>, <code>4:3</code></td><td>Landscape photo</td><td>Street and documentary photography, interiors, groups of people</td></tr>
        <tr><td><code>5:4</code>, <code>1:1</code>, <code>4:5</code></td><td>Near square</td><td>Products, single portraits, social posts, logos and icons</td></tr>
        <tr><td><code>3:4</code>, <code>5:7</code>, <code>2:3</code></td><td>Portrait</td><td>Posters, magazine and book covers, full-length fashion</td></tr>
        <tr><td><code>9:16</code>, <code>1:2</code>, <code>9:21</code></td><td>Tall</td><td>Phone screens, stories, vertical banners, towers and waterfalls</td></tr>
      </tbody>
    </table>

    <p>The ratio and the prompt should agree. If the frame is ultra-wide, say so and give the model something to put across the width:</p>
    <GuidePrompt description="Ultra-wide cinematic shot of a fog-drenched coastal highway at dawn, cliffs on one side, turquoise sea on the other, a single vintage car with headlights on, soft golden rim light" />
    <GuideFrame caption="FLUX 3 result at 21:9, 4K">
      <GuideImage className="w-full" src={img('coastal-road-21x9.jpg')} alt="Vintage car on a foggy coastal road between cliffs and sea" aspectRatio="1600 / 687" />
    </GuideFrame>
    <p>&ldquo;Cliffs on one side, turquoise sea on the other&rdquo; fills the width 21:9 creates. The same prompt in a 9:16 frame would have to squeeze both sides into a narrow column.</p>

    <GuideCallout variant="note">
      For edits, <code>auto</code> keeps the input&rsquo;s frame, which is usually what you want. Set a ratio when the edit should change the frame, such as turning a square product shot into a 16:9 banner, and describe what fills the new space. For layout prompts, use the shape you drew the boxes for: the box grid stretches with the frame.
    </GuideCallout>

    <h3>Resolution</h3>
    <table>
      <thead>
        <tr>
          <th>Value</th>
          <th>Use it for</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><code>768sq</code></td><td>Fast drafts while you work on the prompt</td></tr>
        <tr><td><code>1k</code></td><td>The default. Most web and app images</td></tr>
        <tr><td><code>1.5k</code></td><td>More detail than 1k at a lower price than 2k</td></tr>
        <tr><td><code>2k</code></td><td>Print, hero images, and crops that need detail</td></tr>
        <tr><td><code>4k</code></td><td>The largest output. Generation can take several minutes</td></tr>
        <tr><td><code>match_input</code></td><td>Edits only: the same size as image 1, up to 4MP</td></tr>
      </tbody>
    </table>
    <p>
      For an exact size, send <code>width</code> and <code>height</code> instead: 256 to 6256 pixels
      per side, up to 16.8MP (4MP with reference images), at aspect ratios up to 8:1. Iterate at a low
      resolution, then go to 2k or 4k for detail. A new resolution is a new generation, so the
      composition can differ from the draft.
    </p>

    <h3>Working Without Negative Prompts</h3>
    <p>FLUX 3.1 has no negative prompt field. If a negative instruction gives an unwanted result, describe the intended scene directly: &ldquo;an empty promenade&rdquo; instead of &ldquo;no crowds.&rdquo; When you catch yourself writing a negative:</p>
    <ol>
      <li><strong>Identify</strong> the unwanted element: &ldquo;no crowds.&rdquo;</li>
      <li><strong>Ask</strong> what would fill that space: what would I see there?</li>
      <li><strong>Describe</strong> that instead: &ldquo;an empty promenade&rdquo; or &ldquo;a single figure on the pier.&rdquo;</li>
    </ol>

    <table>
      <thead>
        <tr>
          <th>Instead of&hellip;</th>
          <th>Write&hellip;</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>&ldquo;no people&rdquo;</td><td>&ldquo;empty,&rdquo; &ldquo;deserted,&rdquo; &ldquo;solitary&rdquo;</td></tr>
        <tr><td>&ldquo;no colors&rdquo;</td><td>&ldquo;monochrome,&rdquo; &ldquo;black and white,&rdquo; &ldquo;grayscale&rdquo;</td></tr>
        <tr><td>&ldquo;no text&rdquo;</td><td>&ldquo;clean surfaces,&rdquo; &ldquo;unmarked,&rdquo; &ldquo;blank&rdquo;</td></tr>
        <tr><td>&ldquo;no background clutter&rdquo;</td><td>&ldquo;plain studio backdrop in one color&rdquo;</td></tr>
        <tr><td>&ldquo;no modern elements&rdquo;</td><td>&ldquo;traditional,&rdquo; &ldquo;historical,&rdquo; &ldquo;period-accurate&rdquo;</td></tr>
        <tr><td>&ldquo;not dark&rdquo;</td><td>&ldquo;brightly lit,&rdquo; &ldquo;sun-drenched&rdquo;</td></tr>
        <tr><td>&ldquo;not sad&rdquo;</td><td>&ldquo;joyful,&rdquo; &ldquo;content&rdquo;</td></tr>
        <tr><td>&ldquo;not running&rdquo;</td><td>&ldquo;walking slowly,&rdquo; &ldquo;standing still&rdquo;</td></tr>
        <tr><td>&ldquo;not many&rdquo;</td><td>&ldquo;few,&rdquo; &ldquo;single,&rdquo; &ldquo;minimal&rdquo;</td></tr>
      </tbody>
    </table>

    <GuideAccordionGroup>
      <GuideAccordion title="Practical examples: context and setting">
        <MiniTable head={['Instead of', 'Write']} rows={[
          ['"a street with no cars"', '"a quiet pedestrian walkway with cobblestones"'],
          ['"a landscape without buildings"', '"untouched wilderness with open natural terrain"'],
          ['"a room with no furniture"', '"a spacious empty room with polished wooden floors"'],
        ]} />
      </GuideAccordion>
      <GuideAccordion title="Practical examples: character and portrait">
        <MiniTable head={['Instead of', 'Write']} rows={[
          ['"a person without a hat"', '"a person with loose hair falling to the shoulders"'],
          ['"a portrait with no glasses"', '"a portrait showing clear, unobstructed eyes"'],
        ]} />
      </GuideAccordion>
      <GuideAccordion title="Practical examples: mood and atmosphere">
        <MiniTable head={['Instead of', 'Write']} rows={[
          ['"not dark or scary"', '"a warm, welcoming atmosphere with soft golden lighting"'],
          ['"not too realistic"', '"stylized illustration with simplified forms and bold color blocks"'],
        ]} />
      </GuideAccordion>
      <GuideAccordion title="Practical examples: composition">
        <MiniTable head={['Instead of', 'Write']} rows={[
          ['"portrait with no background distractions"', '"portrait with a smooth gradient background from deep blue to black"'],
        ]} />
      </GuideAccordion>
    </GuideAccordionGroup>

    <h3>When Positive Alternatives Don&rsquo;t Work</h3>
    <p>If an unwanted element keeps appearing:</p>
    <ol>
      <li><strong>Be more specific</strong> about what you do want in that space.</li>
      <li><strong>Describe it early:</strong> put the replacement near the start of the sentence that sets the scene, not in a trailing clause.</li>
      <li><strong>Add detail</strong> to the alternative so it takes up the space: material, color, what it&rsquo;s doing.</li>
      <li><strong>Give it context</strong> so it belongs in the scene: &ldquo;a deserted beach at dawn, before the first swimmers arrive.&rdquo;</li>
    </ol>
    <GuideCallout variant="tip">
      In an edit, removing something is an instruction, not a negation. &ldquo;Remove the cat from the sofa&rdquo; works as an edit prompt.
    </GuideCallout>

    {/* ──────────────── 7. Layout ──────────────── */}
    <h2>7. Layout Prompts</h2>
    <p>
      A layout prompt combines a caption with a JSON array of elements. The caption describes the
      scene and refers to each element by <code>&lt;id&gt;</code>; each element gives its position in{' '}
      <code>bbox</code> and its appearance in <code>desc</code>. The layout goes at the end of the
      prompt.
    </p>

    <h3>Write the Caption</h3>
    <p>Start with the medium, setting, and light. Introduce the subjects and how they relate, placing each <code>&lt;id&gt;</code> next to the element it names:</p>
    <GuideCodeBlock language="text" label="Caption">{`An outdoor photograph under overcast winter light. A woman <person_1> sits in the left foreground, facing right, holding a small Pomeranian <animal_1> in her lap. Spectators <crowd_1> are softly blurred behind her.`}</GuideCodeBlock>
    <p>Describe positions in words as well as coordinates: &ldquo;in the left foreground&rdquo; and &ldquo;in her lap&rdquo; help explain the arrangement the boxes represent.</p>

    <h3>Describe Each Element</h3>
    <p>Use <code>desc</code> for appearance: material, color, pose, expression, and visible details. Keep ids short and unique, such as <code>person_1</code> and <code>person_2</code>. Give each text block its own row, quoting the words and naming case, color, type style, and alignment, with <code>\n</code> for line breaks:</p>
    <GuideCodeBlock language="json" label="Elements (two of the rows)">{`[
  {
    "id": "animal_1",
    "bbox": [500, 320, 750, 520],
    "desc": "A small Pomeranian with reddish-brown fur, dark eyes, and a black nose, looking toward the camera."
  },
  {
    "id": "title_1",
    "bbox": [40, 200, 100, 800],
    "desc": "Centered text reading \\"LE FESTIVAL DU SOLEIL\\" in a thin serif typeface, light cream."
  }
]`}</GuideCodeBlock>

    <h3>Size the Boxes</h3>
    <ul>
      <li><strong>Boxes</strong> are <code>[top, left, bottom, right]</code> on a 0&ndash;1000 grid. Choose the aspect ratio before you place them, and match each box to the extent of its element.</li>
      <li><strong>Overlap boxes when objects overlap:</strong> put a dog&rsquo;s box inside its owner&rsquo;s when it sits in their lap. Use one box for a distant crowd unless individual positions matter.</li>
      <li><strong>Backgrounds</strong> can cover the full frame, <code>[0, 0, 1000, 1000]</code>, or only where they appear, such as the sky above a crowd.</li>
    </ul>
    <GuideCallout variant="note">
      Grid units are relative to each axis. On a 2:3 image, a square needs a box 150 units wide for every 100 units tall.
    </GuideCallout>

    <h3>Learn from the Launch Layouts</h3>
    <ul>
      <li><strong>Le Festival du Soleil:</strong> the title has its own box in the sky above the dome, and the crowd and swimmers each use one collection box.</li>
      <li><strong>Two tall panels:</strong> the panel boxes contain smaller boxes for the figures, landscape, and text, and the caption says how they fit together.</li>
      <li><strong>Winter spectators:</strong> each dog&rsquo;s box overlaps its owner&rsquo;s, the background descriptions ask for blur, and the foreground ones add detail.</li>
      <li><strong>From a short prompt:</strong> &ldquo;two diners&rdquo; becomes one box per diner plus the table, dishes, candle, and garden; a magazine cover gains a subtitle, price, and barcode; one sentence about a 4&times;4 poster grid becomes 32 boxes.</li>
    </ul>

    <h3>Adjust the Result</h3>
    <p>
      If an element lands in the wrong place, check that its caption tag matches its <code>id</code>,
      that its coordinates put y before x, and that its size suits the frame. Describe the intended
      position in the caption too. Boxes guide composition rather than clip content.
    </p>

    {/* ──────────────── 8. Editing ──────────────── */}
    <h2>8. Image Editing</h2>
    <p>
      To edit, send one or more images and write the change as an instruction. There is no edit mode,
      mask, or strength setting: the prompt says what to do, whether that is changing a detail,
      restyling, or combining images.
    </p>

    <table>
      <thead>
        <tr>
          <th>Field</th>
          <th>What to send</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><code>images</code></td><td>1 to 10 reference images. The first entry is &ldquo;image 1.&rdquo;</td></tr>
        <tr><td><code>prompt</code></td><td>The change, written as an instruction. With several images, refer to each by position.</td></tr>
        <tr><td><code>aspect_ratio</code></td><td>Leave it at <code>auto</code> (the default) and the output keeps image 1&rsquo;s aspect ratio.</td></tr>
        <tr><td><code>resolution</code></td><td><code>1k</code> by default. <code>match_input</code> matches image 1&rsquo;s size, up to 4MP.</td></tr>
      </tbody>
    </table>

    <h3>Write the Instruction</h3>
    <ol>
      <li><strong>Name the target precisely enough that only one thing matches.</strong> Pick it out by position, size, color, or what it&rsquo;s next to.</li>
      <li><strong>Say what changes, and into what.</strong> &ldquo;Replace the flower with a slice of lemon.&rdquo; &ldquo;Change the jacket from red to blue.&rdquo; Name the element as it is now and as it should be.</li>
      <li><strong>Name any details that matter.</strong> When a specific detail must stay, say so: &ldquo;keep her pose,&rdquo; &ldquo;keep the lace embroidery white.&rdquo;</li>
    </ol>

    <h3>Recolor Two Elements, Keep the Rest</h3>
    <GuidePrompt description="Change the large tiger and the small glowing butterfly to be pink. Keep the massive fallen log, the falling snow, and the dark background trees exactly unchanged." />
    <Pair before={img('tiger-recolor-before.jpg')} after={img('tiger-recolor-after.jpg')} ratio="1360 / 768" afterCaption="After (FLUX 3)" alt="Tiger and butterfly recolored pink" />
    <p>The prompt names both targets by what they are, states the change once, and lists the three things that must not change. The tiger&rsquo;s stripes, the snow on its fur, and the butterfly&rsquo;s glow carry over; only the color changes. (The launch version also used box rows; a plain written edit keeps the same sentence structure without them.)</p>

    <h3>Specify Colors, Text, and Positions</h3>
    <p>Words like &ldquo;pink&rdquo; or &ldquo;near the top&rdquo; leave room for interpretation. When the exact value matters, write the value:</p>
    <table>
      <thead>
        <tr>
          <th>To get</th>
          <th>Write</th>
          <th>Example</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>A target color</td><td>A hex code</td><td>&ldquo;change the color of only one bird in the middle to #e01075&rdquo;</td></tr>
        <tr><td>Exact words</td><td>The text in quotes, plus where it goes</td><td>&ldquo;Change the text on the neon sign to &lsquo;zum Schlappen&rsquo;&rdquo;</td></tr>
        <tr><td>A specific place</td><td>A region of the frame</td><td>&ldquo;On the lower left path, replace the tiny wolf with a cyberpunk dog&rdquo;</td></tr>
        <tr><td>A preserved detail</td><td>The detail by name</td><td>&ldquo;keeping all lace embroidery details white and fully visible&rdquo;</td></tr>
      </tbody>
    </table>

    <h3>Make Several Changes in One Prompt</h3>
    <p>For a multi-part edit, write an edit record:</p>
    <ol>
      <li><strong>Name the image and the operation:</strong> &ldquo;Modify the image by making three replacements.&rdquo;</li>
      <li><strong>Give each change where, what, and into what:</strong> &ldquo;On the lower left path, replace the tiny anthropomorphic wolf with a cyberpunk dog.&rdquo;</li>
      <li><strong>List what stays,</strong> naming every major element rather than just &ldquo;the rest of the image.&rdquo;</li>
    </ol>
    <GuidePrompt description="Modify the image by making three replacements. On the lower left path, replace the tiny anthropomorphic wolf with a cyberpunk dog. On the lower right, replace the fallen frosted bamboo log with a fallen bamboo leaf made of gold. In the middle of the misty forest, replace the small dark bird perched on a branch with a robot bird. Keep the rest of the scene exactly unchanged, preserving the dense upper bamboo leaves, the vertical bamboo trunks receding into the fog, the frosted ground and lower stalks, the dramatic slanting sunbeams, the thick foreground bamboo trunk on the right, the frozen stream, the stone lantern, and the floating frost flakes." />
    <Pair before={img('bamboo-replacements-before.jpg')} after={img('bamboo-replacements-after.jpg')} ratio="1360 / 768" afterCaption="After (FLUX 3)" alt="Misty bamboo forest with three objects replaced" />

    <h3>When to Switch to Box Rows</h3>
    <p>A written instruction is enough when only one thing matches your description. Add box rows to the prompt when:</p>
    <ul>
      <li>Several similar things match and you want to change one, such as one car in a row of parked cars.</li>
      <li>The change needs an exact position or size.</li>
      <li>You want to move or resize an element and otherwise keep it the same.</li>
      <li>You want to remove one specific object and let FLUX fill the space.</li>
      <li>You want to pin specific elements in place while you change others.</li>
    </ul>

    <h3>Edit Types</h3>
    <p>Open any example to see the before and after, plus the instruction behind it. Most were made with FLUX.2 and are labeled that way. The same instructions work with FLUX 3.1.</p>

    {EDIT_TYPES.map((type) => (
      <React.Fragment key={type.title}>
        <h4>{type.title}</h4>
        <p>{type.intro}</p>
        <GuideAccordionGroup>
          {type.examples.map((example) => (
            <GuideAccordion key={example.name} title={`${example.title} (${example.model})`}>
              <EditExample example={example} />
            </GuideAccordion>
          ))}
        </GuideAccordionGroup>
      </React.Fragment>
    ))}

    <h3>Checklist: Vague to Specific</h3>
    <table>
      <thead>
        <tr>
          <th>Instead of</th>
          <th>Write</th>
          <th>What it adds</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>&ldquo;Make it better&rdquo;</td><td>&ldquo;Warm the light to late-afternoon sun and soften the shadows on her face. Keep the background unchanged.&rdquo;</td><td>A concrete change and what stays</td></tr>
        <tr><td>&ldquo;Change the shirt&rdquo;</td><td>&ldquo;Change the man&rsquo;s grey T-shirt to #c0392b, keeping the print on the front.&rdquo;</td><td>The target, the exact new value, a preserved detail</td></tr>
        <tr><td>&ldquo;Remove the car&rdquo; (two in frame)</td><td>&ldquo;Remove the white car parked on the right. Keep the red car and the street unchanged.&rdquo;</td><td>Only one thing matches</td></tr>
        <tr><td>&ldquo;Add some text&rdquo;</td><td>&ldquo;Add the words &lsquo;Open late&rsquo; in white sans-serif letters on the shop window.&rdquo;</td><td>The exact words, placement, and style</td></tr>
        <tr><td>&ldquo;Fix the image&rdquo;</td><td>&ldquo;Open the owl&rsquo;s eyes, making them look natural.&rdquo;</td><td>The defect named</td></tr>
      </tbody>
    </table>

    {/* ──────────────── 9. Multi-reference ──────────────── */}
    <h2>9. Multi-Reference Editing</h2>
    <p>
      Multi-reference editing combines several input images into one output: restyle a photo after an
      artwork, put a product into a scene, dress a person in garments from other photos, or keep a
      character consistent across variations. Say what each image is for and how the pieces fit
      together.
    </p>

    <GuidePrompt description="Replace the cartridge in image 1 with the miniature van from image 2, lit to match image 1." />
    <GuideFrame caption="FLUX 3 result: the van takes the scene's lighting, and the output keeps image 1's landscape shape">
      <GuideImage className="w-full" src={img('van-on-turntable.jpg')} alt="Miniature van sitting on a turntable where the cartridge was" aspectRatio="1600 / 1060" />
    </GuideFrame>
    <p>Image 1 is the scene and image 2 supplies the object, and the prompt names both roles. It also says how the new object fits: the van takes image 1&rsquo;s lighting.</p>

    <h3>How FLUX Reads Multiple References</h3>
    <ul>
      <li><strong>Send up to 10 images,</strong> each at least 256&times;256 pixels and at most 16 megapixels.</li>
      <li><strong>Refer to each image by position</strong> (&ldquo;image 1&rdquo; is the first) and use the same words every time you mention it.</li>
      <li><strong>Say what each image supplies.</strong> One reference can supply more than one thing, such as both the material and the background, so name those roles explicitly.</li>
      <li><strong>Say how the pieces relate,</strong> not just what they are: &ldquo;the woman in image 2 sits on the swing in image 1, with the cat from image 3 on her lap.&rdquo;</li>
      <li><strong>Put the base image first.</strong> With <code>aspect_ratio</code> on <code>auto</code>, the output takes its shape from image 1 (and its size, with <code>match_input</code>). Otherwise set the ratio yourself.</li>
    </ul>

    <table>
      <thead>
        <tr>
          <th>Role</th>
          <th>What it supplies</th>
          <th>Example phrasing</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><strong>Subject</strong></td><td>A person, animal, or character to keep recognizable</td><td>&ldquo;the woman in image 2&rdquo;</td></tr>
        <tr><td><strong>Product</strong></td><td>An object whose shape, color, and label you want to keep</td><td>&ldquo;the bottle from image 3, label facing the camera&rdquo;</td></tr>
        <tr><td><strong>Setting</strong></td><td>The scene, room, or background everything goes into</td><td>&ldquo;the kitchen in image 1&rdquo;</td></tr>
        <tr><td><strong>Style</strong></td><td>Palette, medium, texture, or lighting to apply</td><td>&ldquo;in the style of image 4&rdquo;</td></tr>
      </tbody>
    </table>

    <h3>Specify an Object&rsquo;s Position</h3>
    <p>
      &ldquo;Put the lamp from image 2 on the sideboard&rdquo; lets FLUX choose the spot. To pin it, add
      box rows at the end of the prompt: a row taken from image 2 marks the object there and where it
      belongs in the output, and anchor rows on image 1 keep chosen elements in place. Placement is a
      strong hint, not a hard constraint.
    </p>
    <GuideCodeBlock language="text" label="Prompt">{`Modify <ref_image_0> by placing the ceramic table lamp <lamp_1> on the left end of the oak sideboard <sideboard_1>. Keep the rest of the room exactly unchanged, preserving the framed print <print_1> above the sideboard.`}</GuideCodeBlock>
    <GuideCodeBlock language="json" label="Box rows (illustrative coordinates)">{`[
  { "id": "lamp_1", "from": "ref_image_1", "src_bbox": [80, 250, 950, 750], "tgt_bbox": [300, 120, 560, 280], "desc": "a ceramic table lamp with a linen shade" },
  { "id": "sideboard_1", "from": "ref_image_0", "src_bbox": [540, 60, 880, 940], "tgt_bbox": [540, 60, 880, 940], "desc": "an oak sideboard" },
  { "id": "print_1", "from": "ref_image_0", "src_bbox": [120, 330, 420, 670], "tgt_bbox": [120, 330, 420, 670], "desc": "a framed botanical print" }
]`}</GuideCodeBlock>

    <h3>Checklist: Vague to Specific</h3>
    <table>
      <thead>
        <tr>
          <th>Instead of</th>
          <th>Write</th>
          <th>What it adds</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>&ldquo;Combine these images&rdquo;</td><td>&ldquo;Place the couple from image 2 at the table in image 4, with the view from image 1 through the window.&rdquo;</td><td>A role and a position for each image</td></tr>
        <tr><td>&ldquo;Use the style of the other one&rdquo;</td><td>&ldquo;Turn image 1 into the style of image 2, keeping the temple&rsquo;s shape and layout.&rdquo;</td><td>Which image is which, and what to keep</td></tr>
        <tr><td>&ldquo;Add the product&rdquo;</td><td>&ldquo;Put the bottle from image 3 on the counter in image 1, label facing the camera, lit by the window on the left.&rdquo;</td><td>The product&rsquo;s placement, orientation, and light</td></tr>
        <tr><td>&ldquo;Make them wear it&rdquo;</td><td>&ldquo;The person from image 1 wears the jacket from image 2 and stands in the kitchen from image 3.&rdquo;</td><td>How the pieces relate</td></tr>
      </tbody>
    </table>

    {/* ──────────────── 10. Quick Reference ──────────────── */}
    <h2>10. Prompt Reference</h2>
    <GuideAccordionGroup>
      <GuideAccordion title="Camera and lens cheat sheet">
        <MiniTable head={['Term', 'Effect']} rows={[
          ['f/1.4 – f/2.8', 'Blurry background (shallow depth of field)'],
          ['f/8 – f/16', 'Everything sharp (deep depth of field)'],
          ['24mm', 'Wide angle: shows more of the scene'],
          ['35mm', 'Natural, documentary-style perspective'],
          ['50mm', 'Eye-level, neutral perspective'],
          ['85mm', 'Portrait-ideal, slight background compression'],
          ['135mm+', 'Telephoto: strong background compression'],
          ['ISO 100', 'Clean image, low noise'],
          ['ISO 1600–3200', 'Brighter but grainy: useful for film-style looks'],
          ['Macro lens', 'Extreme close-up detail'],
          ['Anamorphic lens', 'Widescreen cinematic look with oval bokeh'],
        ]} />
      </GuideAccordion>
      <GuideAccordion title="Lighting keywords">
        <MiniTable head={['Term', 'Effect']} rows={[
          ['Golden hour', 'Warm, soft, flattering: just after sunrise or before sunset'],
          ['Blue hour', 'Cool, moody: just before sunrise or after sunset'],
          ['Overcast', 'Flat, even, shadow-free: suits product shots'],
          ['Rembrandt lighting', 'Dramatic triangle of light on the face'],
          ['Split lighting', 'High contrast, half the face lit'],
          ['Chiaroscuro', 'Strong light and shadow drama'],
          ['Backlit / rim light', 'Subject glowing at the edges'],
          ['Soft box / key light', 'Studio, controlled, even'],
          ['Practical lighting', 'Light sources visible in the scene (lamps, neon, fire)'],
          ['Diffused light', 'Soft, wrap-around, minimal shadows'],
          ['Harsh direct light', 'Strong shadows, high contrast'],
        ]} />
        <p className="mt-3">Example phrases:</p>
        <List items={['soft, diffused natural light filtering through sheer curtains', 'dramatic side lighting creating deep shadows and highlights', 'golden hour backlighting with lens flare', 'overcast light creating even, shadow-free illumination']} />
      </GuideAccordion>
      <GuideAccordion title="Style keywords">
        <MiniTable head={['Category', 'Keywords']} rows={[
          ['Photographic', 'shot on Kodak Portra 400, 35mm film, IMAX camera, Sony A7IV, Hasselblad X2D, Canon 5D'],
          ['Cinematic', 'cinematic, anamorphic lens flare, teal and orange color grading, film noir, Roger Deakins cinematography'],
          ['Artistic', 'oil painting, watercolor, pencil sketch, impasto texture, Art Nouveau, Bauhaus'],
          ['Digital art', 'concept art, matte painting, octane render, unreal engine, stylized 3D'],
          ['Illustration', 'flat design, vector illustration, comic art, anime style, graphic novel, whimsical'],
          ['Vintage', '80s vintage photo, 2000s digicam, VHS aesthetic, polaroid, sepia tone'],
        ]} />
      </GuideAccordion>
      <GuideAccordion title="Composition techniques">
        <MiniTable head={['Technique', 'When to use', 'Example phrase']} rows={[
          ['Rule of thirds', 'Natural, balanced framing', 'composed using rule of thirds'],
          ['Leading lines', 'Guide the eye through the image', 'diagonal lines leading to main entrance'],
          ['Foreground/background layers', 'Add depth and dimension', 'strong foreground boulder, background mountains'],
          ["Low angle (worm's eye)", 'Make subjects look large and dominant', "low angle worm's eye view, dramatic diagonal lines"],
          ["High angle (bird's eye)", 'Show patterns and spatial relationships', "bird's eye view, geometric patterns of city blocks"],
          ['Dutch angle', 'Tension and psychological unease', 'dutch angle, psychological tension'],
          ['Symmetrical', 'Formal, balanced, architectural', 'perfectly symmetrical composition'],
          ['Negative space', 'Minimal, focused, product', 'minimalist composition with generous negative space'],
        ]} />
      </GuideAccordion>
      <GuideAccordion title="FLUX 3 quick reference">
        <List items={[
          'Start with a short description. FLUX expands it before generating, so add detail only for what you want to control: positions, appearance, light, or text.',
          'Refer to references by position: "image 1" is the first. Send up to 10.',
          'For layout control, follow the caption with an element table of {"id", "bbox", "desc"} rows, boxes as [top, left, bottom, right] on a 0–1000 grid, each id cited in the caption as <id>. Set the aspect ratio to the shape you drew the boxes for.',
          'Write edits as a record: "Modify <ref_image_0> by replacing … with … Keep the rest of the image exactly unchanged, preserving …"',
          'Use a hex code for a target color: "change the color of only one bird in the middle to #e01075"',
          'Quote the exact words for text in the image and describe the type: weight, case, color, alignment.',
          'There are no negative_prompt, seed, prompt_upsampling, or guidance fields.',
        ]} />
      </GuideAccordion>
    </GuideAccordionGroup>

    <p className="text-sm">
      Example images from Black Forest Labs&rsquo;{' '}
      <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer">FLUX prompting guide</a>.
    </p>
  </article>
);

export default FluxGuide;
