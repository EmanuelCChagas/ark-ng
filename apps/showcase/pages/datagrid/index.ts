import { AppCode } from '@/components/doc/app.code';
import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { ArkCellCommitEvent, ArkCellDef, ArkDataGrid, ArkRowDetailDef, createArkColumns } from 'ark-ng/datagrid';
import { ButtonModule } from 'ark-ng/button';
import { TagModule } from 'ark-ng/tag';
import { of } from 'rxjs';

interface OrderRecord {
    id: number;
    customer: string;
    taxId: string;
    entityType: 'PF' | 'PJ';
    total: number;
    installments: number;
    autoRenew: boolean;
    issuedAt: string;
    tier: string;
    regions: string[];
    owner: { code: string; name: string } | null;
    status: 'DRAFT' | 'APPROVED' | 'OVERDUE';
    priority: number;
    summary: string;
    allowedTiers: { id: string; label: string }[];
}

const col = createArkColumns<OrderRecord>();

const DIRECTORY = [
    { code: 'U1', name: 'Clara Mendes' },
    { code: 'U2', name: 'Mateus Rocha' },
    { code: 'U3', name: 'Helena Duarte' },
    { code: 'U4', name: 'Diego Ferreira' }
];

@Component({
    standalone: true,
    imports: [CommonModule, ArkDataGrid, ArkCellDef, ArkRowDetailDef, ButtonModule, TagModule, AppCode],
    template: `
        <div class="doc-main">
            <div class="doc-intro">
                <h1>DataGrid</h1>
                <p>
                    Declarative, strongly-typed schema grid built directly on <code>&lt;ark-table&gt;</code> with <code>createArkColumns&lt;TRow&gt;()</code>, 12 typed column kinds, clean read-first inline editing, content-proportional
                    <code>auto-fit</code>, <code>fillViewport</code>, and an anchored View Controls panel.
                </p>
            </div>

            <section class="py-4">
                <div class="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <div class="flex flex-wrap items-center gap-2">
                        <ark-button [label]="hideSummary() ? 'Show Summary Column' : 'Hide Summary Column'" severity="secondary" [outlined]="true" size="small" (onClick)="hideSummary.set(!hideSummary())" />
                        <ark-tag *ngIf="lastEvent()" [value]="lastEvent()!" severity="info" />
                    </div>
                    <span class="text-sm text-muted-color">Click any Draft row cell to edit inline · Use the sliders icon in the paginator for View Controls</span>
                </div>

                <div class="card p-0 overflow-hidden" style="height: 460px; display: flex; flex-direction: column;">
                    <ark-datagrid
                        [data]="orders"
                        [schema]="columns"
                        dataKey="id"
                        locale="en-US"
                        [paginator]="true"
                        [rows]="5"
                        [stripedRows]="true"
                        [fillViewport]="true"
                        [automation]="true"
                        [viewMenu]="true"
                        columnSizing="auto-fit"
                        (cellCommit)="onCommit($event)"
                        (viewReset)="lastEvent.set('View reset to defaults')"
                    >
                        <ng-template arkCell="orderCode" let-row="row">
                            <span class="font-mono text-xs font-semibold">#ORD-{{ row.id }}</span>
                        </ng-template>
                        <ng-template arkRowDetail let-row>
                            <div class="flex flex-wrap gap-6 text-sm">
                                <div><strong>Customer:</strong> {{ row.customer }}</div>
                                <div><strong>Summary:</strong> {{ row.summary }}</div>
                                <div><strong>Owner:</strong> {{ row.owner?.name || 'Unassigned' }}</div>
                            </div>
                        </ng-template>
                    </ark-datagrid>
                </div>
            </section>

            <section class="py-4">
                <h2 class="text-xl font-semibold mb-2">Typed Schema Example</h2>
                <app-code [code]="exampleCode" [hideToggleCode]="true" />
            </section>
        </div>
    `
})
export class DataGridDemo {
    hideSummary = signal(false);
    lastEvent = signal<string | null>(null);

    orders: OrderRecord[] = [
        {
            id: 1001,
            customer: 'Ana Beatriz Costa',
            taxId: '12345678901',
            entityType: 'PF',
            total: 4850.0,
            installments: 6,
            autoRenew: true,
            issuedAt: '2026-12-18T15:20:00Z',
            tier: 'enterprise',
            regions: ['us', 'eu', 'latam'],
            owner: DIRECTORY[0],
            status: 'DRAFT',
            priority: 5,
            summary: 'Annual cloud workspace seat expansion and onboarding SLA',
            allowedTiers: [
                { id: 'starter', label: 'Starter' },
                { id: 'enterprise', label: 'Enterprise' }
            ]
        },
        {
            id: 1002,
            customer: 'Northwind Logistics Ltd',
            taxId: '45890123000188',
            entityType: 'PJ',
            total: 12900.5,
            installments: 12,
            autoRenew: true,
            issuedAt: '2026-12-14T10:05:00Z',
            tier: 'custom',
            regions: ['eu'],
            owner: DIRECTORY[1],
            status: 'APPROVED',
            priority: 4,
            summary: 'Multi-region analytics pipeline license',
            allowedTiers: [{ id: 'custom', label: 'Custom SLA' }]
        },
        {
            id: 1003,
            customer: 'Rafael Oliveira',
            taxId: '98765432100',
            entityType: 'PF',
            total: -120.0,
            installments: 1,
            autoRenew: false,
            issuedAt: '2026-12-01T08:45:00Z',
            tier: 'starter',
            regions: ['latam'],
            owner: DIRECTORY[2],
            status: 'OVERDUE',
            priority: 2,
            summary: 'Credit note discrepancy pending review',
            allowedTiers: [{ id: 'starter', label: 'Starter' }]
        },
        {
            id: 1004,
            customer: 'Vanguard Robotics Inc',
            taxId: '77123456000142',
            entityType: 'PJ',
            total: 7400.0,
            installments: 4,
            autoRenew: true,
            issuedAt: '2026-12-19T19:10:00Z',
            tier: 'enterprise',
            regions: ['us', 'apac'],
            owner: DIRECTORY[3],
            status: 'DRAFT',
            priority: 4,
            summary: 'Telemetry cluster renewal and dedicated support queue',
            allowedTiers: [
                { id: 'starter', label: 'Starter' },
                { id: 'enterprise', label: 'Enterprise' }
            ]
        }
    ];

