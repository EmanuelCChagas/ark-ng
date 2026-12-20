import { CommonModule } from '@angular/common';
import { Component, provideZonelessChangeDetection, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { of } from 'rxjs';
import { ArkCellCommitEvent, ArkCellDef, ArkDataGrid, ArkRowDetailDef, computeMonogram, createArkColumns } from './public_api';

interface InvoiceRow {
    id: number;
    customerName: string;
    document: string;
    personType: 'PF' | 'PJ';
    amount: number;
    installments: number;
    active: boolean;
    issuedAt: string;
    categoryId: string;
    tags: string[];
    owner: { code: string; name: string } | null;
    status: 'DRAFT' | 'PAID' | 'OVERDUE';
    priority: number;
    notes: string;
    secretNote: string;
    allowedCategories: { id: string; label: string }[];
}

const col = createArkColumns<InvoiceRow>();

@Component({
    standalone: true,
    imports: [CommonModule, ArkDataGrid, ArkCellDef, ArkRowDetailDef],
    template: `
        <div style="width: 1100px; height: 500px; display: flex; flex-direction: column;">
            <ark-datagrid [data]="rows" [schema]="columns" dataKey="id" locale="en-US" [paginator]="true" [rows]="5" [automation]="true" [fillViewport]="true" [viewMenu]="true" columnSizing="auto-fit" (cellCommit)="commits.push($event)">
                <ng-template arkCell="customBadge" let-row="row">
                    <span class="custom-cell-override">INV-{{ row.id }}</span>
                </ng-template>
                <ng-template arkRowDetail let-row>
                    <div class="expanded-detail-content">Detail for {{ row.customerName }}</div>
                </ng-template>
            </ark-datagrid>
        </div>
    `
})
class DataGridHostComponent {
    hideNotes = signal(false);
    commits: ArkCellCommitEvent<InvoiceRow>[] = [];
    invokedActions: string[] = [];

    rows: InvoiceRow[] = [
        {
            id: 101,
            customerName: 'Ana Beatriz Costa',
            document: '12345678901',
            personType: 'PF',
            amount: 1250.5,
            installments: 3,
            active: true,
            issuedAt: '2026-06-15T14:30:00Z',
            categoryId: 'cloud',
            tags: ['eu', 'vip', 'priority'],
            owner: { code: 'U1', name: 'Clara Silva' },
            status: 'DRAFT',
            priority: 4,
            notes: 'Editable draft invoice with long description text',
            secretNote: 'TOP-SECRET',
            allowedCategories: [
                { id: 'cloud', label: 'Cloud Infra' },
                { id: 'support', label: 'Support Plan' }
            ]
        },
        {
            id: 102,
            customerName: 'Blue Ridge Labs',
            document: '12345678000199',
            personType: 'PJ',
            amount: -40,
            installments: 1,
            active: false,
            issuedAt: '2026-06-10T09:00:00Z',
            categoryId: 'audit',
            tags: ['us'],
            owner: { code: 'U2', name: 'Mateus Rocha' },
            status: 'PAID',
            priority: 5,
            notes: 'Settled invoice',
            secretNote: 'MASKED',
            allowedCategories: [{ id: 'audit', label: 'Security Audit' }]
        }
    ];

    columns = [
        col.text('customerName', {
            header: 'Customer',
            monogram: true,
            truncate: true,
            sortable: true,
            filter: 'text',
            editable: ({ row }) => row.status === 'DRAFT'
        }),
        col.text('document', {
            header: 'Document',
            pattern: ({ row }) => (row.personType === 'PJ' ? '99.999.999/9999-99' : '999.999.999-99')
        }),
        col.number('installments', {
            header: 'Installments',
            precision: 0,
            suffix: 'x'
        }),
        col.currency('amount', {
            header: 'Amount',
            currency: 'USD',
            precision: 2,
            editable: ({ row }) => row.status === 'DRAFT',
            validate: ({ value }) => (value != null && value < 0 ? 'Amount cannot be negative' : null)
        }),
        col.boolean('active', {
            header: 'Active',
            editable: ({ row }) => row.status === 'DRAFT',
            trueLabel: 'Active',
            falseLabel: 'Inactive'
        }),
        col.temporal('issuedAt', {
            header: 'Issued',
            granularity: 'datetime'
        }),
        col.select('categoryId', {
            header: 'Category',
            choices: ({ row }) => row.allowedCategories,
            optionLabel: 'label',
            optionValue: 'id',
            editable: ({ row }) => row.status === 'DRAFT'
        }),
        col.multiSelect('tags', {
            header: 'Tags',
            choices: [
                { id: 'eu', label: 'EU' },
                { id: 'us', label: 'US' },
                { id: 'vip', label: 'VIP' },
                { id: 'priority', label: 'Priority' }
            ],
            optionLabel: 'label',
            optionValue: 'id',
            maxLabels: 2
        }),
        col.lookup('owner', {
            header: 'Owner',
            optionLabel: 'name',
            search: (query) => of([{ code: 'U3', name: `Match ${query}` }])
        }),
        col.status('status', {
            header: 'Status',
            tones: {
                DRAFT: { label: 'Draft', severity: 'secondary' },
                PAID: { label: 'Settled', severity: 'success', icon: 'pi pi-check' },
                OVERDUE: { label: 'Past Due', severity: 'danger' }
            }
        }),
        col.score('priority', {
            header: 'Priority',
            stars: 5,
            editable: ({ row }) => row.status === 'DRAFT'
        }),
        col.text('secretNote', {
            header: 'Secret',
            redact: ({ row }) => (row.status === 'PAID' ? 'Redacted' : false)
        }),
        col.text('notes', {
            header: 'Notes',
            hidden: this.hideNotes
        }),
        col.custom('customBadge', {
            header: 'Ref',
            width: 90
        }),
        col.actions({
            header: 'Actions',
            width: 100,
            items: [
                {
                    id: 'approve',
                    icon: 'pi pi-check',
                    severity: 'success',
                    hidden: ({ row }) => row.status !== 'DRAFT',
                    onInvoke: ({ row }) => this.invokedActions.push(`approve:${row.id}`)
                },
                {
                    id: 'view',
                    icon: 'pi pi-eye',
                    disabled: ({ row }) => row.id === 102,
                    onInvoke: ({ row }) => this.invokedActions.push(`view:${row.id}`)
                }
            ]
        })
    ];
}

describe('ArkDataGrid & createArkColumns', () => {
    it('enforces compile-time field existence and type compatibility in createArkColumns<TRow>()', () => {
        const builder = createArkColumns<InvoiceRow>();

        const invalidField = () =>
            // @ts-expect-error - non-existent field on InvoiceRow must fail compilation
            builder.text('nonExistentField');

        const invalidCurrencyField = () =>
            // @ts-expect-error - string field cannot be passed to currency()
            builder.currency('customerName');

        const invalidBooleanField = () =>
            // @ts-expect-error - number field cannot be passed to boolean()
            builder.boolean('amount');

        expect(typeof invalidField).toBe('function');
        expect(typeof invalidCurrencyField).toBe('function');
        expect(typeof invalidBooleanField).toBe('function');
    });

    it('computeMonogram generates deterministic initials and --ark-* token colors', () => {
        const a = computeMonogram('Ana Beatriz Costa');
        const b = computeMonogram('Ana Beatriz Costa');
        expect(a.initials).toBe('AC');
        expect(a).toEqual(b);
        expect(a.background).toContain('var(--ark-');
        expect(computeMonogram('Single').initials).toBe('SI');
    });

    it('renders all 12 column kinds, clean read-first editing, masks, precision 0, validation, redaction, automation attrs, and row details', async () => {
        await TestBed.configureTestingModule({
            imports: [DataGridHostComponent],
            providers: [provideZonelessChangeDetection(), provideNoopAnimations()]
        }).compileComponents();

        const fixture = TestBed.createComponent(DataGridHostComponent);
        fixture.detectChanges();
        await fixture.whenStable();

        const el: HTMLElement = fixture.nativeElement;
        const grid = fixture.debugElement.query(By.directive(ArkDataGrid)).componentInstance as ArkDataGrid<InvoiceRow>;

        // Automation data-ark-row / data-ark-col attributes
        const row101 = el.querySelector('tr[data-ark-row="101"]') as HTMLElement;
        const row102 = el.querySelector('tr[data-ark-row="102"]') as HTMLElement;
        expect(row101).toBeTruthy();
        expect(row102).toBeTruthy();

        // Monogram initials on customerName
        const avatar = row101.querySelector('td[data-ark-col="customerName"] .ark-datagrid-monogram-avatar');
        expect(avatar?.textContent?.trim()).toBe('AC');

        // Dynamic pattern mask per row (PF vs PJ)
        expect(row101.querySelector('td[data-ark-col="document"]')?.textContent?.trim()).toBe('123.456.789-01');
        expect(row102.querySelector('td[data-ark-col="document"]')?.textContent?.trim()).toBe('12.345.678/0001-99');

        // Number with precision: 0 strictly preserves 0 decimal places + suffix
        expect(row101.querySelector('td[data-ark-col="installments"]')?.textContent?.trim()).toBe('3x');

        // Currency formatting & per-row validation (negative amount on row 102)
        expect(row101.querySelector('td[data-ark-col="amount"]')?.textContent?.trim()).toBe('$1,250.50');
        const invalidAmountCell = row102.querySelector('td[data-ark-col="amount"]') as HTMLElement;
        expect(invalidAmountCell.getAttribute('aria-invalid')).toBe('true');
        expect(invalidAmountCell.classList.contains('ark-datagrid-cell-invalid')).toBe(true);

        // Clean read-first: non-editable row 102 boolean renders plain text, zero disabled checkbox inputs
        expect(row102.querySelector('td[data-ark-col="active"] input')).toBeNull();
        expect(row102.querySelector('td[data-ark-col="active"]')?.textContent?.trim()).toBe('Inactive');
        expect(row101.querySelector('td[data-ark-col="active"] ark-checkbox')).toBeTruthy();

        // Per-row select choices & multiSelect summary truncation
        expect(row101.querySelector('td[data-ark-col="categoryId"]')?.textContent?.trim()).toBe('Cloud Infra');
        expect(row102.querySelector('td[data-ark-col="categoryId"]')?.textContent?.trim()).toBe('Security Audit');
        expect(row101.querySelector('td[data-ark-col="tags"]')?.textContent?.trim()).toBe('EU, VIP +1');

        // Lookup read display
        expect(row101.querySelector('td[data-ark-col="owner"]')?.textContent?.trim()).toBe('Clara Silva');

        // Status tones keyed by raw enum code
        const paidTag = row102.querySelector('td[data-ark-col="status"] ark-tag');
        expect(paidTag?.textContent).toContain('Settled');

        // Redaction keeps <td> aligned while replacing value
        expect(row101.querySelector('td[data-ark-col="secretNote"]')?.textContent?.trim()).toBe('TOP-SECRET');
        expect(row102.querySelector('td[data-ark-col="secretNote"]')?.textContent?.trim()).toBe('Redacted');

        // Custom arkCell template override
        expect(row101.querySelector('td[data-ark-col="customBadge"] .custom-cell-override')?.textContent?.trim()).toBe('INV-101');

        // Actions hidden / disabled / onInvoke
        const approveBtn101 = row101.querySelector('button[data-ark-action="approve"]') as HTMLButtonElement;
        expect(approveBtn101).toBeTruthy();
        expect(row102.querySelector('button[data-ark-action="approve"]')).toBeNull();
        const viewBtn102 = row102.querySelector('button[data-ark-action="view"]') as HTMLButtonElement;
        expect(viewBtn102.disabled).toBe(true);
        approveBtn101.click();
        expect(fixture.componentInstance.invokedActions).toEqual(['approve:101']);

        // Read-first inline editing: non-editable row 102 ignores click (never mounts <input>)
        const customerCell102 = row102.querySelector('td[data-ark-col="customerName"]') as HTMLElement;
        customerCell102.click();
        fixture.detectChanges();
        expect(customerCell102.querySelector('input')).toBeNull();

        // Editable row 101 mounts <input> on click and commits on Enter
        const customerCell101 = row101.querySelector('td[data-ark-col="customerName"]') as HTMLElement;
        customerCell101.click();
        fixture.detectChanges();
        const textInput = customerCell101.querySelector('input[arkInputText]') as HTMLInputElement;
        expect(textInput).toBeTruthy();
        grid.draftValue = 'Ana Costa Updated';
        textInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
        fixture.detectChanges();
        expect(fixture.componentInstance.rows[0].customerName).toBe('Ana Costa Updated');
        expect(fixture.componentInstance.commits.length).toBe(1);
        expect(fixture.componentInstance.commits[0].previousValue).toBe('Ana Beatriz Costa');
        expect(fixture.componentInstance.commits[0].value).toBe('Ana Costa Updated');

        // Reactive signal column hiding
        expect(el.querySelector('th[data-ark-col="notes"]')).toBeTruthy();
        fixture.componentInstance.hideNotes.set(true);
        fixture.detectChanges();
        expect(el.querySelector('th[data-ark-col="notes"]')).toBeNull();

        // Expandable arkRowDetail
        const expandBtn = row101.querySelector('button[aria-label="Expand row"]') as HTMLButtonElement;
        expect(expandBtn).toBeTruthy();
        expandBtn.click();
        fixture.detectChanges();
        expect(el.querySelector('.expanded-detail-content')?.textContent?.trim()).toBe('Detail for Ana Costa Updated');

        // ViewMenu trigger rendered in paginator
        expect(el.querySelector('.ark-datatable-view-menu-trigger')).toBeTruthy();
    });
});
