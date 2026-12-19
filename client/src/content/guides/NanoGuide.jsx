import React from 'react';
import {
  GuideTabs,
  GuideTab,
  GuideFrame,
  GuidePrompt,
  GuideCallout,
  GuideImage,
} from '../../components/guide';

const CDN = 'https://res.cloudinary.com/dc8nheiuw/image/upload/guides/nano-banana-3';

const multiReferenceRoom = `${CDN}/multi-reference-room.png`;
const preciseEdits = `${CDN}/precise-edits.png`;
const transparentCutouts = `${CDN}/transparent-cutouts.png`;
const transparentStickers = `${CDN}/transparent-stickers.png`;
const layerAd = `${CDN}/layer-decomposition-ad.png`;
const layerParallax = `${CDN}/layer-decomposition-parallax.png`;
const layeredSvg = `${CDN}/layered-svg.png`;
const hexBrandColors = `${CDN}/hex-brand-colors.png`;
const fontMatching = `${CDN}/font-matching.png`;
const localization = `${CDN}/localization.png`;
const multiTurnSession = `${CDN}/multi-turn-session.png`;
const sparkToBrand = `${CDN}/spark-to-brand.png`;
const upscale8k = `${CDN}/upscale-8k.png`;
const groundedInfographic = `${CDN}/grounded-infographic.png`;
const cadToPhoto = `${CDN}/cad-to-photo.png`;
const filmStoryboard = `${CDN}/film-storyboard.png`;

const SOURCE_URL = 'https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-nano-banana';

const PROSE = 'prose prose-lg prose-invert max-w-none prose-headings:text-white prose-p:text-white/80 prose-strong:text-white prose-code:bg-white/10 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-sm prose-code:text-white/90 prose-code:before:content-none prose-code:after:content-none prose-pre:bg-white/10 prose-pre:text-white/90 prose-a:text-[#6dadeb] prose-blockquote:border-[#6dadeb] prose-blockquote:text-white/70 prose-hr:border-white/20 prose-li:text-white/80 prose-th:text-white/90 prose-td:text-white/70 prose-thead:border-white/20 prose-tr:border-white/10';

const TAB_TEXT = 'text-white/80 leading-relaxed my-3';

const Formula = ({ parts, label = 'Formula' }) => (
  <p>
    <strong>{label}:</strong>{' '}
    {parts.map((part, i) => (
      <React.Fragment key={part}>
        {i > 0 && ' + '}
        <code>[{part}]</code>
      </React.Fragment>
    ))}
  </p>
);

const Tips = ({ items }) => (
  <GuideCallout variant="tip">
    <strong>Tips:</strong>
    <ul className="mt-2 space-y-2 list-disc pl-4">
      {items.map((item) => (
        <li key={item.title}>
          <strong>{item.title}</strong> {item.text}
        </li>
      ))}
    </ul>
  </GuideCallout>
);

