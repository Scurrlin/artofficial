import React from 'react';
import {
  GuideFrame,
  GuideColumns,
  GuideCallout,
  GuideCodeBlock,
  GuideImage,
} from '../../components/guide';

const CLOUDINARY = 'https://res.cloudinary.com/dc8nheiuw/image/upload';
const CDN = `${CLOUDINARY}/guides/gpt-image-2-6`;

const footballLow = `${CDN}/paper-cut-football-effort-low.webp`;
const footballMedium = `${CDN}/paper-cut-football-effort-medium.webp`;
const footballHigh = `${CDN}/paper-cut-football-effort-high.webp`;
const fieldAndFlourSvg = `${CDN}/field-and-flour.svg`;
// Served as animated WebP at its native 512px: the shared width transforms would upscale the GIF to ~10 MB
const monkeyLantern = `${CLOUDINARY}/f_webp,fl_awebp,q_auto/guides/gpt-image-2-6/monkey-lantern.gif`;
const photorealism = `${CDN}/photorealism.webp`;
const infographicCoffee = `${CDN}/infographic-coffee-machine.webp`;
const threadAd = `${CDN}/thread-ad.webp`;
const logo = `${CDN}/logo-generation-1.webp`;
const worldKnowledge = `${CDN}/world-knowledge.webp`;
const comicReel = `${CDN}/comic-reel.webp`;
const uiFarmersMarket = `${CDN}/ui-farmers-market.webp`;
const cellularRespiration = `${CDN}/scientific-educational-cellular-respiration.webp`;
const marketSlide = `${CDN}/market-opportunity-slide.webp`;
const markupVaseInput = `${CDN}/markup-vase-input.webp`;
const markupVase = `${CDN}/markup-vase.webp`;
const infographicCoffeeSp = `${CDN}/infographic-coffee-machine-sp.webp`;
const pixels = `${CDN}/pixels.webp`;
const motorcycle = `${CDN}/motorcycle.webp`;
const womanInMuseum = `${CDN}/woman-in-museum.webp`;
const jacket = `${CDN}/jacket.webp`;
const tankTop = `${CDN}/tank-top.webp`;
const boots = `${CDN}/boots.webp`;
const outfit = `${CDN}/outfit.webp`;
const testWoman = `${CDN}/test-woman.webp`;
const testWoman2 = `${CDN}/test-woman-2.webp`;
const testWomanWithDog = `${CDN}/test-woman-with-dog.webp`;
const shampoo = `${CDN}/shampoo.webp`;
const extractProduct = `${CDN}/extract-product.webp`;
const drawings = `${CDN}/drawings.webp`;
const realisticValley = `${CDN}/realistic-valley.webp`;
const manWithBlueHat = `${CDN}/man-with-blue-hat.webp`;
const manWithNoFlower = `${CDN}/man-with-no-flower.webp`;
const scene = `${CDN}/scene.webp`;
const billboard = `${CDN}/billboard.webp`;
const billboardWinter = `${CDN}/billboard-winter.webp`;
const childrensBook1 = `${CDN}/childrens-book-illustration-1.webp`;
const childrensBook2 = `${CDN}/childrens-book-illustration-2.webp`;
const kitchen = `${CDN}/kitchen.webp`;
const kitchenChairs = `${CDN}/kitchen-chairs.webp`;
const holidayCard = `${CDN}/christmas-holiday-card-teddy.webp`;
const collectibleAirplane = `${CDN}/christmas-collectible-toy-airplane.webp`;

const PROSE = 'prose prose-lg prose-invert max-w-none prose-headings:text-white prose-p:text-white/80 prose-strong:text-white prose-code:bg-white/10 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-sm prose-code:text-white/90 prose-code:before:content-none prose-code:after:content-none prose-pre:bg-white/10 prose-pre:text-white/90 prose-a:text-[#6dadeb] prose-blockquote:border-[#6dadeb] prose-blockquote:text-white/70 prose-hr:border-white/20 prose-li:text-white/80 prose-th:text-white/90 prose-td:text-white/70 prose-thead:border-white/20 prose-tr:border-white/10';

