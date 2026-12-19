import { Injectable } from '@angular/core';
import { style as datepicker_style } from './datepicker.css';
import { BaseStyle } from 'ark-ng/base';

const style = /*css*/ `
${datepicker_style}

/* For PrimeNG */
.ark-datepicker.ng-invalid.ng-dirty .ark-inputtext {
    border-color: dt('inputtext.invalid.border.color');
}
`;

const inlineStyles = {
    root: () => ({ position: 'relative' })
};

const classes = {
    root: ({ instance }) => [
        'ark-datepicker ark-component ark-inputwrapper',
        {
            'ark-invalid': instance.$invalid(),
            'ark-datepicker-fluid': instance.hasFluid,
            'ark-inputwrapper-filled': instance.$filled(),
            'ark-variant-filled': instance.$variant() === 'filled',
            'ark-inputwrapper-focus': instance.focus || instance.overlayVisible,
            'ark-focus': instance.focus || instance.overlayVisible
        }
    ],
    pcInputText: 'ark-datepicker-input',
    dropdown: 'ark-datepicker-dropdown',
    inputIconContainer: 'ark-datepicker-input-icon-container',
    inputIcon: 'ark-datepicker-input-icon',
    panel: ({ instance }) => [
        'ark-datepicker-panel ark-component',
        {
            'ark-datepicker-panel ark-component': true,
            'ark-datepicker-panel-inline': instance.inline,
            'ark-disabled': instance.$disabled(),
            'ark-datepicker-timeonly': instance.timeOnly
        }
    ],
    calendarContainer: 'ark-datepicker-calendar-container',
    calendar: 'ark-datepicker-calendar',
    header: 'ark-datepicker-header',
    pcPrevButton: 'ark-datepicker-prev-button',
    title: 'ark-datepicker-title',
    selectMonth: 'ark-datepicker-select-month',
    selectYear: 'ark-datepicker-select-year',
    decade: 'ark-datepicker-decade',
    pcNextButton: 'ark-datepicker-next-button',
    dayView: 'ark-datepicker-day-view',
    weekHeader: 'ark-datepicker-weekheader ark-disabled',
    weekNumber: 'ark-datepicker-weeknumber',
    weekLabelContainer: 'ark-datepicker-weeklabel-container ark-disabled',
    weekDayCell: 'ark-datepicker-weekday-cell',
    weekDay: 'ark-datepicker-weekday',
    dayCell: ({ date }) => [
        'ark-datepicker-day-cell',
        {
            'ark-datepicker-other-month': date.otherMonth,
            'ark-datepicker-today': date.today
        }
    ],
    day: ({ instance, date }) => {
        let selectedDayClass = '';

        if (instance.isRangeSelection() && instance.isSelected(date) && date.selectable) {
            const startDate = instance.value[0];
            const endDate = instance.value[1];

            const isStart = startDate && date.year === startDate.getFullYear() && date.month === startDate.getMonth() && date.day === startDate.getDate();
            const isEnd = endDate && date.year === endDate.getFullYear() && date.month === endDate.getMonth() && date.day === endDate.getDate();

            selectedDayClass = isStart || isEnd ? 'ark-datepicker-day-selected' : 'ark-datepicker-day-selected-range';
        }

        return {
            'ark-datepicker-day': true,
            'ark-datepicker-day-selected': !instance.isRangeSelection() && instance.isSelected(date) && date.selectable,
            'ark-disabled': instance.$disabled() || !date.selectable,
            [selectedDayClass]: true
        };
    },
    monthView: 'ark-datepicker-month-view',
    month: ({ instance, index }) => [
        'ark-datepicker-month',
        {
            'ark-datepicker-month-selected': instance.isMonthSelected(index),
            'ark-disabled': instance.isMonthDisabled(index)
        }
    ],
    yearView: 'ark-datepicker-year-view',
    year: ({ instance, year }) => [
        'ark-datepicker-year',
        {
            'ark-datepicker-year-selected': instance.isYearSelected(year),
            'ark-disabled': instance.isYearDisabled(year)
        }
    ],
    timePicker: 'ark-datepicker-time-picker',
    hourPicker: 'ark-datepicker-hour-picker',
    pcIncrementButton: 'ark-datepicker-increment-button',
    pcDecrementButton: 'ark-datepicker-decrement-button',
    separator: 'ark-datepicker-separator',
    minutePicker: 'ark-datepicker-minute-picker',
    secondPicker: 'ark-datepicker-second-picker',
    ampmPicker: 'ark-datepicker-ampm-picker',
    buttonbar: 'ark-datepicker-buttonbar',
    pcTodayButton: 'ark-datepicker-today-button',
    pcClearButton: 'ark-datepicker-clear-button',
    clearIcon: 'ark-datepicker-clear-icon'
};

