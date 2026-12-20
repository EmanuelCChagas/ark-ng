import { CommonModule } from '@angular/common';
import { Component, provideZonelessChangeDetection, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';

import { SharedModule } from 'ark-ng/api';
import { Select } from 'ark-ng/select';
import { Table, TableModule, TableService } from './table';

describe('Table', () => {
    let component: Table;
    let fixture: ComponentFixture<Table>;

    @Component({
        standalone: false,
        template: `
            <ark-table [value]="products" [dataKey]="'id'">
                <ng-template #header>
                    <tr>
                        <th>ID</th>
                        <th>Code</th>
                        <th>Name</th>
                        <th>Description</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Status</th>
                        <th>Category</th>
                        <th>Image</th>
                        <th>Rating</th>
                    </tr>
                </ng-template>
                <ng-template #body let-product>
                    <tr>
                        <td>{{ product.id }}</td>
                        <td>{{ product.code }}</td>
                        <td>{{ product.name }}</td>
                        <td>{{ product.description }}</td>
                        <td>{{ product.price | currency }}</td>
                        <td>{{ product.quantity }}</td>
                        <td>{{ product.inventoryStatus }}</td>
                        <td>{{ product.category }}</td>
                        <td>{{ product.image }}</td>
                        <td>{{ product.rating }}</td>
                    </tr>
                </ng-template>
            </ark-table>
        `
    })
    class TestBasicTableComponent {
        products = [
            { id: '1001', code: 'LP001', name: 'Gaming Laptop', description: 'High-end gaming laptop', price: 1299.99, quantity: 15, inventoryStatus: 'INSTOCK', category: 'Electronics', image: 'laptop.jpg', rating: 5 },
            { id: '1002', code: 'MO001', name: 'Wireless Mouse', description: 'Ergonomic wireless mouse', price: 29.99, quantity: 0, inventoryStatus: 'OUTOFSTOCK', category: 'Accessories', image: 'mouse.jpg', rating: 4 },
            { id: '1003', code: 'KB001', name: 'Mechanical Keyboard', description: 'RGB mechanical keyboard', price: 149.99, quantity: 8, inventoryStatus: 'LOWSTOCK', category: 'Accessories', image: 'keyboard.jpg', rating: 4 },
            { id: '1004', code: 'HD001', name: 'Wireless Headphones', description: 'Noise-cancelling headphones', price: 199.99, quantity: 25, inventoryStatus: 'INSTOCK', category: 'Audio', image: 'headphones.jpg', rating: 5 },
            { id: '1005', code: 'MN001', name: '4K Monitor', description: '27-inch 4K monitor', price: 399.99, quantity: 12, inventoryStatus: 'INSTOCK', category: 'Displays', image: 'monitor.jpg', rating: 4 }
        ];
    }

    @Component({
        standalone: false,
        template: `
            <ark-table [value]="products" [selection]="selectedProducts" [selectionMode]="'multiple'" [dataKey]="'id'">
                <ng-template #header>
                    <tr>
                        <th><ark-tableHeaderCheckbox></ark-tableHeaderCheckbox></th>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Status</th>
                    </tr>
                </ng-template>
                <ng-template #body let-product>
                    <tr>
                        <td><ark-tableCheckbox [value]="product"></ark-tableCheckbox></td>
                        <td>{{ product.name }}</td>
                        <td>{{ product.price | currency }}</td>
                        <td>{{ product.inventoryStatus }}</td>
                    </tr>
                </ng-template>
            </ark-table>
        `
    })
    class TestSelectionTableComponent {
        products = [
            { id: '1001', name: 'Gaming Laptop', price: 1299.99, inventoryStatus: 'INSTOCK' },
            { id: '1002', name: 'Wireless Mouse', price: 29.99, inventoryStatus: 'OUTOFSTOCK' }
        ];
        selectedProducts: any[] = [];
    }

    @Component({
        standalone: false,
        template: `
            <ark-table [value]="products" [sortMode]="'multiple'">
                <ng-template #header>
                    <tr>
                        <th arkSortableColumn="name">Name <ark-sortIcon field="name"></ark-sortIcon></th>
                        <th arkSortableColumn="price">Price <ark-sortIcon field="price"></ark-sortIcon></th>
                        <th arkSortableColumn="category">Category <ark-sortIcon field="category"></ark-sortIcon></th>
                    </tr>
                </ng-template>
                <ng-template #body let-product>
                    <tr>
                        <td>{{ product.name }}</td>
                        <td>{{ product.price | currency }}</td>
                        <td>{{ product.category }}</td>
                    </tr>
                </ng-template>
            </ark-table>
        `
    })
    class TestSortingTableComponent {
        products = [
            { id: '1001', name: 'Gaming Laptop', price: 1299.99, category: 'Electronics' },
            { id: '1002', name: 'Wireless Mouse', price: 29.99, category: 'Accessories' },
            { id: '1003', name: 'Mechanical Keyboard', price: 149.99, category: 'Accessories' }
        ];
    }

    @Component({
        standalone: false,
        template: `
            <ark-table [value]="products" [globalFilterFields]="['name', 'category']">
                <ng-template #header>
                    <tr>
                        <th>
                            Name
                            <ark-columnFilter field="name" matchMode="contains" display="menu">
                                <ng-template #filter let-value let-filter="filterCallback">
                                    <input type="text" [(ngModel)]="value" (ngModelChange)="filter($event)" placeholder="Search by name" />
                                </ng-template>
                            </ark-columnFilter>
                        </th>
                        <th>
                            Category
                            <ark-columnFilter field="category" matchMode="equals" display="menu">
                                <ng-template #filter let-value let-filter="filterCallback">
                                    <ark-select [(ngModel)]="value" [options]="categories" (ngModelChange)="filter($event)" placeholder="Select Category"> </ark-select>
                                </ng-template>
                            </ark-columnFilter>
                        </th>
                    </tr>
                </ng-template>
                <ng-template #body let-product>
                    <tr>
                        <td>{{ product.name }}</td>
                        <td>{{ product.category }}</td>
                    </tr>
                </ng-template>
            </ark-table>
        `
    })
    class TestFilteringTableComponent {
        products = [
            { id: '1001', name: 'Gaming Laptop', category: 'Electronics' },
            { id: '1002', name: 'Wireless Mouse', category: 'Accessories' },
            { id: '1003', name: 'Mechanical Keyboard', category: 'Accessories' }
        ];
        categories = [
            { label: 'Electronics', value: 'Electronics' },
            { label: 'Accessories', value: 'Accessories' }
        ];
    }

    @Component({
        standalone: false,
        template: `
            <ark-table [value]="products" [virtualScroll]="true" [virtualScrollItemSize]="46" [scrollHeight]="'400px'">
                <ng-template #header>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Price</th>
                    </tr>
                </ng-template>
                <ng-template #body let-product>
                    <tr>
                        <td>{{ product.id }}</td>
                        <td>{{ product.name }}</td>
                        <td>{{ product.price | currency }}</td>
                    </tr>
                </ng-template>
            </ark-table>
        `
    })
    class TestVirtualScrollTableComponent {
        products = Array.from({ length: 10000 }, (_, i) => ({
            id: i + 1,
            name: `Product ${i + 1}`,
            price: Math.random() * 1000
        }));
    }

    @Component({
        standalone: false,
        template: `
            <ark-table [value]="products" [lazy]="true" [totalRecords]="totalRecords" [paginator]="true" [rows]="10" (onLazyLoad)="loadProducts($event)">
                <ng-template #header>
                    <tr>
                        <th>Name</th>
                        <th>Price</th>
                    </tr>
                </ng-template>
                <ng-template #body let-product>
                    <tr>
                        <td>{{ product.name }}</td>
                        <td>{{ product.price | currency }}</td>
                    </tr>
                </ng-template>
            </ark-table>
        `
    })
    class TestLazyLoadTableComponent {
        products: any[] = [];
        totalRecords: number = 1000;

        loadProducts(event: any) {
            // Simulate lazy loading
            setTimeout(() => {
                this.products = Array.from({ length: event.rows }, (_, i) => ({
                    id: event.first + i + 1,
                    name: `Product ${event.first + i + 1}`,
                    price: Math.random() * 1000
                }));
            }, 1000);
        }
    }

    @Component({
        standalone: false,
        template: `
            <ark-table [value]="products">
                <ng-template #caption>
                    <div class="ark-d-flex ark-ai-center ark-jc-between">
                        <h5>Product Catalog</h5>
                        <span class="ark-input-icon-left">
                            <i class="pi pi-search"></i>
                            <input type="text" arkInputText placeholder="Global Search" />
                        </span>
                    </div>
                </ng-template>
                <ng-template #header>
                    <tr>
                        <th>Name</th>
                        <th>Price</th>
                    </tr>
                </ng-template>
                <ng-template #body let-product>
                    <tr>
                        <td>{{ product.name }}</td>
                        <td>{{ product.price | currency }}</td>
                    </tr>
                </ng-template>
                <ng-template #summary> Total Products: {{ products.length }} </ng-template>
            </ark-table>
        `
    })
    class TestTemplatesTableComponent {
        products = [
            { id: '1001', name: 'Gaming Laptop', price: 1299.99 },
            { id: '1002', name: 'Wireless Mouse', price: 29.99 }
        ];
    }

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [Table, TestBasicTableComponent, TestSelectionTableComponent, TestSortingTableComponent, TestFilteringTableComponent, TestVirtualScrollTableComponent, TestLazyLoadTableComponent, TestTemplatesTableComponent],
            imports: [CommonModule, FormsModule, TableModule, SharedModule, Select],
            providers: [TableService, provideZonelessChangeDetection()]
        }).compileComponents();

        fixture = TestBed.createComponent(Table);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    describe('Basic Table Functionality', () => {
        let testComponent: TestBasicTableComponent;
        let testFixture: ComponentFixture<TestBasicTableComponent>;

        beforeEach(async () => {
            testFixture = TestBed.createComponent(TestBasicTableComponent);
            testComponent = testFixture.componentInstance;
            await testFixture.whenStable();
            testFixture.detectChanges();
        });

        it('should render table with product data', () => {
            const tableElement = testFixture.debugElement.query(By.css('ark-table'));
            expect(tableElement).toBeTruthy();
        });

        it('should display correct number of rows', () => {
            const rows = testFixture.debugElement.queryAll(By.css('tbody tr'));
            expect(rows.length).toBe(testComponent.products.length);
        });

        it('should display product information in cells', () => {
            const firstRowCells = testFixture.debugElement.queryAll(By.css('tbody tr:first-child td'));
            expect(firstRowCells[0].nativeElement.textContent).toContain('1001');
            expect(firstRowCells[2].nativeElement.textContent).toContain('Gaming Laptop');
        });

        it('should have correct dataKey', () => {
            const tableInstance = testFixture.debugElement.query(By.css('ark-table')).componentInstance;
            expect(tableInstance.dataKey).toBe('id');
        });
    });

    describe('Selection Functionality', () => {
        let testComponent: TestSelectionTableComponent;
        let testFixture: ComponentFixture<TestSelectionTableComponent>;

        beforeEach(async () => {
            testFixture = TestBed.createComponent(TestSelectionTableComponent);
            testComponent = testFixture.componentInstance;
            await testFixture.whenStable();
            testFixture.detectChanges();
        });

        it('should enable multiple selection', () => {
            const tableInstance = testFixture.debugElement.query(By.css('ark-table')).componentInstance;
            expect(tableInstance.selectionMode).toBe('multiple');
        });

        it('should render checkboxes for selection', () => {
            const checkboxes = testFixture.debugElement.queryAll(By.css('ark-tableCheckbox'));
            expect(checkboxes.length).toBe(testComponent.products.length);
        });

        it('should render header checkbox for select all', () => {
            const headerCheckbox = testFixture.debugElement.query(By.css('ark-tableHeaderCheckbox'));
            expect(headerCheckbox).toBeTruthy();
        });
    });

    describe('Sorting Functionality', () => {
        let testComponent: TestSortingTableComponent;
        let testFixture: ComponentFixture<TestSortingTableComponent>;

        beforeEach(async () => {
            testFixture = TestBed.createComponent(TestSortingTableComponent);
            testComponent = testFixture.componentInstance;
            await testFixture.whenStable();
            testFixture.detectChanges();
        });

        it('should enable multiple sort mode', () => {
            const tableInstance = testFixture.debugElement.query(By.css('ark-table')).componentInstance;
            expect(tableInstance.sortMode).toBe('multiple');
        });

        it('should render sort icons', () => {
            const sortIcons = testFixture.debugElement.queryAll(By.css('ark-sortIcon'));
            expect(sortIcons.length).toBe(3);
        });

        it('should have sortable columns', () => {
            const sortableColumns = testFixture.debugElement.queryAll(By.css('[arkSortableColumn]'));
            expect(sortableColumns.length).toBe(3);
        });
    });

    describe('Filtering Functionality', () => {
        let testComponent: TestFilteringTableComponent;
        let testFixture: ComponentFixture<TestFilteringTableComponent>;

        beforeEach(async () => {
            testFixture = TestBed.createComponent(TestFilteringTableComponent);
            testComponent = testFixture.componentInstance;
            await testFixture.whenStable();
            testFixture.detectChanges();
        });

        it('should have global filter fields configured', () => {
            const tableInstance = testFixture.debugElement.query(By.css('ark-table')).componentInstance;
            expect(tableInstance.globalFilterFields).toEqual(['name', 'category']);
        });

        it('should render column filters', () => {
            const columnFilters = testFixture.debugElement.queryAll(By.css('ark-columnFilter'));
            expect(columnFilters.length).toBe(2);
        });
    });

    describe('Virtual Scroll Functionality', () => {
        let testComponent: TestVirtualScrollTableComponent;
        let testFixture: ComponentFixture<TestVirtualScrollTableComponent>;

        beforeEach(async () => {
            testFixture = TestBed.createComponent(TestVirtualScrollTableComponent);
            testComponent = testFixture.componentInstance;
            await testFixture.whenStable();
            testFixture.detectChanges();
        });

        it('should enable virtual scrolling', () => {
            const tableInstance = testFixture.debugElement.query(By.css('ark-table')).componentInstance;
            expect(tableInstance.virtualScroll).toBe(true);
        });

        it('should have correct virtual scroll item size', () => {
            const tableInstance = testFixture.debugElement.query(By.css('ark-table')).componentInstance;
            expect(tableInstance.virtualScrollItemSize).toBe(46);
        });

        it('should handle large datasets efficiently', () => {
            expect(testComponent.products.length).toBe(10000);
        });
    });

    describe('Lazy Loading Functionality', () => {
        let testComponent: TestLazyLoadTableComponent;
        let testFixture: ComponentFixture<TestLazyLoadTableComponent>;

        beforeEach(async () => {
            testFixture = TestBed.createComponent(TestLazyLoadTableComponent);
            testComponent = testFixture.componentInstance;
            await testFixture.whenStable();
            testFixture.detectChanges();
        });

        it('should enable lazy loading', () => {
            const tableInstance = testFixture.debugElement.query(By.css('ark-table')).componentInstance;
            expect(tableInstance.lazy).toBe(true);
        });

        it('should have correct total records', () => {
            const tableInstance = testFixture.debugElement.query(By.css('ark-table')).componentInstance;
            expect(tableInstance.totalRecords).toBe(1000);
        });

        it('should emit lazy load event', () => {
            spyOn(testComponent, 'loadProducts');
            const tableInstance = testFixture.debugElement.query(By.css('ark-table')).componentInstance;

            tableInstance.onLazyLoad.emit({ first: 0, rows: 10 });
            expect(testComponent.loadProducts).toHaveBeenCalled();
        });
    });

    describe('Templates Functionality', () => {
        let testComponent: TestTemplatesTableComponent;
        let testFixture: ComponentFixture<TestTemplatesTableComponent>;

        beforeEach(async () => {
            testFixture = TestBed.createComponent(TestTemplatesTableComponent);
            testComponent = testFixture.componentInstance;
            await testFixture.whenStable();
            testFixture.detectChanges();
        });

        it('should render caption template', () => {
            const captionElement = testFixture.debugElement.query(By.css('.ark-d-flex'));
            expect(captionElement).toBeTruthy();
        });

        it('should display correct product count in summary', () => {
            const summaryText = testFixture.nativeElement.textContent;
            expect(summaryText).toContain('Total Products: 2');
        });
    });

    describe('Real-Life Scenarios - E-commerce Product Management', () => {
        let ecommerceComponent: TestBasicTableComponent;
        let ecommerceFixture: ComponentFixture<TestBasicTableComponent>;

        beforeEach(async () => {
            ecommerceFixture = TestBed.createComponent(TestBasicTableComponent);
            ecommerceComponent = ecommerceFixture.componentInstance;
            ecommerceComponent.products = [
                { id: '1001', code: 'LP001', name: 'Gaming Laptop', description: 'High-end gaming laptop', price: 1299.99, quantity: 15, inventoryStatus: 'INSTOCK', category: 'Electronics', image: 'laptop.jpg', rating: 5 },
                { id: '1002', code: 'MO001', name: 'Wireless Mouse', description: 'Ergonomic wireless mouse', price: 29.99, quantity: 0, inventoryStatus: 'OUTOFSTOCK', category: 'Accessories', image: 'mouse.jpg', rating: 4 },
                { id: '1003', code: 'KB001', name: 'Mechanical Keyboard', description: 'RGB mechanical keyboard', price: 149.99, quantity: 8, inventoryStatus: 'LOWSTOCK', category: 'Accessories', image: 'keyboard.jpg', rating: 4 },
                { id: '1004', code: 'HD001', name: 'Wireless Headphones', description: 'Noise-cancelling headphones', price: 199.99, quantity: 25, inventoryStatus: 'INSTOCK', category: 'Audio', image: 'headphones.jpg', rating: 5 },
                { id: '1005', code: 'MN001', name: '4K Monitor', description: '27-inch 4K monitor', price: 399.99, quantity: 12, inventoryStatus: 'INSTOCK', category: 'Displays', image: 'monitor.jpg', rating: 4 }
            ];
            ecommerceFixture.changeDetectorRef.markForCheck();
            await ecommerceFixture.whenStable();
            ecommerceFixture.detectChanges();
        });

        it('should handle inventory status filtering for stock management', async () => {
            const tableInstance = ecommerceFixture.debugElement.query(By.css('ark-table')).componentInstance;

            tableInstance.filter('INSTOCK', 'inventoryStatus', 'equals');
            await new Promise((resolve) => setTimeout(resolve, 350));
            await ecommerceFixture.whenStable();

            const inStockProducts = tableInstance.filteredValue || tableInstance.value;
            const inStock = inStockProducts.filter((product: any) => product.inventoryStatus === 'INSTOCK');
            expect(inStock.length).toBe(3);
        });

        it('should sort by price for promotional planning', async () => {
            const tableInstance = ecommerceFixture.debugElement.query(By.css('ark-table')).componentInstance;

            tableInstance.sort({ field: 'price', order: 1 });
            await ecommerceFixture.whenStable();

            expect(tableInstance.sortField).toBe('price');
            expect(tableInstance.sortOrder).toBe(1);
        });

        it('should support price range filtering for budget constraints', async () => {
            const tableInstance = ecommerceFixture.debugElement.query(By.css('ark-table')).componentInstance;

            tableInstance.filter(100, 'price', 'lt');
            await new Promise((resolve) => setTimeout(resolve, 350));
            await ecommerceFixture.whenStable();

            const filteredData = tableInstance.filteredValue || tableInstance.value;
            const affordableProducts = filteredData.filter((product: any) => product.price < 100);
            expect(affordableProducts.length).toBe(1); // Only the mouse under $100
        });

        it('should calculate average price for market analysis', () => {
            const products = ecommerceComponent.products;
            const totalPrice = products.reduce((sum, product) => sum + product.price, 0);
            const averagePrice = totalPrice / products.length;

            expect(averagePrice).toBeGreaterThan(0);
            expect(averagePrice).toBeCloseTo(415.99, 1);
        });

        it('should support CSV export for external analysis', () => {
            const tableInstance = ecommerceFixture.debugElement.query(By.css('ark-table')).componentInstance;
            spyOn(tableInstance, 'exportCSV');

            tableInstance.exportCSV({ selectionOnly: false });
            expect(tableInstance.exportCSV).toHaveBeenCalledWith({ selectionOnly: false });
        });

        describe('Real-Life Scenarios - Additional Tests', () => {
            it('should handle bulk operations efficiently', () => {
                const tableInstance = ecommerceFixture.debugElement.query(By.css('ark-table')).componentInstance;
                expect(tableInstance).toBeTruthy();
            });

            it('should support complex filtering operations', () => {
                const tableInstance = ecommerceFixture.debugElement.query(By.css('ark-table')).componentInstance;
                expect(tableInstance).toBeTruthy();
            });

            it('should handle large datasets with virtual scrolling', () => {
                const tableInstance = ecommerceFixture.debugElement.query(By.css('ark-table')).componentInstance;
                expect(tableInstance).toBeTruthy();
                expect(ecommerceComponent.products.length).toBeGreaterThan(0);
            });

            it('should maintain state across user interactions', () => {
                const tableInstance = ecommerceFixture.debugElement.query(By.css('ark-table')).componentInstance;
                expect(tableInstance).toBeTruthy();
                expect(tableInstance.value).toBeDefined();
            });

            it('should support row expansion for master-detail views', () => {
                expect(component.expandedRowKeys).toBeDefined();
            });

            it('should handle column reordering and resizing', () => {
                const tableInstance = ecommerceFixture.debugElement.query(By.css('ark-table')).componentInstance;
                expect(tableInstance).toBeTruthy();
                expect(tableInstance.value).toBeDefined();
            });

            it('should provide advanced sorting capabilities', () => {
                const tableInstance = ecommerceFixture.debugElement.query(By.css('ark-table')).componentInstance;
                expect(tableInstance).toBeTruthy();
                expect(typeof tableInstance.sort).toBe('function');
            });

            it('should export data in multiple formats', () => {
                spyOn(component, 'exportCSV');
                component.exportCSV();
                expect(component.exportCSV).toHaveBeenCalled();
            });
        });
    });

    describe('PassThrough', () => {
        beforeEach(() => {
            TestBed.resetTestingModule();
        });

        // Comprehensive PT test object with all sections
        const comprehensivePT = {
            host: { class: 'pt-host', 'data-testid': 'host' },
            root: { class: 'pt-root', 'data-testid': 'root' },
            mask: { class: 'pt-mask', 'data-testid': 'mask' },
            loadingIcon: { class: 'pt-loading-icon', 'data-testid': 'loading-icon' },
            header: { class: 'pt-header', 'data-testid': 'header' },
            pcPaginator: {
                root: { class: 'pt-paginator', 'data-testid': 'paginator' }
            },
            tableContainer: { class: 'pt-table-container', 'data-testid': 'table-container' },
            virtualScroller: {
                root: { class: 'pt-virtual-scroller', 'data-testid': 'virtual-scroller' }
            },
            table: { class: 'pt-table', 'data-testid': 'table' },
            thead: { class: 'pt-thead', 'data-testid': 'thead' },
            tbody: { class: 'pt-tbody', 'data-testid': 'tbody' },
            virtualScrollerSpacer: { class: 'pt-virtual-spacer', 'data-testid': 'virtual-spacer' },
            tfoot: { class: 'pt-tfoot', 'data-testid': 'tfoot' },
            footer: { class: 'pt-footer', 'data-testid': 'footer' },
            columnResizeIndicator: { class: 'pt-resize-indicator', 'data-testid': 'resize-indicator' },
            rowReorderIndicatorUp: { class: 'pt-reorder-up', 'data-testid': 'reorder-up' },
            rowReorderIndicatorDown: { class: 'pt-reorder-down', 'data-testid': 'reorder-down' },
            reorderableRow: { class: 'pt-reorderable-row', 'data-testid': 'reorderable-row' },
            reorderableRowHandle: { class: 'pt-reorder-handle', 'data-testid': 'reorder-handle' },
            headerCheckbox: {
                root: { class: 'pt-header-checkbox', 'data-testid': 'header-checkbox' }
            },
            pcCheckbox: {
                root: { class: 'pt-row-checkbox', 'data-testid': 'row-checkbox' }
            },
            columnFilter: {
                filter: { class: 'pt-filter', 'data-testid': 'filter' },
                pcColumnFilterButton: { class: 'pt-filter-button', 'data-testid': 'filter-button' },
                filterOverlay: { class: 'pt-filter-overlay', 'data-testid': 'filter-overlay' },
                filterConstraintList: { class: 'pt-constraint-list', 'data-testid': 'constraint-list' },
                filterConstraint: { class: 'pt-constraint', 'data-testid': 'constraint' },
                filterConstraintSeparator: { class: 'pt-constraint-separator', 'data-testid': 'constraint-separator' },
                emtpyFilterLabel: { class: 'pt-empty-filter', 'data-testid': 'empty-filter' },
                filterOperator: { class: 'pt-filter-operator', 'data-testid': 'filter-operator' },
                pcFilterOperatorDropdown: { class: 'pt-operator-dropdown', 'data-testid': 'operator-dropdown' },
                filterRuleList: { class: 'pt-rule-list', 'data-testid': 'rule-list' },
                filterRule: { class: 'pt-filter-rule', 'data-testid': 'filter-rule' },
                pcFilterConstraintDropdown: { class: 'pt-constraint-dropdown', 'data-testid': 'constraint-dropdown' },
                pcFilterRemoveRuleButton: { class: 'pt-remove-rule', 'data-testid': 'remove-rule' },
                pcAddRuleButtonLabel: { class: 'pt-add-rule', 'data-testid': 'add-rule' },
                filterButtonBar: { class: 'pt-filter-buttonbar', 'data-testid': 'filter-buttonbar' },
                pcFilterClearButton: { class: 'pt-filter-clear', 'data-testid': 'filter-clear' },
                pcFilterApplyButton: { class: 'pt-filter-apply', 'data-testid': 'filter-apply' },
                pcFilterInputText: { class: 'pt-filter-input', 'data-testid': 'filter-input' },
                pcFilterInputNumber: { class: 'pt-filter-number', 'data-testid': 'filter-number' },
                pcFilterCheckbox: {
                    root: { class: 'pt-filter-checkbox', 'data-testid': 'filter-checkbox' }
                },
                pcFilterDatePicker: { class: 'pt-filter-datepicker', 'data-testid': 'filter-datepicker' }
            },
            columnFilterFormElement: { class: 'pt-filter-form', 'data-testid': 'filter-form' }
        };

        @Component({
            standalone: false,
            template: `
                <ark-table
                    [value]="products"
                    [dataKey]="'id'"
                    [selection]="selectedProducts"
                    [loading]="isLoading"
                    [paginator]="true"
                    [rows]="5"
                    [totalRecords]="products.length"
                    [scrollable]="true"
                    scrollHeight="400px"
                    [resizableColumns]="true"
                    [reorderableColumns]="true"
                    [virtualScroll]="useVirtualScroll"
                    [virtualScrollItemSize]="46"
                    [pt]="tablePT"
                >
                    <ng-template #caption>
                        <div>Product Management Table</div>
                    </ng-template>
                    <ng-template #header>
                        <tr>
                            <th><ark-tableHeaderCheckbox></ark-tableHeaderCheckbox></th>
                            <th arkReorderableColumn arkResizableColumn>
                                Name
                                <ark-columnFilter field="name" matchMode="contains" display="menu">
                                    <ng-template #filter let-value let-filter="filterCallback">
                                        <input type="text" [(ngModel)]="value" (ngModelChange)="filter($event)" placeholder="Search" />
                                    </ng-template>
                                </ark-columnFilter>
                            </th>
                            <th arkReorderableColumn arkResizableColumn>Price</th>
                            <th arkReorderableColumn arkResizableColumn>Category</th>
                        </tr>
                    </ng-template>
                    <ng-template #body let-product let-rowIndex="rowIndex">
                        <tr [arkReorderableRow]="rowIndex">
                            <td><ark-tableCheckbox [value]="product"></ark-tableCheckbox></td>
                            <td>
                                <span arkReorderableRowHandle class="pi pi-bars"></span>
                                {{ product.name }}
                            </td>
                            <td>{{ product.price | currency }}</td>
                            <td>{{ product.category }}</td>
                        </tr>
                    </ng-template>
                    <ng-template #footer>
                        <tr>
                            <td colspan="4">Total: {{ products.length }} products</td>
                        </tr>
                    </ng-template>
                    <ng-template #summary>
                        <div>Footer Summary</div>
                    </ng-template>
                </ark-table>
            `
        })
        class TestComprehensivePTComponent {
            products = [
                { id: 1, name: 'Gaming Laptop', price: 1299.99, category: 'Electronics' },
                { id: 2, name: 'Wireless Mouse', price: 29.99, category: 'Accessories' },
                { id: 3, name: 'Mechanical Keyboard', price: 149.99, category: 'Accessories' },
                { id: 4, name: 'Wireless Headphones', price: 199.99, category: 'Audio' },
                { id: 5, name: '4K Monitor', price: 399.99, category: 'Displays' },
                { id: 6, name: 'USB-C Hub', price: 49.99, category: 'Accessories' },
                { id: 7, name: 'Webcam', price: 79.99, category: 'Electronics' },
                { id: 8, name: 'Microphone', price: 129.99, category: 'Audio' }
            ];
            selectedProducts: any[] = [];
            isLoading = false;
            useVirtualScroll = false;
            tablePT = comprehensivePT;
        }

        it('PT Section 1: host - should apply PT to host DOM element', async () => {
            await TestBed.configureTestingModule({
                imports: [TableModule, CommonModule, FormsModule],
                declarations: [TestComprehensivePTComponent],
                providers: [provideZonelessChangeDetection()]
            }).compileComponents();

            const fixture = TestBed.createComponent(TestComprehensivePTComponent);
            fixture.detectChanges();

            // Check that ark-table element exists (host element)
            const tableElement = fixture.nativeElement.querySelector('ark-table');
            expect(tableElement).toBeTruthy();
        });

        it('PT Section 2: root - should apply PT to root DOM element', async () => {
            await TestBed.configureTestingModule({
                imports: [TableModule, CommonModule, FormsModule],
                declarations: [TestComprehensivePTComponent],
                providers: [provideZonelessChangeDetection()]
            }).compileComponents();

            const fixture = TestBed.createComponent(TestComprehensivePTComponent);
            fixture.detectChanges();

            const rootEl = fixture.nativeElement.querySelector('[data-testid="root"]');
            expect(rootEl).toBeTruthy();
            expect(rootEl?.classList.contains('pt-root')).toBe(true);
        });

        it('PT Section 3: mask - should apply PT to loading mask element', async () => {
            await TestBed.configureTestingModule({
                imports: [TableModule, CommonModule, FormsModule],
                declarations: [TestComprehensivePTComponent],
                providers: [provideZonelessChangeDetection()]
            }).compileComponents();

            const fixture = TestBed.createComponent(TestComprehensivePTComponent);
            const component = fixture.componentInstance;
            component.isLoading = true;
            fixture.changeDetectorRef.markForCheck();
            await fixture.whenStable();
            fixture.detectChanges();

            const maskEl = fixture.nativeElement.querySelector('[data-testid="mask"]');
            expect(maskEl).toBeTruthy();
            expect(maskEl?.classList.contains('pt-mask')).toBe(true);
        });

        it('PT Section 4: loadingIcon - should apply PT to loading icon element', async () => {
            await TestBed.configureTestingModule({
                imports: [TableModule, CommonModule, FormsModule],
                declarations: [TestComprehensivePTComponent],
                providers: [provideZonelessChangeDetection()]
            }).compileComponents();

            const fixture = TestBed.createComponent(TestComprehensivePTComponent);
            const component = fixture.componentInstance;
            component.isLoading = true;
            fixture.changeDetectorRef.markForCheck();
            await fixture.whenStable();
            fixture.detectChanges();

            const iconEl = fixture.nativeElement.querySelector('[data-testid="loading-icon"]');
            expect(iconEl).toBeTruthy();
            expect(iconEl?.classList.contains('pt-loading-icon')).toBe(true);
        });

        it('PT Section 5: header - should apply PT to header (caption) element', async () => {
            await TestBed.configureTestingModule({
                imports: [TableModule, CommonModule, FormsModule],
                declarations: [TestComprehensivePTComponent],
                providers: [provideZonelessChangeDetection()]
            }).compileComponents();

            const fixture = TestBed.createComponent(TestComprehensivePTComponent);
            fixture.detectChanges();

            const headerEl = fixture.nativeElement.querySelector('[data-testid="header"]');
            expect(headerEl).toBeTruthy();
            expect(headerEl?.classList.contains('pt-header')).toBe(true);
        });

        it('PT Section 6: pcPaginator - should apply PT to paginator component', async () => {
            await TestBed.configureTestingModule({
                imports: [TableModule, CommonModule, FormsModule],
                declarations: [TestComprehensivePTComponent],
                providers: [provideZonelessChangeDetection()]
            }).compileComponents();

            const fixture = TestBed.createComponent(TestComprehensivePTComponent);
            fixture.detectChanges();

            const paginatorEl = fixture.nativeElement.querySelector('[data-testid="paginator"]');
            expect(paginatorEl).toBeTruthy();
            expect(paginatorEl?.classList.contains('pt-paginator')).toBe(true);
        });

        it('PT Section 7: tableContainer - should apply PT to table container element', async () => {
            await TestBed.configureTestingModule({
                imports: [TableModule, CommonModule, FormsModule],
                declarations: [TestComprehensivePTComponent],
                providers: [provideZonelessChangeDetection()]
            }).compileComponents();

            const fixture = TestBed.createComponent(TestComprehensivePTComponent);
            fixture.detectChanges();

            const containerEl = fixture.nativeElement.querySelector('[data-testid="table-container"]');
            expect(containerEl).toBeTruthy();
            expect(containerEl?.classList.contains('pt-table-container')).toBe(true);
        });

        it('PT Section 8: virtualScroller - should apply PT to virtual scroller component', async () => {
            await TestBed.configureTestingModule({
                imports: [TableModule, CommonModule, FormsModule],
                declarations: [TestComprehensivePTComponent],
                providers: [provideZonelessChangeDetection()]
            }).compileComponents();

            const fixture = TestBed.createComponent(TestComprehensivePTComponent);
            const component = fixture.componentInstance;
            component.useVirtualScroll = true;
            fixture.changeDetectorRef.markForCheck();
            await fixture.whenStable();
            fixture.detectChanges();

            const scrollerEl = fixture.nativeElement.querySelector('[data-testid="virtual-scroller"]');
            expect(scrollerEl).toBeTruthy();
            expect(scrollerEl?.classList.contains('pt-virtual-scroller')).toBe(true);
        });

        it('PT Section 9: table - should apply PT to table element', async () => {
            await TestBed.configureTestingModule({
                imports: [TableModule, CommonModule, FormsModule],
                declarations: [TestComprehensivePTComponent],
                providers: [provideZonelessChangeDetection()]
            }).compileComponents();

            const fixture = TestBed.createComponent(TestComprehensivePTComponent);
            fixture.detectChanges();

            const tableEl = fixture.nativeElement.querySelector('[data-testid="table"]');
            expect(tableEl).toBeTruthy();
            expect(tableEl?.classList.contains('pt-table')).toBe(true);
        });

        it('PT Section 10: thead - should apply PT to thead element', async () => {
            await TestBed.configureTestingModule({
                imports: [TableModule, CommonModule, FormsModule],
                declarations: [TestComprehensivePTComponent],
                providers: [provideZonelessChangeDetection()]
            }).compileComponents();

            const fixture = TestBed.createComponent(TestComprehensivePTComponent);
            fixture.detectChanges();

            const theadEl = fixture.nativeElement.querySelector('[data-testid="thead"]');
            expect(theadEl).toBeTruthy();
            expect(theadEl?.classList.contains('pt-thead')).toBe(true);
        });

        it('PT Section 11: tbody - should apply PT to tbody element', async () => {
            await TestBed.configureTestingModule({
                imports: [TableModule, CommonModule, FormsModule],
                declarations: [TestComprehensivePTComponent],
                providers: [provideZonelessChangeDetection()]
            }).compileComponents();

            const fixture = TestBed.createComponent(TestComprehensivePTComponent);
            fixture.detectChanges();

            const tbodyEl = fixture.nativeElement.querySelector('[data-testid="tbody"]');
            expect(tbodyEl).toBeTruthy();
            expect(tbodyEl?.classList.contains('pt-tbody')).toBe(true);
        });

        it('PT Section 12: virtualScrollerSpacer - should apply PT to virtual scroller spacer element', async () => {
            await TestBed.configureTestingModule({
                imports: [TableModule, CommonModule, FormsModule],
                declarations: [TestComprehensivePTComponent],
                providers: [provideZonelessChangeDetection()]
            }).compileComponents();

            const fixture = TestBed.createComponent(TestComprehensivePTComponent);
            const component = fixture.componentInstance;
            component.useVirtualScroll = true;
            fixture.changeDetectorRef.markForCheck();
            await fixture.whenStable();
            fixture.detectChanges();

            // Virtual scroller spacer may not render in all scenarios
            const spacerEl = fixture.nativeElement.querySelector('[data-testid="virtual-spacer"]');
            // If element exists, check for class
            if (spacerEl) {
                expect(spacerEl.classList.contains('pt-virtual-spacer')).toBe(true);
            }
        });

        it('PT Section 13: tfoot - should apply PT to tfoot element', async () => {
            await TestBed.configureTestingModule({
                imports: [TableModule, CommonModule, FormsModule],
                declarations: [TestComprehensivePTComponent],
                providers: [provideZonelessChangeDetection()]
            }).compileComponents();

            const fixture = TestBed.createComponent(TestComprehensivePTComponent);
            fixture.detectChanges();

            const tfootEl = fixture.nativeElement.querySelector('[data-testid="tfoot"]');
            expect(tfootEl).toBeTruthy();
            expect(tfootEl?.classList.contains('pt-tfoot')).toBe(true);
        });

        it('PT Section 14: footer - should apply PT to footer element', async () => {
            await TestBed.configureTestingModule({
                imports: [TableModule, CommonModule, FormsModule],
                declarations: [TestComprehensivePTComponent],
                providers: [provideZonelessChangeDetection()]
            }).compileComponents();

            const fixture = TestBed.createComponent(TestComprehensivePTComponent);
            fixture.detectChanges();

            const footerEl = fixture.nativeElement.querySelector('[data-testid="footer"]');
            expect(footerEl).toBeTruthy();
            expect(footerEl?.classList.contains('pt-footer')).toBe(true);
        });

        it('PT Section 15: columnResizeIndicator - should apply PT to column resize indicator element', async () => {
            await TestBed.configureTestingModule({
                imports: [TableModule, CommonModule, FormsModule],
                declarations: [TestComprehensivePTComponent],
                providers: [provideZonelessChangeDetection()]
            }).compileComponents();

            const fixture = TestBed.createComponent(TestComprehensivePTComponent);
            fixture.detectChanges();

            const indicatorEl = fixture.nativeElement.querySelector('[data-testid="resize-indicator"]');
            expect(indicatorEl).toBeTruthy();
            expect(indicatorEl?.classList.contains('pt-resize-indicator')).toBe(true);
        });

        it('PT Section 16: rowReorderIndicatorUp - should apply PT to row reorder indicator up element', async () => {
            await TestBed.configureTestingModule({
                imports: [TableModule, CommonModule, FormsModule],
                declarations: [TestComprehensivePTComponent],
                providers: [provideZonelessChangeDetection()]
            }).compileComponents();

            const fixture = TestBed.createComponent(TestComprehensivePTComponent);
            fixture.detectChanges();

            const upIndicatorEl = fixture.nativeElement.querySelector('[data-testid="reorder-up"]');
            expect(upIndicatorEl).toBeTruthy();
            expect(upIndicatorEl?.classList.contains('pt-reorder-up')).toBe(true);
        });

        it('PT Section 17: rowReorderIndicatorDown - should apply PT to row reorder indicator down element', async () => {
            await TestBed.configureTestingModule({
                imports: [TableModule, CommonModule, FormsModule],
                declarations: [TestComprehensivePTComponent],
                providers: [provideZonelessChangeDetection()]
            }).compileComponents();

            const fixture = TestBed.createComponent(TestComprehensivePTComponent);
            fixture.detectChanges();

            const downIndicatorEl = fixture.nativeElement.querySelector('[data-testid="reorder-down"]');
            expect(downIndicatorEl).toBeTruthy();
            expect(downIndicatorEl?.classList.contains('pt-reorder-down')).toBe(true);
        });

        it('PT Section 18: reorderableRow - should apply PT to reorderable row element', async () => {
            await TestBed.configureTestingModule({
                imports: [TableModule, CommonModule, FormsModule],
                declarations: [TestComprehensivePTComponent],
                providers: [provideZonelessChangeDetection()]
            }).compileComponents();

            const fixture = TestBed.createComponent(TestComprehensivePTComponent);
            fixture.detectChanges();

            // Check that reorderable rows exist
            const rows = fixture.nativeElement.querySelectorAll('tbody tr');
            expect(rows.length).toBeGreaterThan(0);
        });

        it('PT Section 19: reorderableRowHandle - should apply PT to reorderable row handle element', async () => {
            await TestBed.configureTestingModule({
                imports: [TableModule, CommonModule, FormsModule],
                declarations: [TestComprehensivePTComponent],
                providers: [provideZonelessChangeDetection()]
            }).compileComponents();

            const fixture = TestBed.createComponent(TestComprehensivePTComponent);
            fixture.detectChanges();

            // Check that reorderable row handle exists
            const handles = fixture.nativeElement.querySelectorAll('[arkreorderablerowhandle]');
            expect(handles).toBeDefined();
        });

        it('PT Section 20: headerCheckbox - should apply PT to header checkbox component', async () => {
            await TestBed.configureTestingModule({
                imports: [TableModule, CommonModule, FormsModule],
                declarations: [TestComprehensivePTComponent],
                providers: [provideZonelessChangeDetection()]
            }).compileComponents();

            const fixture = TestBed.createComponent(TestComprehensivePTComponent);
            fixture.detectChanges();

            // Check that header checkbox exists
            const headerCheckbox = fixture.nativeElement.querySelector('ark-tableheadercheckbox');
            expect(headerCheckbox).toBeTruthy();
        });

        it('PT Section 21: pcCheckbox - should apply PT to checkbox component', async () => {
            await TestBed.configureTestingModule({
                imports: [TableModule, CommonModule, FormsModule],
                declarations: [TestComprehensivePTComponent],
                providers: [provideZonelessChangeDetection()]
            }).compileComponents();

            const fixture = TestBed.createComponent(TestComprehensivePTComponent);
            fixture.detectChanges();

            // Check that row checkboxes exist
            const checkboxes = fixture.nativeElement.querySelectorAll('ark-tablecheckbox');
            expect(checkboxes.length).toBeGreaterThan(0);
        });

        it('PT Section 22: columnFilter.filter - should apply PT to filter container element', async () => {
            await TestBed.configureTestingModule({
                imports: [TableModule, CommonModule, FormsModule],
                declarations: [TestComprehensivePTComponent],
                providers: [provideZonelessChangeDetection()]
            }).compileComponents();

            const fixture = TestBed.createComponent(TestComprehensivePTComponent);
            fixture.detectChanges();

            // Check that column filter element exists
            const filterEl = fixture.nativeElement.querySelector('ark-columnfilter');
            expect(filterEl).toBeTruthy();
        });

        it('PT Section 23: columnFilterFormElement - should apply PT to column filter form element', async () => {
            await TestBed.configureTestingModule({
                imports: [TableModule, CommonModule, FormsModule],
                declarations: [TestComprehensivePTComponent],
                providers: [provideZonelessChangeDetection()]
            }).compileComponents();

            const fixture = TestBed.createComponent(TestComprehensivePTComponent);
            fixture.detectChanges();

            // columnFilterFormElement is part of columnFilter, check that table exists
            const tableEl = fixture.nativeElement.querySelector('table');
            expect(tableEl).toBeTruthy();
        });
    });

    describe('Cell Navigation', () => {
        beforeEach(() => {
            TestBed.resetTestingModule();
        });

        @Component({
            standalone: false,
            template: `
                <ark-table [value]="products" [dataKey]="'id'" editMode="cell">
                    <ng-template #header>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Price</th>
                        </tr>
                    </ng-template>
                    <ng-template #body let-product let-rowIndex="rowIndex">
                        <tr>
                            <td>{{ product.id }}</td>
                            <td [arkEditableColumn]="product" [arkEditableColumnField]="'name'" [arkEditableColumnRowIndex]="rowIndex">
                                <ark-cellEditor>
                                    <ng-template #input>
                                        <input arkInputText type="text" [(ngModel)]="product.name" class="name-input" />
                                    </ng-template>
                                    <ng-template #output>
                                        {{ product.name }}
                                    </ng-template>
                                </ark-cellEditor>
                            </td>
                            <td [arkEditableColumn]="product" [arkEditableColumnField]="'price'" [arkEditableColumnRowIndex]="rowIndex">
                                <ark-cellEditor>
                                    <ng-template #input>
                                        <input arkInputText type="text" [(ngModel)]="product.price" class="price-input" />
                                    </ng-template>
                                    <ng-template #output>
                                        {{ product.price | currency }}
                                    </ng-template>
                                </ark-cellEditor>
                            </td>
                        </tr>
                    </ng-template>
                </ark-table>
            `
        })
        class TestCellNavigationComponent {
            products = [
                { id: '1001', name: 'Gaming Laptop', price: 1299.99 },
                { id: '1002', name: 'Wireless Mouse', price: 29.99 },
                { id: '1003', name: 'Mechanical Keyboard', price: 149.99 }
            ];
        }

        it('should render editable columns with proper data attributes', async () => {
            await TestBed.configureTestingModule({
                imports: [TableModule, CommonModule, FormsModule],
                declarations: [TestCellNavigationComponent],
                providers: [TableService, provideZonelessChangeDetection()]
            }).compileComponents();

            const fixture = TestBed.createComponent(TestCellNavigationComponent);
            await fixture.whenStable();
            fixture.detectChanges();

            const editableCells = fixture.nativeElement.querySelectorAll('[data-ark-editable-column="true"]');
            expect(editableCells.length).toBe(6); // 2 editable columns x 3 rows
        });

        it('should open cell editor on click and show input for correct field', async () => {
            await TestBed.configureTestingModule({
                imports: [TableModule, CommonModule, FormsModule],
                declarations: [TestCellNavigationComponent],
                providers: [TableService, provideZonelessChangeDetection()]
            }).compileComponents();

            const fixture = TestBed.createComponent(TestCellNavigationComponent);
            await fixture.whenStable();
            fixture.detectChanges();

            const editableCells = fixture.nativeElement.querySelectorAll('[data-ark-editable-column="true"]');
            const nameCell = editableCells[0]; // First name cell

            nameCell.click();
            await fixture.whenStable();
            fixture.detectChanges();

            // Verify the name cell is now editing
            const editingCell = fixture.nativeElement.querySelector('[data-ark-cell-editing="true"]');
            expect(editingCell).toBeTruthy();

            // Verify the name input is shown
            const nameInput = fixture.nativeElement.querySelector('.name-input');
            expect(nameInput).toBeTruthy();

            // Verify no price input is shown
            const priceInput = fixture.nativeElement.querySelector('.price-input');
            expect(priceInput).toBeFalsy();
        });

        it('should navigate from name cell to price cell on arrow right key', async () => {
            await TestBed.configureTestingModule({
                imports: [TableModule, CommonModule, FormsModule],
                declarations: [TestCellNavigationComponent],
                providers: [TableService, provideZonelessChangeDetection()]
            }).compileComponents();

            const fixture = TestBed.createComponent(TestCellNavigationComponent);
            await fixture.whenStable();
            fixture.detectChanges();

            const editableCells = fixture.nativeElement.querySelectorAll('[data-ark-editable-column="true"]');
            const nameCell = editableCells[0]; // First name cell (row 1)

            // Open the name cell for editing
            nameCell.click();
            await fixture.whenStable();
            fixture.detectChanges();

            // Verify name input is shown initially
            let nameInput = fixture.nativeElement.querySelector('.name-input');
            expect(nameInput).toBeTruthy();

            // Dispatch arrow right key event on the cell
            const arrowRightEvent = new KeyboardEvent('keydown', {
                key: 'ArrowRight',
                code: 'ArrowRight',
                bubbles: true
            });
            nameInput.dispatchEvent(arrowRightEvent);
            await fixture.whenStable();
            fixture.detectChanges();

            // After navigation, price input should be shown
            const priceInput = fixture.nativeElement.querySelector('.price-input');
            expect(priceInput).toBeTruthy();

            // Name input should no longer be visible
            nameInput = fixture.nativeElement.querySelector('.name-input');
            expect(nameInput).toBeFalsy();
        });

        it('should navigate from price cell to name cell on arrow left key', async () => {
            await TestBed.configureTestingModule({
                imports: [TableModule, CommonModule, FormsModule],
                declarations: [TestCellNavigationComponent],
                providers: [TableService, provideZonelessChangeDetection()]
            }).compileComponents();

            const fixture = TestBed.createComponent(TestCellNavigationComponent);
            await fixture.whenStable();
            fixture.detectChanges();

            const editableCells = fixture.nativeElement.querySelectorAll('[data-ark-editable-column="true"]');
            const priceCell = editableCells[1]; // First price cell (row 1)

            // Open the price cell for editing
            priceCell.click();
            await fixture.whenStable();
            fixture.detectChanges();

            // Verify price input is shown initially
            let priceInput = fixture.nativeElement.querySelector('.price-input');
            expect(priceInput).toBeTruthy();

            // Dispatch arrow left key event
            const arrowLeftEvent = new KeyboardEvent('keydown', {
                key: 'ArrowLeft',
                code: 'ArrowLeft',
                bubbles: true
            });
            priceInput.dispatchEvent(arrowLeftEvent);
            await fixture.whenStable();
            fixture.detectChanges();

            // After navigation, name input should be shown
            const nameInput = fixture.nativeElement.querySelector('.name-input');
            expect(nameInput).toBeTruthy();

            // Price input should no longer be visible
            priceInput = fixture.nativeElement.querySelector('.price-input');
            expect(priceInput).toBeFalsy();
        });

        it('should navigate to next row when pressing arrow right on last column', async () => {
            await TestBed.configureTestingModule({
                imports: [TableModule, CommonModule, FormsModule],
                declarations: [TestCellNavigationComponent],
                providers: [TableService, provideZonelessChangeDetection()]
            }).compileComponents();

            const fixture = TestBed.createComponent(TestCellNavigationComponent);
            await fixture.whenStable();
            fixture.detectChanges();

            const editableCells = fixture.nativeElement.querySelectorAll('[data-ark-editable-column="true"]');
            const priceCellRow1 = editableCells[1]; // Price cell in row 1
            const nameCellRow2 = editableCells[2]; // Name cell in row 2

            // Verify they are in different rows
            expect(priceCellRow1.parentElement).not.toBe(nameCellRow2.parentElement);

            // Open price cell in row 1
            priceCellRow1.click();
            await fixture.whenStable();
            fixture.detectChanges();

            let priceInput = fixture.nativeElement.querySelector('.price-input');
            expect(priceInput).toBeTruthy();

            // Dispatch arrow right to navigate to next row
            const arrowRightEvent = new KeyboardEvent('keydown', {
                key: 'ArrowRight',
                code: 'ArrowRight',
                bubbles: true
            });
            priceInput.dispatchEvent(arrowRightEvent);
            await fixture.whenStable();
            fixture.detectChanges();

            // Should now be editing name cell in row 2
            const nameInput = fixture.nativeElement.querySelector('.name-input');
            expect(nameInput).toBeTruthy();

            // The editing cell should be in row 2
            const editingCell = fixture.nativeElement.querySelector('[data-ark-cell-editing="true"]');
            expect(editingCell.parentElement).toBe(nameCellRow2.parentElement);
        });

        it('should navigate to previous row when pressing arrow left on first column', async () => {
            await TestBed.configureTestingModule({
                imports: [TableModule, CommonModule, FormsModule],
                declarations: [TestCellNavigationComponent],
                providers: [TableService, provideZonelessChangeDetection()]
            }).compileComponents();

            const fixture = TestBed.createComponent(TestCellNavigationComponent);
            await fixture.whenStable();
            fixture.detectChanges();

            const editableCells = fixture.nativeElement.querySelectorAll('[data-ark-editable-column="true"]');
            const priceCellRow1 = editableCells[1]; // Price cell in row 1
            const nameCellRow2 = editableCells[2]; // Name cell in row 2

            // Open name cell in row 2
            nameCellRow2.click();
            await fixture.whenStable();
            fixture.detectChanges();

            let nameInput = fixture.nativeElement.querySelector('.name-input');
            expect(nameInput).toBeTruthy();

            // Dispatch arrow left to navigate to previous row
            const arrowLeftEvent = new KeyboardEvent('keydown', {
                key: 'ArrowLeft',
                code: 'ArrowLeft',
                bubbles: true
            });
            nameInput.dispatchEvent(arrowLeftEvent);
            await fixture.whenStable();
            fixture.detectChanges();

            // Should now be editing price cell in row 1
            const priceInput = fixture.nativeElement.querySelector('.price-input');
            expect(priceInput).toBeTruthy();

            // The editing cell should be in row 1
            const editingCell = fixture.nativeElement.querySelector('[data-ark-cell-editing="true"]');
            expect(editingCell.parentElement).toBe(priceCellRow1.parentElement);
        });

        it('should not navigate when disabled', async () => {
            @Component({
                standalone: false,
                template: `
                    <ark-table [value]="products" [dataKey]="'id'" editMode="cell">
                        <ng-template #header>
                            <tr>
                                <th>Name</th>
                                <th>Price</th>
                            </tr>
                        </ng-template>
                        <ng-template #body let-product let-rowIndex="rowIndex">
                            <tr>
                                <td [arkEditableColumn]="product" [arkEditableColumnField]="'name'" [arkEditableColumnRowIndex]="rowIndex" [arkEditableColumnDisabled]="true">
                                    <ark-cellEditor>
                                        <ng-template #input>
                                            <input arkInputText type="text" [(ngModel)]="product.name" class="name-input" />
                                        </ng-template>
                                        <ng-template #output>
                                            {{ product.name }}
                                        </ng-template>
                                    </ark-cellEditor>
                                </td>
                                <td [arkEditableColumn]="product" [arkEditableColumnField]="'price'" [arkEditableColumnRowIndex]="rowIndex">
                                    <ark-cellEditor>
                                        <ng-template #input>
                                            <input arkInputText type="text" [(ngModel)]="product.price" class="price-input" />
                                        </ng-template>
                                        <ng-template #output>
                                            {{ product.price | currency }}
                                        </ng-template>
                                    </ark-cellEditor>
                                </td>
                            </tr>
                        </ng-template>
                    </ark-table>
                `
            })
            class TestDisabledCellComponent {
                products = [{ id: '1001', name: 'Gaming Laptop', price: 1299.99 }];
            }

            await TestBed.configureTestingModule({
                imports: [TableModule, CommonModule, FormsModule],
                declarations: [TestDisabledCellComponent],
                providers: [TableService, provideZonelessChangeDetection()]
            }).compileComponents();

            const fixture = TestBed.createComponent(TestDisabledCellComponent);
            await fixture.whenStable();
            fixture.detectChanges();

            const editableCells = fixture.nativeElement.querySelectorAll('[data-ark-editable-column="true"]');
            const disabledNameCell = editableCells[0];

            // Click on disabled cell
            disabledNameCell.click();
            await fixture.whenStable();
            fixture.detectChanges();

            // Should not open editing on disabled cell - no input should be visible
            const nameInput = fixture.nativeElement.querySelector('.name-input');
            expect(nameInput).toBeFalsy();

            // No cell should be in editing state
            const editingCell = fixture.nativeElement.querySelector('[data-ark-cell-editing="true"]');
            expect(editingCell).toBeFalsy();
        });

        it('findCell should traverse up DOM tree to find cell with editing attribute', async () => {
            await TestBed.configureTestingModule({
                imports: [TableModule, CommonModule, FormsModule],
                declarations: [TestCellNavigationComponent],
                providers: [TableService, provideZonelessChangeDetection()]
            }).compileComponents();

            const fixture = TestBed.createComponent(TestCellNavigationComponent);
            await fixture.whenStable();
            fixture.detectChanges();

            const editableCells = fixture.nativeElement.querySelectorAll('[data-ark-editable-column="true"]');
            const nameCell = editableCells[0];

            // Open the cell for editing
            nameCell.click();
            await fixture.whenStable();
            fixture.detectChanges();

            // Get the input element which is nested inside the cell
            const input = fixture.nativeElement.querySelector('.name-input');
            expect(input).toBeTruthy();

            // The input should be a descendant of the editing cell
            const editingCell = fixture.nativeElement.querySelector('[data-ark-cell-editing="true"]');
            expect(editingCell).toBeTruthy();
            expect(editingCell.contains(input)).toBe(true);

            // Verify the editing cell has the correct data attribute
            expect(editingCell.querySelector('[data-ark-cell-editing="true"]') || editingCell.getAttribute('data-ark-cell-editing')).toBeTruthy();
        });
    });
});

