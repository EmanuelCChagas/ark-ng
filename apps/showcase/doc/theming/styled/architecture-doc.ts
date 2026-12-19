import { Component } from '@angular/core';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';

@Component({
    selector: 'architecture-doc',
    standalone: true,
    imports: [AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>
                ArkNG intentionally ships with <strong>one cohesive, fixed visual design system</strong> instead of switchable multi-theme packs. Locking the structural stylesheet eliminates CSS specificity drift and layout regressions across
                upgrades, while keeping every visual detail customizable through <code>--ark-*</code> CSS custom properties and design tokens configured in <code>app.config.ts</code>.
            </p>
            <p>The token system is organized in 3 clear tiers: <i>primitive</i>, <i>semantic</i>, and <i>component</i>.</p>
            <h3>Primitive Tokens</h3>
            <p>Primitive tokens define raw color scales and base values without UI context (for example <i>blue.50</i> to <i>blue.950</i>). They act as building blocks referenced by semantic tokens.</p>
            <h3>Semantic Tokens</h3>
            <p>Semantic tokens carry UI intent such as <i>primary.color</i>, focus rings, form field states, and surfaces. The <i>colorScheme</i> section lets you define light and dark token mappings cleanly in one place.</p>
            <h3>Component Tokens</h3>
            <p>Component tokens scope overrides to a single component—such as <i>inputtext.background</i> or <i>button.root.borderRadius</i>—automatically inheriting semantic defaults when omitted.</p>
            <h3>Best Practices</h3>
            <p class="mb-0">
                Adjust <i>primitive</i> and <i>semantic</i> tokens in <code>provideArkNG()</code> for brand colors, surfaces, and dark mode, and reserve <i>component</i> tokens for targeted per-component tweaks. Prefer design tokens over ad-hoc CSS
                overrides so component layouts remain stable across releases.
            </p>
        </app-docsectiontext>
    `
})
export class ArchitectureDoc {}
