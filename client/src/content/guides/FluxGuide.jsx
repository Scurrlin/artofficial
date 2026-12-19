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
    prompt: 'Close-up wildlife photo of a drenched tiger cub sheltering under a wide banana leaf in a rainy jungle. Raindrops bead along the leaf edge, wet fur clumps around the eyes and muzzle, soft canopy light falls on the face, and the deeper foliage drops out of focus.',
  },
  {
    title: '2000s digicam',
    file: '2000s-digicam.webp',
    ratio: '1600 / 898',
    alt: 'Sloth at a busy street table in Bangkok at night, lit by direct flash',
    prompt: 'A sloth out for drinks on a lively Bangkok street at night, partygoers fading into the background, shot like a 2000s point-and-shoot digicam.',
  },
  {
    title: '80s vintage',
    file: '80s-vintage.webp',
    ratio: '1600 / 898',
    alt: 'Baby penguins bouncing in a trampoline park in faded 1980s colors',
    prompt: 'Baby penguins having the best day ever at a trampoline park, as an 80s vintage photo.',
  },
  {
    title: 'Analog photography',
    file: 'analog-photography.webp',
    ratio: '1600 / 898',
    alt: 'Faded, creased print of a family of five outside a wooden farmhouse',
    prompt: 'A faded, creased early-2000s family photo: five people standing stiffly in front of a modest wooden farmhouse.',
  },
];

const LIGHTING = [
  {
    title: 'Portrait',
    pairs: [
      ['rembrandt-lighting.jpg', 'Rembrandt: a 45° key light leaves a triangle of light on the shadowed cheek'],
      ['split-lighting.png', 'Split: a hard 90° side light lights exactly half the face'],
    ],
  },
  {
    title: 'Environmental',
    pairs: [
      ['window-light.jpg', 'Window light: soft and even'],
      ['golden-hour.jpg', 'Golden hour: warm and low'],
      ['blue-hour.jpg', 'Blue hour: cool and moody'],
      ['overhead-artificial-light.jpg', 'Overhead artificial: harsh and dramatic'],
    ],
  },
  {
    title: 'Cinematic',
    pairs: [
      ['chiaroscuro.jpg', 'Chiaroscuro: one desk lamp, deep contrast, film-noir drama'],
      ['practical-lighting.jpg', 'Practical: visible neon signs and LED strips light the scene'],
    ],
  },
];

const LAYOUT_TEXT = [
  {
    title: 'Tokyo poster',
    file: 'tokyo-poster.jpg',
    ratio: '927 / 1400',
    alt: 'Flat anime-style poster with large red vertical Japanese text, a red seal, and a small caption',
    note: 'Five text blocks, each with its own box: two vertical red brush-style headlines, a hanko-style seal, a yellow sans-serif line, and small white print. A "\\n" inside a quote forces a line break, and "arranged vertically" sets the reading direction.',
  },
  {
    title: 'Title over a photo',
    file: 'title-over-a-photo.jpg',
    ratio: '1050 / 1400',
    alt: 'Twilight photo of a glowing dome by the sea with a thin cream serif title in the sky',
    note: 'One thin box across the empty sky holds the title in a light cream serif, so the words sit above the scene instead of over the subject.',
  },
  {
    title: 'Bilingual panels',
    file: 'bilingual-stamp-panels.jpg',
    ratio: '1050 / 1400',
    alt: 'Two ukiyo-e stamp panels with white English and Japanese text at the top, middle, and bottom',
    note: 'Five lines of English and Japanese, one box each, all sharing the same type description. The caption says which panel and which band each line belongs in. Use this pattern for any long run of text.',
  },
  {
    title: 'Signage',
    file: 'cabin-sauna.jpg',
    ratio: '1400 / 927',
    alt: 'Forest photo with chartreuse signs reading Cabin and Sauna with arrows',
    note: 'Each sign box describes the arrow and its direction together with the word, because graphics that belong to text should live in the same box.',
  },
];

const PLAIN_TEXT = [
  {
    title: 'Neon sign',
    file: 'neon-sign.png',
    ratio: '1600 / 895',
    alt: 'Sushi restaurant entrance with OPEN in red neon above the door',
    prompt: 'The entrance of a sushi restaurant, with the word "OPEN" in red neon letters above the door.',
  },
  {
    title: 'Retro poster',
    file: 'retro-poster.png',
    ratio: '1456 / 1920',
    alt: 'Groovy 70s poster with bold red and pink lettering on cream',
    prompt: 'A groovy 70s-style poster reading "If you love me let me sleep" in chunky deep-red and warm-pink type on a cream background, with an orange doodle around the words and a playful drop shadow.',
  },
];