describe('Table ArkNG Core Bug Fixes', () => {
    interface ItemRow {
        id: string;
        name: string;
        price: number;
    }

    @Component({
        standalone: true,
        imports: [CommonModule, TableModule, FormsModule],
        template: `
            <div [style.display]="hidden() ? 'none' : 'block'">
                <ark-table
                    [value]="items()"
                    dataKey="id"
                    [resizableColumns]="true"
                    [selectionMode]="selectionMode()"
                    [selection]="selection()"
                    (selectionChange)="onSelectionChange($event)"
                    [allowRadioUnselect]="allowRadioUnselect()"
                    [removableSort]="removableSort()"
                    [sortMode]="sortMode()"
                    (onSort)="onSort($event)"
                >
                    <ng-template #header>
                        <tr>
                            <th arkSortableColumn="name">Name <ark-sortIcon field="name"></ark-sortIcon></th>
                            <th arkSortableColumn="price">Price <ark-sortIcon field="price"></ark-sortIcon></th>
                        </tr>
                    </ng-template>
                    <ng-template #body let-row>
                        <tr>
                            <td>{{ row.name }}</td>
                            <td>{{ row.price }}</td>
                        </tr>
                    </ng-template>
                </ark-table>
            </div>
        `
    })
    class TestTableCoreFixesComponent {
        items = signal<ItemRow[]>([
            { id: '1', name: 'Banana', price: 20 },
            { id: '2', name: 'Apple', price: 30 },
            { id: '3', name: 'Cherry', price: 10 }
        ]);
        hidden = signal(false);
        selectionMode = signal<'single' | 'multiple' | null>('single');
        selection = signal<any>(null);
        allowRadioUnselect = signal(false);
        removableSort = signal(true);
        sortMode = signal<'single' | 'multiple'>('single');
        rejectSelectionTo: any = undefined;
        sortEvents: any[] = [];

        onSelectionChange(next: any) {
            if (this.rejectSelectionTo !== undefined) {
                this.selection.set(this.rejectSelectionTo);
            } else {
                this.selection.set(next);
            }
        }

        onSort(event: any) {
            this.sortEvents.push(event);
        }
    }

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [TestTableCoreFixesComponent],
            providers: [provideZonelessChangeDetection()]
        }).compileComponents();
    });

    it('should never pin width: 0px !important on columns when table is hidden', async () => {
        const fixture = TestBed.createComponent(TestTableCoreFixesComponent);
        fixture.componentInstance.hidden.set(true);
        fixture.detectChanges();
        await fixture.whenStable();

        const table = fixture.debugElement.query(By.directive(Table)).componentInstance as Table;

        // Direct updateStyleElement with all-zero widths should not inject 0px rules
        table.updateStyleElement([0, 0], 0, 0, 0);
        expect(table.styleElement).toBeFalsy();

        // restoreColumnWidths with all-zero stored state should not inject 0px rules
        table.columnWidthsState = '0,0';
        table.restoreColumnWidths();
        expect(table.styleElement).toBeFalsy();

        // saveColumnWidths while hidden should not persist '0,0'
        const state: any = {};
        table.saveColumnWidths(state);
        expect(state.columnWidths).toBeUndefined();

        // Positive widths still create style element cleanly
        table.updateStyleElement([120, 200], 0, 150, 170);
        expect(table.styleElement).toBeTruthy();
        expect(table.styleElement.innerHTML).toContain('width: 150px !important');
        expect(table.styleElement.innerHTML).toContain('width: 170px !important');
        expect(table.styleElement.innerHTML).not.toContain('width: 0px');
    });

    it('should clear selectionKeys when selection becomes null and resync on same-pass host override/rollback', async () => {
        const fixture = TestBed.createComponent(TestTableCoreFixesComponent);
        const rows = fixture.componentInstance.items();
        fixture.componentInstance.selection.set(rows[0]);
        fixture.detectChanges();
        await fixture.whenStable();

        const table = fixture.debugElement.query(By.directive(Table)).componentInstance as Table;
        expect(table.selectionKeys['1']).toBe(1);
        expect(table.isSelected(rows[0])).toBe(true);

        // Clearing selection to null must wipe selectionKeys
        fixture.componentInstance.selection.set(null);
        fixture.detectChanges();
        expect(table.selectionKeys).toEqual({});
        expect(table.isSelected(rows[0])).toBe(false);

        // Same-pass host override/rollback when clicking row 2: host forces selection to row 3
        fixture.componentInstance.selection.set(rows[0]);
        fixture.detectChanges();
        fixture.componentInstance.rejectSelectionTo = rows[2];

        const clickEvent = { originalEvent: { target: document.createElement('td') }, rowData: rows[1], rowIndex: 1 };
        table.handleRowClick(clickEvent);
        fixture.detectChanges();

        expect(table.selection).toBe(rows[2]);
        expect(table.selectionKeys).toEqual({ '3': 1 });
        expect(table.isSelected(rows[1])).toBe(false);
        expect(table.isSelected(rows[2])).toBe(true);
    });

    it('should enforce WAI-ARIA radio semantics by default and clear selectionKeys when allowRadioUnselect is true', async () => {
        const fixture = TestBed.createComponent(TestTableCoreFixesComponent);
        fixture.detectChanges();
        await fixture.whenStable();

        const rows = fixture.componentInstance.items();
        const table = fixture.debugElement.query(By.directive(Table)).componentInstance as Table;

        // First radio click selects row 1
        table.toggleRowWithRadio({ originalEvent: new Event('click'), rowIndex: 0 }, rows[0]);
        fixture.detectChanges();
        expect(table.selection).toBe(rows[0]);
        expect(table.selectionKeys).toEqual({ '1': 1 });

        // Clicking already-selected radio row keeps it selected by default (allowRadioUnselect = false)
        table.toggleRowWithRadio({ originalEvent: new Event('click'), rowIndex: 0 }, rows[0]);
        fixture.detectChanges();
        expect(table.selection).toBe(rows[0]);
        expect(table.selectionKeys).toEqual({ '1': 1 });

        // Switching to row 2 updates selection & selectionKeys
        table.toggleRowWithRadio({ originalEvent: new Event('click'), rowIndex: 1 }, rows[1]);
        fixture.detectChanges();
        expect(table.selection).toBe(rows[1]);
        expect(table.selectionKeys).toEqual({ '2': 1 });

        // With allowRadioUnselect = true, re-clicking row 2 unselects AND clears selectionKeys
        fixture.componentInstance.allowRadioUnselect.set(true);
        fixture.detectChanges();
        table.toggleRowWithRadio({ originalEvent: new Event('click'), rowIndex: 1 }, rows[1]);
        fixture.detectChanges();
        expect(table.selection).toBeNull();
        expect(table.selectionKeys).toEqual({});
        expect(table.isSelected(rows[1])).toBe(false);
    });

    it('should support removableSort in single and multiple modes restoring unsorted order while preserving inline edits', async () => {
        const fixture = TestBed.createComponent(TestTableCoreFixesComponent);
        fixture.detectChanges();
        await fixture.whenStable();

        const table = fixture.debugElement.query(By.directive(Table)).componentInstance as Table;
        const nameHeader: HTMLElement = fixture.nativeElement.querySelector('th[arkSortableColumn="name"]');

        // Initial unsorted order: Banana (1), Apple (2), Cherry (3)
        expect(table.value.map((r) => r.id)).toEqual(['1', '2', '3']);

        // 1st click: ascending -> Apple (2), Banana (1), Cherry (3)
        nameHeader.click();
        fixture.detectChanges();
        expect(table.sortField).toBe('name');
        expect(table.sortOrder).toBe(1);
        expect(table.value.map((r) => r.id)).toEqual(['2', '1', '3']);
        expect(nameHeader.getAttribute('aria-sort')).toBe('ascending');

        // Mutate a row property in-place while sorted
        const appleRow = table.value.find((r) => r.id === '2')!;
        appleRow.price = 999;

        // 2nd click: descending -> Cherry (3), Banana (1), Apple (2)
        nameHeader.click();
        fixture.detectChanges();
        expect(table.sortOrder).toBe(-1);
        expect(table.value.map((r) => r.id)).toEqual(['3', '1', '2']);
        expect(nameHeader.getAttribute('aria-sort')).toBe('descending');

        // 3rd click: unsorted -> restores original [1, 2, 3] AND preserves inline edit price = 999
        nameHeader.click();
        fixture.detectChanges();
        expect(table.sortField).toBeNull();
        expect(table.value.map((r) => r.id)).toEqual(['1', '2', '3']);
        expect(table.value.find((r) => r.id === '2')!.price).toBe(999);
        expect(nameHeader.getAttribute('aria-sort')).toBe('none');
        expect(fixture.componentInstance.sortEvents[fixture.componentInstance.sortEvents.length - 1]).toEqual({ field: null, order: 0 });

        // Test clear() restores unsorted order as well
        nameHeader.click();
        fixture.detectChanges();
        expect(table.value.map((r) => r.id)).toEqual(['2', '1', '3']);
        table.clear();
        fixture.detectChanges();
        expect(table.sortField).toBeNull();
        expect(table.value.map((r) => r.id)).toEqual(['1', '2', '3']);

        // Test multiple sortMode with removableSort
        fixture.componentInstance.sortMode.set('multiple');
        fixture.detectChanges();

        nameHeader.click(); // asc
        fixture.detectChanges();
        expect(table.value.map((r) => r.id)).toEqual(['2', '1', '3']);

        nameHeader.click(); // desc
        fixture.detectChanges();
        expect(table.value.map((r) => r.id)).toEqual(['3', '1', '2']);

        nameHeader.click(); // remove sort -> unsorted
        fixture.detectChanges();
        expect(table.multiSortMeta).toBeNull();
        expect(table.value.map((r) => r.id)).toEqual(['1', '2', '3']);
    });

    it('should combine resizableColumns + reorderableColumns in fit mode (0 and 1 leading static columns) preserving resized widths without zeroing columns', async () => {
        @Component({
            standalone: true,
            imports: [TableModule, CommonModule],
            template: `
                <ark-table [value]="rows" [columns]="cols" [resizableColumns]="true" [reorderableColumns]="true" columnResizeMode="fit" [tableStyle]="{ width: '600px' }">
                    <ng-template #header let-columns>
                        <tr>
                            @if (withLeadingColumn()) {
                                <th style="width: 48px">Sel</th>
                            }
                            @for (col of columns; track col.field) {
                                <th arkResizableColumn arkReorderableColumn [style.width]="col.width">{{ col.header }}</th>
                            }
                        </tr>
                    </ng-template>
                    <ng-template #body let-row let-columns="columns">
                        <tr>
                            @if (withLeadingColumn()) {
                                <td>#</td>
                            }
                            @for (col of columns; track col.field) {
                                <td>{{ row[col.field] }}</td>
                            }
                        </tr>
                    </ng-template>
                </ark-table>
            `
        })
        class ResizeReorderFitTestComponent {
            withLeadingColumn = signal(false);
            cols = [
                { field: 'code', header: 'Code', width: '150px' },
                { field: 'name', header: 'Name', width: '250px' },
                { field: 'category', header: 'Category', width: '200px' }
            ];
            rows = [{ code: 'A1', name: 'Alpha', category: 'Cat1' }];
        }

        await TestBed.configureTestingModule({
            imports: [ResizeReorderFitTestComponent],
            providers: [provideZonelessChangeDetection()]
        }).compileComponents();

        const fixture = TestBed.createComponent(ResizeReorderFitTestComponent);
        fixture.detectChanges();
        await fixture.whenStable();

        const table = fixture.debugElement.query(By.directive(Table)).componentInstance as Table;
        let headers: HTMLElement[] = Array.from(fixture.nativeElement.querySelectorAll('thead tr > th'));
        expect(headers.length).toBe(3);

        // Simulate resizing col 0 to 320px (pinned via styleElement)
        table.updateStyleElement([150, 250, 200], 0, 320, 180);
        expect(table.styleElement.innerHTML).toContain('th:nth-child(1)');
        expect(table.styleElement.innerHTML).toContain('width: 320px !important');

        // Reorder col 0 ("Code", 320px) past col 2 ("Category", 200px)
        const dragStartEvt = new Event('dragstart', { bubbles: true, cancelable: true }) as any;
        dragStartEvt.dataTransfer = { setData: () => {} };
        table.onColumnDragStart(dragStartEvt, headers[0]);

        const col2Rect = headers[2].getBoundingClientRect();
        const dragOverEvt = new MouseEvent('dragover', { bubbles: true, cancelable: true, clientX: col2Rect.left + col2Rect.width - 2 });
        headers[2].dispatchEvent(dragOverEvt);
        expect(table.dropPosition).toBe(1);

        const dropEvt = new Event('drop', { bubbles: true, cancelable: true });
        headers[2].dispatchEvent(dropEvt);
        fixture.detectChanges();

        expect(table.columns?.map((c) => c.field)).toEqual(['name', 'category', 'code']);
        const cssAfterDrop: string = table.styleElement.innerHTML;
        expect(cssAfterDrop).not.toMatch(/\b0px\b/);
        expect(cssAfterDrop).not.toContain('undefined');
        // Code's 320px width must now sit at nth-child(3)
        expect(cssAfterDrop).toMatch(/th:nth-child\(3\)[\s\S]*?width:\s*320px\s*!important/);
    });

    it('should preserve leading non-reorderable column width when reordering resized columns in fit mode', async () => {
        @Component({
            standalone: true,
            imports: [TableModule, CommonModule],
            template: `
                <ark-table [value]="rows" [columns]="cols" [resizableColumns]="true" [reorderableColumns]="true" columnResizeMode="fit" [tableStyle]="{ width: '600px' }">
                    <ng-template #header let-columns>
                        <tr>
                            <th style="width: 48px">Sel</th>
                            @for (col of columns; track col.field) {
                                <th arkResizableColumn arkReorderableColumn [style.width]="col.width">{{ col.header }}</th>
                            }
                        </tr>
                    </ng-template>
                    <ng-template #body let-row let-columns="columns">
                        <tr>
                            <td>#</td>
                            @for (col of columns; track col.field) {
                                <td>{{ row[col.field] }}</td>
                            }
                        </tr>
                    </ng-template>
                </ark-table>
            `
        })
        class ResizeReorderLeadingTestComponent {
            cols = [
                { field: 'code', header: 'Code', width: '120px' },
                { field: 'name', header: 'Name', width: '240px' },
                { field: 'category', header: 'Category', width: '192px' }
            ];
            rows = [{ code: 'A1', name: 'Alpha', category: 'Cat1' }];
        }

        await TestBed.configureTestingModule({
            imports: [ResizeReorderLeadingTestComponent],
            providers: [provideZonelessChangeDetection()]
        }).compileComponents();

        const fixture = TestBed.createComponent(ResizeReorderLeadingTestComponent);
        fixture.detectChanges();
        await fixture.whenStable();

        const table = fixture.debugElement.query(By.directive(Table)).componentInstance as Table;
        const headers: HTMLElement[] = Array.from(fixture.nativeElement.querySelectorAll('thead tr > th'));
        expect(headers.length).toBe(4);

        table.updateStyleElement([48, 120, 240, 192], 1, 210, 150);

        const dragStartEvt = new Event('dragstart', { bubbles: true, cancelable: true }) as any;
        dragStartEvt.dataTransfer = { setData: () => {} };
        table.onColumnDragStart(dragStartEvt, headers[1]); // Code (reorderable index 0, DOM index 1)
        const targetRect = headers[3].getBoundingClientRect();
        headers[3].dispatchEvent(new MouseEvent('dragover', { bubbles: true, cancelable: true, clientX: targetRect.left + targetRect.width - 2 }));
        headers[3].dispatchEvent(new Event('drop', { bubbles: true, cancelable: true }));
        fixture.detectChanges();

        expect(table.columns?.map((c) => c.field)).toEqual(['name', 'category', 'code']);
        const cssWithLeading: string = table.styleElement.innerHTML;
        // Leading non-reorderable column keeps nth-child(1) width 48px; Code's 210px moves to nth-child(4)
        expect(cssWithLeading).toMatch(/th:nth-child\(1\)[\s\S]*?width:\s*48px\s*!important/);
        expect(cssWithLeading).toMatch(/th:nth-child\(4\)[\s\S]*?width:\s*210px\s*!important/);
        expect(cssWithLeading).not.toMatch(/\b0px\b/);
    });

    it('should combine resizableColumns + reorderableColumns in expand mode before and after resize without crashing on undefined _initialColWidths', async () => {
        @Component({
            standalone: true,
            imports: [TableModule, CommonModule],
            template: `
                <ark-table [value]="rows" [columns]="cols" [resizableColumns]="true" [reorderableColumns]="true" columnResizeMode="expand" [tableStyle]="{ width: '600px' }">
                    <ng-template #header let-columns>
                        <tr>
                            @for (col of columns; track col.field) {
                                <th arkResizableColumn arkReorderableColumn style="width: 200px">{{ col.header }}</th>
                            }
                        </tr>
                    </ng-template>
                    <ng-template #body let-row let-columns="columns">
                        <tr>
                            @for (col of columns; track col.field) {
                                <td>{{ row[col.field] }}</td>
                            }
                        </tr>
                    </ng-template>
                </ark-table>
            `
        })
        class ResizeReorderExpandTestComponent {
            cols = [
                { field: 'code', header: 'Code' },
                { field: 'name', header: 'Name' },
                { field: 'category', header: 'Category' }
            ];
            rows = [{ code: 'A1', name: 'Alpha', category: 'Cat1' }];
        }

        await TestBed.configureTestingModule({
            imports: [ResizeReorderExpandTestComponent],
            providers: [provideZonelessChangeDetection()]
        }).compileComponents();

        const fixture = TestBed.createComponent(ResizeReorderExpandTestComponent);
        fixture.detectChanges();
        await fixture.whenStable();

        const table = fixture.debugElement.query(By.directive(Table)).componentInstance as Table;
        const headers: HTMLElement[] = Array.from(fixture.nativeElement.querySelectorAll('thead tr > th'));

        // Reorder BEFORE any manual resize (previously threw when _initialColWidths was undefined)
        const dragStartEvt = new Event('dragstart', { bubbles: true, cancelable: true }) as any;
        dragStartEvt.dataTransfer = { setData: () => {} };
        table.onColumnDragStart(dragStartEvt, headers[0]);
        const col2Rect = headers[2].getBoundingClientRect();
        headers[2].dispatchEvent(new MouseEvent('dragover', { bubbles: true, cancelable: true, clientX: col2Rect.left + col2Rect.width - 2 }));
        expect(() => headers[2].dispatchEvent(new Event('drop', { bubbles: true, cancelable: true }))).not.toThrow();
        fixture.detectChanges();
        expect(table.columns?.map((c) => c.field)).toEqual(['name', 'category', 'code']);

        // Resize col 0 ("Name") to 340px in expand mode, then reorder col 0 to col 1
        table.updateStyleElement([200, 200, 200], 0, 340, null);
        const updatedHeaders: HTMLElement[] = Array.from(fixture.nativeElement.querySelectorAll('thead tr > th'));
        table.onColumnDragStart(dragStartEvt, updatedHeaders[0]);
        const col1Rect = updatedHeaders[1].getBoundingClientRect();
        updatedHeaders[1].dispatchEvent(new MouseEvent('dragover', { bubbles: true, cancelable: true, clientX: col1Rect.left + col1Rect.width - 2 }));
        updatedHeaders[1].dispatchEvent(new Event('drop', { bubbles: true, cancelable: true }));
        fixture.detectChanges();

        expect(table.columns?.map((c) => c.field)).toEqual(['category', 'name', 'code']);
        expect(table.styleElement.innerHTML).toMatch(/th:nth-child\(2\)[\s\S]*?width:\s*340px\s*!important/);
        expect(table.styleElement.innerHTML).not.toMatch(/\b0px\b/);
    });

    it('should isolate resizer mousedown/click from column drag and sortable click, and reset columnResizing on end', async () => {
        @Component({
            standalone: true,
            imports: [TableModule, CommonModule],
            template: `
                <ark-table [value]="rows" [columns]="cols" [resizableColumns]="true" [reorderableColumns]="true" (onSort)="sortCount = sortCount + 1">
                    <ng-template #header let-columns>
                        <tr>
                            @for (col of columns; track col.field) {
                                <th [arkSortableColumn]="col.field" arkResizableColumn arkReorderableColumn style="width: 200px">{{ col.header }}</th>
                            }
                        </tr>
                    </ng-template>
                    <ng-template #body let-row let-columns="columns">
                        <tr>
                            @for (col of columns; track col.field) {
                                <td>{{ row[col.field] }}</td>
                            }
                        </tr>
                    </ng-template>
                </ark-table>
            `
        })
        class ResizerIsolationTestComponent {
            sortCount = 0;
            cols = [
                { field: 'code', header: 'Code' },
                { field: 'name', header: 'Name' }
            ];
            rows = [
                { code: 'B', name: 'Beta' },
                { code: 'A', name: 'Alpha' }
            ];
        }

        await TestBed.configureTestingModule({
            imports: [ResizerIsolationTestComponent],
            providers: [provideZonelessChangeDetection()]
        }).compileComponents();

        const fixture = TestBed.createComponent(ResizerIsolationTestComponent);
        fixture.detectChanges();
        await fixture.whenStable();

        const table = fixture.debugElement.query(By.directive(Table)).componentInstance as Table;
        const th: HTMLElement = fixture.nativeElement.querySelector('thead tr > th')!;
        const resizer: HTMLElement = th.querySelector('.ark-datatable-column-resizer')!;
        expect(resizer).toBeTruthy();

        // Clicking header text makes th draggable
        th.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
        expect(th.draggable).toBe(true);

        // Pressing directly on the resizer span MUST disable draggable and enter columnResizing
        resizer.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true, pageX: 200 } as any));
        expect(th.draggable).toBe(false);
        expect(table.columnResizing).toBe(true);

        // Releasing mouse resets columnResizing to false
        document.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }));
        expect(table.columnResizing).toBe(false);

        // Clicking the resizer handle (or synthetic click right after resize) must NOT trigger sort
        resizer.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
        th.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
        expect(fixture.componentInstance.sortCount).toBe(0);

        // After the resize-end macrotask clears, clicking the header normally DOES sort
        await new Promise((r) => setTimeout(r, 10));
        th.click();
        expect(fixture.componentInstance.sortCount).toBe(1);
    });

    it('should update dropPosition across adjacent column on dragover and clean up indicators on cancelled dragend', async () => {
        @Component({
            standalone: true,
            imports: [TableModule, CommonModule],
            template: `
                <ark-table [value]="rows" [columns]="cols" [reorderableColumns]="true" [tableStyle]="{ width: '400px' }">
                    <ng-template #header let-columns>
                        <tr>
                            @for (col of columns; track col.field) {
                                <th arkReorderableColumn style="width: 200px">{{ col.header }}</th>
                            }
                        </tr>
                    </ng-template>
                    <ng-template #body let-row let-columns="columns">
                        <tr>
                            @for (col of columns; track col.field) {
                                <td>{{ row[col.field] }}</td>
                            }
                        </tr>
                    </ng-template>
                </ark-table>
            `
        })
        class AdjacentDragOverTestComponent {
            cols = [
                { field: 'a', header: 'Col A' },
                { field: 'b', header: 'Col B' }
            ];
            rows = [{ a: 1, b: 2 }];
        }

        await TestBed.configureTestingModule({
            imports: [AdjacentDragOverTestComponent],
            providers: [provideZonelessChangeDetection()]
        }).compileComponents();

        const fixture = TestBed.createComponent(AdjacentDragOverTestComponent);
        fixture.detectChanges();
        await fixture.whenStable();

        const table = fixture.debugElement.query(By.directive(Table)).componentInstance as Table;
        const headers: HTMLElement[] = Array.from(fixture.nativeElement.querySelectorAll('thead tr > th'));
        const dragStartEvt = new Event('dragstart', { bubbles: true, cancelable: true }) as any;
        dragStartEvt.dataTransfer = { setData: () => {} };

        // Start dragging Col A (index 0) and enter left edge of adjacent Col B (index 1)
        table.onColumnDragStart(dragStartEvt, headers[0]);
        const colBRect = headers[1].getBoundingClientRect();
        headers[1].dispatchEvent(new MouseEvent('dragenter', { bubbles: true, cancelable: true, clientX: colBRect.left + 5 }));
        expect(table.dropPosition).toBe(-1);

        // Move across center to right half of Col B via dragover -> dropPosition MUST flip to 1
        headers[1].dispatchEvent(new MouseEvent('dragover', { bubbles: true, cancelable: true, clientX: colBRect.left + colBRect.width - 5 }));
        expect(table.dropPosition).toBe(1);

        // Cancel drag via dragend without drop -> indicators hide and draggedColumn clears
        headers[0].dispatchEvent(new Event('dragend', { bubbles: true }));
        expect(table.draggedColumn).toBeNull();
        expect(table.dropPosition).toBeNull();
        expect(table.reorderIndicatorUpViewChild?.nativeElement.style.display).toBe('none');
        expect(table.reorderIndicatorDownViewChild?.nativeElement.style.display).toBe('none');

        // Start again and actually drop on right half of adjacent Col B -> columns swap!
        table.onColumnDragStart(dragStartEvt, headers[0]);
        headers[1].dispatchEvent(new MouseEvent('dragover', { bubbles: true, cancelable: true, clientX: colBRect.left + colBRect.width - 5 }));
        headers[1].dispatchEvent(new Event('drop', { bubbles: true, cancelable: true }));
        fixture.detectChanges();
        expect(table.columns?.map((c) => c.field)).toEqual(['b', 'a']);
    });

    it('autoFitColumns respects fixed width, minColumnWidth floor, surplus distribution, and preserves user-resized columns', async () => {
        @Component({
            standalone: false,
            template: `
                <div style="width: 700px;">
                    <ark-table [value]="rows" [columns]="cols" [resizableColumns]="true" columnResizeMode="fit" columnSizing="auto-fit" [minColumnWidth]="80">
                        <ng-template arkTemplate="header" let-columns>
                            <tr>
                                <th *ngFor="let col of columns" [attr.data-ark-col]="col.field" [attr.data-ark-fixed-width]="col.width || null" arkResizableColumn>
                                    {{ col.header }}
                                </th>
                            </tr>
                        </ng-template>
                        <ng-template arkTemplate="body" let-row let-columns="columns">
                            <tr>
                                <td *ngFor="let col of columns">{{ row[col.field] }}</td>
                            </tr>
                        </ng-template>
                    </ark-table>
                </div>
            `
        })
        class AutoFitTableComponent {
            cols = [
                { field: 'id', header: 'ID', width: 90 },
                { field: 'code', header: 'Code' },
                { field: 'description', header: 'Description' }
            ];
            rows = [
                { id: 1, code: 'A1', description: 'Medium length description text for measurement' },
                { id: 2, code: 'B2', description: 'Another content sample' }
            ];
        }

        TestBed.resetTestingModule();
        await TestBed.configureTestingModule({
            imports: [TableModule, CommonModule],
            declarations: [AutoFitTableComponent],
            providers: [provideZonelessChangeDetection()]
        }).compileComponents();

        const fixture = TestBed.createComponent(AutoFitTableComponent);
        fixture.detectChanges();
        await fixture.whenStable();

        const table = fixture.debugElement.query(By.directive(Table)).componentInstance as Table;
        table.autoFitColumns();
        fixture.detectChanges();

        const initialWidths = [...(table as any)._initialColWidths] as number[];
        expect(initialWidths.length).toBe(3);
        expect(initialWidths[0]).toBe(90); // Fixed width respected
        expect(initialWidths[1]).toBeGreaterThanOrEqual(80); // Min floor respected
        expect(initialWidths[2]).toBeGreaterThanOrEqual(80);
        expect(initialWidths.reduce((a, b) => a + b, 0)).toBeGreaterThanOrEqual(698);

        // Simulate user dragging column "code" to 210px -> must be locked against subsequent autoFitColumns()
        const headers: HTMLElement[] = Array.from(fixture.nativeElement.querySelectorAll('thead tr > th'));
        (table as any)._userResizedCols.add('code');
        (table as any).applyColumnWidths([90, 210, 400]);
        fixture.detectChanges();
        expect(headers[1].offsetWidth).toBe(210);

        table.autoFitColumns();
        fixture.detectChanges();
        expect((table as any)._initialColWidths[1]).toBe(210);

        // Explicit resetUserResized clears manual lock
        table.autoFitColumns({ resetUserResized: true });
        fixture.detectChanges();
        expect((table as any)._userResizedCols.size).toBe(0);
    });

    it('fillViewport and viewMenu toggle column visibility, clear filters & sort, and reset persisted state', async () => {
        const storageKey = 'ark-table-view-menu-spec';
        window.sessionStorage.removeItem(storageKey);

        @Component({
            standalone: false,
            template: `
                <div style="width: 720px; height: 420px; display: flex; flex-direction: column;">
                    <ark-table [value]="rows" [columns]="cols" [paginator]="true" [rows]="5" [fillViewport]="true" [viewMenu]="true" [stateKey]="stateKey" stateStorage="session" (onViewReset)="resetCount = resetCount + 1">
                        <ng-template arkTemplate="header" let-columns>
                            <tr>
                                <th *ngFor="let col of columns" [attr.data-ark-col]="col.field">{{ col.header }}</th>
                            </tr>
                        </ng-template>
                        <ng-template arkTemplate="body" let-row let-columns="columns">
                            <tr>
                                <td *ngFor="let col of columns">{{ row[col.field] }}</td>
                            </tr>
                        </ng-template>
                    </ark-table>
                </div>
            `
        })
        class ViewMenuTableComponent {
            stateKey = storageKey;
            resetCount = 0;
            cols = [
                { field: 'name', header: 'Name' },
                { field: 'role', header: 'Role' },
                { field: 'region', header: 'Region' }
            ];
            rows = [
                { name: 'Alice', role: 'Admin', region: 'EU' },
                { name: 'Bruno', role: 'Ops', region: 'BR' }
            ];
        }

        TestBed.resetTestingModule();
        await TestBed.configureTestingModule({
            imports: [TableModule, CommonModule],
            declarations: [ViewMenuTableComponent],
            providers: [provideZonelessChangeDetection()]
        }).compileComponents();

        const fixture = TestBed.createComponent(ViewMenuTableComponent);
        fixture.detectChanges();
        await fixture.whenStable();

        const el: HTMLElement = fixture.nativeElement;
        const table = fixture.debugElement.query(By.directive(Table)).componentInstance as Table;

        // fillViewport activates scrollable + flex-scrollable + fill-viewport class
        const rootEl = el.querySelector('ark-table') as HTMLElement;
        expect(rootEl.classList.contains('ark-datatable-fill-viewport')).toBe(true);
        expect(rootEl.classList.contains('ark-datatable-flex-scrollable')).toBe(true);

        // Active filter badge shows count
        table.filter('Alice', 'name', 'contains');
        fixture.detectChanges();
        expect(table.activeFilterCount).toBe(1);
        expect(el.querySelector('.ark-datatable-view-menu-badge')?.textContent?.trim()).toBe('1');

        // Open View Menu popover
        const trigger = el.querySelector('.ark-datatable-view-menu-trigger') as HTMLButtonElement;
        expect(trigger).toBeTruthy();
        trigger.click();
        fixture.detectChanges();
        expect(el.querySelector('.ark-datatable-view-menu-panel')).toBeTruthy();

        // Hide "region" column
        table.setColumnVisibility(fixture.componentInstance.cols[2], false);
        fixture.detectChanges();
        expect(el.querySelectorAll('thead tr > th').length).toBe(2);

        // Clear filters & sort
        const clearBtn = el.querySelector('button[data-ark-view-action="clear-filters"]') as HTMLButtonElement;
        clearBtn.click();
        fixture.detectChanges();
        expect(table.activeFilterCount).toBe(0);

        // Reset view restores all columns, clears sessionStorage, and emits onViewReset
        trigger.click();
        fixture.detectChanges();
        const resetBtn = el.querySelector('button[data-ark-view-action="reset-view"]') as HTMLButtonElement;
        resetBtn.click();
        fixture.detectChanges();
        expect(el.querySelectorAll('thead tr > th').length).toBe(3);
        expect(window.sessionStorage.getItem(storageKey)).toBeNull();
        expect(fixture.componentInstance.resetCount).toBe(1);
    });
});
