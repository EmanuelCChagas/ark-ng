import { Component } from '@angular/core';
import { AppCode } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { ButtonModule } from 'ark-ng/button';
import { DividerModule } from 'ark-ng/divider';
import { InputTextModule } from 'ark-ng/inputtext';

@Component({
    selector: 'login-doc',
    standalone: true,
    imports: [AppCode, AppDocSectionText, ButtonModule, DividerModule, InputTextModule],
    template: `
        <app-docsectiontext>
            <p>Sample implementation of a login form using a divider with content.</p>
        </app-docsectiontext>
        <div class="card">
            <div class="flex flex-col md:flex-row">
                <div class="w-full md:w-5/12 flex flex-col items-center justify-center gap-3 py-5">
                    <div class="flex flex-col gap-2">
                        <label for="username">Username</label>
                        <input arkInputText id="username" type="text" />
                    </div>
                    <div class="flex flex-col gap-2">
                        <label for="password">Password</label>
                        <input arkInputText id="password" type="password" />
                    </div>
                    <div class="flex">
                        <ark-button label="Login" icon="pi pi-user" class="w-full max-w-[17.35rem]" styleClass="w-full mx-auto" />
                    </div>
                </div>
                <div class="w-full md:w-2/12">
                    <ark-divider layout="vertical" class="!hidden md:!flex"><b>OR</b></ark-divider>
                    <ark-divider layout="horizontal" class="!flex md:!hidden" align="center"><b>OR</b></ark-divider>
                </div>
                <div class="w-full md:w-5/12 flex items-center justify-center py-5">
                    <ark-button label="Sign Up" icon="pi pi-user-plus" severity="success" class="w-full max-w-[17.35rem]" styleClass="w-full mx-auto" />
                </div>
            </div>
        </div>
        <app-code></app-code>
    `
})
export class LoginDoc {}
