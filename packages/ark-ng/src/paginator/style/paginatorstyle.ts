import { Injectable } from '@angular/core';
import { style } from './paginator.css';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    paginator: ({ instance }) => ['ark-paginator ark-component'],
    content: 'ark-paginator-content',
    contentStart: 'ark-paginator-content-start',
    contentEnd: 'ark-paginator-content-end',
    first: ({ instance }) => [
        'ark-paginator-first',
        {
            'ark-disabled': instance.isFirstPage() || instance.empty()
        }
    ],
    firstIcon: 'ark-paginator-first-icon',
    prev: ({ instance }) => [
        'ark-paginator-prev',
        {
            'ark-disabled': instance.isFirstPage() || instance.empty()
        }
    ],
    prevIcon: 'ark-paginator-prev-icon',
    next: ({ instance }) => [
        'ark-paginator-next',
        {
            'ark-disabled': instance.isLastPage() || instance.empty()
        }
    ],
    nextIcon: 'ark-paginator-next-icon',
    last: ({ instance }) => [
        'ark-paginator-last',
        {
            'ark-disabled': instance.isLastPage() || instance.empty()
        }
    ],
    lastIcon: 'ark-paginator-last-icon',
    pages: 'ark-paginator-pages',
    page: ({ instance, pageLink }) => [
        'ark-paginator-page',
        {
            'ark-paginator-page-selected': pageLink - 1 == instance.getPage()
        }
    ],
    current: 'ark-paginator-current',
    pcRowPerPageDropdown: 'ark-paginator-rpp-dropdown',
    pcJumpToPageDropdown: 'ark-paginator-jtp-dropdown',
    pcJumpToPageInput: 'ark-paginator-jtp-input'
};

@Injectable()
export class PaginatorStyle extends BaseStyle {
    name = 'paginator';

    style = style;

    classes = classes;
}

/**
 *
 * Paginator is a generic component to display content in paged format.
 *
 * [Live Demo](https://www.primeng.org/paginator)
 *
 * @module paginatorstyle
 *
 */

export enum PaginatorClasses {
    /**
     * Class name of the paginator element
     */
    paginator = 'ark-paginator',
    /**
     * Class name of the content start element
     */
    contentStart = 'ark-paginator-content-start',
    /**
     * Class name of the content end element
     */
    contentEnd = 'ark-paginator-content-end',
    /**
     * Class name of the first element
     */
    first = 'ark-paginator-first',
    /**
     * Class name of the first icon element
     */
    firstIcon = 'ark-paginator-first-icon',
    /**
     * Class name of the prev element
     */
    prev = 'ark-paginator-prev',
    /**
     * Class name of the prev icon element
     */
    prevIcon = 'ark-paginator-prev-icon',
    /**
     * Class name of the next element
     */
    next = 'ark-paginator-next',
    /**
     * Class name of the next icon element
     */
    nextIcon = 'ark-paginator-next-icon',
    /**
     * Class name of the last element
     */
    last = 'ark-paginator-last',
    /**
     * Class name of the last icon element
     */
    lastIcon = 'ark-paginator-last-icon',
    /**
     * Class name of the pages element
     */
    pages = 'ark-paginator-pages',
    /**
     * Class name of the page element
     */
    page = 'ark-paginator-page',
    /**
     * Class name of the current element
     */
    current = 'ark-paginator-current',
    /**
     * Class name of the row per page dropdown element
     */
    pcRowPerPageDropdown = 'ark-paginator-rpp-dropdown',
    /**
     * Class name of the jump to page dropdown element
     */
    pcJumpToPageDropdown = 'ark-paginator-jtp-dropdown',
    /**
     * Class name of the jump to page input element
     */
    pcJumpToPageInput = 'ark-paginator-jtp-input'
}

export interface PaginatorStyle extends BaseStyle {}