// Every example in the catalog is an edit of a single input image.
const EDIT_TYPES = [
  {
    title: 'Background replacement',
    intro: 'Keep the subject and change what surrounds it. Describe the new setting and its light so the subject sits in it naturally.',
    examples: [
      { title: 'Can on a black surface', model: 'FLUX.2', name: 'can-on-a-black-surface', before: 'jpg', after: 'png', ratio: '1440 / 944', prompt: 'Set this can on a glossy, minimal black surface against a black backdrop.' },
      { title: 'Bottle in strawberries', model: 'FLUX 3', name: 'bottle-in-strawberries', before: 'jpg', after: 'webp', ratio: '1 / 1', prompt: 'High-end studio product shot of this bottle standing in a heap of fresh, wet strawberries on a white background.' },
      { title: 'Scene replacement', model: 'FLUX.2', name: 'scene-replacement', before: 'png', after: 'png', ratio: '752 / 1360', prompt: 'Swap the background for a warm, cozy home interior.' },
    ],
  },
  {
    title: 'Style transfer',
    intro: 'Change the medium, from photo to painting or illustration to photograph. Say what must keep its shape, such as "keep the proportions and layout exactly as drawn."',
    examples: [
      { title: 'Photo to oil painting', model: 'FLUX.2', name: 'photo-to-oil-painting', before: 'png', after: 'png', ratio: '656 / 736', prompt: 'Repaint this photo as an oil painting with thick, textured brushstrokes.' },
      { title: 'Illustration to photograph', model: 'FLUX.2', name: 'illustration-to-photorealism', before: 'jpg', after: 'png', ratio: '992 / 624', prompt: 'Turn the architectural illustration in image 1 into a real house: natural light, real wood, stone, and glass, believable landscaping and shadows. Keep the proportions and layout exactly as drawn.' },
      { title: 'Reskin to a mountain vista', model: 'FLUX.2', name: 'reskin-to-mountain-vista', before: 'jpg', after: 'jpg', ratio: '624 / 1104', prompt: 'Re-skin this artwork as a realistic mountain vista.' },
    ],
  },
  {
    title: 'Object manipulation',
    intro: 'Add, remove, or swap objects. Name exactly what changes and what stays. When several similar objects match, point at the right one by position.',
    examples: [
      { title: 'Remove an object', model: 'FLUX.2', name: 'remove-object', before: 'jpg', after: 'png', ratio: '1440 / 960', prompt: 'Take away all of the sprinkles and leave everything else as it is.' },
      { title: 'Replace an object', model: 'FLUX.2', name: 'replace-object', before: 'png', after: 'png', ratio: '496 / 736', prompt: 'Swap the flower in image 1 for a slice of lemon.' },
      { title: 'Add an object', model: 'FLUX.2', name: 'add-object', before: 'png', after: 'png', ratio: '496 / 736', prompt: 'Add a few small goblins scaling the right-hand wall of the gorge.' },
      { title: 'Replace the subject', model: 'FLUX.2', name: 'replace-subject', before: 'png', after: 'png', ratio: '1440 / 960', prompt: 'Put a polar bear, without headphones, where the DJ is standing.' },
      { title: 'Selective replacement', model: 'FLUX.2', name: 'selective-replacement', before: 'png', after: 'png', ratio: '1 / 1', prompt: 'In the jar on the far right only, swap the cherries for multicolored sprinkles. Leave everything else unchanged.' },
      { title: 'Remove vegetation', model: 'FLUX.2', name: 'remove-vegetation', before: 'jpg', after: 'png', ratio: '1072 / 1920', prompt: 'Strip the moss and plants from the statues so only bare stone remains, showing fine cracks and natural weathering.' },
      { title: 'Bike to horse', model: 'FLUX.2', name: 'object-swap-bike-to-horse', before: 'jpg', after: 'jpg', ratio: '752 / 944', prompt: 'Swap the motorcycle for a black horse rearing up.' },
      { title: 'Feathers to petals', model: 'FLUX.2', name: 'element-replacement-feathers-t', before: 'jpg', after: 'jpg', ratio: '688 / 1024', prompt: 'Turn every feather into a rose petal.' },
    ],
  },
  {
    title: 'Color and material',
    intro: 'Recolor specific parts or change what something is made of. Use a hex code for an exact color, tie it to one named part, and check the result.',
    examples: [
      { title: 'Recolor with hex codes', model: 'FLUX 3', name: 'recolor-with-hex-codes', before: 'png', after: 'webp', ratio: '1060 / 1600', prompt: "Recolor only the cow's fur: white patches become muted teal #8bc4bb and black patches become red-orange #de4528. Keep the patch shapes, fur texture, shadows, and pose. Leave the pink muzzle, eyes, collar, ear tag, hooves, and the whole pasture exactly as they are." },
      { title: 'Silver butterfly', model: 'FLUX.2', name: 'material-transformation-silver', before: 'png', after: 'png', ratio: '960 / 1440', prompt: 'Make the butterfly out of polished silver.' },
      { title: 'Ice butterfly', model: 'FLUX 3', name: 'material-transformation-ice', before: 'png', after: 'webp', ratio: '1060 / 1600', prompt: "Change only the butterfly's material to clear ice, with faint internal fractures and small melt-water droplets, and the blue sky showing through the wings. Keep its shape, antennae, legs, position, and the cloudy background." },
    ],
  },
  {
    title: 'Lighting, weather, and season',
    intro: 'A short, plain instruction is usually enough to change the time of day, season, or weather.',
    examples: [
      { title: 'Night in a mountain village', model: 'FLUX.2', name: 'time-of-day-night-mountain-vil', before: 'png', after: 'jpg', ratio: '1549 / 1033', prompt: 'Make it night.' },
      { title: 'Summer to winter', model: 'FLUX.2', name: 'season-change-winter', before: 'png', after: 'png', ratio: '1440 / 816', prompt: 'Make this winter.' },
      { title: 'Night on a salt flat', model: 'FLUX.2', name: 'time-of-day-night-car-on-a-sal', before: 'png', after: 'png', ratio: '1440 / 1008', prompt: 'Make it night.' },
      { title: 'Warm autumn light', model: 'FLUX.2', name: 'lighting-and-color-mood', before: 'png', after: 'png', ratio: '592 / 736', prompt: 'Relight the scene with warm sunlight and autumn colors throughout.' },
    ],
  },
  {
    title: 'Text editing',
    intro: 'Add or change words in an image. Quote the exact text and say where it goes and how it should look.',
    examples: [
      { title: 'Handwriting on a photo', model: 'FLUX.2', name: 'handwritten-text-on-a-photo', before: 'png', after: 'png', ratio: '624 / 736', prompt: 'Across the top polaroid, write "2020 <3" diagonally in pink handwritten marker.' },
      { title: 'Simple text swap', model: 'FLUX.2', name: 'simple-text-replacement', before: 'jpg', after: 'png', ratio: '944 / 1440', prompt: 'Change the text to "Flux.2".' },
      { title: 'Neon sign wording', model: 'FLUX 3', name: 'neon-sign-text', before: 'png', after: 'webp', ratio: '1600 / 1060', prompt: 'Change only the words on the neon sign to "zum Schlappen", with a lowercase "zum" and a capital S, drawn as continuous neon tubing. Keep the sign\'s position, mounting, glow color, perspective, and the night street around it.' },
      { title: 'New sign plus a scene change', model: 'FLUX.2', name: 'sign-replacement-scene-edit', before: 'png', after: 'png', ratio: '752 / 1440', prompt: 'Swap the shop sign for a red-orange neon sign reading "Night Bloom", and add a green traffic light on the left of the frame.' },
      { title: 'Ad from a photo', model: 'FLUX.2', name: 'ad-creation-with-text-overlay', before: 'png', after: 'png', ratio: '496 / 736', prompt: 'Turn this photo into an ad: put "Black Friday hasta -50%" on the right without covering the clothes, and add a button that says "Take me there".' },
    ],
  },
  {
    title: 'Try-on and clothing',
    intro: 'Change outfits, add accessories, or recolor garments for fashion and e-commerce.',
    examples: [
      { title: 'Outfit change', model: 'FLUX 3', name: 'outfit-change', before: 'jpg', after: 'webp', ratio: '1060 / 1600', prompt: 'Dress the woman in a bold fuchsia dress and set her against a green studio gradient.' },
      { title: 'Accessories in hex colors', model: 'FLUX.2', name: 'add-accessories-with-hex-color', before: 'png', after: 'png', ratio: '496 / 736', prompt: 'Give her a short fluffy jacket in #778899 and a matching fluffy hat in #98AFC7. Keep her pose.' },
      { title: 'Recolor a lace dress', model: 'FLUX.2', name: 'dress-recoloring-with-detail-p', before: 'jpg', after: 'png', ratio: '960 / 1440', prompt: "Recolor the lace wedding dress sky blue (#87CEEB) but keep all the lace embroidery white and visible, along with the fabric's texture, sheerness, highlights, and folds." },
    ],
  },
  {
    title: 'Pose and expression',
    intro: 'Adjust where a subject looks, how they stand, or fix a detail like closed eyes.',
    examples: [
      { title: 'Open the eyes', model: 'FLUX 3', name: 'eye-detail-correction', before: 'jpg', after: 'webp', ratio: '1 / 1', prompt: "Open the owl's eyes naturally, with its own iris color, round dark pupils, and small reflections that match the light. Keep its head position, feathers, pose, and the rest of the scene." },
      { title: 'Change the gaze', model: 'FLUX.2', name: 'gaze-direction', before: 'png', after: 'png', ratio: '1120 / 736', prompt: 'Have the woman look straight at the camera.' },
      { title: 'Change the pose', model: 'FLUX.2', name: 'pose-change', before: 'png', after: 'png', ratio: '1072 / 1920', prompt: 'Put the woman in a model-style pose.' },
    ],
  },
];

