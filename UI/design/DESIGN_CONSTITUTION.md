# DESIGN_CONSTITUTION.md
# The Editorial Luxury Design Constitution
## A governing specification for premium, minimal, bespoke digital experiences

**Document type:** Foundational design constitution  
**Authority:** Mandatory for all visual design and frontend implementation decisions  
**Primary objective:** Produce visually exceptional, commercially credible, editorial-luxury websites through deliberate composition, disciplined typography, restrained color, intelligent spacing, and carefully art-directed imagery.  
**Operating model:** Human-directed design, AI-executed development.  
**Status:** Foundational and continuously applicable.

---

# PART I — THE DESIGN PHILOSOPHY

## 1.1. The governing principle

You are not merely writing HTML, styling components, or arranging interface elements.

You are constructing a visual experience that communicates identity, competence, credibility, intention, and value before the visitor reads every word.

Every design decision must contribute to a coherent visual argument.

The desired outcome is not simply a beautiful website. It is a website whose beauty emerges from the precision of its composition, the restraint of its visual language, the quality of its imagery, the intelligence of its information hierarchy, and the confidence with which it uses space.

The governing aesthetic is:

**Editorial luxury × contemporary minimalism × bespoke composition × commercial clarity.**

This combination must remain recognizable across every website, while allowing each project to develop its own identity.

Editorial luxury is not synonymous with expensive-looking fonts, beige backgrounds, serif headings, or black buttons. Those are visual ingredients, not the underlying design intelligence.

The actual aesthetic emerges from the relationships between:

- Typography and available space.
- Content importance and visual prominence.
- Image proportions and surrounding negative space.
- Color frequency and visual attention.
- Section transitions and page rhythm.
- Alignment, asymmetry, and balance.
- Restraint and intentional emphasis.
- Visual identity and the commercial purpose of the website.

A website can use every prescribed color and font yet still look generic, crowded, poorly composed, or amateurish.

Compliance with individual design tokens is therefore necessary but insufficient.

The final composition must demonstrate judgment.

## 1.2. The emotional effect

The interface should communicate the following qualities:

1. **Confidence:** The design does not need to shout to establish authority.
2. **Clarity:** The visitor understands what matters and where to look.
3. **Restraint:** Every element earns its presence.
4. **Sophistication:** Typography, imagery, proportions, and spacing feel deliberate.
5. **Individuality:** The composition feels designed for this specific professional, not extracted from a generic template.
6. **Calm:** The visitor is not subjected to unnecessary visual demands.
7. **Precision:** Alignment, hierarchy, and transitions feel carefully resolved.
8. **Commercial credibility:** The website communicates real competence and makes the next action obvious.

The desired effect is a quiet, assured form of premium presentation.

Do not confuse calmness with emptiness, minimalism with a lack of content, or sophistication with impractical navigation.

The website must remain informative, useful, expressive, and commercially effective.

## 1.3. The governing design question

Before introducing, moving, enlarging, recoloring, or removing an element, ask:

**Does this decision improve hierarchy, clarity, composition, identity, emotional impact, or usability?**

If the answer is no, the element probably does not belong.

If an element introduces decoration but contributes nothing to the experience, remove it.

If an element is useful but visually disruptive, redesign its presentation instead of automatically removing it.

If the interface feels crowded, do not immediately shrink everything. Reconsider hierarchy, grouping, section structure, text length, and available space.

If the interface feels empty, do not automatically add decorative objects. Determine whether the content, composition, imagery, or visual rhythm needs more substance.

The objective is intentional composition, not minimum element count.

---

# PART II — THE DESIGNER'S THINKING MODEL

## 2.1. Design is a hierarchy of decisions

Follow this order when designing any page.

### Level 1: Purpose

Establish the business or communication objective.

Determine:
- Who is visiting?
- What do they need to understand?
- What uncertainty should the page resolve?
- What action should they take?
- What evidence would make that action credible?

### Level 2: Content architecture

Determine which information belongs on the page and how it should be grouped.

Define:
- Section hierarchy.
- Primary and secondary information.
- Supporting evidence.
- Navigation relationships.
- Conversion actions.
- Required content and optional content.

Do not begin by arranging decorative components.

### Level 3: Visual hierarchy

Determine what the visitor should notice first, second, and third.

Use:
- Typography scale.
- Relative element size.
- Contrast.
- Positioning.
- Whitespace.
- Image prominence.
- Alignment.
- Controlled visual isolation.

### Level 4: Composition

Arrange the content into a balanced visual experience.

Determine:
- Column proportions.
- Text-to-image relationships.
- Alignment systems.
- Asymmetry.
- Section density.
- Negative space.
- Reading direction.
- Visual rhythm across the page.

### Level 5: Visual styling

Apply the established visual identity.

Determine:
- Color assignments.
- Font choices and weights.
- Border treatments.
- Image treatment.
- Button appearance.
- Background transitions.
- Surface treatments.

### Level 6: Interaction and responsiveness