    columns = [
        col.custom('orderCode', { header: 'Order', width: 105 }),
        col.text('customer', {
            header: 'Customer',
            monogram: true,
            sortable: true,
            filter: 'text',
            editable: ({ row }) => row.status === 'DRAFT'
        }),
        col.text('taxId', {
            header: 'Tax ID',
            pattern: ({ row }) => (row.entityType === 'PJ' ? '99.999.999/9999-99' : '999.999.999-99')
        }),
        col.currency('total', {
            header: 'Total',
            currency: 'USD',
            precision: 2,
            sortable: true,
            editable: ({ row }) => row.status === 'DRAFT',
            validate: ({ value }) => (value != null && value < 0 ? 'Total must be non-negative' : null)
        }),
        col.number('installments', {
            header: 'Terms',
            precision: 0,
            suffix: 'x'
        }),
        col.select('tier', {
            header: 'Tier',
            choices: ({ row }) => row.allowedTiers,
            optionLabel: 'label',
            optionValue: 'id',
            editable: ({ row }) => row.status === 'DRAFT'
        }),
        col.multiSelect('regions', {
            header: 'Regions',
            choices: [
                { id: 'us', label: 'US' },
                { id: 'eu', label: 'EU' },
                { id: 'latam', label: 'LATAM' },
                { id: 'apac', label: 'APAC' }
            ],
            optionLabel: 'label',
            optionValue: 'id',
            maxLabels: 2,
            editable: ({ row }) => row.status === 'DRAFT'
        }),
        col.lookup('owner', {
            header: 'Owner',
            optionLabel: 'name',
            editable: ({ row }) => row.status === 'DRAFT',
            search: (q) => of(DIRECTORY.filter((u) => u.name.toLowerCase().includes(q.toLowerCase())))
        }),
        col.boolean('autoRenew', {
            header: 'Auto-Renew',
            control: 'switch',
            editable: ({ row }) => row.status === 'DRAFT'
        }),
        col.temporal('issuedAt', {
            header: 'Issued',
            granularity: 'datetime',
            sortable: true
        }),
        col.status('status', {
            header: 'Status',
            rounded: true,
            tones: {
                DRAFT: { label: 'Draft', severity: 'secondary' },
                APPROVED: { label: 'Approved', severity: 'success', icon: 'pi pi-check' },
                OVERDUE: { label: 'Overdue', severity: 'danger', icon: 'pi pi-exclamation-triangle' }
            }
        }),
        col.score('priority', {
            header: 'Priority',
            stars: 5,
            editable: ({ row }) => row.status === 'DRAFT'
        }),
        col.text('summary', {
            header: 'Summary',
            hidden: this.hideSummary,
            redact: ({ row }) => (row.status === 'OVERDUE' ? 'Restricted until settled' : false)
        }),
        col.actions({
            header: 'Actions',
            width: 110,
            items: [
                {
                    id: 'approve',
                    icon: 'pi pi-check',
                    severity: 'success',
                    tooltip: 'Approve draft',
                    hidden: ({ row }) => row.status !== 'DRAFT',
                    onInvoke: ({ row }) => {
                        row.status = 'APPROVED';
                        this.lastEvent.set(`Approved #ORD-${row.id}`);
                    }
                }
            ]
        })
    ];

    exampleCode = {
        typescript: `import { ArkDataGrid, createArkColumns } from 'ark-ng/datagrid';

const col = createArkColumns<OrderRecord>();

columns = [
    col.text('customer', { header: 'Customer', monogram: true, sortable: true }),
    col.currency('total', {
        header: 'Total',
        currency: 'USD',
        editable: ({ row }) => row.status === 'DRAFT',
        validate: ({ value }) => (value != null && value < 0 ? 'Must be >= 0' : null)
    }),
    col.number('installments', { header: 'Terms', precision: 0, suffix: 'x' }),
    col.status('status', {
        header: 'Status',
        tones: {
            DRAFT: { label: 'Draft', severity: 'secondary' },
            APPROVED: { label: 'Approved', severity: 'success' }
        }
    })
];`
    };

    onCommit(event: ArkCellCommitEvent<OrderRecord>): void {
        this.lastEvent.set(`Updated ${event.field} on #ORD-${event.row.id}`);
    }
}