const GptImageGuide = () => (
  <article className={PROSE}>
    <h1 className="gradient-knockout">GPT Image 2.6 Prompting Guide</h1>

    {/* ──────────────── 1. Overview ──────────────── */}
    <h2>1. Overview</h2>

    <GuideCallout variant="note">
      <strong>Art/official currently generates all images in a 1:1 square format at high quality. Any aspect-ratio requests in your prompt will not be considered.</strong>
    </GuideCallout>

    <p>
      <code>gpt-image-2.6-sunburst</code> is the full-size model in OpenAI&rsquo;s GPT Image 2.6 family, built for work where fine detail, precise layout, and accurate edits matter most. Its sibling, Flare, trades some of that detail for speed. Both models generate and edit images and can return transparent backgrounds. Every example in this guide was made with Sunburst.
    </p>
    <p>The core approach is simple: describe the image you want (subject, composition, style, constraints), say what must change and what must stay the same when editing, and refine one thing at a time.</p>

    {/* ──────────────── 2. Model Parameters ──────────────── */}
    <h2>2. Model Parameters</h2>
    <p>These settings live in the API request rather than in the prompt. They are listed here so the examples make sense. Art/official chooses them for you.</p>

    <table>
      <thead>
        <tr>
          <th>Parameter</th>
          <th>What it does</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code>model</code></td>
          <td><code>gpt-image-2.6-flare</code> or <code>gpt-image-2.6-sunburst</code>. Art/official uses Sunburst.</td>
        </tr>
        <tr>
          <td><code>quality</code></td>
          <td>How much fine detail the model can render, such as texture or small lettering: <code>auto</code>, <code>low</code>, <code>medium</code>, <code>high</code>, <code>xhigh</code>, or <code>max</code>.</td>
        </tr>
        <tr>
          <td><code>complexity</code></td>
          <td>How much the model plans before it renders: <code>low</code>, <code>medium</code>, or <code>high</code>. Both models use <code>high</code> when the field is left out.</td>
        </tr>
        <tr>
          <td><code>size</code></td>
          <td>Output dimensions in pixels: <code>auto</code> or a supported size such as 1024&times;1024 (square), 1536&times;1024 (landscape), or 1024&times;1536 (portrait).</td>
        </tr>
        <tr>
          <td><code>background</code></td>
          <td><code>auto</code>, <code>opaque</code>, or <code>transparent</code>. For a transparent PNG or WebP, check the decoded alpha channel. SVG output supports transparency too.</td>
        </tr>
        <tr>
          <td><code>output_format</code></td>
          <td><code>png</code>, <code>jpeg</code>, or <code>webp</code>, plus <code>svg</code> and <code>gif</code> for generations. Only JPEG and WebP support <code>output_compression</code>.</td>
        </tr>
        <tr>
          <td><code>markup</code></td>
          <td>On edits, a transparent PNG overlay with the same pixel dimensions as the first input image. See 5.1 Guide an Edit with Markup.</td>
        </tr>
      </tbody>
    </table>

    <p>For a complex layout, start with the default and check how the model placed labels and connected objects. To compare complexity levels, keep quality fixed. If the layout is right but small text is hard to read, compare quality settings at the same complexity (see 4.1 Compare Complexity).</p>
    <p>Custom sizes use multiples of 16 for both dimensions and an aspect ratio between 1:3 and 3:1. The landscape slide in 4.12 uses 1536&times;864.</p>

    {/* ──────────────── 3. Prompting Fundamentals ──────────────── */}
    <h2>3. Prompting Fundamentals</h2>
    <ul>
      <li><strong>Start with the result:</strong> Name the subject and what the image is for (a product photo, an ad, a diagram), then the composition. For longer requests, use labeled sections in the order scene &rarr; subject &rarr; details &rarr; constraints.</li>
      <li><strong>Pick a format you can maintain:</strong> Plain sentences, labeled sections, bullet lists, and JSON-like structures all work. No special syntax is required, so choose whatever is easiest to read and edit later.</li>
      <li><strong>Describe what is visible:</strong> Materials, colors, lighting, framing, and medium. Ask for &ldquo;photorealistic&rdquo; when you want a photograph. Camera and lens terms steer the look, but they don&rsquo;t simulate a real camera. For moody scenes (night, rain, neon), describe scale, atmosphere, and color instead of relying on mood words.</li>
      <li><strong>Direct people and actions:</strong> Say how much of the body is in frame, the relative scale, where the person is looking, and how they interact with objects, for example &ldquo;full body visible, feet included,&rdquo; &ldquo;looking down at the open book,&rdquo; or &ldquo;hands naturally gripping the handlebars.&rdquo;</li>
      <li><strong>Quote exact text:</strong> Put required wording in quotes, say where it goes and how it should look, and spell unusual words or brand names letter by letter. Ask for no extra text, then proofread the result. For small text, dense information, or several fonts, compare medium and high quality.</li>
      <li><strong>Separate changes from constraints:</strong> When editing, say &ldquo;change only X&rdquo; and list what must be preserved: identity, geometry, layout, lighting, labels. Name anything you don&rsquo;t want, such as extra text, logos, or watermarks. For precise local edits, also name the saturation, contrast, arrows, camera angle, and surrounding objects that must not change.</li>
      <li><strong>Give each reference a role:</strong> Number your input images and say what each one supplies (subject, style, clothing, background) and how they combine.</li>
      <li><strong>Iterate deliberately:</strong> Feed the last output back in, ask for one change, and repeat the details to keep. Phrases like &ldquo;same style as before&rdquo; carry context, but restate key constraints whenever the image starts to drift, and compare results before adding more instructions.</li>
    </ul>
    <p>Most examples below leave <code>complexity</code> at the model default. Adapt the prompts to your own images and requirements.</p>

    {/* ──────────────── 4. Generate Use Cases ──────────────── */}
    <h2>4. Generate Images</h2>

    {/* 4.1 Complexity */}
    <h3>4.1 Compare Complexity</h3>
    <p>When a prompt leaves design choices open, higher complexity gives the model more room to plan. This prompt names only the scene and the material, leaving the trophy, uniforms, and lettering up to the model. The same prompt was run once at each complexity level, with quality held at medium.</p>

    <GuideCodeBlock language="text">{`A premium handcrafted layered paper-cut illustration of a football team celebrating a championship victory inside a packed stadium.`}</GuideCodeBlock>

    <GuideColumns cols={3}>
      <GuideFrame caption="Low complexity">
        <GuideImage className="w-full" src={footballLow} alt="Paper-cut football team lifting a crowned trophy behind a CHAMPIONS banner" aspectRatio="2 / 3" />
      </GuideFrame>
      <GuideFrame caption="Medium complexity">
        <GuideImage className="w-full" src={footballMedium} alt="Paper-cut team with crests on their shirts lifting a laurel-wreathed trophy" aspectRatio="2 / 3" />
      </GuideFrame>
      <GuideFrame caption="High complexity">
        <GuideImage className="w-full" src={footballHigh} alt="Paper-cut players in blue jerseys with a CHAMPIONS sign moved into the stands" aspectRatio="2 / 3" />
      </GuideFrame>
    </GuideColumns>

    <p>Compare the trophy and where &ldquo;CHAMPIONS&rdquo; appears. Low puts a crown on the trophy. Medium decorates the cup with a laurel wreath and adds crests to the shirts. Both put a large banner in front of the team. At high, the sign moves into the stands, leaving the foreground to the players and the folds of their blue paper jerseys.</p>
    <ul>
      <li><strong>Fully specified designs:</strong> When the prompt already sets the layout, text, and style, higher complexity may make little visible difference.</li>
      <li><strong>Targeted edits:</strong> Start with low when you want to change one detail, and check that the surrounding details stay intact.</li>
    </ul>

    {/* 4.2 SVG */}
    <h3>4.2 Generate SVG Output</h3>
    <p>Request <code>output_format=&quot;svg&quot;</code> to get a vector logo you can scale or recolor by editing its paths. SVG output also supports a transparent background, so the mark picks up the color of whatever sits behind it. This example reuses the Field &amp; Flour bakery prompt from 4.7 Design a Reusable Logo below.</p>

    <GuideFrame caption="SVG output: loaf, wheat sprigs, and wordmark as editable vector paths" maxWidth={420} bg="white">
      <GuideImage className="w-full" src={fieldAndFlourSvg} alt="Field & Flour bakery logo as an SVG with a loaf between wheat sprigs" aspectRatio="1 / 1" objectFit="contain" />
    </GuideFrame>

    {/* 4.3 Looping GIF */}
    <h3>4.3 Generate a Looping GIF</h3>
    <p>With <code>output_format=&quot;gif&quot;</code>, the model returns a short animation. For a seamless loop, give the subject a starting pose to return to, describe one simple motion, and say whether the camera moves. </p>

    <GuideCodeBlock language="text">{`A little monkey in an olive-green hooded coat stands in a snowy pine forest at dusk. A wooden cabin glows in the background. The monkey holds a glowing amber paper lantern at chest height, slowly lifts it, looks up and blinks, then lowers it back to its starting pose. Keep the lantern in its hands and the camera still. Make the motion loop smoothly.`}</GuideCodeBlock>

    <GuideFrame caption="Nine frames at 200 ms each make a 1.8-second loop" maxWidth={360}>
      <img
        className="block w-full aspect-square"
        src={monkeyLantern}
        alt="A monkey in a green coat lifts a glowing lantern, blinks, and lowers it in front of a snowy cabin"
        width={512}
        height={512}
        loading="lazy"
        decoding="async"
      />
    </GuideFrame>

    {/* 4.4 Photorealism */}
    <h3>4.4 Control Style and Lighting</h3>
    <p>Describe a photograph through its subject, framing, light, and texture. Asking for real skin texture and worn materials, and ruling out heavy retouching, keeps the result candid rather than staged.</p>

    <GuideCodeBlock language="text">{`Create a photorealistic candid photograph of an elderly sailor standing on a small fishing boat.
He has weathered skin with visible wrinkles, pores, and sun texture, and a few faded traditional sailor tattoos on his arms.
He is calmly adjusting a net while his dog sits nearby on the deck. Shot like a 35mm film photograph, medium close-up at eye level, using a 50mm lens.
Soft coastal daylight, shallow depth of field, subtle film grain, natural color balance.
The image should feel honest and unposed, with real skin texture, worn materials, and everyday detail. No glamorization, no heavy retouching.`}</GuideCodeBlock>

    <GuideFrame caption="Candid portrait with natural skin and material texture" maxWidth={420}>
      <GuideImage className="w-full" src={photorealism} alt="Photorealistic elderly sailor repairing a net on a fishing boat" aspectRatio="2 / 3" />
    </GuideFrame>

    {/* 4.5 Infographic */}
    <h3>4.5 Explain a Process Visually</h3>
    <p>State the process, who the image is for, and what it should teach. With diagrams, check the labels and the relationships between parts, not just the look.</p>

    <GuideCodeBlock language="text">{`Create a detailed Infographic of the functioning and flow of an automatic coffee machine like a Jura.
From bean basket, to grinding, to scale, water tank, boiler, etc.
I'd like to understand technically and visually the flow.`}</GuideCodeBlock>

    <GuideFrame caption="Infographic of an automatic coffee machine" maxWidth={420}>
      <GuideImage className="w-full" src={infographicCoffee} alt="Infographic explaining how an automatic coffee machine works" aspectRatio="2 / 3" />
    </GuideFrame>

    {/* 4.6 Exact text */}
    <h3>4.6 Render Exact Text</h3>
    <p>Quote the copy and say how many times it should appear. Describe the audience and the visual treatment, and leave out instructions that don&rsquo;t serve the ad.</p>

    <GuideCodeBlock language="text">{`Give me a cool in culture ad / fashion shot for a brand called Thread.
It's a hip young street brand. The ad shows a group of friends hanging out together with the tagline "Yours to Create."
Make it feel like a polished campaign image for a youth streetwear audience: stylish, contemporary, energetic, and tasteful.
Use clean composition, strong color direction, natural poses, and premium fashion photography cues.
Render the tagline exactly once, clearly and legibly, integrated into the ad layout.
No extra text, no watermarks, no unrelated logos.`}</GuideCodeBlock>

    <GuideFrame caption="Streetwear campaign with the tagline rendered once" maxWidth={420}>
      <GuideImage className="w-full" src={threadAd} alt="Thread streetwear ad with the tagline Yours to Create" aspectRatio="2 / 3" />
    </GuideFrame>

    {/* 4.7 Logo */}
    <h3>4.7 Design a Reusable Logo</h3>
    <p>Describe the brand&rsquo;s personality and the shapes that define the mark, and ask for a silhouette that still reads on a small label or a large sign. Requesting a transparent background gives you a raster logo you can drop onto any surface.</p>

    <GuideCodeBlock language="text">{`Create an original, non-infringing logo for a company called Field & Flour, a local bakery.
The logo should feel warm, simple, and timeless. Use clean, vector-like shapes, a strong silhouette, and balanced negative space.
Favor simplicity over detail so it reads clearly at small and large sizes. Flat design, minimal strokes, no gradients unless essential.
Fully transparent background. Deliver a single centered logo with generous padding, clean alpha edges, and no solid backdrop, scenery, checkerboard, or watermark.`}</GuideCodeBlock>

    <GuideFrame caption="Raster logo with wheat framing a loaf above the wordmark" maxWidth={420} bg="white">
      <GuideImage className="w-full" src={logo} alt="Field & Flour bakery logo with golden wheat around a loaf" aspectRatio="2 / 3" />
    </GuideFrame>

    {/* 4.8 World Knowledge */}
    <h3>4.8 Use Historical and Real-World Context</h3>
    <p>A place and a date are often enough to set a scene. Here the model infers Woodstock without being told. It fills in context well, but check clothing, staging, and surroundings for accuracy.</p>

    <GuideCodeBlock language="text">{`Create a realistic outdoor crowd scene in Bethel, New York on August 16, 1969.
Photorealistic, period-accurate clothing, staging, and environment.`}</GuideCodeBlock>

    <GuideFrame caption="The model infers Woodstock from the date and location alone" maxWidth={420}>
      <GuideImage className="w-full" src={worldKnowledge} alt="Period-accurate crowd scene in Bethel, New York, August 1969" aspectRatio="2 / 3" />
    </GuideFrame>

    {/* 4.9 Comic */}
    <h3>4.9 Turn a Story into a Comic Strip</h3>
    <p>Break the story into one clear visual beat per panel. Concrete, action-focused descriptions translate into readable, well-paced panels.</p>

    <GuideCodeBlock language="text">{`Create a short vertical comic-style reel with 4 panels.
Panel 1: The owner leaves through the front door. The pet is framed in the window behind them, small against the glass, eyes wide, paws pressed high, the house suddenly quiet.
Panel 2: The door clicks shut. Silence breaks. The pet slowly turns toward the empty house, posture shifting, eyes sharp with possibility.
Panel 3: The house transformed. The pet sprawls across the couch like it owns the place, crumbs nearby, sunlight cutting across the room like a spotlight.
Panel 4: The door opens. The pet is seated perfectly by the entrance, alert and composed, as if nothing happened.`}</GuideCodeBlock>

    <GuideFrame caption="Four-panel comic from a single prompt" maxWidth={420}>
      <GuideImage className="w-full" src={comicReel} alt="Four-panel comic of a pet's day while the owner is away" aspectRatio="2 / 3" />
    </GuideFrame>

    {/* 4.10 UI */}
    <h3>4.10 Create an Interface Preview</h3>
    <p>Describe the product as if it already ships. Focus on layout, hierarchy, spacing, and real interface elements, and skip concept-art language so the result looks usable rather than sketched.</p>

    <GuideCodeBlock language="text">{`Create a realistic mobile app UI mockup for a local farmers market.
Show today's market with a simple header, a short list of vendors with small photos and categories, a small "Today's specials" section, and basic information for location and hours.
Design it to be practical, and easy to use. White background, subtle natural accent colors, clear typography, and minimal decoration.
It should look like a real, well-designed, beautiful app for a small local market.
Place the UI mockup in an iPhone frame.`}</GuideCodeBlock>

    <GuideFrame caption="Mobile app mockup in an iPhone frame" maxWidth={420}>
      <GuideImage className="w-full" src={uiFarmersMarket} alt="Farmers market mobile app UI mockup" aspectRatio="2 / 3" />
    </GuideFrame>

    {/* 4.11 Scientific */}
    <h3>4.11 Create Scientific and Educational Visuals</h3>
    <p>Write these like an instructional design brief: the audience, the lesson, the format, the labels it must include, and what to leave out. A flat, consistent icon style with clear arrows and generous white space makes the concept easy to scan. Dense labels benefit from higher quality.</p>

    <GuideCodeBlock language="text">{`Create a simple biology diagram titled "Cellular Respiration at a Glance" for high school students.

Show how glucose turns into energy inside a cell. Include glycolysis, the Krebs cycle, and the electron transport chain.
Use arrows to connect the steps, and label the main molecules: glucose, pyruvate, ATP, NADH, FADH2, CO2, O2, and H2O.
Make it look like a clean classroom handout or slide, with a white background, simple icons, clear labels, and easy-to-read text.

Avoid tiny text, extra decoration, or anything that makes the diagram hard to understand.`}</GuideCodeBlock>

    <GuideFrame caption="Classroom diagram of cellular respiration">
      <GuideImage className="w-full" src={cellularRespiration} alt="Labeled classroom diagram of cellular respiration" aspectRatio="3 / 2" />
    </GuideFrame>

    {/* 4.12 Slides */}
    <h3>4.12 Build Slides, Diagrams, and Charts</h3>
    <p>Treat the prompt as a spec for a deliverable, not a request for an illustration. Name the artifact, set the hierarchy, supply the real numbers and labels, and rule out decorative clutter and stock-photo styling.</p>

    <GuideCallout variant="warning">
      The figures and citations in this prompt are fictional. Check every number, and any the model adds, before using a generated slide.
    </GuideCallout>

    <GuideCodeBlock language="text">{`Create one pitch-deck slide titled **"Market Opportunity"** that feels like a real Series A fundraising slide from a YC-backed startup.

Use a clean white background, modern sans-serif typography like Inter, and a crisp, minimal layout. The slide should include:

* A TAM/SAM/SOM concentric-circle diagram in muted blues and grays
* Specific, believable market sizing numbers:
  * **TAM:** $42B
  * **SAM:** $8.7B
  * **SOM:** $340M
* A clean bar chart below showing market growth from **2021 to 2026**, with a subtle upward trend
* Small footnotes: **"AGI Research, 2024"** and **"Internal analysis"**
* A company logo placeholder in the bottom-right corner

The design should look like it belongs in a deck that actually raised money: highly readable text, clear data hierarchy, polished spacing, and professional startup-style visual language.

Avoid clip art, stock photography, gradients, shadows, decorative elements, or anything that feels generic or overdesigned.`}</GuideCodeBlock>

    <GuideFrame caption="Pitch-deck slide with sample market sizing">
      <GuideImage className="w-full" src={marketSlide} alt="Market Opportunity slide with TAM, SAM, SOM circles and a growth chart" aspectRatio="16 / 9" />
    </GuideFrame>

    {/* ──────────────── 5. Edit Use Cases ──────────────── */}
    <h2>5. Edit Images</h2>
    <p>If part of an image must stay pixel-identical, composite the approved edit back into the original.</p>

    {/* 5.1 Markup */}
    <h3>5.1 Guide an Edit with Markup</h3>
    <p>Draw a circle around the object you want to change, then describe the change in the prompt. Send the original photo as <code>image</code> and the circle on a transparent overlay of the same size as <code>markup</code>. The overlay applies only to the first input image, and any other images act as references. Leave out <code>mask</code> when you send markup.</p>

    <GuideCodeBlock language="text">{`Recolor the striped vase inside the red circle to solid cobalt blue ceramic. Keep its shape, the dried stems, and the rest of the kitchen unchanged. Remove the red circle from the finished photo.`}</GuideCodeBlock>

    <GuideColumns cols={2}>
      <GuideFrame caption="Input with markup circle">
        <GuideImage className="w-full" src={markupVaseInput} alt="Kitchen photo with a red circle around a striped vase" aspectRatio="4 / 3" />
      </GuideFrame>
      <GuideFrame caption="Output: vase recolored">
        <GuideImage className="w-full" src={markupVase} alt="Same kitchen with the vase now cobalt blue and no circle" aspectRatio="4 / 3" />
      </GuideFrame>
    </GuideColumns>

    <p>The vase turned cobalt blue, the dried stems stayed, and the red circle is gone. Compare the rest of the image with the original to check for other changes.</p>

    {/* 5.2 Translation */}
    <h3>5.2 Translate While Preserving Layout</h3>
    <p>The coffee-machine infographic from 4.5 is the input. Ask to replace its text while keeping the design unchanged, then check the translation and any words left in the original language.</p>

    <GuideCodeBlock language="text">{`Translate the text in the infographic to Spanish. Do not change any other aspect of the image.`}</GuideCodeBlock>

    <GuideColumns cols={2}>
      <GuideFrame caption="Original (English)">
        <GuideImage className="w-full" src={infographicCoffee} alt="Coffee machine infographic in English" aspectRatio="2 / 3" />
      </GuideFrame>
      <GuideFrame caption="Translated (Spanish)">
        <GuideImage className="w-full" src={infographicCoffeeSp} alt="Coffee machine infographic translated to Spanish" aspectRatio="2 / 3" />
      </GuideFrame>
    </GuideColumns>

    {/* 5.3 Style Transfer */}
    <h3>5.3 Transfer a Visual Style</h3>
    <p>Tell the model exactly what to borrow from the reference (its palette, texture, or medium) and describe the new subject separately.</p>

    <GuideCodeBlock language="text">{`Use the same style from the input image and generate a man riding a motorcycle on a white background.`}</GuideCodeBlock>

    <GuideColumns cols={2}>
      <GuideFrame caption="Input: style reference">
        <GuideImage className="w-full" src={pixels} alt="Pixel-art game screen used as a style reference" aspectRatio="2 / 3" />
      </GuideFrame>
      <GuideFrame caption="Output: style transferred">
        <GuideImage className="w-full" src={motorcycle} alt="Pixel-art man riding a motorcycle" aspectRatio="2 / 3" />
      </GuideFrame>
    </GuideColumns>

    {/* 5.4 Clothing */}
    <h3>5.4 Preserve Identity and Change Clothing</h3>
    <p>Lock everything about the person and allow only the clothing to change. The same pattern works whenever a product or object must stay recognizable through an edit.</p>

    <GuideCodeBlock language="text">{`Edit the image to dress the woman using the provided clothing images. Do not change her face, facial features, skin tone, body shape, pose, or identity in any way. Preserve her exact likeness, expression, hairstyle, and proportions. Replace only the clothing, fitting the garments naturally to her existing pose and body geometry with realistic fabric behavior. Match lighting, shadows, and color temperature to the original photo so the outfit integrates photorealistically, without looking pasted on. Do not change the background, camera angle, framing, or image quality, and do not add accessories, text, logos, or watermarks.`}</GuideCodeBlock>

    <GuideColumns cols={3}>
      <GuideFrame caption="Jacket">
        <GuideImage className="w-full" src={jacket} alt="Beige jacket clothing reference" aspectRatio="2 / 3" />
      </GuideFrame>
      <GuideFrame caption="Tank top">
        <GuideImage className="w-full" src={tankTop} alt="White tank top clothing reference" aspectRatio="2 / 3" />
      </GuideFrame>
      <GuideFrame caption="Boots">
        <GuideImage className="w-full" src={boots} alt="Gray boots clothing reference" aspectRatio="2 / 3" />
      </GuideFrame>
    </GuideColumns>
    <GuideColumns cols={2}>
      <GuideFrame caption="Original photo">
        <GuideImage className="w-full" src={womanInMuseum} alt="Woman in a museum, the identity reference" aspectRatio="2 / 3" />
      </GuideFrame>
      <GuideFrame caption="Virtual try-on result">
        <GuideImage className="w-full" src={outfit} alt="Same woman wearing the jacket, tank top, and boots" aspectRatio="2 / 3" />
      </GuideFrame>
    </GuideColumns>

    {/* 5.5 Combine references */}
    <h3>5.5 Combine References</h3>
    <p>Number the inputs, name the element to move, say where it goes, and list what must stay put.</p>

    <GuideCodeBlock language="text">{`Place the dog from the second image into the setting of image 1, right next to the woman, use the same style of lighting, composition and background. Do not change anything else.`}</GuideCodeBlock>

    <GuideColumns cols={3}>
      <GuideFrame caption="Image 1: scene">
        <GuideImage className="w-full" src={testWoman} alt="Woman in a street scene" aspectRatio="2 / 3" />
      </GuideFrame>
      <GuideFrame caption="Image 2: dog reference">
        <GuideImage className="w-full" src={testWoman2} alt="Woman with a dog" aspectRatio="2 / 3" />
      </GuideFrame>
      <GuideFrame caption="Output: composited">
        <GuideImage className="w-full" src={testWomanWithDog} alt="Dog placed beside the woman in the street scene" aspectRatio="2 / 3" />
      </GuideFrame>
    </GuideColumns>

    {/* 5.6 Transparent cutout */}
    <h3>5.6 Create a Transparent Product Cutout</h3>
    <p>Ask for an isolated subject in the prompt and set <code>background=&quot;transparent&quot;</code> in the request. Use PNG or WebP, keep the returned alpha channel, and leave out <code>output_compression</code> for PNG. A drawn checkerboard is not transparency. Repeat the transparency requirement on any follow-up edits.</p>

    <GuideCodeBlock language="text">{`Extract the product from the input image and isolate it on a fully transparent background.
Output: centered product, crisp silhouette, no halos/fringing.
Preserve product geometry and label legibility exactly.
Add only light polishing. Do not add a solid backdrop, checkerboard, scenery, or shadow.
Do not restyle the product; remove the background and preserve clean alpha transparency.`}</GuideCodeBlock>

    <GuideColumns cols={2}>
      <GuideFrame caption="Input: product photo">
        <GuideImage className="w-full" src={shampoo} alt="Original shampoo product photograph" aspectRatio="1 / 1" />
      </GuideFrame>
      <GuideFrame caption="Output: transparent cutout">
        <GuideImage className="w-full" src={extractProduct} alt="Shampoo bottle isolated on a transparent background" aspectRatio="1 / 1" objectFit="contain" />
      </GuideFrame>
    </GuideColumns>

    {/* 5.7 Drawing → Image */}
    <h3>5.7 Turn a Drawing into a Realistic Image</h3>
    <p>Treat the prompt as a spec: keep the sketch&rsquo;s layout and perspective, add realism through materials and lighting, and forbid new elements so the model doesn&rsquo;t reinterpret the drawing.</p>

    <GuideCodeBlock language="text">{`Turn this drawing into a photorealistic image.
Preserve the exact layout, proportions, and perspective.
Choose realistic materials and lighting consistent with the sketch intent.
Do not add new elements or text.`}</GuideCodeBlock>

    <GuideColumns cols={2}>
      <GuideFrame caption="Input: line drawing">
        <GuideImage className="w-full" src={drawings} alt="Line drawing of a river valley" aspectRatio="3 / 2" />
      </GuideFrame>
      <GuideFrame caption="Output: photorealistic render">
        <GuideImage className="w-full" src={realisticValley} alt="Photorealistic river valley rendered from the drawing" aspectRatio="3 / 2" />
      </GuideFrame>
    </GuideColumns>

    {/* 5.8 Object Removal */}
    <h3>5.8 Remove an Object</h3>
    <p>Name the one object to remove and keep everything around it, including the person, pose, lighting, and composition, so the edit stays local.</p>

    <GuideCodeBlock language="text">{`Remove the flower from man's hand. Do not change anything else.`}</GuideCodeBlock>

    <GuideColumns cols={2}>
      <GuideFrame caption="Original input">
        <GuideImage className="w-full" src={manWithBlueHat} alt="Man in a blue cap holding a flower" aspectRatio="2 / 3" />
      </GuideFrame>
      <GuideFrame caption="Flower removed">
        <GuideImage className="w-full" src={manWithNoFlower} alt="Same man with the flower removed" aspectRatio="2 / 3" />
      </GuideFrame>
    </GuideColumns>

    {/* 5.9 Insert Person */}
    <h3>5.9 Insert a Person into a Scene</h3>
    <p>Place someone in a new setting while keeping their identity. Ask for natural light and believable detail, describe their framing and gaze, and state which features must not change.</p>

    <GuideCodeBlock language="text">{`Generate a highly realistic action scene where this person is running away from a large, realistic brown bear attacking a campsite. The image should look like a real photograph someone could have taken, not an overly enhanced or cinematic movie-poster image.
She is centered in the image but looking away from the camera, wearing outdoorsy camping attire, with dirt on her face and tears in her clothing. She is clearly afraid but focused on escaping, running away from the bear as it destroys the campsite behind her.
The campsite is in Yosemite National Park, with believable natural details. The time of day is dusk, with natural lighting and realistic colors. Everything should feel grounded, authentic, and unstyled, as if captured in a real moment. Avoid cinematic lighting, dramatic color grading, or stylized composition.`}</GuideCodeBlock>

    <GuideColumns cols={2}>
      <GuideFrame caption="Input: reference person">
        <GuideImage className="w-full" src={womanInMuseum} alt="Woman in a museum, the identity reference" aspectRatio="2 / 3" />
      </GuideFrame>
      <GuideFrame caption="Output: placed in a new scene">
        <GuideImage className="w-full" src={scene} alt="Same woman running from a bear at a campsite" aspectRatio="2 / 3" />
      </GuideFrame>
    </GuideColumns>

    {/* ──────────────── 6. Refine Across Turns ──────────────── */}
    <h2>6. Refine an Image Across Turns</h2>
    <p>Generate, inspect, then feed the output back in. Keep each follow-up narrow so you can tell which change helped.</p>

    {/* 6.1 Billboard */}
    <h3>6.1 Create the Starting Image</h3>
    <p>The shampoo photo from 5.6 is the input for this billboard scene. Quote the headline exactly.</p>

    <GuideCodeBlock language="text">{`Create a realistic billboard mockup of the shampoo on a highway scene during sunset.
Billboard text (EXACT, verbatim, no extra characters):
"Fresh and clean"
Typography: bold sans-serif, high contrast, centered, clean kerning.
Ensure text appears once and is perfectly legible.
No watermarks, no logos.`}</GuideCodeBlock>

    {/* 6.2 Weather */}
    <h3>6.2 Change One Condition</h3>
    <p>Pass the billboard back in with a short follow-up that changes only the weather and time of day.</p>

    <GuideCodeBlock language="text">{`Make it look like a winter evening with snowfall.`}</GuideCodeBlock>

    <GuideColumns cols={2}>
      <GuideFrame caption="Turn 1: billboard at sunset">
        <GuideImage className="w-full" src={billboard} alt="Shampoo billboard on a highway at sunset" aspectRatio="2 / 3" />
      </GuideFrame>
      <GuideFrame caption="Turn 2: winter evening">
        <GuideImage className="w-full" src={billboardWinter} alt="Same billboard on a snowy evening" aspectRatio="2 / 3" />
      </GuideFrame>
    </GuideColumns>

    {/* 6.3 Character Consistency */}
    <h3>6.3 Keep a Character Consistent</h3>
    <p>For a book with many illustrations, first create a character reference, then reuse it in every new scene while repeating the character&rsquo;s defining details.</p>

    <p><strong>Step 1: Establish the character</strong> &mdash; lock appearance, proportions, outfit, and tone.</p>

    <GuideCodeBlock language="text">{`Create a children's book illustration introducing a main character.

Character:
A young, storybook-style hero inspired by a little forest outlaw,
wearing a simple green hooded tunic, soft brown boots, and a small belt pouch.
The character has a kind expression, gentle eyes, and a brave but warm demeanor.
Carries a small wooden bow used only for helping, never harming.

Theme:
The character protects and rescues small forest animals like squirrels, birds, and rabbits.

Style:
Children's book illustration, hand-painted watercolor look,
soft outlines, warm earthy colors, whimsical and friendly.
Proportions suitable for picture books (slightly oversized head, expressive face).

Constraints:
- Original character (no copyrighted characters)
- No text
- No watermarks
- Plain forest background to clearly showcase the character`}</GuideCodeBlock>

    <p><strong>Step 2: Continue the story</strong> &mdash; pass in the Step 1 image, describe a new scene, and repeat the appearance constraints.</p>

    <GuideCodeBlock language="text">{`Continue the children's book story using the same character.

Scene:
The same young forest hero is gently helping a frightened squirrel
out of a fallen tree after a winter storm.
The character kneels beside the squirrel, offering reassurance.

Character Consistency:
- Same green hooded tunic
- Same facial features, proportions, and color palette
- Same gentle, heroic personality

Style:
Children's book watercolor illustration,
soft lighting, snowy forest environment,
warm and comforting mood.

Constraints:
- Do not redesign the character
- No text
- No watermarks`}</GuideCodeBlock>

    <GuideColumns cols={2}>
      <GuideFrame caption="Step 1: character reference">
        <GuideImage className="w-full" src={childrensBook1} alt="Watercolor forest hero in a green hooded tunic" aspectRatio="2 / 3" />
      </GuideFrame>
      <GuideFrame caption="Step 2: story continuation">
        <GuideImage className="w-full" src={childrensBook2} alt="Same forest hero helping a squirrel in the snow" aspectRatio="2 / 3" />
      </GuideFrame>
    </GuideColumns>

    {/* ──────────────── 7. More Workflows ──────────────── */}
    <h2>7. More Workflows</h2>

    {/* 7.1 Interior */}
    <h3>7.1 Change Furniture in a Room</h3>
    <p>Swap a single piece of furniture while keeping the camera angle, lighting, shadows, and everything around it, so the edit reads as a real photo rather than a redesign.</p>

    <GuideCodeBlock language="text">{`In this room photo, replace ONLY the white chairs with chairs made of wood.
Preserve camera angle, room lighting, floor shadows, and surrounding objects.
Keep all other aspects of the image unchanged.
Photorealistic contact shadows and fabric texture.`}</GuideCodeBlock>

    <GuideColumns cols={2}>
      <GuideFrame caption="Original kitchen">
        <GuideImage className="w-full" src={kitchen} alt="Kitchen with white chairs" aspectRatio="4 / 3" />
      </GuideFrame>
      <GuideFrame caption="Chairs swapped to wood">
        <GuideImage className="w-full" src={kitchenChairs} alt="Kitchen with wooden chairs" aspectRatio="4 / 3" />
      </GuideFrame>
    </GuideColumns>

    {/* 7.2 Holiday card */}
    <h3>7.2 Design a Holiday Card</h3>
    <p>Describe the scene, emotional tone, materials, lighting, and the exact card copy. For a photographed-card look, mention paper layers, fibers, folds, and soft studio light.</p>

    <GuideCodeBlock language="text">{`Create a Christmas holiday card illustration.

Scene:
a cozy Christmas scene with an old teddy bear sitting inside a keepsake box, slightly worn fur, soft stitching repairs, placed near a window with falling snow outside. The scene suggests the child has grown up, but the memories remain.

Mood:
Warm, nostalgic, gentle, emotional.

Style:
Premium holiday card photography, soft cinematic lighting,
realistic textures, shallow depth of field,
tasteful bokeh lights, high print-quality composition.

Constraints:
- Original artwork only
- No trademarks
- No watermarks
- No logos

Include ONLY this card text (verbatim):
"Merry Christmas — some memories never fade."`}</GuideCodeBlock>

    <GuideFrame caption="Holiday card with in-image text" maxWidth={420}>
      <GuideImage className="w-full" src={holidayCard} alt="Holiday card with a teddy bear in a keepsake box by a snowy window" aspectRatio="2 / 3" />
    </GuideFrame>

    {/* 7.3 Collectible */}
    <h3>7.3 Design Collectible Merchandise</h3>
    <p>Use product photography cues (materials, packaging, print clarity) to explore merch concepts, and keep designs original and non-infringing.</p>

    <GuideCodeBlock language="text">{`Create a collectible action figure of a vintage-style toy propeller airplane with rounded wings, a front-mounted spinning propeller, slightly worn paint edges, classic childhood proportions, designed as a nostalgic holiday collectible, in blister packaging.

Concept:
A nostalgic holiday collectible inspired by the simple toy airplanes
children used to play with during winter holidays.
Evokes warmth, imagination, and childhood wonder.

Style:
Premium toy photography, realistic plastic and painted metal textures,
studio lighting, shallow depth of field,
sharp label printing, high-end retail presentation.

Constraints:
- Original design only
- No trademarks
- No watermarks
- No logos

Include ONLY this packaging text (verbatim):
"Christmas Memories Edition"`}</GuideCodeBlock>

    <GuideFrame caption="Collectible toy in blister packaging" maxWidth={420}>
      <GuideImage className="w-full" src={collectibleAirplane} alt="Vintage toy airplane collectible in holiday blister packaging" aspectRatio="2 / 3" />
    </GuideFrame>

    {/* ──────────────── Check the Result ──────────────── */}
    <h2>8. Check the Result</h2>
    <p>Before you use an image, check it against your requirements:</p>
    <ul>
      <li>Can you read every word, and does it match the requested text? Are diagram labels and relationships correct?</li>
      <li>Do identities, product shapes, labels, and reference details stay intact?</li>
      <li>Did the edit change only what you asked for?</li>
      <li>If you need transparency, does the decoded file actually contain transparent pixels?</li>
    </ul>
    <p className="text-sm">
      Examples from OpenAI&rsquo;s{' '}
      <a href="https://developers.openai.com/api/docs/guides/image-prompting" target="_blank" rel="noopener noreferrer">GPT Image 2.6 prompting guide</a>.
    </p>
  </article>
);

export default GptImageGuide;