/* ── Small helpers ────────────────────────────────────────────────── */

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
        FLUX 3.1 reads everything from the prompt: there is no negative prompt, guidance, or seed
        setting to lean on. That makes how you write the prompt the whole game. This guide covers
        writing for text-to-image, styling and lighting, rendering text, laying out a frame, and
        editing images.
      </em>
    </p>

    <GuideCallout variant="info">
      <strong>No negative prompts:</strong> FLUX 3.1 has no negative prompt field. Describe what you want to see rather than what you don&rsquo;t. See <em>Writing Without Negative Prompts</em> below.
    </GuideCallout>

    {/* ──────────────── 1. Basics ──────────────── */}
    <h2>1. Prompt Basics</h2>
    <p>
      A prompt describes what is in the image, how it looks, and its mood. Short prompts work:
      FLUX expands a brief idea into a fuller description before it draws. Write more only for the
      things you want to control, such as positions, light, or exact text.
    </p>

    <GuidePrompt description="Two red pandas lounging on bamboo beams, one relaxed and one asleep, their red-brown fur and white face markings bright against a soft, sunny, blurred background." />
    <GuideFrame caption="FLUX 3 result">
      <GuideImage className="w-full" src={img('red-pandas.jpg')} alt="Two red pandas on a bamboo beam, one awake and one asleep" aspectRatio="16 / 9" />
    </GuideFrame>

    <ul>
      <li><strong>Use natural language:</strong> Sentences explain relationships (who holds what, what stands behind what, where the light comes from). Short phrases are fine for style, color, and lighting.</li>
      <li><strong>Quote text to render:</strong> Put the exact words in quotation marks, then say where they go and how they look.</li>
      <li><strong>Refine as you go:</strong> Start simple, see what FLUX got right, and change one detail at a time. There is no seed, so the same prompt can come out differently. Look at more than one result before you decide a change didn&rsquo;t help.</li>
      <li><strong>Refer to images by position:</strong> When you supply reference images, &ldquo;image 1&rdquo; is the first one, &ldquo;image 2&rdquo; the second, and the prompt says what to do with each.</li>
    </ul>

    <p>A useful starting template, not a strict formula:</p>
    <GuideCodeBlock language="text">{`[Subject], [location], [style], [camera settings], [lighting], [colors], [effect], [additional elements]`}</GuideCodeBlock>

    {/* ──────────────── 2. Building ──────────────── */}
    <h2>2. Building a Good Prompt</h2>
    <p>Structure matters more than length. This order works well, but lead with whatever matters most for your image:</p>
    <ol>
      <li><strong>Image type and medium:</strong> one opening line that sets the look, such as <em>high-angle black-and-white photo with grainy film texture</em>.</li>
      <li><strong>Subject:</strong> who or what, and what they are doing.</li>
      <li><strong>Setting:</strong> where it happens and what surrounds the subject.</li>
      <li><strong>Light:</strong> the source, direction, quality, and color.</li>
      <li><strong>Framing and detail:</strong> shot size, angle, lens, depth of field, and the small specifics that make it yours.</li>
    </ol>

    <h3>Add Specific Details</h3>
    <p>Start from the core subject, then add what it&rsquo;s doing, how the action feels, and the mood. Compare a bare prompt with a directed one:</p>

    <GuideColumns cols={2}>
      <div>
        <GuideFrame caption="Simple prompt (FLUX 3)">
          <GuideImage className="w-full" src={img('dog-simple.webp')} alt="A dog sitting in a sunny park" aspectRatio="1600 / 1060" />
        </GuideFrame>
        <GuidePrompt description="A dog sits in a sunny park." />
      </div>
      <div>
        <GuideFrame caption="Directed prompt (FLUX 3)">
          <GuideImage className="w-full" src={img('dog-directed.webp')} alt="Golden retriever leaping after a tennis ball indoors, muddy paw prints behind it" aspectRatio="1600 / 1060" />
        </GuideFrame>
        <GuidePrompt description="A golden retriever in mid-leap after a tennis ball on a sunlit wooden floor, muddy paw prints trailing back to the open door, warm afternoon light through sheer curtains, shallow depth of field, candid 35mm pet photography." />
      </div>
    </GuideColumns>

    <h3>The Prompt Components</h3>
    <table>
      <thead>
        <tr>
          <th>Component</th>
          <th>Controls</th>
          <th>Example</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><strong>Image type</strong></td><td>The overall category</td><td><code>portrait</code>, <code>landscape</code>, <code>macro</code></td></tr>
        <tr><td><strong>Subject</strong></td><td>The main focus</td><td><code>an old fisherman with a white beard</code></td></tr>
        <tr><td><strong>Location</strong></td><td>The setting</td><td><code>inside a dim jazz club</code></td></tr>
        <tr><td><strong>Style</strong></td><td>The visual language</td><td><code>wildlife documentary</code>, <code>watercolor</code></td></tr>
        <tr><td><strong>Camera</strong></td><td>Lens, framing, focus</td><td><code>85mm, shallow depth of field</code></td></tr>
        <tr><td><strong>Lighting</strong></td><td>How it&rsquo;s lit</td><td><code>soft window light from the left</code></td></tr>
        <tr><td><strong>Colors</strong></td><td>The palette</td><td><code>deep green and cream</code></td></tr>
        <tr><td><strong>Effect</strong></td><td>Extra treatment</td><td><code>film grain</code>, <code>motion blur</code></td></tr>
        <tr><td><strong>Additional elements</strong></td><td>Supporting details</td><td><code>falling leaves, wet pavement reflections</code></td></tr>
      </tbody>
    </table>

    <GuideCallout variant="tip">
      Skip generic quality words like &ldquo;masterpiece&rdquo; or &ldquo;ultra-detailed.&rdquo; For realism, describe what a real camera would record: visible grain, slight chromatic aberration, sharp bark texture, a blurred foreground.
    </GuideCallout>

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

    <p>Once the list works, you can rewrite it as sentences, which lets you connect details like where the light falls and what&rsquo;s in focus.</p>

    <GuideCallout variant="warning">
      The component list isn&rsquo;t a form to fill in every time. Strong prompts are specific, not necessarily long.
    </GuideCallout>

    {/* ──────────────── 3. Style & lighting ──────────────── */}
    <h2>3. Style and Lighting</h2>
    <p>
      Describe the medium, texture, and light instead of labels like &ldquo;aesthetic&rdquo; or
      &ldquo;professional.&rdquo; For photographs, name the era, the camera or film stock, and what that
      look does to the image: grain, color cast, flash, focus.
    </p>

    <table>
      <thead>
        <tr>
          <th>Look</th>
          <th>Descriptors that get you there</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><strong>Modern digital</strong></td><td>clean and sharp, high dynamic range, a named mirrorless camera</td></tr>
        <tr><td><strong>2000s digicam</strong></td><td>early digital camera, slight noise, direct flash, candid</td></tr>
        <tr><td><strong>80s vintage</strong></td><td>film grain, warm color cast, soft focus</td></tr>
        <tr><td><strong>Analog film</strong></td><td>a named film stock such as Kodak Portra 400, natural grain, organic color</td></tr>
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

    <h3>Camera and Lens</h3>
    <p>Name real gear rather than writing &ldquo;professional photo,&rdquo; then describe what it looks like:</p>
    <GuideCodeBlock language="text">{`Shot on a medium-format camera, 80mm lens at f/2.8, natural light, visible grain`}</GuideCodeBlock>

    <h3>Art Styles</h3>
    <p>
      Beyond photographs, open with the medium and style and describe their visual traits, such as
      &ldquo;a flat, screen-printed mid-century Japanese poster&rdquo; or &ldquo;a character model sheet
      with thick, clean linework in red, green, and cream.&rdquo; When a style is hard to put into
      words, supply an image of it and refer to it by position:
    </p>

    <GuidePrompt description="Render image 1 in the style of image 2." />
    <GuideFrame caption="FLUX 3 result: the temple keeps its architecture and takes the speckled night sky and paper texture of the style reference">
      <GuideImage className="w-full" src={img('temple-style-transfer.jpg')} alt="Temple rendered in a textured paper and night-sky style" aspectRatio="1248 / 832" />
    </GuideFrame>

    <h3>Lighting</h3>
    <p>
      Name the source, quality, direction, temperature, and what the light does to surfaces:
      &ldquo;soft window light from the left&rdquo; says far more than &ldquo;good lighting.&rdquo;
      For example: <em>a strong spotlight in the center of the stage, throwing long, soft shadows across
      the floor</em>.
    </p>

    <GuideTabs>
      {LIGHTING.map((group) => (
        <GuideTab key={group.title} title={group.title}>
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
      <li><strong>The exact words</strong> in quotation marks, with the capitalization and punctuation you want.</li>
      <li><strong>Where it goes:</strong> &ldquo;down the left side of the frame,&rdquo; &ldquo;centered at the bottom, above a smaller line.&rdquo;</li>
      <li><strong>How it looks:</strong> weight, case, color, and character, such as &ldquo;bold red vertical brush lettering with rough, spray-painted edges.&rdquo;</li>
    </ol>

    <h3>Posters Made with Layouts</h3>
    <p>These FLUX 3 launch images give each text block its own box (see <em>Layout Prompts</em> below):</p>

    <GuideTabs>
      {LAYOUT_TEXT.map((t) => (
        <GuideTab key={t.title} title={t.title}>
          <GuideFrame caption="FLUX 3 result, generated with a layout" maxWidth={t.ratio.startsWith('1400') ? undefined : 420}>
            <GuideImage className="w-full" src={img(t.file)} alt={t.alt} aspectRatio={t.ratio} />
          </GuideFrame>
          <p className="text-white/70 text-sm leading-relaxed">{t.note}</p>
        </GuideTab>
      ))}
    </GuideTabs>

    <h3>Short Text in a Plain Prompt</h3>
    <p>A word or a short line doesn&rsquo;t need a layout. Quote it and say where it goes:</p>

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
      <li><strong>Mark line breaks and direction:</strong> use <code>\n</code> inside the quote, or say &ldquo;arranged vertically&rdquo; or &ldquo;in two centered lines.&rdquo;</li>
      <li><strong>Describe the type:</strong> a font name works as a comparison, as in &ldquo;a bold white sans-serif like Helvetica.&rdquo;</li>
      <li><strong>Describe color and effects:</strong> red neon letters, gold serif lettering, chalk on a blackboard.</li>
      <li><strong>Pick the character:</strong> serif feels formal, sans-serif modern, script elegant, display loud.</li>
      <li><strong>Split long text into blocks</strong> and proofread every quoted string in the result, especially small print.</li>
    </ul>

    <table>
      <thead>
        <tr>
          <th>Treatment</th>
          <th>Example wording</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><strong>3D</strong></td><td>raised chrome letters catching reflections</td></tr>
        <tr><td><strong>Neon</strong></td><td>glowing electric-blue neon text</td></tr>
        <tr><td><strong>Vintage sign</strong></td><td>weathered painted letters with chipped paint and rust</td></tr>
        <tr><td><strong>Environmental</strong></td><td>carved into an ancient stone wall</td></tr>
        <tr><td><strong>On a prop</strong></td><td>printed on the newspaper the character is reading</td></tr>
      </tbody>
    </table>

    {/* ──────────────── 5. Colors ──────────────── */}
    <h2>5. Exact Colors with Hex Codes</h2>
    <p>
      A hex code names an exact color. Tie each code to one named object so the model knows where
      it goes, for example <em>&ldquo;make only the one bird in the middle #e01075.&rdquo;</em> For a
      unified feel across the whole image, a palette line works well too: <em>&ldquo;purple and green
      color scheme&rdquo;</em> or <em>&ldquo;deep cool blues against warm incandescent oranges.&rdquo;</em>
      You&rsquo;ll find hex-code edits in the catalog under <em>Color and material</em>.
    </p>

    {/* ──────────────── 6. Technical ──────────────── */}
    <h2>6. Aspect Ratio, Resolution, and Negatives</h2>

    <h3>Aspect Ratio</h3>

    <GuideCallout variant="note">
      <strong>Art/official currently generates all images in a 1:1 square format. Any aspect-ratio requests in your prompt will not be considered.</strong>
    </GuideCallout>

    <p>
      FLUX 3.1 supports 15 fixed ratios from 21:9 to 9:21. Make the prompt agree with the frame: an
      ultra-wide shot needs something to fill the width.
    </p>
    <GuidePrompt description="Ultra-wide cinematic shot of a foggy coastal highway at dawn, cliffs on one side and a turquoise sea on the other, one vintage car with its headlights on, soft golden rim light." />
    <GuideFrame caption="FLUX 3 result at 21:9">
      <GuideImage className="w-full" src={img('coastal-road-21x9.jpg')} alt="Vintage car on a foggy coastal road between cliffs and sea" aspectRatio="1600 / 687" />
    </GuideFrame>

    <table>
      <thead>
        <tr>
          <th>Ratio</th>
          <th>Suits</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><code>21:9</code>, <code>2:1</code></td><td>Panoramas, cinematic landscapes, banners</td></tr>
        <tr><td><code>16:9</code></td><td>Horizontal movement, slides, thumbnails</td></tr>
        <tr><td><code>3:2</code>, <code>4:3</code></td><td>Street and documentary photos, interiors, groups</td></tr>
        <tr><td><code>1:1</code>, <code>4:5</code></td><td>Products, single portraits, social posts, logos</td></tr>
        <tr><td><code>2:3</code>, <code>3:4</code></td><td>Posters, covers, full-length fashion</td></tr>
        <tr><td><code>9:16</code></td><td>Phone screens, stories, tall subjects</td></tr>
      </tbody>
    </table>

    <h3>Resolution</h3>
    <p>
      Sizes run from a fast square draft through 1K (the default), 1.5K, and 2K, up to 4K. Iterate
      small, then go big. A new resolution is a new generation, so the composition can shift.
    </p>

    <h3>Writing Without Negative Prompts</h3>
    <p>When you catch yourself writing &ldquo;no X,&rdquo; ask what you&rsquo;d actually see in that space, and describe that instead.</p>

    <table>
      <thead>
        <tr>
          <th>Instead of&hellip;</th>
          <th>Try&hellip;</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>&ldquo;no people&rdquo;</td><td>&ldquo;deserted,&rdquo; &ldquo;a single figure in the distance&rdquo;</td></tr>
        <tr><td>&ldquo;no color&rdquo;</td><td>&ldquo;black and white,&rdquo; &ldquo;monochrome&rdquo;</td></tr>
        <tr><td>&ldquo;no text&rdquo;</td><td>&ldquo;clean, unmarked surfaces&rdquo;</td></tr>
        <tr><td>&ldquo;no clutter&rdquo;</td><td>&ldquo;a plain one-color studio backdrop&rdquo;</td></tr>
        <tr><td>&ldquo;nothing modern&rdquo;</td><td>&ldquo;period-accurate,&rdquo; &ldquo;traditional&rdquo;</td></tr>
        <tr><td>&ldquo;not dark&rdquo;</td><td>&ldquo;sun-drenched,&rdquo; &ldquo;brightly lit&rdquo;</td></tr>
        <tr><td>&ldquo;a street with no cars&rdquo;</td><td>&ldquo;a quiet cobblestone walkway&rdquo;</td></tr>
        <tr><td>&ldquo;a person without a hat&rdquo;</td><td>&ldquo;loose hair falling to the shoulders&rdquo;</td></tr>
      </tbody>
    </table>

    <GuideCallout variant="tip">
      If something unwanted keeps appearing, describe its replacement early in the sentence and give it detail (material, color, what it&rsquo;s doing) so it fills the space. In an edit, &ldquo;remove the cat from the sofa&rdquo; is an instruction, not a negative, and works fine.
    </GuideCallout>

    {/* ──────────────── 7. Layout ──────────────── */}
    <h2>7. Layout Prompts</h2>
    <p>
      To control exactly where things go, add a layout: a caption that tags each element with an id,
      followed by a JSON list giving each element a box and a description. The layout goes at the end
      of the prompt.
    </p>

    <GuideCodeBlock language="text" label="Caption">{`An outdoor photo in flat, overcast winter light. A woman <person_1> sits in the left foreground facing right, a small fluffy dog <dog_1> in her lap. A softly blurred crowd <crowd_1> fills the background, and a title <title_1> runs across the top.`}</GuideCodeBlock>

    <GuideCodeBlock language="json" label="Elements (two of the rows)">{`[
  {
    "id": "dog_1",
    "bbox": [500, 320, 750, 520],
    "desc": "A small orange Pomeranian with dark eyes and a black nose, looking at the camera."
  },
  {
    "id": "title_1",
    "bbox": [40, 200, 100, 800],
    "desc": "Centered text reading \\"WINTER FAIR\\" in a thin cream serif."
  }
]`}</GuideCodeBlock>

    <ul>
      <li><strong>Boxes</strong> are <code>[top, left, bottom, right]</code> on a 0&ndash;1000 grid. Overlap boxes when objects overlap, such as a dog&rsquo;s box inside its owner&rsquo;s.</li>
      <li><strong>Describe positions in words too:</strong> &ldquo;in the left foreground&rdquo; backs up the coordinates.</li>
      <li><strong>Give each text block its own row</strong> with the quoted words, case, color, and type style.</li>
      <li><strong>Boxes guide composition rather than clip it.</strong> If something lands in the wrong place, check that the caption tag matches the id and that y comes before x.</li>
    </ul>

    <GuideCallout variant="note">
      On a square image the grid is square too, so a 100&times;100 box is a true square.
    </GuideCallout>

    {/* ──────────────── 8. Editing ──────────────── */}
    <h2>8. Image Editing</h2>
    <p>
      To edit, supply one or more images and write the change as an instruction. There is no mask or
      strength setting: the prompt says what to change, restyle, or combine. A good instruction has
      three parts:
    </p>
    <ol>
      <li><strong>Name the target</strong> precisely enough that only one thing matches, by position, size, color, or what it&rsquo;s next to.</li>
      <li><strong>Say what it becomes:</strong> &ldquo;swap the flower for a slice of lemon,&rdquo; &ldquo;turn the jacket from red to blue.&rdquo;</li>
      <li><strong>Name what must stay,</strong> such as &ldquo;keep her pose&rdquo; or &ldquo;keep the lace white.&rdquo;</li>
    </ol>

    <h3>Recolor Two Things, Keep the Rest</h3>
    <GuidePrompt description="Turn the large tiger and the small glowing butterfly pink. Leave the fallen log, the falling snow, and the dark trees behind them exactly as they are." />
    <Pair before={img('tiger-recolor-before.jpg')} after={img('tiger-recolor-after.jpg')} ratio="1360 / 768" afterCaption="After (FLUX 3)" alt="Tiger and butterfly recolored pink" />
    <p>The stripes, the snow on the fur, and the butterfly&rsquo;s glow all carry over. Only the color changes.</p>

    <h3>Several Changes in One Prompt</h3>
    <p>For a multi-part edit, name the operation, give each change with its location, then list what stays, naming the major elements rather than just &ldquo;everything else.&rdquo;</p>
    <GuidePrompt description="Make three replacements. On the lower-left path, turn the small wolf into a cyberpunk dog. On the lower right, turn the fallen bamboo log into a fallen leaf made of gold. In the middle of the forest, turn the small dark bird on the branch into a robot bird. Keep the bamboo leaves and trunks, the frosted ground, the sunbeams, the frozen stream, the stone lantern, and the floating frost exactly as they are." />
    <Pair before={img('bamboo-replacements-before.jpg')} after={img('bamboo-replacements-after.jpg')} ratio="1360 / 768" afterCaption="After (FLUX 3)" alt="Misty bamboo forest with three objects replaced" />

    <h3>Exact Values Beat Adjectives</h3>
    <table>
      <thead>
        <tr>
          <th>To get</th>
          <th>Write</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>An exact color</td><td>A hex code tied to one object</td></tr>
        <tr><td>Exact words</td><td>The text in quotes, plus where it goes</td></tr>
        <tr><td>A specific spot</td><td>A region of the frame, like &ldquo;on the lower-left path&rdquo;</td></tr>
        <tr><td>A detail kept intact</td><td>That detail by name</td></tr>
      </tbody>
    </table>

    <h3>Edit Catalog</h3>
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

    <h3>Vague to Specific</h3>
    <table>
      <thead>
        <tr>
          <th>Instead of</th>
          <th>Write</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>&ldquo;Make it better&rdquo;</td><td>&ldquo;Warm the light to late-afternoon sun and soften the shadows on her face. Keep the background unchanged.&rdquo;</td></tr>
        <tr><td>&ldquo;Change the shirt&rdquo;</td><td>&ldquo;Make the man&rsquo;s grey T-shirt #c0392b and keep the print on the front.&rdquo;</td></tr>
        <tr><td>&ldquo;Remove the car&rdquo; (two in frame)</td><td>&ldquo;Remove the white car parked on the right. Keep the red car and the street.&rdquo;</td></tr>
        <tr><td>&ldquo;Add some text&rdquo;</td><td>&ldquo;Add &lsquo;Open late&rsquo; in white sans-serif letters on the shop window.&rdquo;</td></tr>
      </tbody>
    </table>

    {/* ──────────────── 9. Multi-reference ──────────────── */}
    <h2>9. Multi-Reference Editing</h2>
    <p>
      Combine up to 10 images in one request: restyle a photo after an artwork, drop a product into a
      scene, or dress someone in garments from other photos. Give every image a role and say how the
      pieces fit together.
    </p>

    <GuidePrompt description="Replace the cartridge in image 1 with the miniature van from image 2, lit to match image 1." />
    <GuideFrame caption="FLUX 3 result: the van takes the scene's lighting, and the output keeps image 1's shape">
      <GuideImage className="w-full" src={img('van-on-turntable.jpg')} alt="Miniature van sitting on a turntable where the cartridge was" aspectRatio="1600 / 1060" />
    </GuideFrame>

    <table>
      <thead>
        <tr>
          <th>Role</th>
          <th>Supplies</th>
          <th>Example wording</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><strong>Subject</strong></td><td>A person or character to keep recognizable</td><td>&ldquo;the woman in image 2&rdquo;</td></tr>
        <tr><td><strong>Product</strong></td><td>An object whose shape and label must survive</td><td>&ldquo;the bottle from image 3, label facing the camera&rdquo;</td></tr>
        <tr><td><strong>Setting</strong></td><td>The scene everything goes into</td><td>&ldquo;the kitchen in image 1&rdquo;</td></tr>
        <tr><td><strong>Style</strong></td><td>Palette, medium, texture, or light</td><td>&ldquo;in the style of image 4&rdquo;</td></tr>
      </tbody>
    </table>

    <ul>
      <li><strong>Use the same words</strong> every time you mention an image.</li>
      <li><strong>Describe relationships,</strong> not just parts: &ldquo;the woman from image 2 sits on the swing in image 1 with the cat from image 3 in her lap.&rdquo;</li>
      <li><strong>Put the base image first.</strong> By default the output takes its shape from image 1.</li>
    </ul>

    {/* ──────────────── 10. Quick Reference ──────────────── */}
    <h2>10. Quick Reference</h2>
    <GuideAccordionGroup>
      <GuideAccordion title="Camera and lens">
        <ul className="list-disc pl-5 space-y-1 mt-3">
          <li><strong>Wide (14&ndash;35mm):</strong> landscapes, interiors, environmental portraits</li>
          <li><strong>Normal (50mm):</strong> natural perspective, street and documentary</li>
          <li><strong>Telephoto (85&ndash;200mm):</strong> flattering portraits, compressed backgrounds</li>
          <li><strong>Macro:</strong> extreme close-ups of texture and small subjects</li>
          <li><strong>Depth of field:</strong> &ldquo;f/1.8, shallow&rdquo; isolates the subject; &ldquo;f/11, deep&rdquo; keeps everything sharp</li>
        </ul>
      </GuideAccordion>
      <GuideAccordion title="Framing and composition">
        <ul className="list-disc pl-5 space-y-1 mt-3">
          <li>close-up, medium shot, wide shot, overhead view, point-of-view, low angle, Dutch angle</li>
          <li>rule of thirds, centered and symmetrical, leading lines, negative space, frame within a frame</li>
          <li>If a shot keeps pulling back too far, put the subject and framing first and the environment later.</li>
        </ul>
      </GuideAccordion>
      <GuideAccordion title="Lighting keywords">
        <ul className="list-disc pl-5 space-y-1 mt-3">
          <li><strong>Natural:</strong> golden hour, blue hour, overcast daylight, dappled sunlight through trees</li>
          <li><strong>Studio:</strong> softbox, rim light, Rembrandt, split, butterfly lighting</li>
          <li><strong>Mood:</strong> chiaroscuro, neon backlight, candlelight, harsh direct flash</li>
        </ul>
      </GuideAccordion>
      <GuideAccordion title="Style keywords">
        <ul className="list-disc pl-5 space-y-1 mt-3">
          <li><strong>Photo:</strong> editorial, documentary, product, street, film still</li>
          <li><strong>Painting:</strong> oil, watercolor, impressionist, gouache</li>
          <li><strong>Illustration:</strong> pencil, charcoal, cartoon, flat vector, screen print</li>
          <li><strong>Digital:</strong> 3D render, lo-fi digital art, pixel art, isometric</li>
        </ul>
      </GuideAccordion>
    </GuideAccordionGroup>

    <p className="text-sm">
      Example images from Black Forest Labs&rsquo;{' '}
      <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer">FLUX prompting guide</a>.
    </p>
  </article>
);

export default FluxGuide;
