import { DeferredDemo } from '@/components/demo/deferreddemo';
import { AppCode } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { Product } from '@/domain/product';
import { ProductService } from '@/service/productservice';
import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'ark-ng/inputtext';
import { TableModule } from 'ark-ng/table';

@Component({
    selector: 'celledit-doc',
    standalone: true,
    imports: [CommonModule, FormsModule, TableModule, InputTextModule, AppDocSectionText, AppCode, DeferredDemo],
    template: ` <app-docsectiontext>
            <p>In-cell editing is enabled by adding <i>arkEditableColumn</i> directive to an editable cell that has a <i>ark-cellEditor</i> helper component to define the input-output templates for the edit and view modes respectively.</p>
        </app-docsectiontext>
        <ark-deferred-demo (load)="loadDemoData()">
            <div class="card">
                <ark-table [value]="products" dataKey="id" [tableStyle]="{ 'min-width': '50rem' }">
                    <ng-template #header>
                        <tr>
                            <th style="width:25%">Code</th>
                            <th style="width:25%">Name</th>
                            <th style="width:25%">Quantity</th>
                            <th style="width:25%">Price</th>
                        </tr>
                    </ng-template>
                    <ng-template #body let-product let-editing="editing">
                        <tr>
                            <td [arkEditableColumn]="product.code" arkEditableColumnField="code">
                                <ark-cellEditor>
                                    <ng-template #input>
                                        <input arkInputText type="text" [(ngModel)]="product.code" fluid />
                                    </ng-template>
                                    <ng-template #output>
                                        {{ product.code }}
                                    </ng-template>
                                </ark-cellEditor>
                            </td>
                            <td [arkEditableColumn]="product.name" arkEditableColumnField="name">
                                <ark-cellEditor>
                                    <ng-template #input>
                                        <input arkInputText type="text" [(ngModel)]="product.name" required fluid />
                                    </ng-template>
                                    <ng-template #output>
                                        {{ product.name }}
                                    </ng-template>
                                </ark-cellEditor>
                            </td>
                            <td [arkEditableColumn]="product.quantity" arkEditableColumnField="quantity">
                                <ark-cellEditor>
                                    <ng-template #input>
                                        <input arkInputText [(ngModel)]="product.quantity" fluid />
                                    </ng-template>
                                    <ng-template #output>
                                        {{ product.quantity }}
                                    </ng-template>
                                </ark-cellEditor>
                            </td>
                            <td [arkEditableColumn]="product.price" arkEditableColumnField="price">
                                <ark-cellEditor>
                                    <ng-template #input>
                                        <input arkInputText type="text" [(ngModel)]="product.price" fluid />
                                    </ng-template>
                                    <ng-template #output>
                                        {{ product.price | currency: 'USD' }}
                                    </ng-template>
                                </ark-cellEditor>
                            </td>
                        </tr>
                    </ng-template>
                </ark-table>
            </div>
        </ark-deferred-demo>
        <app-code [extFiles]="['Product']"></app-code>`,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class CellEditDoc {
    products!: Product[];

    constructor(
        private productService: ProductService,
        private cd: ChangeDetectorRef
    ) {}

    loadDemoData() {
        this.productService.getProductsMini().then((data) => {
            this.products = data;
            this.cd.markForCheck();
        });
    }
}