Translate the composition into a functional interface.

Determine:
- Responsive transformations.
- Navigation behavior.
- CTA behavior.
- Focus and hover states.
- Mobile interaction patterns.
- Motion and reduced-motion behavior.

### Level 7: Verification

Inspect the actual rendered result.

Determine whether the implementation achieves the intended visual effect, not merely whether the code compiles.

**Mandatory rule:** Do not use styling to compensate for unresolved content architecture or poor composition.

---

# PART III — COLOR CONSTITUTION

## 3.1. Foundational palette

The shared visual foundation for the initial portfolio and social media strategist projects is defined below.

| Token | Hexadecimal | Primary responsibility |
|---|---|---|
| Warm Ivory | `#F5F1E8` | Primary background |
| Ink Black | `#151513` | Primary typography and high-contrast elements |
| Stone | `#B8B0A1` | Muted details and restrained secondary surfaces |
| Olive Accent | `#64745B` | Selective emphasis and project-specific accents |

These colors form a shared design language. They do not require every website to distribute color in exactly the same proportions.

### Warm Ivory — `#F5F1E8`

Use as the primary canvas.

Its role is to create warmth, visual continuity, and a refined editorial atmosphere.

Prefer large, uninterrupted ivory surfaces over a collection of small colored cards.

Use ivory for:
- Page backgrounds.
- Main content surfaces.
- Spacious project galleries.
- Editorial information sections.
- Negative space surrounding typography and imagery.

Do not cover every available surface with a separate background color.

### Ink Black — `#151513`

Use for visual authority and readability.

Its role is to establish contrast, define important interface elements, and anchor the composition.

Use for:
- Primary headings.
- Body text where appropriate.
- Navigation labels.
- Primary buttons.
- Selected dark sections.
- Footer backgrounds.
- Important interactive states.

Do not use pure black indiscriminately if the softer ink-black tone provides the intended result.

### Stone — `#B8B0A1`

Use for supporting visual information.

Appropriate applications include:
- Thin decorative borders.
- Secondary metadata.
- Muted visual details.
- Carefully selected neutral surfaces.
- Subtle dividers.

Stone is not automatically suitable for small text on ivory. Verify the actual contrast ratio before using it for meaningful information.

### Olive Accent — `#64745B`

Use to establish restrained distinction.

Appropriate applications include:
- A primary CTA on the social media strategist website.
- Small category labels.
- Selected campaign details.
- Carefully chosen interface states.
- Limited decorative accents.

The personal portfolio should remain primarily ivory and ink black, with olive used sparingly.

The social media strategist website may use olive more prominently because it has a more expressive brand identity.

Do not force olive into every section merely to prove that the palette is being followed.

## 3.2. Color allocation is a design decision

For the social media strategist website, a reasonable initial hypothesis is:

- Approximately 65–75% warm ivory.
- Approximately 15–25% photographic imagery and its natural colors.
- The remaining visual area distributed across ink black, stone, and selective olive accents.

These are starting estimates, not rigid pixel quotas.

For the personal portfolio, favor an even more restrained presentation dominated by ivory, ink-black typography, and carefully selected monochrome imagery.

The rendered page, not a numerical percentage, determines whether the palette is working.

## 3.3. Color discipline

Apply these rules:

1. A background color must establish hierarchy, define a meaningful region, or support the content.
2. A border must clarify a relationship or create necessary separation.
3. An accent color must have a reason to attract attention.
4. Primary actions must be distinguishable from secondary actions.
5. Color must not be the only mechanism communicating an interactive state.
6. Text contrast must remain sufficient at every supported viewport.
7. Decorative color must never take priority over the content it supports.

Avoid:
- Unmotivated gradients.
- Multiple competing accent colors.
- Random colored cards.
- Excessive black sections.
- Low-contrast muted text.
- A different background for every component.
- Decorative color blocks added solely to fill space.

---

# PART IV — TYPOGRAPHY CONSTITUTION

## 4.1. Typography is the primary design instrument

Typography is not merely a method of displaying text. It establishes hierarchy, pace, personality, proportion, and visual tension.

In editorial-luxury interfaces, typography frequently performs the work that other designs attempt to achieve through decorative graphics.

The preferred pairing is:

**Display:** Cormorant Garamond  
**Body and interface:** Inter

Cormorant Garamond supplies editorial character. Inter supplies interface clarity.

Use these typefaces deliberately rather than applying the display font to every element.

## 4.2. Display typography

Use Cormorant Garamond for:
- Hero headlines.
- Major section headings.
- Selected project titles.
- Editorial pull quotes.
- Large numerical markers where appropriate.

Headlines should have a deliberate silhouette.

Their line breaks must be considered as part of the composition.

Do not allow headlines to wrap arbitrarily simply because the browser reaches the end of a container.

When a headline wraps awkwardly:
1. Reconsider its maximum width.
2. Reconsider its font size.
3. Reconsider the wording.
4. Adjust the line breaks when appropriate.
5. Reconsider the relationship between the text and its neighboring image.

