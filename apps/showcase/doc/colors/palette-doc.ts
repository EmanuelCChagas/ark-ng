import { Component } from '@angular/core';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';

@Component({
    selector: 'palette-doc',
    standalone: true,
    imports: [AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>Colors palette consists of 13 main colors where each color provides tints/shades from 50 to 900.</p>
        </app-docsectiontext>
        <div class="card">
            <div class="flex flex-wrap gap-12">
                <div class="flex flex-col">
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-primary-50); color: rgb(0, 0, 0);">primary-50</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-primary-100); color: rgb(0, 0, 0);">primary-100</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-primary-200); color: rgb(0, 0, 0);">primary-200</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-primary-300); color: rgb(0, 0, 0);">primary-300</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-primary-400); color: rgb(0, 0, 0);">primary-400</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-primary-500); color: rgb(0, 0, 0);">primary-500</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-primary-600); color: rgb(255, 255, 255);">primary-600</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-primary-700); color: rgb(255, 255, 255);">primary-700</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-primary-800); color: rgb(255, 255, 255);">primary-800</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-primary-900); color: rgb(255, 255, 255);">primary-900</div>
                </div>
                <div class="flex flex-col">
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-blue-50); color: rgb(0, 0, 0);">blue-50</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-blue-100); color: rgb(0, 0, 0);">blue-100</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-blue-200); color: rgb(0, 0, 0);">blue-200</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-blue-300); color: rgb(0, 0, 0);">blue-300</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-blue-400); color: rgb(0, 0, 0);">blue-400</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-blue-500); color: rgb(0, 0, 0);">blue-500</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-blue-600); color: rgb(255, 255, 255);">blue-600</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-blue-700); color: rgb(255, 255, 255);">blue-700</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-blue-800); color: rgb(255, 255, 255);">blue-800</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-blue-900); color: rgb(255, 255, 255);">blue-900</div>
                </div>
                <div class="flex flex-col">
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-green-50); color: rgb(0, 0, 0);">green-50</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-green-100); color: rgb(0, 0, 0);">green-100</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-green-200); color: rgb(0, 0, 0);">green-200</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-green-300); color: rgb(0, 0, 0);">green-300</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-green-400); color: rgb(0, 0, 0);">green-400</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-green-500); color: rgb(0, 0, 0);">green-500</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-green-600); color: rgb(255, 255, 255);">green-600</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-green-700); color: rgb(255, 255, 255);">green-700</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-green-800); color: rgb(255, 255, 255);">green-800</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-green-900); color: rgb(255, 255, 255);">green-900</div>
                </div>
                <div class="flex flex-col">
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-yellow-50); color: rgb(0, 0, 0);">yellow-50</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-yellow-100); color: rgb(0, 0, 0);">yellow-100</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-yellow-200); color: rgb(0, 0, 0);">yellow-200</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-yellow-300); color: rgb(0, 0, 0);">yellow-300</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-yellow-400); color: rgb(0, 0, 0);">yellow-400</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-yellow-500); color: rgb(0, 0, 0);">yellow-500</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-yellow-600); color: rgb(255, 255, 255);">yellow-600</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-yellow-700); color: rgb(255, 255, 255);">yellow-700</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-yellow-800); color: rgb(255, 255, 255);">yellow-800</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-yellow-900); color: rgb(255, 255, 255);">yellow-900</div>
                </div>
                <div class="flex flex-col">
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-cyan-50); color: rgb(0, 0, 0);">cyan-50</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-cyan-100); color: rgb(0, 0, 0);">cyan-100</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-cyan-200); color: rgb(0, 0, 0);">cyan-200</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-cyan-300); color: rgb(0, 0, 0);">cyan-300</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-cyan-400); color: rgb(0, 0, 0);">cyan-400</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-cyan-500); color: rgb(0, 0, 0);">cyan-500</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-cyan-600); color: rgb(255, 255, 255);">cyan-600</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-cyan-700); color: rgb(255, 255, 255);">cyan-700</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-cyan-800); color: rgb(255, 255, 255);">cyan-800</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-cyan-900); color: rgb(255, 255, 255);">cyan-900</div>
                </div>
                <div class="flex flex-col">
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-pink-50); color: rgb(0, 0, 0);">pink-50</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-pink-100); color: rgb(0, 0, 0);">pink-100</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-pink-200); color: rgb(0, 0, 0);">pink-200</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-pink-300); color: rgb(0, 0, 0);">pink-300</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-pink-400); color: rgb(0, 0, 0);">pink-400</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-pink-500); color: rgb(0, 0, 0);">pink-500</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-pink-600); color: rgb(255, 255, 255);">pink-600</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-pink-700); color: rgb(255, 255, 255);">pink-700</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-pink-800); color: rgb(255, 255, 255);">pink-800</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-pink-900); color: rgb(255, 255, 255);">pink-900</div>
                </div>
                <div class="flex flex-col">
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-indigo-50); color: rgb(0, 0, 0);">indigo-50</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-indigo-100); color: rgb(0, 0, 0);">indigo-100</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-indigo-200); color: rgb(0, 0, 0);">indigo-200</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-indigo-300); color: rgb(0, 0, 0);">indigo-300</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-indigo-400); color: rgb(0, 0, 0);">indigo-400</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-indigo-500); color: rgb(0, 0, 0);">indigo-500</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-indigo-600); color: rgb(255, 255, 255);">indigo-600</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-indigo-700); color: rgb(255, 255, 255);">indigo-700</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-indigo-800); color: rgb(255, 255, 255);">indigo-800</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-indigo-900); color: rgb(255, 255, 255);">indigo-900</div>
                </div>
                <div class="flex flex-col">
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-teal-50); color: rgb(0, 0, 0);">teal-50</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-teal-100); color: rgb(0, 0, 0);">teal-100</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-teal-200); color: rgb(0, 0, 0);">teal-200</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-teal-300); color: rgb(0, 0, 0);">teal-300</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-teal-400); color: rgb(0, 0, 0);">teal-400</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-teal-500); color: rgb(0, 0, 0);">teal-500</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-teal-600); color: rgb(255, 255, 255);">teal-600</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-teal-700); color: rgb(255, 255, 255);">teal-700</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-teal-800); color: rgb(255, 255, 255);">teal-800</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-teal-900); color: rgb(255, 255, 255);">teal-900</div>
                </div>
                <div class="flex flex-col">
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-orange-50); color: rgb(0, 0, 0);">orange-50</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-orange-100); color: rgb(0, 0, 0);">orange-100</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-orange-200); color: rgb(0, 0, 0);">orange-200</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-orange-300); color: rgb(0, 0, 0);">orange-300</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-orange-400); color: rgb(0, 0, 0);">orange-400</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-orange-500); color: rgb(0, 0, 0);">orange-500</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-orange-600); color: rgb(255, 255, 255);">orange-600</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-orange-700); color: rgb(255, 255, 255);">orange-700</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-orange-800); color: rgb(255, 255, 255);">orange-800</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-orange-900); color: rgb(255, 255, 255);">orange-900</div>
                </div>
                <div class="flex flex-col">
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-purple-50); color: rgb(0, 0, 0);">purple-50</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-purple-100); color: rgb(0, 0, 0);">purple-100</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-purple-200); color: rgb(0, 0, 0);">purple-200</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-purple-300); color: rgb(0, 0, 0);">purple-300</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-purple-400); color: rgb(0, 0, 0);">purple-400</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-purple-500); color: rgb(0, 0, 0);">purple-500</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-purple-600); color: rgb(255, 255, 255);">purple-600</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-purple-700); color: rgb(255, 255, 255);">purple-700</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-purple-800); color: rgb(255, 255, 255);">purple-800</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-purple-900); color: rgb(255, 255, 255);">purple-900</div>
                </div>
                <div class="flex flex-col">
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-red-50); color: rgb(0, 0, 0);">red-50</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-red-100); color: rgb(0, 0, 0);">red-100</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-red-200); color: rgb(0, 0, 0);">red-200</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-red-300); color: rgb(0, 0, 0);">red-300</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-red-400); color: rgb(0, 0, 0);">red-400</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-red-500); color: rgb(0, 0, 0);">red-500</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-red-600); color: rgb(255, 255, 255);">red-600</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-red-700); color: rgb(255, 255, 255);">red-700</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-red-800); color: rgb(255, 255, 255);">red-800</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-red-900); color: rgb(255, 255, 255);">red-900</div>
                </div>
                <div class="flex flex-col">
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-gray-50); color: rgb(0, 0, 0);">gray-50</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-gray-100); color: rgb(0, 0, 0);">gray-100</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-gray-200); color: rgb(0, 0, 0);">gray-200</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-gray-300); color: rgb(0, 0, 0);">gray-300</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-gray-400); color: rgb(0, 0, 0);">gray-400</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-gray-500); color: rgb(0, 0, 0);">gray-500</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-gray-600); color: rgb(255, 255, 255);">gray-600</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-gray-700); color: rgb(255, 255, 255);">gray-700</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-gray-800); color: rgb(255, 255, 255);">gray-800</div>
                    <div class="w-72 flex items-center p-4 font-bold" style="background-color: var(--ark-gray-900); color: rgb(255, 255, 255);">gray-900</div>
                </div>
            </div>
        </div>
    `
})
export class PaletteDoc {}
