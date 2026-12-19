import { Product } from '@/domain/product';
import { ProductService } from '@/service/productservice';
import { Component, OnInit, signal } from '@angular/core';
import { DialogService, DynamicDialogRef } from 'ark-ng/dynamicdialog';
import { InfoDemo } from './infodemo';
import { ButtonModule } from 'ark-ng/button';
import { TableModule } from 'ark-ng/table';
@Component({
    standalone: true,
    imports: [ButtonModule, TableModule],
    template: ` <div class="flex justify-end mt-1 mb-4">
            <ark-button icon="pi pi-external-link" label="Nested Dialog" [outlined]="true" severity="success" (click)="showInfo()" />
        </div>
        <ark-table [value]="products()" responsiveLayout="scroll" [rows]="5">
            <ng-template arkTemplate="header">
                <tr>
                    <th arkSortableColumn="code">Code</th>
                    <th arkSortableColumn="name">Name</th>
                    <th arkSortableColumn="year">Image</th>
                    <th arkSortableColumn="price">Category</th>
                    <th arkSortableColumn="inventoryStatus">Quantity</th>
                    <th style="width:4em"></th>
                </tr>
            </ng-template>
            <ng-template arkTemplate="body" let-product>
                <tr>
                    <td>{{ product.code }}</td>
                    <td>{{ product.name }}</td>
                    <td>
                        <img src="https://primefaces.org/cdn/primeng/images/demo/product/{{ product.image }}" [alt]="product.image" class="w-16" />
                    </td>
                    <td>{{ product.category }}</td>
                    <td>
                        {{ product.quantity }}
                    </td>
                    <td>
                        <ark-button type="button" [text]="true" [rounded]="true" icon="pi pi-plus" (click)="selectProduct(product)"></ark-button>
                    </td>
                </tr>
            </ng-template>
        </ark-table>`
})
export class ProductListDemo implements OnInit {
    products = signal(<Product[] | null>[]);

    constructor(
        private productService: ProductService,
        private dialogService: DialogService,
        private ref: DynamicDialogRef
    ) {}

    ngOnInit() {
        this.productService.getProductsSmall().then((products) => this.products.set(products.slice(0, 5)));
    }

    selectProduct(product: Product) {
        this.ref.close(product);
    }

    showInfo() {
        this.dialogService.open(InfoDemo, {
            header: 'Information',
            modal: true,
            dismissableMask: true,
            data: {
                totalProducts: this.products ? this.products.length : 0
            }
        });
    }

    getSeverity(status: string) {
        switch (status) {
            case 'INSTOCK':
                return 'success';
            case 'LOWSTOCK':
                return 'warning';
            case 'OUTOFSTOCK':
                return 'danger';
        }
    }
}