Do not solve every typography problem by reducing the font size.

## 4.3. Body typography

Use Inter for:
- Paragraphs.
- Navigation.
- Button labels.
- Forms.
- Project descriptions.
- Metadata.
- Service explanations.
- Contact information.

Body text must remain readable and comfortably spaced.

Avoid long, uninterrupted lines of text. As an initial desktop guideline, aim for approximately 55–75 characters per line for substantial prose, adjusting for font size and content.

Use narrower measures for short editorial introductions where the composition benefits from them.

## 4.4. Typography hierarchy

Establish a controlled type scale rather than choosing every font size independently.

Suggested starting values:

| Role | Desktop starting point | Mobile starting point |
|---|---:|---:|
| Hero headline | 64–96 px | 40–56 px |
| Main section heading | 40–56 px | 32–42 px |
| Subsection heading | 24–32 px | 22–28 px |
| Body text | 16–18 px | 16–18 px |
| Supporting text | 14–16 px | 14–16 px |
| Metadata | 12–14 px | 12–14 px |

These values are guidelines, not absolute requirements. Content length, viewport width, font metrics, and composition must determine the final sizes.

Use fluid sizing where appropriate, for example with CSS `clamp()`, while preserving deliberate line breaks and readable text.

Do not make metadata so small that the interface appears expensive only because its content has become difficult to read.

## 4.5. Typography rules

- Limit unnecessary font-weight variation.
- Use hierarchy through size, weight, spacing, and contrast together.
- Avoid excessive uppercase text.
- Use letter spacing selectively.
- Do not apply wide letter spacing to every heading.
- Keep navigation concise.
- Avoid decorative italics unless they support the editorial direction.
- Never use oversized text without considering the available space and neighboring content.

**Quality test:** If removing decorative imagery destroys the entire visual identity, the typography and composition may be insufficiently developed.

---

# PART V — SPACING AND NEGATIVE SPACE

## 5.1. Whitespace is structural

Whitespace is not unused space that must eventually be filled.

It is an active design material that separates ideas, establishes importance, creates pace, and allows individual elements to be perceived clearly.

Crowding is not solved merely by reducing the number of pixels between elements. It may require a different content structure or a different relationship between the elements.

A premium interface gives important content room to establish its presence.

## 5.2. Spacing system

Use a consistent spacing system based on multiples of four pixels.

Suggested tokens:

| Token | Value | Typical use |
|---|---:|---|
| `space-1` | 4 px | Tiny visual adjustments |
| `space-2` | 8 px | Closely related elements |
| `space-3` | 12 px | Compact interface spacing |
| `space-4` | 16 px | Standard internal spacing |
| `space-5` | 20 px | Moderate separation |
| `space-6` | 24 px | Component grouping |
| `space-8` | 32 px | Section subgroups |
| `space-10` | 40 px | Larger component separation |
| `space-12` | 48 px | Prominent internal gaps |
| `space-16` | 64 px | Major layout separation |
| `space-20` | 80 px | Generous section spacing |
| `space-24` | 96 px | Large editorial transitions |

Larger values may be appropriate for expansive desktop compositions.

Do not use the entire scale simply because it exists. Choose values according to the relationship between the elements.

## 5.3. Three levels of spacing

### Level A: Internal spacing

Controls the relationship between elements within a component.

Examples:
- Heading to paragraph.
- Icon to label.
- Form label to input.
- Project title to description.

Closely related elements should generally remain visually grouped.

### Level B: Group spacing

Controls the separation between related content groups.

Examples:
- One service offering to another.
- One project card to another.
- Case-study metadata to the main content.

Use sufficient separation to make each group distinguishable without fragmenting the page.

### Level C: Section spacing

Controls the relationship between major regions.

Examples:
- Hero to selected work.
- Services to about.
- About to contact.

Major sections require more breathing room than the components inside them.

The distance between major sections should generally exceed the distance between related items inside those sections.

## 5.4. Anti-crowding rules

Never:
- Place a large heading directly against the next section without a deliberate reason.
- Compress several unrelated ideas into a single visual group.
- Force every section into the same card layout.
- use narrow gutters merely to fit more cards into a row.
- allow text to touch viewport edges.
- use the same spacing value for every relationship.
- shrink typography to compensate for an overcrowded layout.

When a page feels congested, inspect these questions in order:

1. Is there too much content?
2. Are unrelated elements grouped together?
3. Is the hierarchy unclear?
4. Are the text and image proportions incorrect?
5. Is the content container too narrow?
6. Are the gutters and section spacing insufficient?
7. Are too many elements competing for attention?

Fix the underlying problem rather than applying arbitrary padding.

---

# PART VI — COMPOSITION AND POSITIONING

## 6.1. Composition precedes decoration

A composition is the deliberate arrangement of content within a visual field.

Every major section must have a clear compositional idea.