@Injectable()
export class DatePickerStyle extends BaseStyle {
    name = 'datepicker';

    style = style;

    classes = classes;

    inlineStyles = inlineStyles;
}

/**
 *
 * DatePicker is a form component to work with dates.
 *
 * [Live Demo](https://www.primeng.org/datepicker/)
 *
 * @module datepickerstyle
 *
 */
export enum DatePickerClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-datepicker',
    /**
     * Class name of the input element
     */
    pcInputText = 'ark-datepicker-input',
    /**
     * Class name of the dropdown element
     */
    dropdown = 'ark-datepicker-dropdown',
    /**
     * Class name of the input icon container element
     */
    inputIconContainer = 'ark-datepicker-input-icon-container',
    /**
     * Class name of the input icon element
     */
    inputIcon = 'ark-datepicker-input-icon',
    /**
     * Class name of the panel element
     */
    panel = 'ark-datepicker-panel',
    /**
     * Class name of the calendar container element
     */
    calendarContainer = 'ark-datepicker-calendar-container',
    /**
     * Class name of the calendar element
     */
    calendar = 'ark-datepicker-calendar',
    /**
     * Class name of the header element
     */
    header = 'ark-datepicker-header',
    /**
     * Class name of the previous button element
     */
    pcPrevButton = 'ark-datepicker-prev-button',
    /**
     * Class name of the title element
     */
    title = 'ark-datepicker-title',
    /**
     * Class name of the select month element
     */
    selectMonth = 'ark-datepicker-select-month',
    /**
     * Class name of the select year element
     */
    selectYear = 'ark-datepicker-select-year',
    /**
     * Class name of the decade element
     */
    decade = 'ark-datepicker-decade',
    /**
     * Class name of the next button element
     */
    pcNextButton = 'ark-datepicker-next-button',
    /**
     * Class name of the day view element
     */
    dayView = 'ark-datepicker-day-view',
    /**
     * Class name of the week header element
     */
    weekHeader = 'ark-datepicker-weekheader',
    /**
     * Class name of the week number element
     */
    weekNumber = 'ark-datepicker-weeknumber',
    /**
     * Class name of the week label container element
     */
    weekLabelContainer = 'ark-datepicker-weeklabel-container',
    /**
     * Class name of the week day cell element
     */
    weekDayCell = 'ark-datepicker-weekday-cell',
    /**
     * Class name of the week day element
     */
    weekDay = 'ark-datepicker-weekday',
    /**
     * Class name of the day cell element
     */
    dayCell = 'ark-datepicker-day-cell',
    /**
     * Class name of the day element
     */
    day = 'ark-datepicker-day',
    /**
     * Class name of the month view element
     */
    monthView = 'ark-datepicker-month-view',
    /**
     * Class name of the month element
     */
    month = 'ark-datepicker-month',
    /**
     * Class name of the year view element
     */
    yearView = 'ark-datepicker-year-view',
    /**
     * Class name of the year element
     */
    year = 'ark-datepicker-year',
    /**
     * Class name of the time picker element
     */
    timePicker = 'ark-datepicker-time-picker',
    /**
     * Class name of the hour picker element
     */
    hourPicker = 'ark-datepicker-hour-picker',
    /**
     * Class name of the increment button element
     */
    pcIncrementButton = 'ark-datepicker-increment-button',
    /**
     * Class name of the decrement button element
     */
    pcDecrementButton = 'ark-datepicker-decrement-button',
    /**
     * Class name of the separator element
     */
    separator = 'ark-datepicker-separator',
    /**
     * Class name of the minute picker element
     */
    minutePicker = 'ark-datepicker-minute-picker',
    /**
     * Class name of the second picker element
     */
    secondPicker = 'ark-datepicker-second-picker',
    /**
     * Class name of the ampm picker element
     */
    ampmPicker = 'ark-datepicker-ampm-picker',
    /**
     * Class name of the buttonbar element
     */
    buttonbar = 'ark-datepicker-buttonbar',
    /**
     * Class name of the today button element
     */
    pcTodayButton = 'ark-datepicker-today-button',
    /**
     * Class name of the clear button element
     */
    pcClearButton = 'ark-datepicker-clear-button',
    /**
     * Class name of the clear icon
     */
    clearIcon = 'ark-datepicker-clear-icon'
}

export interface DatePickerStyle extends BaseStyle {}
