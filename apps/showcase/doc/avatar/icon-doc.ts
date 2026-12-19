import { Component } from '@angular/core';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { AppCode } from '@/components/doc/app.code';
import { AvatarModule } from 'ark-ng/avatar';
import { OverlayBadgeModule } from 'ark-ng/overlaybadge';

@Component({
    selector: 'icon-doc',
    standalone: true,
    imports: [AppDocSectionText, AppCode, AvatarModule, OverlayBadgeModule],
    template: `
        <app-docsectiontext>
            <p>A font icon is displayed as an Avatar with the <i>icon</i> property.</p>
        </app-docsectiontext>
        <div class="card">
            <div class="flex flex-wrap gap-8">
                <div class="flex-auto">
                    <h5>Icon</h5>
                    <ark-avatar icon="pi pi-user" class="mr-2" size="xlarge" />
                    <ark-avatar icon="pi pi-user" class="mr-2" size="large" style="background-color: #ece9fc; color: #2a1261" />
                    <ark-avatar icon="pi pi-user" style="background-color: #dee9fc; color: #1a2551" />
                </div>

                <div class="flex-auto">
                    <h5>Circle</h5>
                    <ark-avatar icon="pi pi-user" class="mr-2" size="xlarge" shape="circle" />
                    <ark-avatar icon="pi pi-user" class="mr-2" size="large" style="background-color: #ece9fc; color: #2a1261" shape="circle" />
                    <ark-avatar icon="pi pi-user" style="background-color: #dee9fc; color: #1a2551" shape="circle" />
                </div>

                <div class="flex-auto">
                    <h5>Badge</h5>
                    <ark-overlay-badge value="4" severity="danger" class="inline-flex">
                        <ark-avatar icon="pi pi-user" size="xlarge" />
                    </ark-overlay-badge>
                </div>
            </div>
        </div>
        <app-code></app-code>
    `
})
export class IconDoc {}