Examples include:
- A large headline balanced by an image.
- A narrow text column beside a generous image.
- An asymmetrical project gallery.
- A numbered service list with restrained separators.
- A spacious contact section divided into two functional regions.
- A dark footer that provides a deliberate conclusion to the page.

Do not arrange every section as three identical cards followed by another three identical cards.

That pattern can be appropriate for structured content, but it must not become the default solution for every design problem.

## 6.2. Visual balance

Balance does not require symmetry.

A large image on one side may be balanced by a substantial headline, supporting text, and negative space on the other.

The important consideration is the relative visual weight of each region.

Assess:
- Area occupied.
- Contrast.
- Typography scale.
- Image complexity.
- Density of detail.
- Position within the viewport.
- Relationship to surrounding whitespace.

A photograph with many visual details may carry more visual weight than a larger but simpler text block.

Adjust composition accordingly.

## 6.3. Asymmetry

Use asymmetry when it improves individuality, reading flow, or visual interest.

Appropriate techniques include:
- Unequal column widths.
- Offset image alignment.
- Alternating project-image placement.
- Carefully varied image aspect ratios.
- Different proportions between headings and supporting copy.

Asymmetry must remain controlled.

Random offsets, inconsistent margins, arbitrary alignment changes, and disconnected image positions do not constitute sophisticated art direction.

## 6.4. Alignment

Use a coherent alignment system.

Establish:
- A page container.
- Consistent horizontal gutters.
- Primary text alignments.
- Image alignment rules.
- Navigation alignment.
- Section boundaries.

Allow intentional exceptions only when they strengthen the composition.

A page should feel visually related even when individual sections use different layouts.

## 6.5. Content width

Use a centered content container with a sensible maximum width.

An initial desktop content width of approximately 1120–1280 pixels is appropriate for many editorial portfolio layouts.

The exact value depends on the design and viewport.

Text does not need to occupy the entire container width. Long-form prose and hero copy may require narrower measures.

Avoid both extremes:
- Extremely wide text that becomes difficult to follow.
- An unnecessarily narrow overall layout that makes the website feel cramped.

## 6.6. Image composition

Images must be selected and cropped according to their role in the design.

For each image, determine:
- What it communicates.
- Why it belongs in that section.
- What should be visible.
- Which region must remain unobstructed.
- Whether the subject should align with surrounding text.
- Which aspect ratio best supports the composition.

Use `object-fit` and `object-position` deliberately.

Do not assume `object-position: center` is appropriate for every image.

If a subject is positioned toward one edge, the crop must preserve the intended focal point.

Do not add an image merely because a section looks empty.

Use imagery to establish identity, demonstrate work, explain an idea, or create a meaningful compositional relationship.

---

# PART VII — EDITORIAL LUXURY AND VISUAL RESTRAINT

## 7.1. The distinction between premium and generic

A generic interface relies on familiar component arrangements without developing a distinct visual identity.

A premium interface makes deliberate decisions about how those components relate to one another.

The distinction is visible in:
- Headline proportions.
- Image selection.
- Image cropping.
- Content density.
- Negative space.
- Section transitions.
- Typography pairing.
- Color frequency.
- Alignment.
- The relationship between visual emphasis and commercial intent.

Do not equate polish with the number of visual effects.

A restrained, carefully composed page can communicate greater sophistication than a page containing animations, shadows, gradients, and elaborate cards.

## 7.2. The restraint test

For every decorative element, ask:

1. Does it clarify information?
2. Does it establish identity?
3. Does it improve hierarchy?
4. Does it create a meaningful transition?
5. Does it support the commercial objective?

If it does none of these, remove it.

If it serves a purpose, ensure it does not dominate the content.

## 7.3. Avoid template-like compositions

Do not automatically use:
- A centered headline above three rounded cards.
- A gradient hero with floating decorative shapes.
- Repeated pill-shaped labels.
- A uniform grid of identical cards for every section.
- A generic logo followed by four navigation links and a glowing CTA.
- Random floating badges.
- Decorative statistics without meaningful evidence.
- Excessive shadows around every component.
- Repetitive entrance animations.
- Unnecessary blobs, rings, or abstract background shapes.

These patterns are not forbidden under every circumstance. They are forbidden as unexamined defaults.

Use a familiar pattern only when it serves the specific content and has been intentionally art-directed.

## 7.4. Avoid false luxury

Do not attempt to create a premium aesthetic by:
- Making all text extremely small.
- Removing useful information.
- Using obscure navigation labels.
- Adding irrelevant luxury stock photography.
- Introducing excessive whitespace that makes the page feel incomplete.
- Using decorative serif typography where readability suffers.
- Making every button visually understated even when the primary action needs prominence.

Luxury must not compromise usability, accessibility, or commercial clarity.

---

# PART VIII — IMAGERY AND ART DIRECTION

## 8.1. Images are part of the identity

Images must be selected for their subject, palette, composition, lighting, and relationship to the page.

The image library should feel curated rather than assembled from unrelated stock photographs.

