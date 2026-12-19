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

const Formula = ({ parts }) => (
  <p>
    <strong>Formula:</strong>{' '}
    {parts.map((part, i) => (
      <React.Fragment key={part}>
        {i > 0 && ' + '}
        <code>[{part}]</code>
      </React.Fragment>
    ))}
  </p>
);

const NanoGuide = () => (
  <article className={PROSE}>
    <h1 className="gradient-knockout">Nano Banana 3 Prompting Guide</h1>
    <p>
      <em>
        Nano Banana&nbsp;3 is Google&rsquo;s most capable image model so far. It understands the
        separate objects, depth layers, lettering, and brand details inside a picture, which makes
        it far easier to change one thing without disturbing the rest. This guide walks through the
        prompt patterns that get the most out of it.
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
      <li><strong>Precise edits:</strong> Change one region by describing it, by drawing circles and arrows on the image, or with a mask that freezes everything outside it.</li>
      <li><strong>Transparent cutouts:</strong> Stickers, logos, and isolated products on real transparency, including soft shadows and fine edges.</li>
      <li><strong>Layer decomposition:</strong> Split a finished image into a clean background plus separate transparent layers you can move, edit, or animate.</li>
      <li><strong>Layered SVG with editable text:</strong> Ads, posters, and slides whose headlines and numbers stay editable after generation.</li>
      <li><strong>Color and font control:</strong> Exact HEX colors, named or uploaded reference fonts, and labels that wrap correctly around 3D packaging.</li>
      <li><strong>Long editing sessions:</strong> Faces, products, and room geometry hold steady across many rounds of edits.</li>
      <li><strong>Up to 8K and real-world grounding:</strong> Native 1K and 2K output with upscaling to 8K, plus visuals grounded in web search, video, or PDFs.</li>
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
          <td>Standard images, transparent PNG cutouts, multi-layer PNG stacks, and layered SVGs with editable text</td>
        </tr>
        <tr>
          <td><strong>Resolutions</strong></td>
          <td>1K and 2K native, upscaling to 4K and 8K</td>
        </tr>
        <tr>
          <td><strong>Aspect ratios</strong></td>
          <td>14 presets, including 1:1, 4:5, 16:9, 9:16, and 21:9, plus custom ratios like 2:1</td>
        </tr>
        <tr>
          <td><strong>Thinking levels</strong></td>
          <td>Minimal for quick drafts, medium (default) for everyday work, high for dense text, fine detail, and aligned layers</td>
        </tr>
        <tr>
          <td><strong>Live data</strong></td>
          <td>Grounded in Gemini&rsquo;s world knowledge and web search</td>
        </tr>
        <tr>
          <td><strong>Trust &amp; safety</strong></td>
          <td>C2PA Content Credentials + SynthID watermark</td>
        </tr>
      </tbody>
    </table>

    {/* ──────────────── Basics ──────────────── */}
    <h2>Prompting Basics</h2>
    <ul>
      <li>
        <strong>Write a scene, not a keyword list:</strong> Build the prompt as{' '}
        <code>[Subject]</code> + <code>[Action]</code> + <code>[Location/context]</code> +{' '}
        <code>[Composition]</code> + <code>[Style]</code>, in full sentences.
      </li>
      <li>
        <strong>Brief it like a photographer:</strong> For realism, name the camera, lens, film
        stock, and light, ask for natural imperfections such as pores and fabric creases, and add a
        short list of looks to avoid (airbrushing, HDR, CGI sheen).
      </li>
      <li>
        <strong>Direct the light and mood:</strong> Changing only the lighting, surface, and film
        cues can move the same product through completely different campaign moods.
      </li>
      <li>
        <strong>Control optics and style separately:</strong> From one approved image, you can change
        the focal length or the art medium while keeping the person&rsquo;s likeness and outfit fixed.
      </li>
      <li>
        <strong>Prefer positive framing:</strong> Say &ldquo;empty cobblestone street&rdquo; rather
        than &ldquo;no cars.&rdquo; Save negatives for clean exclusions (&ldquo;no logos&rdquo;) and
        removals (&ldquo;remove the mug&rdquo;).
      </li>
    </ul>

    <GuidePrompt description="A matte ceramic espresso cup with a thin gold rim sits on a travertine counter, steam curling off fresh crema in soft morning window light. Low angle, cup in the left third, open space on the right for text." />

    {/* ──────────────── Four Habits ──────────────── */}
    <h2>Four Habits for Better Prompts</h2>
    <ul>
      <li><strong>Finish every edit with a keep clause:</strong> List what must not change, for example &ldquo;keep the walls, lighting, rug, and camera angle identical; change nothing else.&rdquo;</li>
      <li><strong>Point at one thing clearly:</strong> Refer to it by position (&ldquo;the lamp on the left&rdquo;), by image number (&ldquo;image 2&rdquo;), or by a colored mark (&ldquo;circled in red&rdquo;). Use a mask when nearby pixels must not move.</li>
      <li><strong>Turn on the matching mode:</strong> When your tool offers a transparency, SVG, or upscale option, switch it on and repeat the request in the prompt.</li>
      <li><strong>Branch from a master, upscale last:</strong> Draft at 1K&ndash;2K, make variants one or two steps from your best image instead of long chains, and upscale at the very end.</li>
    </ul>

    <GuideCallout variant="tip">
      If an edit keeps changing areas you didn&rsquo;t ask about, the keep clause is usually the missing piece.
    </GuideCallout>

    {/* ──────────────── Frameworks ──────────────── */}
    <h2>Seven Prompting Frameworks</h2>

    {/* ── 1. Precise edits ── */}
    <h3>1. Precise Edits: Prompt, Sketch, or Mask</h3>
    <p>
      Use the lightest control that does the job: words alone for color, material, or finish swaps;
      drawn marks to show placement; a mask when a product, face, or layout must stay locked.
    </p>

    <GuideTabs>
      <GuideTab title="Prompt">
        <Formula parts={['Change', 'Target', 'Material/color details', 'Keep clause']} />
        <GuidePrompt description="Re-cover the cobalt sofa in warm terracotta bouclé (#C86D49) and replace the green marble plinth with honed travertine. Leave the glass lamp, vases, terrazzo floor, daylight, and camera angle exactly as they are." />
      </GuideTab>
      <GuideTab title="Sketch">
        <Formula parts={['Annotated image', 'Meaning of each mark', 'Remove all marks', 'Keep clause']} />
        <GuidePrompt description="Move the leather lounge chair inside the dashed blue circle over to the window where the blue arrow points, turned toward the coffee table. Swap the wooden cube circled in red for a brushed-chrome arc floor lamp. Erase every drawn mark and match the room's daylight and shadows." />
      </GuideTab>
      <GuideTab title="Mask">
        <Formula parts={['Base image', 'Same-size mask', 'Product reference', 'What fills the mask', 'Keep clause']} />
        <GuidePrompt description="Inside the mask only, replace the jeans with the pleated black wool midi skirt from image 2. Keep the leather coat, the pose, and the concrete steps unchanged." />
      </GuideTab>
    </GuideTabs>

    <GuideFrame caption="Top: inputs. Bottom: results for a prompt edit, a sketch edit, and a mask edit">
      <GuideImage className="w-full" src={preciseEdits} alt="Three before-and-after pairs: a sofa recolor, a sketched furniture move, and a masked skirt swap" aspectRatio="2200 / 927" />
    </GuideFrame>

    <GuideCallout variant="tip">
      Cover the old object&rsquo;s shadow and reflection in the mask too, with a little margin, so nothing is left behind. Keep mask edits at 2K or below and upscale afterward.
    </GuideCallout>

    {/* ── 2. Transparency ── */}
    <h3>2. Transparent Images and Cutouts</h3>
    <p>
      Create isolated products, stickers, and logos on real transparency, or pull individual items
      out of a lifestyle photo.
    </p>
    <Formula parts={['Subject or extraction target', 'Transparent background', 'Border, margin, and edges', 'Reconstruction rule']} />

    <GuideTabs>
      <GuideTab title="Extraction">
        <GuidePrompt description="Pull every clothing item out of this street-style photo onto a transparent background. Rebuild any hidden parts as if on an invisible mannequin, with crisp edges and no cast shadow." />
        <GuideFrame caption="Garments extracted from one photo onto transparency">
          <GuideImage className="w-full" src={transparentCutouts} alt="Street-style photo with each garment extracted as a separate transparent cutout" aspectRatio="2200 / 1070" />
        </GuideFrame>
      </GuideTab>
      <GuideTab title="Die-cut stickers">
        <GuidePrompt description='Matte vinyl die-cut sticker: a round cobalt (#1626C7) and white badge with a small vermilion (#FF4D00) dot, reading "99.99% UPTIME" and "GLOBAL CLOUD", with a thick even white contour. Crisp edges, generous margin, transparent background, no cast shadow.' />
        <GuideFrame caption="A set of stickers generated on transparency">
          <GuideImage className="w-full" src={transparentStickers} alt="Six die-cut stickers on a transparent checkerboard" aspectRatio="2200 / 905" />
        </GuideFrame>
      </GuideTab>
    </GuideTabs>

    <GuideCallout variant="tip">
      Leave out words like &ldquo;floor&rdquo; or &ldquo;plinth,&rdquo; which fight the transparency. Ask for &ldquo;no cast shadow&rdquo; for clean assets, or a &ldquo;soft, semi-transparent contact shadow&rdquo; when you want them ready to drop in. Mention gaps that should stay see-through, like the inside of a handle.
    </GuideCallout>

    {/* ── 3. Layers ── */}
    <h3>3. Layer Decomposition</h3>
    <p>
      Break a finished image into a cleanly filled background and aligned transparent layers. Hidden
      text or scenery behind the foreground gets rebuilt, so you can rearrange the design or animate
      it without generating again.
    </p>
    <Formula parts={['Decompose this image', 'Clean background', 'Named layers', 'Rebuild hidden parts', 'Preserve positions']} />

    <GuideTabs>
      <GuideTab title="Ad remix">
        <GuidePrompt description='Split this poster into 4 aligned layers on the original canvas: (1) the plaster wall and window shadow, cleanly filled in; (2) only the "MOTION" headline, with the letters hidden behind the shoe restored; (3) only the floating shoe; (4) the small corner text. Keep every layer at its exact original position and size.' />
        <GuideFrame caption="A finished ad split into editable layers, then recomposed">
          <GuideImage className="w-full" src={layerAd} alt="Shoe ad separated into background, headline, product, and text layers" aspectRatio="2200 / 1510" />
        </GuideFrame>
      </GuideTab>
      <GuideTab title="Parallax layers">
        <GuidePrompt description="Split this game key art into 4 aligned depth layers for parallax: (1) sky, mountains, and valley with the bridge, traveler, and trees removed; (2) only the stone bridge, with the arch behind the traveler rebuilt; (3) only the traveler and the cliff ledge; (4) only the foreground pine and ferns. Keep original positions and scale." />
        <GuideFrame caption="Key art separated into depth layers for a parallax effect">
          <GuideImage className="w-full" src={layerParallax} alt="Fantasy landscape separated into four depth layers" aspectRatio="2200 / 927" />
        </GuideFrame>
      </GuideTab>
    </GuideTabs>

    <GuideCallout variant="tip">
      Name every object or plane you want on its own layer; anything unnamed stays in the background. Ask outright for hidden areas to be restored, and use high thinking so layers stay in place instead of coming back enlarged and centered.
    </GuideCallout>

    {/* ── 4. SVG ── */}
    <h3>4. Layered SVG with Editable Text</h3>
    <p>
      Generate a design, or convert an existing one, into an SVG with live text and movable image
      layers. Headlines, stats, and translations can then be changed in a design tool with no new
      generations.
    </p>
    <Formula parts={['Layered design + format', 'Each quoted text string + its role', 'Font and HEX colors', 'Clean imagery']} />

    <GuidePrompt description='Turn this portrait of a man in over-ear headphones into a layered 16:9 ad with editable text. On the left, in warm white (#FAF5EE) Google Sans Display: headline "In your own world." and a smaller line beneath it, "Noise-canceling headphones". Leave the subject, room, and lighting untouched. No other text.' />

    <GuideFrame caption="Ads and slides with live, editable text layers">
      <GuideImage className="w-full" src={layeredSvg} alt="Layered SVG ad and slide with editable text layers called out" aspectRatio="2200 / 1272" />
    </GuideFrame>

    <GuideCallout variant="tip">
      Say &ldquo;layered&rdquo; and &ldquo;editable text&rdquo; explicitly, and quote each piece of copy with its role (headline, stat, button). Stick to standard or web fonts; proprietary fonts fall back to the closest match.
    </GuideCallout>

    {/* ── 5. Brand ── */}
    <h3>5. Brand Control: Colors, Packaging, Fonts, and Localization</h3>
    <p>
      Swap vague words like &ldquo;brand red&rdquo; or &ldquo;clean serif&rdquo; for HEX values,
      named fonts, uploaded type specimens, or flat label artwork that the model wraps onto 3D
      packaging.
    </p>

    <GuideTabs>
      <GuideTab title="HEX colors">
        <GuidePrompt description="Step 1: Wrap the label from image 2 around the blank can in image 1, printed in satin #E2F13B with cobalt #1626C7 text. Leave the silver lid bare and let the lettering bend under the water droplets.">
          Step 2: Branch new flavors in one step, each with its own HEX color, including a crushed can with the lettering creased across the dents.
        </GuidePrompt>
        <GuideFrame caption="A flat label wrapped onto cans, then branched into exact HEX flavors">
          <GuideImage className="w-full" src={hexBrandColors} alt="Drink cans in several exact brand colors, one crushed" aspectRatio="2200 / 1074" />
        </GuideFrame>
      </GuideTab>
      <GuideTab title="Font matching">
        <GuidePrompt description='Re-set only the words "NEXT" and "RISE" in image 1 in the heavy slab serif shown in image 2. Keep their size, color, and lighting identical.' />
        <GuideFrame caption="Headline re-set to match an uploaded type specimen">
          <GuideImage className="w-full" src={fontMatching} alt="Poster headline before and after matching a slab-serif font specimen" aspectRatio="1600 / 386" />
        </GuideFrame>
      </GuideTab>
      <GuideTab title="Localization">
        <GuidePrompt description="Translate every piece of English text on this slide into Spanish, including the tiny label printed on the aluminum dial. Keep the grid, the orange knob, and the shadow identical." />
        <GuideFrame caption="One slide localized while the layout and product stay fixed">
          <GuideImage className="w-full" src={localization} alt="Product slide shown in English and translated versions" aspectRatio="2200 / 1543" />
        </GuideFrame>
      </GuideTab>
    </GuideTabs>

    <GuideCallout variant="tip">
      For packaging, start from an evenly lit blank product and a flat label, then describe the surface: curve or creases, ink finish, bare metal rims, condensation. Quote product terms in translations, and use high thinking for curved text.
    </GuideCallout>

    {/* ── 6. Multi-turn ── */}
    <h3>6. Long Editing Sessions and Multi-Turn Consistency</h3>
    <p>
      Nano Banana&nbsp;3 keeps room geometry, product proportions, brand colors, and likeness stable
      across many edits, so you can work through client revisions step by step or grow one idea into
      a full brand.
    </p>
    <Formula parts={['One clear addition or revision', 'Keep clause locking the camera and earlier edits']} />

    <GuideTabs>
      <GuideTab title="Design session">
        <p>
          Starting from an empty shell, each turn adds one thing: an espresso bar, shelving,
          seating, plants and pendant lights, a cushion swap, morning styling, and finally evening
          light. Every turn ends with the same instruction:
        </p>
        <GuidePrompt description="Keep the exact camera angle, window frames, walls, and everything placed so far identical. Change nothing else." />
        <GuideFrame caption="Eight turns from one fixed camera angle">
          <GuideImage className="w-full" src={multiTurnSession} alt="Eight stages of a cafe interior built up turn by turn from an empty room" aspectRatio="1927 / 2200" />
        </GuideFrame>
      </GuideTab>
      <GuideTab title="Spark to brand">
        <p>
          Two light references, a texture and color &ldquo;spark&rdquo; plus a locked logo, branch
          into a campaign poster, an unfolded box dieline with exact quoted text, store signage, and
          a matching product line.
        </p>
        <GuideFrame caption="One mood reference and one logo grown into a brand system">
          <GuideImage className="w-full" src={sparkToBrand} alt="Fragrance brand system: poster, dieline, signage, and product line" aspectRatio="2200 / 1063" />
        </GuideFrame>
      </GuideTab>
    </GuideTabs>

    <GuideCallout variant="tip">
      Make one change per turn so earlier details stay sharp and rollbacks are easy. Quote every word that should appear on packaging, and give each reference image a numbered role so its background or lighting doesn&rsquo;t leak in.
    </GuideCallout>

    {/* ── 7. 8K + grounding ── */}
    <h3>7. 8K Output and Real-World Grounding</h3>

    <GuideTabs>
      <GuideTab title="8K upscaling">
        <p>
          Once a 1K&ndash;2K image is approved, upscale it to 4K or 8K. Upscaling makes no creative
          changes and needs no prompt, so fine detail such as hairs, veins, and small type comes
          through faithfully.
        </p>
        <GuideFrame caption="Macro detail held through an 8K upscale">
          <GuideImage className="w-full" src={upscale8k} alt="Bee on a flower with zoomed crops showing detail at 8K" aspectRatio="2100 / 686" />
        </GuideFrame>
      </GuideTab>
      <GuideTab title="Search, video & PDF">
        <p>
          Tell the model where to look, what to pull out, and how to show it:{' '}
          <code>[Source]</code> + <code>[What to pull]</code> + <code>[Visual format]</code>.
        </p>
        <GuidePrompt description='Look up typical times and temperatures for fermenting, roasting, conching, and tempering single-origin dark chocolate, then design a five-stage process slide titled "BEAN TO BAR" with a photo card and the verified figures under each stage.' />
        <GuideFrame caption="An infographic built from web search results">
          <GuideImage className="w-full" src={groundedInfographic} alt="Bean-to-bar chocolate process infographic with timings and temperatures" aspectRatio="2200 / 1263" />
        </GuideFrame>
      </GuideTab>
    </GuideTabs>

    <GuideCallout variant="warning">
      Turn on web search when you need current facts, and always double-check generated dates, figures, and citations before publishing.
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
          <td><strong>An edit changed areas you didn&rsquo;t mention</strong></td>
          <td>Add a keep clause. If it still drifts, circle the area or use a mask.</td>
        </tr>
        <tr>
          <td><strong>A shadow or bit of the old object remains</strong></td>
          <td>Grow the mask past the full outline, shadow, and reflection.</td>
        </tr>
        <tr>
          <td><strong>A cutout or layer moved</strong></td>
          <td>Keep the original aspect ratio, ask to &ldquo;keep exact original position and size,&rdquo; and use high thinking.</td>
        </tr>
        <tr>
          <td><strong>People look plastic or pasted in</strong></td>
          <td>Describe real skin texture, vary pose and head angle between turns, and say how the scene&rsquo;s light falls on skin and hair.</td>
        </tr>
        <tr>
          <td><strong>Stray lights or unwanted logos</strong></td>
          <td>Name every light source, and add &ldquo;no logos, no extra text.&rdquo;</td>
        </tr>
        <tr>
          <td><strong>Quality softens over a long chain</strong></td>
          <td>Branch variants one or two steps from a sharp master, and upscale last.</td>
        </tr>
      </tbody>
    </table>

    {/* ──────────────── Go Further ──────────────── */}
    <h2>Go Further</h2>
    <p>
      The same patterns carry into specialist work, such as splitting a CAD wireframe into a
      photoreal architectural render, or drawing multi-panel film storyboards with consistent
      characters and camera notes.
    </p>

    <GuideFrame caption="CAD wireframe to photoreal render in one image">
      <GuideImage className="w-full" src={cadToPhoto} alt="Architectural wireframe blending into a photorealistic building" aspectRatio="2200 / 1263" />
    </GuideFrame>
    <GuideFrame caption="Multi-panel storyboard with locked characters and camera notes">
      <GuideImage className="w-full" src={filmStoryboard} alt="Illustrated film storyboard panels with camera directions" aspectRatio="2200 / 1263" />
    </GuideFrame>

    <p>
      Pair Nano Banana&nbsp;3 with Gemini to apply brand guidelines across a campaign, or animate its
      keyframes and layers in Gemini Omni and score them with Lyria.
    </p>
    <p className="text-sm">
      Example images from Google Cloud&rsquo;s{' '}
      <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer">Nano Banana 3 prompting guide</a>.
    </p>
  </article>
);

export default NanoGuide;
