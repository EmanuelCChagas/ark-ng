import { default as MenuData } from '@/assets/data/menu.json';
import { AppConfiguratorComponent } from '@/components/layout/configurator/app.configurator.component';
import { AppConfigService } from '@/service/appconfigservice';
import { CommonModule, DOCUMENT } from '@angular/common';
import { afterNextRender, booleanAttribute, Component, computed, ElementRef, HostListener, Inject, Input, OnDestroy, Renderer2, signal, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { DomHandler } from 'ark-ng/dom';
import { StyleClass } from 'ark-ng/styleclass';

interface SearchEntry {
    name: string;
    category: string;
    routerLink: string;
}

function flattenMenu(items: any[], parentCategory = ''): SearchEntry[] {
    const entries: SearchEntry[] = [];
    for (const item of items || []) {
        if (item.routerLink) {
            entries.push({
                name: item.name,
                category: parentCategory || 'Docs',
                routerLink: item.routerLink
            });
        }
        if (Array.isArray(item.children)) {
            const nextCategory = parentCategory ? `${parentCategory} / ${item.name}` : item.name;
            entries.push(...flattenMenu(item.children, nextCategory));
        }
    }
    return entries;
}

@Component({
    selector: 'app-topbar',
    standalone: true,
    imports: [CommonModule, FormsModule, StyleClass, RouterModule, AppConfiguratorComponent],
    template: `<div class="layout-topbar">
        <div class="layout-topbar-inner">
            <div class="layout-topbar-logo-container flex items-center gap-3">
                <a [routerLink]="['/']" class="layout-topbar-logo flex items-center gap-2.5 no-underline" aria-label="ArkNG Home">
                    <svg class="ark-brand-icon" width="30" height="30" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="32" height="32" rx="8" fill="var(--ark-primary-color)" />
                        <path d="M16 5.5L6.5 25.5H10.8L12.8 20.9H19.2L21.2 25.5H25.5L16 5.5ZM14.3 17.3L16 13.2L17.7 17.3H14.3Z" fill="var(--ark-primary-contrast-color)" />
                    </svg>
                    <span class="text-xl font-bold tracking-tight text-surface-900 dark:text-surface-0">Ark<span class="text-primary">NG</span></span>
                </a>
                <a [routerLink]="['/']" class="layout-topbar-icon" aria-label="ArkNG Home">
                    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="32" height="32" rx="8" fill="var(--ark-primary-color)" />
                        <path d="M16 5.5L6.5 25.5H10.8L12.8 20.9H19.2L21.2 25.5H25.5L16 5.5ZM14.3 17.3L16 13.2L17.7 17.3H14.3Z" fill="var(--ark-primary-contrast-color)" />
                    </svg>
                </a>
                <a
                    [routerLink]="['/installation']"
                    class="hidden sm:inline-flex items-center px-2 py-0.5 text-xs font-semibold rounded-full bg-primary/10 text-primary border border-primary/20 no-underline hover:bg-primary/20 transition-colors"
                >
                    v22 · MIT
                </a>
            </div>

            <ul class="topbar-items">
                <li>
                    <button
                        type="button"
                        class="topbar-item ark-search-trigger"
                        (click)="openSearch()"
                        aria-label="Search ArkNG components"
                        title="Quick component search (Ctrl+K)"
                    >
                        <i class="pi pi-search"></i>
                        <span class="ark-search-placeholder hidden md:inline">Search components...</span>
                        <kbd class="ark-search-kbd hidden md:inline">⌘K</kbd>
                    </button>
                </li>
                <li>
                    <a
                        href="https://github.com/EmanuelCChagas/ark-ng"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="topbar-item"
                        aria-label="ArkNG on GitHub"
                        title="ArkNG on GitHub"
                    >
                        <i class="pi pi-github text-surface-700 dark:text-surface-100"></i>
                    </a>
                </li>
                <li>
                    <button type="button" class="topbar-item" (click)="toggleDarkMode()" aria-label="Toggle color scheme" title="Toggle Dark Mode">
                        <i class="pi" [ngClass]="{ 'pi-moon': isDarkMode(), 'pi-sun': !isDarkMode() }"></i>
                    </button>
                </li>
                <li *ngIf="showConfigurator" class="relative">
                    <button
                        type="button"
                        class="topbar-item config-item"
                        enterActiveClass="px-overlay-enter-active"
                        enterFromClass="hidden"
                        leaveActiveClass="px-overlay-leave-active"
                        leaveToClass="hidden"
                        arkStyleClass="@next"
                        [hideOnOutsideClick]="true"
                        aria-label="Theme configurator"
                        title="Customize Theme"
                    >
                        <i class="pi pi-palette"></i>
                    </button>
                    <app-configurator />
                </li>
                <li *ngIf="showMenuButton" class="menu-button">
                    <button type="button" class="topbar-item menu-button" (click)="toggleMenu()" aria-label="Menu">
                        <i class="pi pi-bars"></i>
                    </button>
                </li>
            </ul>
        </div>

        @if (searchOpen()) {
            <div class="ark-search-backdrop" (click)="closeSearch()">
                <div class="ark-search-dialog" (click)="$event.stopPropagation()" role="dialog" aria-modal="true" aria-label="Search ArkNG documentation">
                    <div class="ark-search-header">
                        <i class="pi pi-search text-muted-color"></i>
                        <input
                            #searchInput
                            type="text"
                            class="ark-search-input"
                            placeholder="Jump to component or guide (e.g. button, table, dialog)..."
                            [ngModel]="searchQuery()"
                            (ngModelChange)="onSearchInput($event)"
                            (keydown)="onSearchKeydown($event)"
                            autocomplete="off"
                            spellcheck="false"
                        />
                        <button type="button" class="ark-search-esc" (click)="closeSearch()" aria-label="Close search">ESC</button>
                    </div>
                    <div class="ark-search-results">
                        @if (filteredEntries().length > 0) {
                            @for (entry of filteredEntries(); track entry.routerLink; let idx = $index) {
                                <button
                                    type="button"
                                    class="ark-search-result"
                                    [class.ark-search-result-active]="idx === activeSearchIndex()"
                                    (mouseenter)="activeSearchIndex.set(idx)"
                                    (click)="selectEntry(entry)"
                                >
                                    <span class="font-medium">{{ entry.name }}</span>
                                    <span class="text-xs text-muted-color">{{ entry.category }}</span>
                                </button>
                            }
                        } @else {
                            <div class="ark-search-empty">No matching components or guides for "{{ searchQuery() }}".</div>
                        }
                    </div>
                </div>
            </div>
        }
    </div>`
})
export class AppTopBarComponent implements OnDestroy {
    @Input({ transform: booleanAttribute }) showConfigurator = true;

    @Input({ transform: booleanAttribute }) showMenuButton = true;

    @ViewChild('searchInput') searchInput?: ElementRef<HTMLInputElement>;

    scrollListener: VoidFunction | null = null;

    searchOpen = signal(false);

    searchQuery = signal('');

    activeSearchIndex = signal(0);

    private readonly allEntries: SearchEntry[] = flattenMenu(MenuData.data);

    filteredEntries = computed(() => {
        const q = this.searchQuery().trim().toLowerCase();
        if (!q) {
            return this.allEntries.slice(0, 12);
        }
        return this.allEntries
            .filter((entry) => entry.name.toLowerCase().includes(q) || entry.category.toLowerCase().includes(q) || entry.routerLink.toLowerCase().includes(q))
            .slice(0, 15);
    });

    private window: Window;

    constructor(
        @Inject(DOCUMENT) private document: Document,
        private el: ElementRef,
        private renderer: Renderer2,
        private configService: AppConfigService,
        private router: Router
    ) {
        this.window = this.document.defaultView as Window;

        afterNextRender(() => {
            this.bindScrollListener();
        });
    }

    @HostListener('document:keydown', ['$event'])
    onDocumentKeydown(event: KeyboardEvent) {
        if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
            event.preventDefault();
            if (this.searchOpen()) {
                this.closeSearch();
            } else {
                this.openSearch();
            }
        } else if (event.key === 'Escape' && this.searchOpen()) {
            event.preventDefault();
            this.closeSearch();
        }
    }

    openSearch() {
        this.searchQuery.set('');
        this.activeSearchIndex.set(0);
        this.searchOpen.set(true);
        setTimeout(() => {
            this.searchInput?.nativeElement?.focus();
        }, 0);
    }

    closeSearch() {
        this.searchOpen.set(false);
    }

    onSearchInput(value: string) {
        this.searchQuery.set(value);
        this.activeSearchIndex.set(0);
    }

    onSearchKeydown(event: KeyboardEvent) {
        const entries = this.filteredEntries();
        if (!entries.length) {
            return;
        }
        if (event.key === 'ArrowDown') {
            event.preventDefault();
            this.activeSearchIndex.set((this.activeSearchIndex() + 1) % entries.length);
        } else if (event.key === 'ArrowUp') {
            event.preventDefault();
            this.activeSearchIndex.set((this.activeSearchIndex() - 1 + entries.length) % entries.length);
        } else if (event.key === 'Enter') {
            event.preventDefault();
            const target = entries[this.activeSearchIndex()];
            if (target) {
                this.selectEntry(target);
            }
        }
    }

    selectEntry(entry: SearchEntry) {
        this.closeSearch();
        this.router.navigateByUrl(entry.routerLink);
    }

    isDarkMode = computed(() => this.configService.appState().darkTheme);

    isMenuActive = computed(() => this.configService.appState().menuActive);

    toggleMenu() {
        if (this.isMenuActive()) {
            this.configService.hideMenu();
            DomHandler.unblockBodyScroll('blocked-scroll');
        } else {
            this.configService.showMenu();
            DomHandler.blockBodyScroll('blocked-scroll');
        }
    }

    toggleDarkMode() {
        this.configService.appState.update((state) => ({ ...state, darkTheme: !state.darkTheme }));
    }

    bindScrollListener() {
        if (!this.scrollListener) {
            this.scrollListener = this.renderer.listen(this.window, 'scroll', () => {
                if (this.window.scrollY > 0) {
                    this.el.nativeElement.children[0].classList.add('layout-topbar-sticky');
                } else {
                    this.el.nativeElement.children[0].classList.remove('layout-topbar-sticky');
                }
            });
        }
    }

    unbindScrollListener() {
        if (this.scrollListener) {
            this.scrollListener();
            this.scrollListener = null;
        }
    }

    ngOnDestroy() {
        this.unbindScrollListener();
    }
}