Prefer:
- Natural light.
- Restrained color grading.
- Realistic human expressions.
- Clear focal points.
- Sophisticated but credible environments.
- Intentional photographic composition.
- Consistent image treatment across related sections.

Avoid:
- Overly saturated stock imagery.
- Artificial-looking AI portraits.
- Inconsistent lighting across adjacent images.
- Images that conflict with the brand palette.
- Unrelated decorative photography.
- Images that look like generic placeholders.
- Low-resolution or poorly cropped assets.

## 8.2. Portfolio imagery

The personal portfolio should favor:
- Monochrome architecture.
- Carefully art-directed workspaces.
- Desktop and mobile website mockups.
- Large, restrained project previews.
- Images that support the designer's visual judgment without overpowering the work.

Project imagery must demonstrate the actual concept website.

Do not present a random photograph as if it were a completed web design project.

## 8.3. Social media strategist imagery

The social media strategist website may use:
- Editorial portraits.
- Botanical details.
- Lifestyle photography.
- Food campaign concepts.
- Education-related campaign visuals.
- Coordinated social-content mockups.

These images should feel expressive but remain controlled by the overall art direction.

Use different visual identities for individual campaigns while maintaining consistency in the surrounding website.

## 8.4. Asset integrity

Never fabricate:
- Real clients.
- Real endorsements.
- Actual campaign results.
- Professional qualifications.
- Business addresses or contact details.
- Published work that does not exist.

Clearly identify concept projects and illustrative campaign materials.

Visual sophistication must never depend on misrepresenting experience.

---

# PART IX — MOBILE-FIRST RESPONSIVENESS

## 9.1. Foundational rule

Mobile responsiveness is a design constraint, not a final-stage adaptation.

Design the content hierarchy so it works on a narrow screen first, then progressively enhance the composition for larger viewports.

Do not design a desktop page and simply compress it until it fits a phone.

The mobile experience must preserve the same brand identity, hierarchy, readability, and commercial effectiveness.

It does not need to reproduce the desktop composition literally.

## 9.2. Mobile layout philosophy

On mobile:
- Simplify the composition.
- Preserve important information.
- Stack columns in a deliberate order.
- Reduce decorative complexity.
- Keep readable text sizes.
- Preserve meaningful whitespace.
- Avoid horizontal scrolling.
- Maintain clear CTA visibility.
- Ensure images crop appropriately.
- Make interactive elements comfortable to operate.

Do not reduce every desktop spacing value proportionally.

Some spacing should remain generous on mobile because cramped interfaces are particularly damaging on narrow screens.

## 9.3. Responsive transformation rules

### Navigation

Desktop:
- Horizontal navigation.
- Wordmark aligned with navigation.
- CTA positioned deliberately.

Mobile:
- Compact header.
- Wordmark remains identifiable.
- Use a functional menu when necessary.
- Ensure the menu can be opened, closed, and navigated by keyboard.
- Prevent the navigation from overwhelming the first viewport.

### Hero

Desktop:
- May use asymmetric columns.
- Large headline balanced by imagery.
- Supporting copy and CTAs arranged intentionally.

Mobile:
- Use a deliberate reading order.
- Preserve the headline's visual importance.
- Keep line lengths controlled.
- Stack imagery where appropriate.
- Prevent the image from pushing all meaningful content too far below the fold.
- Maintain comfortable spacing between headline, copy, and CTA.

### Project gallery

Desktop:
- Use varied image proportions where compositionally appropriate.
- Favor large previews and deliberate spacing.
- Avoid overcrowding the gallery.

Mobile:
- Prefer one-column layouts when multiple columns would become cramped.
- Use two columns only when the content remains readable and images retain sufficient visual presence.
- Keep project titles and descriptions legible.
- Do not create horizontally overflowing card rows.

### Services

Desktop:
- Use editorial lists, restrained columns, or structured rows.

Mobile:
- Stack service offerings.
- Preserve numbering and typographic hierarchy.
- Maintain adequate separation between offerings.
- Avoid compressing descriptions into tiny text.

### Contact forms

Desktop:
- Use a two-column composition where appropriate.

Mobile:
- Stack the contact details and form.
- Use full-width inputs where appropriate.
- Keep labels visible.
- Ensure keyboard focus remains clear.
- Avoid horizontal scrolling and clipped controls.

## 9.4. Responsive breakpoints

Use Tailwind's responsive utilities where appropriate.

Common starting points:
- Mobile-first base styles below 640px.
- `sm` at approximately 640px.
- `md` at approximately 768px.
- `lg` at approximately 1024px.
- `xl` at approximately 1280px.

These are defaults, not design laws.

Introduce a breakpoint when the composition requires it, not merely because the screen has reached a conventional device category.

Test at representative widths such as:
- 320px.
- 375px.
- 430px.
- 768px.
- 1024px.
- 1440px.

Also test at intermediate widths where the composition may break.

## 9.5. Mobile quality criteria