const NanoGuide = () => (
  <article className={PROSE}>
    <h1 className="gradient-knockout">Nano Banana 3 Prompting Guide</h1>
    <p>
      <em>
        Nano Banana&nbsp;3 is Google&rsquo;s most capable image model so far. It understands the
        separate objects, surfaces, and lettering inside a picture, which makes it far easier to
        change one thing without disturbing the rest. Below are the prompt formulas, workflows, and
        visual examples that get the most out of it.
      </em>
    </p>

    <GuideCallout variant="info">
      <strong>What you&rsquo;ll learn:</strong>
      <ul className="mt-3 ml-1 space-y-1 list-disc pl-4">
        <li>What&rsquo;s new in Nano Banana 3</li>
        <li>Capabilities at a glance</li>
        <li>Prompting basics</li>
        <li>Four habits for reliable prompts</li>
        <li>Seven prompting frameworks</li>
        <li>Quick fixes for common issues</li>
      </ul>
    </GuideCallout>

    {/* ──────────────── What's New ──────────────── */}
    <h2>What&rsquo;s New in Nano Banana 3</h2>

    <GuideCallout variant="note">
      <strong>Art/official currently generates all images in a 1:1 square format. Any aspect-ratio requests in your prompt will not be considered.</strong>
    </GuideCallout>

    <ul>
      <li><strong>Precise edits:</strong> Change one region by describing it, by drawing circles, arrows, or callouts right on the image, or with a mask that locks everything outside it.</li>
      <li><strong>Transparent cutouts:</strong> Die-cut stickers, brand logos, and isolated products on true transparency, or individual products pulled straight out of a photoshoot.</li>
      <li><strong>Layer decomposition:</strong> Split any image or finished ad into a clean background plus separate transparent layers you can rearrange, edit, or animate.</li>
      <li><strong>Layered SVG with editable text:</strong> Ads, posters, and slides with live text and movable image layers, so headlines and stats can change without regenerating.</li>
      <li><strong>Color and font control:</strong> HEX colors (such as #1626C7), named or uploaded reference fonts, labels wrapped onto 3D packaging, and several reference images combined.</li>
      <li><strong>Long editing sessions:</strong> Faces, products, and room geometry hold steady across long sessions without the quality drifting.</li>
      <li><strong>Up to 8K and real-world grounding:</strong> Native 1K and 2K generation, upscaling to 2K, 4K, and 8K, and visuals grounded in web search, video, or PDFs.</li>
    </ul>

    <GuideFrame caption="Several reference images combined to stage one room">
      <GuideImage className="w-full" src={multiReferenceRoom} alt="Furniture and decor references combined into a single staged living room" aspectRatio="2200 / 1466" />
    </GuideFrame>

    {/* ──────────────── Capabilities ──────────────── */}
    <h2>Capabilities at a Glance</h2>

    <table>
      <thead>
        <tr>
          <th>Feature</th>
          <th>Nano Banana 3</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Inputs</strong></td>
          <td>Text, multiple reference images (PNG, JPEG, WebP, HEIC, HEIF), video (MP4 or YouTube links), and PDFs</td>
        </tr>
        <tr>
          <td><strong>Outputs</strong></td>
          <td>Standard images, transparent PNG cutouts with full-range alpha for soft shadows and fine edges, multi-layer PNG stacks, and layered SVGs with editable text</td>
        </tr>
        <tr>
          <td><strong>Sizes</strong></td>
          <td>1K, 2K, 4K, and 8K</td>
        </tr>
        <tr>
          <td><strong>Aspect ratios</strong></td>
          <td>14 presets, including 1:1, 4:5, 16:9, 9:16, 21:9, and ultra-wide or tall banners, plus custom ratios like 2:1</td>
        </tr>
        <tr>
          <td><strong>Thinking levels</strong></td>
          <td>Minimal for fast drafts, medium (default) for everyday work, high for dense text, fine detail, complex layouts, and aligned layer decomposition</td>
        </tr>
        <tr>
          <td><strong>Grounding</strong></td>
          <td>Gemini&rsquo;s real-world knowledge and web search</td>
        </tr>
        <tr>
          <td><strong>Trust</strong></td>
          <td>An invisible SynthID watermark and C2PA Content Credentials on every image</td>
        </tr>
      </tbody>
    </table>

    {/* ──────────────── Basics ──────────────── */}
    <h2>Prompting Basics</h2>
    <p>Five fundamentals sharpen every generation from the first turn:</p>
    <ul>
      <li>
        <strong>Write a scene, not a keyword list:</strong> Follow{' '}
        <code>[Subject]</code> + <code>[Action]</code> + <code>[Location/context]</code> +{' '}
        <code>[Composition]</code> + <code>[Style/specs]</code>.
      </li>
      <li>
        <strong>Brief it like a photographer for realism:</strong> Name the camera, lens, film stock,
        light, and imperfect textures, then add a short list of looks to avoid.
      </li>
      <li>
        <strong>Direct the light and mood like a creative director:</strong> Changing only the
        lighting, surface, and film cues can carry the exact same chilled drink can through three
        distinct campaign moods.
      </li>
      <li>
        <strong>Control optics and art style separately:</strong> From one approved 50mm portrait,
        change the focal length (a 24mm low-angle wide shot, an 85mm shallow-focus close-up) or the
        medium (an editorial risograph screenprint) while the likeness and wardrobe stay locked.
      </li>
      <li>
        <strong>Prefer positive framing, with targeted exceptions:</strong> Write &ldquo;empty
        cobblestone street&rdquo; rather than &ldquo;no cars.&rdquo; Save negatives for clean
        exclusions (&ldquo;no logos, no watermarks&rdquo;) and removals (&ldquo;remove the mug&rdquo;).
      </li>
    </ul>

    <GuidePrompt description="A matte ceramic espresso cup with a thin gold rim rests solidly on a travertine counter in morning window light, steam rising from fresh crema. Low angle, with the cup in the left third and clean space on the right for copy.">
      Scene formula: subject, action, location, composition, and style in full sentences.
    </GuidePrompt>
    <GuidePrompt description="Shot on a 6x7 medium-format film camera with a 105mm lens, on warm 400-speed color negative film, in natural window light. Visible skin pores, natural fabric weave, and creases. Avoid: airbrushed skin, HDR, CGI sheen, stock-photo posing.">
      Photographer&rsquo;s brief: camera, lens, film, light, texture, and an avoid list.
    </GuidePrompt>

    {/* ──────────────── Four Habits ──────────────── */}
    <h2>Four Habits for Better Prompts</h2>
    <ul>
      <li><strong>End every edit with a keep clause:</strong> Name what must stay identical, for example &ldquo;Keep the architecture, lighting, rug, and camera angle unchanged. Change nothing else.&rdquo;</li>
      <li><strong>Target one unambiguous element:</strong> Point by position (&ldquo;the pendant lamp on the left&rdquo;), by image number (&ldquo;image 2&rdquo;), or by colored mark (&ldquo;circled in red&rdquo;). Use a mask when surrounding pixels must stay locked; a quick 1K draft pass or an agent can make the mask so you don&rsquo;t have to paint it by hand.</li>
      <li><strong>Use the matching mode alongside your prompt:</strong> When your tool has dedicated options for transparent backgrounds, editable SVG, or upscaling, turn them on and repeat the request in the prompt instead of relying on text alone.</li>
      <li><strong>Branch from an approved master, then upscale last:</strong> Draft at 1K&ndash;2K, branch variants one or two hops from your sharpest master instead of building long chains, and finish with upscaling.</li>
    </ul>

    {/* ──────────────── Frameworks ──────────────── */}
    <h2>Seven Prompting Frameworks</h2>

    {/* ── 1. Precise edits ── */}
    <h3>1. Precise Edits: Prompt, Sketch, or Mask</h3>
    <p>
      Use the lightest control that fits: a prompt for color, material, or finish swaps; a sketch to
      mark placement visually; a mask when products, faces, or layouts must stay locked.
    </p>

    <GuideTabs>
      <GuideTab title="Prompt">
        <Formula label="Prompt edit" parts={['Change', 'Target', 'Material/color details', 'Keep clause']} />
        <GuidePrompt description="In this Milanese design gallery, re-cover the cobalt sofa in warm terracotta bouclé (#C86D49) and replace the green marble plinth with honed travertine. Keep the amber Murano glass lamp, the glass vessels, the terrazzo floor, the daylight, and the camera angle exactly the same." />
      </GuideTab>
      <GuideTab title="Sketch">
        <Formula label="Sketch annotation" parts={['Annotated image', 'Meaning of each colored mark', 'Remove all marks', 'Keep clause']} />
        <GuidePrompt description="Take the cognac leather lounge chair with the tubular chrome frame, inside the dashed blue circle, and move it to the sunlit window the blue arrow points at, angled in toward the coffee table. Where the wooden cube is circled in red, put an arched brushed-chrome floor lamp instead. Erase every drawn mark and match the daylight and shadows already in the room." />
      </GuideTab>
      <GuideTab title="Mask">
        <Formula label="Mask edit" parts={['Base image', 'Same-size mask', 'Product reference', 'What fills the masked area', 'Keep clause']} />
        <GuidePrompt description="Inside the mask only, swap the jeans for the pleated black wool midi skirt from image 2. Keep the leather trench coat, the pose, and the concrete steps locked." />
      </GuideTab>
    </GuideTabs>

    <GuideFrame caption="Top: inputs. Bottom: results for a prompt edit, a sketch edit, and a mask edit">
      <GuideImage className="w-full" src={preciseEdits} alt="Three before-and-after pairs: a sofa recolor, a sketched furniture move, and a masked skirt swap" aspectRatio="2200 / 927" />
    </GuideFrame>

    <Tips
      items={[
        { title: 'Mask the shadow and reflection too.', text: 'Cover the whole old object plus its cast shadow and reflection, with a small margin, so no leftover hem or shadow survives. Keep base images at 2K or below for mask edits, then upscale afterward if you need to.' },
        { title: 'Need a crisp mask fast?', text: 'Run a quick 1K draft at minimal thinking that outputs a black-and-white silhouette, or pulls the subject onto transparency, then use that silhouette (or its inverse) as your mask. An agent or creative tool can also build the mask for you.' },
      ]}
    />

    {/* ── 2. Transparency ── */}
    <h3>2. Transparent Images and Cutouts</h3>
    <p>
      Generate isolated studio products, die-cut stickers, and brand marks on true transparency, or
      pull individual catalog items straight out of a lifestyle shoot.
    </p>
    <Formula parts={['Subject, sticker, or extraction target', 'Isolated on a transparent background', 'Border, margin, and edges', 'Reconstruction or alignment rule']} />

    <GuideTabs>
      <GuideTab title="In-place extraction">
        <GuidePrompt description="From this candid street-style photo, lift each piece of apparel onto a transparent background. Rebuild the parts that were hidden, ghost-mannequin style, with crisp edges and no cast shadow." />
        <GuideFrame caption="Garments extracted from one photo onto transparency">
          <GuideImage className="w-full" src={transparentCutouts} alt="Street-style photo with each garment extracted as a separate transparent cutout" aspectRatio="2200 / 1070" />
        </GuideFrame>
      </GuideTab>
      <GuideTab title="Die-cut stickers">
        <GuidePrompt description='A matte vinyl die-cut sticker for a cloud platform: a circular Swiss-grid badge in electric cobalt (#1626C7) and white with one vermilion (#FF4D00) dot, carrying the words "99.99% UPTIME" and "GLOBAL CLOUD", ringed by a thick, even white die-cut contour. Crisp edges, a generous margin on every side, isolated on a transparent background, no cast shadow.' />
        <GuideFrame caption="A set of stickers generated on transparency">
          <GuideImage className="w-full" src={transparentStickers} alt="Six die-cut stickers on a transparent checkerboard" aspectRatio="2200 / 905" />
        </GuideFrame>
      </GuideTab>
    </GuideTabs>

    <Tips
      items={[
        { title: 'Skip backdrop words and choose a shadow style.', text: 'Mentioning a floor or plinth competes with the transparency. For clean stickers or catalog items, add "no cast shadow" and add shadows later in your design tool. For grounded assets you can drop straight in, ask for a "soft, semi-transparent contact shadow," which partial transparency supports.' },
        { title: 'Ask outright for a die-cut border on stickers.', text: 'Wording like "thick even white die-cut vinyl contour" and "generous margin on all sides" gives print-ready outlines with nothing clipped.' },
        { title: 'Call out interior gaps and hidden parts.', text: 'Say "keep the space inside the handles transparent," or "reconstruct hidden sections ghost-mannequin style" when extracting worn garments.' },
      ]}
    />

    {/* ── 3. Layers ── */}
    <h3>3. Layer Decomposition</h3>
    <p>
      Split a crowded scene or finished ad into a cleanly inpainted background plate plus separate,
      aligned transparent layers. Text or scenery hidden behind the foreground gets restored, so you
      can reformat in other tools or animate parallax rigs without regenerating.
    </p>
    <Formula parts={['Decompose this image', 'Clean inpainted background', 'Named object or depth layers', 'Rebuild hidden parts', 'Preserve positions']} />

    <GuideTabs>
      <GuideTab title="Decompose and re-compose an ad">
        <GuidePrompt description='Break this 16:9 poster into 4 aligned layers on the original canvas. Layer 1: the warm plaster wall with its diagonal window shadow, cleanly inpainted. Layer 2: a transparent PNG of only the giant bold "MOTION" headline, with the middle letters "O", "T", and "I" that sit behind the shoe fully restored. Layer 3: a transparent PNG of only the floating sculptural running shoe. Layer 4: a transparent PNG of the metadata text in the corner. Keep every layer at its exact original position and size.' />
        <GuideFrame caption="A finished ad split into editable layers, then recomposed">
          <GuideImage className="w-full" src={layerAd} alt="Shoe ad separated into background, headline, product, and text layers" aspectRatio="2200 / 1510" />
        </GuideFrame>
      </GuideTab>
      <GuideTab title="Parallax layers">
        <GuidePrompt description="Break this 16:9 adventure-game key art into 4 aligned depth layers for 2.5D parallax. Layer 1: the golden sky, mountains, and valley, cleanly inpainted with the bridge, traveler, and pine trees removed. Layer 2: a transparent PNG of only the ancient sandstone viaduct, with the stone arch hidden behind the traveler rebuilt. Layer 3: a transparent PNG of only the traveler in the orange cloak and the mossy cliff ledge. Layer 4: a transparent PNG of only the pine tree and ferns in the right-edge foreground. Keep the original positions and scale exactly." />
        <GuideFrame caption="Key art separated into depth layers for a parallax effect">
          <GuideImage className="w-full" src={layerParallax} alt="Fantasy landscape separated into four depth layers" aspectRatio="2200 / 927" />
        </GuideFrame>
      </GuideTab>
    </GuideTabs>

    <Tips
      items={[
        { title: 'Name every object or depth plane you want separated.', text: 'Anything unnamed stays baked into the background. Group small props together, for example "the traveler and mossy cliff ledge as one layer."' },
        { title: 'Ask outright for hidden areas to be restored.', text: 'Phrases like "with the hidden middle letters fully restored" or "reconstruct the stone arch behind the traveler" produce clean plates you can move freely in your design tools.' },
        { title: 'Use high thinking for aligned layers.', text: 'Medium is right for everyday work, but high keeps each object pinned to its original canvas coordinates. Lower settings can return enlarged, centered cutouts.' },
      ]}
    />

    {/* ── 4. SVG ── */}
    <h3>4. Layered SVG with Editable Text</h3>
    <p>
      Generate an ad, poster, or slide, or convert an existing one, into an SVG with live editable text
      and movable image plates. Teams can then update headlines, stats, or translations in their
      design tool with no extra generations.
    </p>
    <Formula parts={['Layered design + format', 'Each quoted text string + role', 'Font style and HEX colors', 'Clean imagery']} />

    <GuideTabs>
      <GuideTab title="New layered ad">
        <GuidePrompt description='Make this editorial portrait of a man in over-ear headphones into a layered 16:9 campaign ad with editable vector text layers. On the left, in warm white (#FAF5EE) Google Sans Display, the headline "In your own world." with a smaller subline under it: "Noise-canceling headphones". Leave the subject, his burgundy knit polo, the armchair, the lamp, the vinyl shelves, and the warm wood lighting untouched. No other text.' />
      </GuideTab>
      <GuideTab title="Convert an existing slide">
        <GuidePrompt description="Rebuild this slide as a layered SVG with live editable text layers for the headline, the stat, and the labels, and keep the sourdough photograph on a layer of its own." />
      </GuideTab>
    </GuideTabs>

    <GuideFrame caption="Ads and slides with live, editable text layers">
      <GuideImage className="w-full" src={layeredSvg} alt="Layered SVG ad and slide with editable text layers called out" aspectRatio="2200 / 1272" />
    </GuideFrame>

    <Tips
      items={[
        { title: 'Say "layered" and "editable text" in the prompt,', text: 'and quote each block of copy separately with its role (headline, stat, CTA).' },
        { title: 'Name standard or web-available fonts.', text: 'Proprietary fonts fall back to the closest visual match. Treat converting an image to SVG as a structured rebuild, not a pixel trace.' },
      ]}
    />

    {/* ── 5. Brand ── */}
    <h3>5. Brand Control: Exact Colors, Curved Packaging Typography, Fonts, and Localization</h3>
    <p>
      Replace vague words like &ldquo;brand red&rdquo; or &ldquo;clean serif&rdquo; with HEX values,
      named fonts, uploaded type specimens, or flat label artwork that Nano Banana&nbsp;3 bends cleanly
      onto 3D packaging.
    </p>

    <GuideTabs>
      <GuideTab title="Packaging wrap + HEX flavors">
        <p className={TAB_TEXT}><strong>Step 1:</strong> wrap a flat label graphic onto a blank can.</p>
        <GuidePrompt description="Wrap the label from image 2 around the blank aluminum can in image 1, printed in satin #E2F13B ink with cobalt #1626C7 text. Leave the silver lid exposed and bend the wavy lettering beneath the water droplets." />
        <p className={TAB_TEXT}><strong>Step 2:</strong> branch HEX flavors and squeezed geometry in one hop.</p>
        <GuidePrompt description="Branch three more flavors: Tart Cherry (#E62429), Matcha Mint (#25B567), and a finished Wild Berry (#8C52FF) can with a popped tab, squeezed hard from the side so every letter creases across the crushed metal." />
        <GuideFrame caption="A flat label wrapped onto cans, then branched into exact HEX flavors">
          <GuideImage className="w-full" src={hexBrandColors} alt="Drink cans in several exact brand colors, one crushed" aspectRatio="2200 / 1074" />
        </GuideFrame>
      </GuideTab>
      <GuideTab title="Reference font matching">
        <GuidePrompt description='Re-set only the headline words "NEXT" and "RISE" in image 1 so they match the heavy slab-serif specimen in image 2. Keep the height, color, milestones, and lighting identical.' />
        <GuideFrame caption="Headline re-set to match an uploaded type specimen">
          <GuideImage className="w-full" src={fontMatching} alt="Poster headline before and after matching a slab-serif font specimen" aspectRatio="1600 / 386" />
        </GuideFrame>
      </GuideTab>
      <GuideTab title="Multilingual localization">
        <GuidePrompt description='Translate all the English text on this Swiss-grid cloud platform slide into Spanish: "PLATAFORMA CLOUD · 2026", "LANZA MÁS RÁPIDO. CERO CAÍDAS.", "12 ms red global · SLA 99.99%", plus the tiny "RED GLOBAL" label printed on the white anodized aluminum telemetry dial. Keep the drafting grid, the vermilion rotary knob, and the studio shadow identical.' />
        <GuideFrame caption="One slide localized while the layout and product stay fixed">
          <GuideImage className="w-full" src={localization} alt="Product slide shown in English and translated versions" aspectRatio="2200 / 1543" />
        </GuideFrame>
      </GuideTab>
    </GuideTabs>

    <Tips
      items={[
        { title: 'Describe the surface physics when wrapping 3D packaging.', text: 'Start from an evenly lit blank product shot plus your flat label, then specify the cylindrical or creased perspective, the ink finish, exposed metal rims, and condensation droplets.' },
        { title: 'Quote translations of product terms.', text: 'Use high thinking when localizing copy on curved packaging.' },
      ]}
    />

    {/* ── 6. Multi-turn ── */}
    <h3>6. Long Editing Sessions and Multi-Turn Consistency</h3>
    <p>
      Nano Banana&nbsp;3 keeps room geometry, product proportions, brand palettes, and talent likeness
      steady across multi-turn edits, so you can walk through client revisions step by step or grow
      one visual spark into a full brand launch without drift.
    </p>
    <Formula label="Formula per turn" parts={['One clear incremental addition or revision', 'Exact keep clause locking architecture, camera, and prior edits']} />

    <GuideTabs>
      <GuideTab title="Chained design session">
        <p className={TAB_TEXT}>Eight turns from one locked camera angle, each adding or revising one thing:</p>
        <ol className="list-decimal pl-6 space-y-1 text-white/80 leading-relaxed">
          <li>An empty architectural shell</li>
          <li>A fluted travertine espresso bar</li>
          <li>Smoked-oak shelving</li>
          <li>Seating</li>
          <li>An olive tree and brushed-chrome dome pendants</li>
          <li>A live client swap of the cushions from cobalt wool to cognac leather</li>
          <li>Morning styling</li>
          <li>Late-evening night lighting</li>
        </ol>
        <p className={TAB_TEXT}>Every turn ends with the same keep clause, which holds each beam and shelf in place for the whole session:</p>
        <GuidePrompt description="Keep the exact camera angle, window frames, walls, and every fixture placed so far identical. Change nothing else." />
        <GuideFrame caption="Eight turns from one fixed camera angle">
          <GuideImage className="w-full" src={multiTurnSession} alt="Eight stages of a cafe interior built up turn by turn from an empty room" aspectRatio="1927 / 2200" />
        </GuideFrame>
      </GuideTab>
      <GuideTab title="Spark to brand">
        <p className={TAB_TEXT}>Pair two lightweight references:</p>
        <ul className="list-disc pl-6 space-y-1 text-white/80 leading-relaxed">
          <li><strong>A tactile botanical spark:</strong> a fresh fig leaf and halved figs on terracotta (#C86D49) with a cobalt (#1626C7) edge.</li>
          <li><strong>A locked master mark:</strong> a cobalt fig-leaf emblem above a white, high-contrast serif &ldquo;FIGUE 04&rdquo; wordmark.</li>
        </ul>
        <p className={TAB_TEXT}>
          Then branch consistently into a 35mm campaign poster, an unfolded perfume box dieline with
          the exact notes quoted, flagship retail signage, and a coordinated fragrance line: flacon,
          travel spray, ceramic candle, and discovery vials.
        </p>
        <GuideFrame caption="One mood reference and one logo grown into a brand system">
          <GuideImage className="w-full" src={sparkToBrand} alt="Fragrance brand system: poster, dieline, signage, and product line" aspectRatio="2200 / 1063" />
        </GuideFrame>
      </GuideTab>
    </GuideTabs>

    <Tips
      items={[
        { title: 'Make one change per turn.', text: 'Separate the build-out steps (fixtures, then shelving, seating, a finish swap, and final styling) so earlier details stay crisp and client rollbacks are easy.' },
        { title: 'Quote every word on flat packaging dielines.', text: 'The model builds accurate carton flaps, crease lines, and calibration bars, but small text you leave unspecified invites filler copy. Quote exact short strings for each panel.' },
        { title: 'Label reference images by role, and say what not to copy.', text: 'Give talent, palette, props, and location clear numbered roles so unwanted backgrounds or lighting don\u2019t bleed in.' },
      ]}
    />

    {/* ── 7. 8K + grounding ── */}
    <h3>7. 8K Output and Real-World Grounding</h3>

    <GuideTabs>
      <GuideTab title="Upscaling to 8K">
        <p className={TAB_TEXT}>
          Generate natively at 1K or 2K, and once an asset is approved and locked, upscale it to 4K or
          8K for hero visuals. The upscale makes no generative edits and needs no prompt, so fine bee
          hairs, translucent wing veins, single pollen grains, delicate petals, and fine typography all
          come through faithfully.
        </p>
        <GuideFrame caption="Macro detail held through an 8K upscale">
          <GuideImage className="w-full" src={upscale8k} alt="Bee on a flower with zoomed crops showing detail at 8K" aspectRatio="2100 / 686" />
        </GuideFrame>
      </GuideTab>
      <GuideTab title="Web search, video, and PDF">
        <p className={TAB_TEXT}>
          Tell Nano Banana&nbsp;3 where to look, what to pull, and how to visualize it:{' '}
          <code>[Source]</code> + <code>[What to pull]</code> + <code>[Visual format]</code>.
        </p>
        <p className={TAB_TEXT}><strong>Search-grounded infographic:</strong></p>
        <GuidePrompt description='Search for typical times and temperatures for fermenting, roasting, conching, and tempering single-origin dark chocolate, then design a 16:9 five-stage process slide titled "BEAN TO BAR", with rounded photo cards and the verified timings and temperatures under each stage.' />
        <p className={TAB_TEXT}><strong>Video or PDF:</strong> attach an MP4, a YouTube link, or a PDF, then prompt:</p>
        <GuidePrompt description="Turn the three Q3 growth drivers in this PDF into a clean 16:9 executive slide in #1A73E8 and #1F1F1F." />
        <GuideFrame caption="An infographic built from web search results">
          <GuideImage className="w-full" src={groundedInfographic} alt="Bean-to-bar chocolate process infographic with timings and temperatures" aspectRatio="2200 / 1263" />
        </GuideFrame>
      </GuideTab>
    </GuideTabs>

    <GuideCallout variant="warning">
      Turn on web search when you need live facts or real-world visual references, and always double-check generated dates, figures, and citations before publishing.
    </GuideCallout>

    {/* ──────────────── Quick Fixes ──────────────── */}
    <h2>Quick Fixes for Common Issues</h2>

    <table>
      <thead>
        <tr>
          <th>Problem</th>
          <th>Fix</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>An edit changed untouched areas</strong></td>
          <td>Add a keep clause. If it still drifts, circle the area or use a mask.</td>
        </tr>
        <tr>
          <td><strong>A shadow or remnant of the old object is left behind</strong></td>
          <td>Grow the mask slightly past the full silhouette, its shadow, and its reflection.</td>
        </tr>
        <tr>
          <td><strong>A cutout or layer shifted position</strong></td>
          <td>Leave the original aspect ratio unchanged, state &ldquo;keep exact original position and size,&rdquo; and switch to high thinking for layers.</td>
        </tr>
        <tr>
          <td><strong>People look plastic or pasted onto the background</strong></td>
          <td>Describe concrete skin texture (&ldquo;fine lines, pores, natural freckles, prominent film texture&rdquo;), vary pose and head angle across turns, and say how the scene&rsquo;s light bounces on skin, hair, and eyes.</td>
        </tr>
        <tr>
          <td><strong>Phantom light or unwanted logos</strong></td>
          <td>Name every light source (&ldquo;lit only by the amber lamp; no ceiling lights&rdquo;), add &ldquo;no logos, no extra text,&rdquo; and cut anything from the prompt you don&rsquo;t want drawn.</td>
        </tr>
        <tr>
          <td><strong>Quality softens across long chains</strong></td>
          <td>Branch variants one or two hops from a single sharp master, and upscale last.</td>
        </tr>
      </tbody>
    </table>

    {/* ──────────────── Go Further ──────────────── */}
    <h2>Go Further</h2>
    <p>
      Beyond retail and marketing, Nano Banana&nbsp;3 handles specialist visual work in a single
      prompt, such as seamless CAD wireframe-to-photo architectural splits for architecture, or
      multi-panel illustrated storyboards with locked character silhouettes and camera notes for film
      pre-visualization.
    </p>

    <GuideFrame caption="CAD wireframe to photoreal render in one image">
      <GuideImage className="w-full" src={cadToPhoto} alt="Architectural wireframe blending into a photorealistic building" aspectRatio="2200 / 1263" />
    </GuideFrame>
    <GuideFrame caption="Multi-panel storyboard with locked characters and camera notes">
      <GuideImage className="w-full" src={filmStoryboard} alt="Illustrated film storyboard panels with camera directions" aspectRatio="2200 / 1263" />
    </GuideFrame>

    <ul>
      <li><strong>Nano Banana 3 + Gemini:</strong> Apply shared brand guidelines across campaigns automatically, or orchestrate multi-step creative workflows.</li>
      <li><strong>Nano Banana 3 + Gemini Omni and Lyria:</strong> Make locked keyframes, storyboards, or decomposed layers in Nano Banana 3, animate them in Gemini Omni, and score them with Lyria.</li>
    </ul>
    <p className="text-sm">
      Example images from Google Cloud&rsquo;s{' '}
      <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer">Nano Banana 3 prompting guide</a>.
    </p>
  </article>
);

export default NanoGuide;
