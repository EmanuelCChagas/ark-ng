import { AppComponent } from '@/components/layout/app.component';
import { Customer } from '@/domain/customer';
import { AppConfigService } from '@/service/appconfigservice';
import { CustomerService } from '@/service/customerservice';
import { CommonModule } from '@angular/common';
import { Component, Inject, PLATFORM_ID, ViewChild } from '@angular/core';
import { ButtonModule } from 'ark-ng/button';
import { IconField } from 'ark-ng/iconfield';
import { InputIcon } from 'ark-ng/inputicon';
import { InputTextModule } from 'ark-ng/inputtext';
import { ProgressBar } from 'ark-ng/progressbar';
import { Table, TableModule } from 'ark-ng/table';
import { Tag } from 'ark-ng/tag';

@Component({
    selector: 'theme-section',
    standalone: true,
    imports: [CommonModule, TableModule, ButtonModule, Tag, ProgressBar, InputTextModule, IconField, InputIcon],
    template: `
        <section class="landing-themes py-20">
            <div class="section-header">Components</div>
            <p class="section-detail">Predictable, cohesive visual geometry out of the box—customizable through --ark-* design tokens without multi-theme complexity.</p>
            <div class="themes-main flex mt-16 justify-center px-8 lg:px-20">
                <div class="box overflow-hidden z-10 p-8 table-container">
                    <ark-table
                        #dt
                        [value]="customers"
                        [(selection)]="selectedCustomers"
                        dataKey="id"
                        [rowHover]="true"
                        [rows]="5"
                        [loading]="loading"
                        [paginator]="true"
                        [globalFilterFields]="['name', 'country.name', 'representative.name', 'status']"
                    >
                        <ng-template #caption>
                            <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center">
                                <span class="text-xl font-bold">Customers</span>
                                <ark-iconfield class="mt-4 sm:mt-0 w-full sm:w-auto">
                                    <ark-inputicon>
                                        <i class="pi pi-search"></i>
                                    </ark-inputicon>
                                    <input class="w-full" arkInputText type="text" (input)="dt.filterGlobal($event.target.value, 'contains')" placeholder="Search" />
                                </ark-iconfield>
                            </div>
                        </ng-template>
                        <ng-template #header>
                            <tr>
                                <th style="width: 3rem">
                                    <ark-tableHeaderCheckbox></ark-tableHeaderCheckbox>
                                </th>
                                <th arkSortableColumn="name">
                                    <div class="flex justify-content-between align-items-center gap-2">
                                        Name
                                        <ark-sortIcon field="name"></ark-sortIcon>
                                    </div>
                                </th>
                                <th arkSortableColumn="country.name">
                                    <div class="flex justify-content-between align-items-center gap-2">
                                        Country
                                        <ark-sortIcon field="country.name"></ark-sortIcon>
                                    </div>
                                </th>
                                <th arkSortableColumn="representative.name">
                                    <div class="flex justify-content-between align-items-center gap-2">
                                        Agent
                                        <ark-sortIcon field="representative.name"></ark-sortIcon>
                                    </div>
                                </th>
                                <th arkSortableColumn="date">
                                    <div class="flex justify-content-between align-items-center gap-2">
                                        Date
                                        <ark-sortIcon field="date"></ark-sortIcon>
                                    </div>
                                </th>
                                <th arkSortableColumn="balance">
                                    <div class="flex justify-content-between align-items-center gap-2">
                                        Balance
                                        <ark-sortIcon field="balance"></ark-sortIcon>
                                    </div>
                                </th>
                                <th arkSortableColumn="status">
                                    <div class="flex justify-content-between align-items-center gap-2">
                                        Status
                                        <ark-sortIcon field="status"></ark-sortIcon>
                                    </div>
                                </th>
                                <th arkSortableColumn="activity">
                                    <div class="flex justify-content-between align-items-center gap-2">
                                        Activity
                                        <ark-sortIcon field="activity"></ark-sortIcon>
                                    </div>
                                </th>
                                <th style="width: 8rem"></th>
                            </tr>
                        </ng-template>
                        <ng-template #body let-customer>
                            <tr class="ark-selectable-row">
                                <td>
                                    <ark-tableCheckbox [value]="customer"></ark-tableCheckbox>
                                </td>
                                <td style="width: 14%; min-width: 14rem">
                                    {{ customer.name }}
                                </td>
                                <td style="width: 14%; min-width: 14rem">
                                    <div class="flex items-center gap-2">
                                        <img src="https://primefaces.org/cdn/primeng/images/demo/flag/flag_placeholder.png" [class]="'flag flag-' + customer.country.code" width="30" height="20" alt="country flag" />
                                        <span>{{ customer.country.name }}</span>
                                    </div>
                                </td>
                                <td style="width: 14%; min-width: 14rem">
                                    <div class="flex items-center gap-2">
                                        <img
                                            [alt]="customer.representative.name"
                                            src="https://primefaces.org/cdn/primeng/images/demo/avatar/{{ customer.representative.image }}"
                                            width="32"
                                            height="32"
                                            style="vertical-align: middle"
                                            alt="representative"
                                        />
                                        <span>{{ customer.representative.name }}</span>
                                    </div>
                                </td>
                                <td style="width: 14%; min-width: 8rem">
                                    {{ customer.date | date: 'MM/dd/yyyy' }}
                                </td>
                                <td style="width: 14%; min-width: 8rem">
                                    {{ customer.balance | currency: 'USD' : 'symbol' }}
                                </td>
                                <td style="width: 14%; min-width: 10rem">
                                    <ark-tag [value]="customer.status" [severity]="getSeverity(customer.status)" styleClass="text-sm font-bold"></ark-tag>
                                </td>
                                <td style="width: 14%; min-width: 6rem">
                                    <ark-progressbar [value]="customer.activity" [showValue]="false" [style]="{ height: '6px' }"></ark-progressbar>
                                </td>
                                <td style="text-align: center">
                                    <button arkButton type="button" class="ark-button-text ark-button-icon-only" icon="pi pi-cog"></button>
                                </td>
                            </tr>
                        </ng-template>
                        <ng-template #emptymessage>
                            <tr>
                                <td colspan="8">No customers found.</td>
                            </tr>
                        </ng-template>
                    </ark-table>
                </div>
            </div>
        </section>
    `
})
export class ThemeSectionComponent {
    constructor(
        @Inject(PLATFORM_ID) private platformId: any,
        private customerService: CustomerService,
        private configService: AppConfigService,
        public app: AppComponent
    ) {}

    @ViewChild('dt') table: Table;

    customers: Customer[];

    selectedCustomers: Customer[];

    loading: boolean = true;

    get isDarkMode() {
        return this.configService.appState().darkTheme;
    }

    ngOnInit() {
        this.customerService.getCustomersLarge().then((customers) => {
            this.customers = customers;
            this.loading = false;
        });
    }

    getSeverity(status) {
        switch (status) {
            case 'unqualified':
                return 'danger';

            case 'qualified':
                return 'success';

            case 'new':
                return 'info';

            case 'negotiation':
                return 'warn';

            case 'renewal':
                return null;
        }
    }
}