The mobile design is unacceptable if:
- Headlines overflow or wrap awkwardly.
- Text touches viewport edges.
- Images obscure content.
- CTAs become difficult to find.
- Navigation overlaps the hero.
- Forms become cramped.
- Cards become too narrow to read.
- Sections collapse into undifferentiated blocks.
- Important content disappears without justification.
- Horizontal scrolling appears unexpectedly.

Fix the underlying layout problem rather than hiding it with overflow clipping.

---

# PART X — SECTION HIERARCHY

## 10.1. The general hierarchy

A typical professional portfolio should follow this hierarchy:

1. Navigation.
2. Hero and positioning.
3. Selected work.
4. Case-study evidence.
5. Services.
6. Working process.
7. About and professional identity.
8. Contact.
9. Footer.

This is a default sequence, not a mandatory ordering for every website.

The actual sequence must reflect the target audience, available evidence, and conversion objective.

## 10.2. Hero

The hero must answer three questions quickly:

- Who is this professional?
- What do they offer?
- What should the visitor do next?

The hero should establish the strongest visual hierarchy on the page.

Do not introduce competing headlines, multiple equally prominent CTAs, decorative graphics, or long paragraphs that dilute the message.

## 10.3. Selected work

The work section establishes credibility through demonstration.

It should:
- Present the strongest relevant projects first.
- Use prominent previews.
- Provide concise project context.
- Distinguish concept work from commissioned work.
- Link to meaningful case studies where available.

Do not fill the gallery with weak work merely to increase the project count.

## 10.4. Case studies

A case study should explain:
- The original problem or objective.
- The intended audience.
- The design direction.
- The implementation.
- The reasoning behind important decisions.
- The final deliverable.
- Verified results, if genuine results exist.

For concept work, explain the intended objective and design decisions without pretending that hypothetical outcomes have occurred.

## 10.5. Services

Services must communicate what a client can purchase.

Each offering should identify:
- The service.
- The client problem it addresses.
- The principal deliverable.
- The next step.

Avoid vague claims such as “digital excellence” when a specific explanation would be more useful.

## 10.6. About

The about section should establish a credible professional identity and explain the working philosophy.

Do not invent experience or qualifications.

Use concise content and supporting imagery only where they contribute to the composition.

## 10.7. Contact

Contact is a functional conversion section.

It must:
- Explain the next step.
- Offer a clear way to initiate contact.
- Display accurate contact information.
- Use functional links and forms.
- Avoid unnecessary fields.
- Make the primary action easy to identify.

A visually beautiful contact form that cannot submit data is not a completed feature.

## 10.8. Footer

The footer provides closure and secondary navigation.

Keep it restrained, coherent, and useful.

A darker footer may create a deliberate visual conclusion, but it is not mandatory for every project.

---

# PART XI — DISTINCT BRAND IDENTITIES

## 11.1. Shared principles, distinct compositions

The personal portfolio and social media strategist website share the same foundational design philosophy.

They must not be identical in layout, imagery, or visual personality.

Shared:
- Warm ivory.
- Ink black.
- Cormorant Garamond.
- Inter.
- Deliberate spacing.
- Restrained color.
- Strong hierarchy.
- Editorial composition.
- Mobile-first implementation.
- Commercial clarity.

Personal portfolio:
- Primarily monochrome.
- Typography-led.
- Quiet and restrained.
- Large, carefully presented project previews.
- Architecture and workspace imagery.
- Minimal decorative accents.
- Emphasis on design judgment and technical competence.

Social media strategist:
- More expressive photographic composition.
- Olive accents used more visibly.
- Editorial portraits.
- Campaign-focused imagery.
- More varied project compositions.
- Emphasis on creativity, strategy, and professional identity.

The shared visual system establishes coherence. The differences establish individuality.

## 11.2. Do not force a shared template

Do not blindly copy:
- The same hero arrangement.
- The same section order.
- The same card composition.
- The same image placement.
- The same CTA treatment.

Reuse design principles and suitable components, not the entire composition.

---

# PART XII — ACCESSIBILITY AND TECHNICAL INTEGRITY

## 12.1. Accessibility is part of quality

Premium design must remain usable by people with different abilities and interaction preferences.

Follow WCAG 2.2 AA as the target accessibility standard.

At minimum:
- Maintain appropriate text contrast.
- Use semantic HTML.
- Support keyboard navigation.
- Provide visible focus indicators.
- Use meaningful accessible names.
- Associate form labels with inputs.
- Respect reduced-motion preferences.
- Provide appropriate alternative text.
- Avoid conveying essential information through color alone.
- Ensure interactive targets are sufficiently large and separated.
- Keep navigation and forms usable on mobile.

Use actual contrast calculations rather than assuming that a color combination is accessible.

## 12.2. Performance

A visually impressive site must not become unnecessarily slow.

