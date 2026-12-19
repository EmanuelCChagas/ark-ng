import { AppDocPtViewer, getPTOptions } from '@/components/doc/app.docptviewer';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { DrawerModule } from 'ark-ng/drawer';
import { TimesIcon } from 'ark-ng/icons';

@Component({
    selector: 'drawer-pt-viewer',
    standalone: true,
    imports: [CommonModule, AppDocPtViewer, DrawerModule, TimesIcon],
    template: `
        <app-docptviewer [docs]="docs" class="!justify-start" #docref>
            <ark-drawer [(visible)]="visible" styleClass="!relative !h-[450px] !w-80" header="Drawer" [appendTo]="docref?.nativeElement" [modal]="false">
                <ng-template #headless>
                    <span class="ark-hidden-accessible ark-hidden-focusable" tabindex="0" role="presentation" aria-hidden="true" data-ark-hidden-accessible="true" data-ark-hidden-focusable="true" data-arkc-section="firstfocusableelement"></span>
                    <div class="ark-drawer-header" data-arkc-section="header">
                        <div class="ark-drawer-title" data-arkc-section="title">Drawer</div>
                        <button
                            class="ark-button ark-component ark-button-icon-only ark-button-secondary ark-button-rounded ark-button-text ark-drawer-close-button"
                            type="button"
                            aria-label="Close"
                            data-arkc-name="pcclosebutton"
                            data-ark-disabled="false"
                            data-ark-severity="secondary"
                            data-arkc-group-section="iconcontainer"
                            data-arkc-extend="button"
                            data-arkc-section="root"
                        >
                            <svg data-ark-icon="times" class="ark-button-icon"></svg>
                        </button>
                    </div>
                    <div class="ark-drawer-content" data-arkc-section="content">
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                            consequat.
                        </p>
                    </div>
                    <div class="ark-drawer-footer" data-arkc-section="footer">Footer</div>
                    <span class="ark-hidden-accessible ark-hidden-focusable" tabindex="0" role="presentation" aria-hidden="true" data-ark-hidden-accessible="true" data-ark-hidden-focusable="true" data-arkc-section="lastfocusableelement"></span>
                </ng-template>
            </ark-drawer>
        </app-docptviewer>
    `
})
export class PTViewer {
    visible: boolean = true;
    docs = [
        {
            data: getPTOptions('Drawer'),
            key: 'Drawer'
        }
    ];
}