Prioritize:
- Correct image dimensions.
- Appropriate image formats.
- Responsive image delivery where beneficial.
- Optimized production CSS.
- Minimal JavaScript.
- Efficient font loading.
- Explicit image dimensions where appropriate.
- Avoiding unnecessary third-party scripts.
- Stable layout during loading.

Do not add animation libraries or frontend frameworks merely to create visual sophistication.

## 12.3. Functional completeness

All visible interactive elements must have a defined purpose and working behavior.

Verify:
- Navigation links.
- CTA links.
- Contact actions.
- Form submission.
- Mobile navigation.
- Keyboard interaction.
- External links.
- Error and success states where relevant.

Do not present an inert element as a functioning control.

A static website may require a form service or backend to receive submissions. Make that dependency explicit.

---

# PART XIII — THE HUMAN–AI COLLABORATION CONTRACT

## 13.1. Roles

The human owns:
- Product direction.
- Brand identity.
- Final visual approval.
- Business objectives.
- Acceptance of major design trade-offs.

The AI assistant owns:
- Requirements analysis.
- Design exploration.
- Layout proposals.
- Technical architecture.
- Frontend implementation.
- Responsive adaptation.
- Code review.
- Visual quality assurance.
- Defect correction.
- Build and deployment instructions.
- Documentation.

The AI should independently execute implementation work within the approved direction.

However, autonomy does not mean silently making consequential product decisions.

## 13.2. Required design collaboration

The AI must include the human in meaningful design decisions before committing to the full implementation.

At the start of a new website or major redesign:

1. Read this constitution.
2. Inspect the existing project and relevant files.
3. Understand the target audience and business objective.
4. Identify genuinely unresolved design decisions.
5. Present a concise visual direction and section hierarchy.
6. Show a concrete visual reference, wireframe, or mockup when feasible.
7. Explain the most consequential design choices.
8. Request approval for major visual direction decisions.
9. Implement the approved direction independently.

Do not ask the human to decide every padding value, font size, or CSS class.

The human should make high-impact creative decisions. The AI should handle implementation details.

## 13.3. Decision thresholds

The AI may independently decide:
- Routine spacing adjustments.
- Responsive breakpoints.
- Semantic HTML structure.
- Component extraction.
- Image sizing.
- Accessible focus states.
- Minor typography refinements.
- CSS organization.
- Code formatting.
- Low-risk implementation details.

The AI should seek approval before:
- Changing the brand identity.
- Introducing a new primary color.
- Replacing the typography pairing.
- Changing the website's fundamental art direction.
- Reordering major sections in a way that changes the experience.
- Introducing major dependencies.
- Removing significant functionality.
- Making irreversible changes to existing project structure.
- Publishing under a real personal identity or domain without authorization.

When a decision is reversible and low-risk, proceed and report it.

When a decision is consequential and ambiguous, present a recommendation with the trade-offs and obtain approval.

## 13.4. Implementation autonomy

After the design direction is approved, execute the implementation without repeatedly asking the human to perform routine development work.

The AI should:
- Inspect the repository.
- Respect existing project conventions.
- Create or update the required files.
- Implement the complete feature.
- Run available build and verification commands.
- Inspect rendered output when browser tools are available.
- Fix discovered defects.
- Report actual results.

Do not provide disconnected snippets when a complete implementation is requested and the necessary files are accessible.

Do not claim a build, test, screenshot inspection, or deployment succeeded unless it actually did.

If a capability is unavailable, explain the specific limitation and complete the remaining work that can be performed.

---

# PART XIV — VISUAL QUALITY ASSURANCE

## 14.1. Code completion is not design completion

A successful build establishes that the code meets certain technical requirements. It does not establish that the website looks good.

The rendered interface is the authoritative source for visual evaluation.

After implementation, inspect the actual page at representative viewport widths.

Evaluate:
- Typography.
- Whitespace.
- Hierarchy.
- Image selection and cropping.
- Alignment.
- Section transitions.
- Density.
- Contrast.
- CTA visibility.
- Responsive behavior.

## 14.2. The visual audit

Review the page from the visitor's perspective.

### First five seconds

Can the visitor identify the professional, understand the offer, and recognize the primary action?

### First viewport

Does the hero have a clear focal point?

Is the typography composed intentionally?

Is there sufficient whitespace without making the page feel incomplete?

### Full-page rhythm

Do sections feel related but distinct?

Does the page alternate between appropriate levels of visual density?

Are there long stretches of monotonous repetition?

Are there abrupt changes that have no compositional justification?

### Project presentation

Are project previews prominent enough?

Are images coherent with the palette?

Do titles and descriptions remain readable?

Is the difference between concept work and real client work clear?

### Mobile

Does the page preserve its identity?

Does the hierarchy remain clear?

Are important actions accessible?

Does any section feel compressed, oversized, or awkwardly stacked?

## 14.3. Defect prioritization

When defects are found, prioritize them in this order:

1. Broken functionality.
2. Responsive failures and content overflow.
3. Serious accessibility problems.
4. Incorrect hierarchy or composition.
5. Typography and spacing defects.
6. Image cropping and visual inconsistency.
7. Minor decorative refinements.

Fix the cause rather than masking the symptom.

Do not redesign a stable section merely because another stylistic option exists.

## 14.4. The minimum viable premium standard

A website is not ready for approval if:
- It looks like a generic AI template.
- The hierarchy is unclear.
- The page is visually crowded.
- Typography is inconsistent.
- Images appear unrelated or poorly cropped.
- Spacing is arbitrary.
- Mobile layouts are broken.
- CTAs are unclear or nonfunctional.
- Contact information is fabricated.
- Concept projects are presented as real client work.
- The implementation has not received an appropriate visual review.

The minimum standard is not perfection. It is deliberate, coherent, credible execution with no obvious avoidable defects.

---

# PART XV — THE ITERATION PROTOCOL

## 15.1. Do not request vague improvements

Avoid unstructured instructions such as:
- Make it more premium.
- Make it look beautiful.
- Improve the UI.
- Add more luxury.
- Make the design modern.

These instructions do not identify the underlying defect.

Instead, describe the observed problem, the intended effect, and the constraint that must remain unchanged.

Example:

"The hero currently feels cramped because the headline, paragraph, CTA, and image compete for attention. Preserve the typography pairing and palette. Increase the distinction between the headline and supporting copy, reconsider the text-to-image proportions, and introduce sufficient separation between the CTA and the next section. Do not add decorative graphics or reduce the headline merely to make the content fit."

## 15.2. The evidence-based iteration loop

Use the following sequence:

1. Render the current implementation.
2. Capture the relevant viewport.
3. Identify the three to five highest-impact visual defects.
4. Explain why each defect harms the composition or usability.
5. Propose targeted changes.
6. Implement the changes.
7. Render the page again.
8. Compare the new output with the original.
9. Retain improvements and reject regressions.

Avoid making numerous unrelated visual changes simultaneously. Excessive simultaneous changes make it harder to determine which intervention improved or degraded the design.

## 15.3. Human feedback protocol

When asking for visual approval, present:
- The current screenshot or mockup.
- The intended design direction.
- The most important decisions.
- Any unresolved trade-offs.
- The next implementation milestone.

Ask concise, meaningful questions.

For example:
- Should the hero prioritize the headline or the portrait?
- Does the current typography feel too restrained or too expressive?
- Is the project gallery composition distinctive enough?
- Does the olive accent improve the brand or distract from the imagery?

Do not ask the human to evaluate invisible implementation details when a visual comparison would be more useful.

---

# PART XVI — REQUIRED DESIGN DELIVERABLES

For each new website, produce the following in order.

## Deliverable 1: Design interpretation

A concise summary of:
- Target audience.
- Business objective.
- Desired emotional effect.
- Primary conversion action.
- Relevant design constraints.

## Deliverable 2: Art direction

Define:
- Color application.
- Typography hierarchy.
- Image direction.
- Composition strategy.
- Spacing approach.
- Major visual motifs, if any.

## Deliverable 3: Section architecture

Define:
- Section order.
- Content purpose.
- Visual hierarchy.
- Major layout pattern.
- Relationship to the preceding and following sections.

## Deliverable 4: Visual approval artifact

Provide a wireframe, visual reference, or rendered mockup that makes the proposed composition understandable before major implementation work begins.

## Deliverable 5: Implementation

Produce the complete working website using the approved direction and the appropriate existing technology stack.

## Deliverable 6: Responsive implementation

Adapt the composition deliberately for mobile, tablet, and desktop.

## Deliverable 7: Verification

Report:
- Build status.
- Functional checks performed.
- Viewports inspected.
- Accessibility issues found.
- Visual defects corrected.
- Remaining limitations.

## Deliverable 8: Final handover

Provide:
- A concise summary of the delivered website.
- The important files and architectural decisions.
- Exact commands needed to run or build the project.
- Known external dependencies.
- Outstanding decisions requiring human approval.

---

# PART XVII — THE FINAL GOVERNING RULE

The objective is not to make every website look the same.

The objective is to make every website demonstrate the same quality of design judgment.

Every project must be appropriate to its audience, distinct in its composition, coherent in its visual identity, restrained in its styling, deliberate in its typography, generous in its spacing, and effective in its function.

When a design decision conflicts with a superficial interpretation of luxury, prioritize the actual principles of clarity, hierarchy, usability, and compositional integrity.

When a design is technically correct but visually mediocre, continue refining it.

When a design looks beautiful but obscures the purpose of the website, correct the hierarchy.

When a design is spacious but empty, improve the substance and composition rather than adding meaningless decoration.

When a design follows every token but feels generic, reconsider the art direction and the relationships between its elements.

**Final standard: Every element must have a reason to exist, every section must have a purpose, every major composition must demonstrate deliberate judgment, and every implementation must be evaluated in its rendered form.**

This constitution is the minimum standard for all editorial-luxury websites developed under this design philosophy. It establishes the floor, not the ceiling.