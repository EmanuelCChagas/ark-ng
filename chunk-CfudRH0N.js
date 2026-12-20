import{t as ve}from"./chunk-C3LWyvml.js";import{n as le,t as Y}from"./chunk-CzE3k3jB.js";import{Ai as I,Ba as bm,Bo as xm,Ca as Xw,Ci as F_,Co as tT,Fi as JC,Fo as wm,Ft as rt$1,Gr as Zf,Ha as cT,Hr as Qf,Ii as Jm,Ir as te,Jo as zw,Ko as zT,Lo as xS,Lr as ve$1,Oo as vf,Pa as aT,Pn as Q9,Pr as Te,Pt as je,Qa as hC,Ri as KC,Rr as $f,Sa as Xm,Si as FT,Ti as Gb,Ua as c_,Uo as yf,Ur as Wf,Vo as yS,Wo as yl,Xi as P,Xt as C,Ya as fm,Zr as re,_i as Di,aa as Sm,an as Qt$1,ba as Wb,bi as Es,cn as Yt,co as lT,dn as en,ec as r,en as En,eo as ht$1,fi as Cl,fn as nn,fo as nT,ha as VT,ho as oT,in as On,ji as IS,jn as N1,jo as wT,ln as ce,lo as lm,nn as In,no as iH,nr as q9,oa as T,oi as B,on as Sn,pn as ye,qi as Nm,rn as Mn,ro as iT,sa as TT,tn as Fn,un as ct,vi as ES,wi as GT,wo as tg,xo as sh,yi as Ei,ys as Qt}from"./main-YKVHQFDT.js";import{i as jt,r as ct$1,s as ta}from"./chunk-DmzuOfK-.js";import{t as va}from"./chunk-DI4RYcpO.js";import{i as q,t as We}from"./chunk-CMVKuj3C.js";var Ze=(()=>{class t{static ɵfac=function(o){return new(o||t)};static ɵcmp=zw({type:t,selectors:[[`accessibility-doc`]],decls:7,vars:0,consts:[[`href`,`https://github.com/quilljs/quill/issues/1031`]],template:function(o,l){o&1&&(Es(0,`div`)(1,`app-docsectiontext`)(2,`p`),FT(3,` Quill performs generally well in terms of accessibility. The elements in the toolbar can be tabbed and have the necessary ARIA roles/attributes for screen readers. One known limitation is the lack of arrow key support for `),Es(4,`a`,0),FT(5,`dropdowns`),Cl(),FT(6,` in the toolbar that may be overcome with a custom toolbar. `),Cl()()())},dependencies:[q],encapsulation:2})}return t})();var $e=`
    /*!
* Quill Editor v1.3.3
* https://quilljs.com/
* Copyright (c) 2014, Jason Chen
* Copyright (c) 2013, salesforce.com
*/
    .ql-container {
        box-sizing: border-box;
        font-family: Helvetica, Arial, sans-serif;
        font-size: 13px;
        height: 100%;
        margin: 0;
        position: relative;
    }
    .ql-container.ql-disabled .ql-tooltip {
        visibility: hidden;
    }
    .ql-container.ql-disabled .ql-editor ul[data-checked] > li::before {
        pointer-events: none;
    }
    .ql-clipboard {
        inset-inline-start: -100000px;
        height: 1px;
        overflow-y: hidden;
        position: absolute;
        top: 50%;
    }
    .ql-clipboard p {
        margin: 0;
        padding: 0;
    }
    .ql-editor {
        box-sizing: border-box;
        line-height: 1.42;
        height: 100%;
        outline: none;
        overflow-y: auto;
        padding: 12px 15px;
        tab-size: 4;
        -moz-tab-size: 4;
        text-align: left;
        white-space: pre-wrap;
        word-wrap: break-word;
    }
    .ql-editor > * {
        cursor: text;
    }
    .ql-editor p,
    .ql-editor ol,
    .ql-editor ul,
    .ql-editor pre,
    .ql-editor blockquote,
    .ql-editor h1,
    .ql-editor h2,
    .ql-editor h3,
    .ql-editor h4,
    .ql-editor h5,
    .ql-editor h6 {
        margin: 0;
        padding: 0;
        counter-reset: list-1 list-2 list-3 list-4 list-5 list-6 list-7 list-8 list-9;
    }
    .ql-editor ol,
    .ql-editor ul {
        padding-inline-start: 1.5rem;
    }
    .ql-editor ol > li,
    .ql-editor ul > li {
        list-style-type: none;
    }
    .ql-editor ul > li::before {
        content: '\\2022';
    }
    .ql-editor ul[data-checked='true'],
    .ql-editor ul[data-checked='false'] {
        pointer-events: none;
    }
    .ql-editor ul[data-checked='true'] > li *,
    .ql-editor ul[data-checked='false'] > li * {
        pointer-events: all;
    }
    .ql-editor ul[data-checked='true'] > li::before,
    .ql-editor ul[data-checked='false'] > li::before {
        color: #777;
        cursor: pointer;
        pointer-events: all;
    }
    .ql-editor ul[data-checked='true'] > li::before {
        content: '\\2611';
    }
    .ql-editor ul[data-checked='false'] > li::before {
        content: '\\2610';
    }
    .ql-editor li::before {
        display: inline-block;
        white-space: nowrap;
        width: 1.2rem;
    }
    .ql-editor li:not(.ql-direction-rtl)::before {
        margin-inline-start: -1.5rem;
        margin-inline-end: 0.3rem;
        text-align: right;
    }
    .ql-editor li.ql-direction-rtl::before {
        margin-inline-start: 0.3rem;
        margin-inline-end: -1.5rem;
    }
    .ql-editor ol li:not(.ql-direction-rtl),
    .ql-editor ul li:not(.ql-direction-rtl) {
        padding-inline-start: 1.5rem;
    }
    .ql-editor ol li.ql-direction-rtl,
    .ql-editor ul li.ql-direction-rtl {
        padding-inline-end: 1.5rem;
    }
    .ql-editor ol li {
        counter-reset: list-1 list-2 list-3 list-4 list-5 list-6 list-7 list-8 list-9;
        counter-increment: list-0;
    }
    .ql-editor ol li:before {
        content: counter(list-0, decimal) '. ';
    }
    .ql-editor ol li.ql-indent-1 {
        counter-increment: list-1;
    }
    .ql-editor ol li.ql-indent-1:before {
        content: counter(list-1, lower-alpha) '. ';
    }
    .ql-editor ol li.ql-indent-1 {
        counter-reset: list-2 list-3 list-4 list-5 list-6 list-7 list-8 list-9;
    }
    .ql-editor ol li.ql-indent-2 {
        counter-increment: list-2;
    }
    .ql-editor ol li.ql-indent-2:before {
        content: counter(list-2, lower-roman) '. ';
    }
    .ql-editor ol li.ql-indent-2 {
        counter-reset: list-3 list-4 list-5 list-6 list-7 list-8 list-9;
    }
    .ql-editor ol li.ql-indent-3 {
        counter-increment: list-3;
    }
    .ql-editor ol li.ql-indent-3:before {
        content: counter(list-3, decimal) '. ';
    }
    .ql-editor ol li.ql-indent-3 {
        counter-reset: list-4 list-5 list-6 list-7 list-8 list-9;
    }
    .ql-editor ol li.ql-indent-4 {
        counter-increment: list-4;
    }
    .ql-editor ol li.ql-indent-4:before {
        content: counter(list-4, lower-alpha) '. ';
    }
    .ql-editor ol li.ql-indent-4 {
        counter-reset: list-5 list-6 list-7 list-8 list-9;
    }
    .ql-editor ol li.ql-indent-5 {
        counter-increment: list-5;
    }
    .ql-editor ol li.ql-indent-5:before {
        content: counter(list-5, lower-roman) '. ';
    }
    .ql-editor ol li.ql-indent-5 {
        counter-reset: list-6 list-7 list-8 list-9;
    }
    .ql-editor ol li.ql-indent-6 {
        counter-increment: list-6;
    }
    .ql-editor ol li.ql-indent-6:before {
        content: counter(list-6, decimal) '. ';
    }
    .ql-editor ol li.ql-indent-6 {
        counter-reset: list-7 list-8 list-9;
    }
    .ql-editor ol li.ql-indent-7 {
        counter-increment: list-7;
    }
    .ql-editor ol li.ql-indent-7:before {
        content: counter(list-7, lower-alpha) '. ';
    }
    .ql-editor ol li.ql-indent-7 {
        counter-reset: list-8 list-9;
    }
    .ql-editor ol li.ql-indent-8 {
        counter-increment: list-8;
    }
    .ql-editor ol li.ql-indent-8:before {
        content: counter(list-8, lower-roman) '. ';
    }
    .ql-editor ol li.ql-indent-8 {
        counter-reset: list-9;
    }
    .ql-editor ol li.ql-indent-9 {
        counter-increment: list-9;
    }
    .ql-editor ol li.ql-indent-9:before {
        content: counter(list-9, decimal) '. ';
    }
    .ql-editor .ql-video {
        display: block;
        max-width: 100%;
    }
    .ql-editor .ql-video.ql-align-center {
        margin: 0 auto;
    }
    .ql-editor .ql-video.ql-align-right {
        margin: 0 0 0 auto;
    }
    .ql-editor .ql-bg-black {
        background: #000;
    }
    .ql-editor .ql-bg-red {
        background: #e60000;
    }
    .ql-editor .ql-bg-orange {
        background: #f90;
    }
    .ql-editor .ql-bg-yellow {
        background: #ff0;
    }
    .ql-editor .ql-bg-green {
        background: #008a00;
    }
    .ql-editor .ql-bg-blue {
        background: #06c;
    }
    .ql-editor .ql-bg-purple {
        background: #93f;
    }
    .ql-editor .ql-color-white {
        color: #fff;
    }
    .ql-editor .ql-color-red {
        color: #e60000;
    }
    .ql-editor .ql-color-orange {
        color: #f90;
    }
    .ql-editor .ql-color-yellow {
        color: #ff0;
    }
    .ql-editor .ql-color-green {
        color: #008a00;
    }
    .ql-editor .ql-color-blue {
        color: #06c;
    }
    .ql-editor .ql-color-purple {
        color: #93f;
    }
    .ql-editor .ql-font-serif {
        font-family:
            Georgia,
            Times New Roman,
            serif;
    }
    .ql-editor .ql-font-monospace {
        font-family:
            Monaco,
            Courier New,
            monospace;
    }
    .ql-editor .ql-size-small {
        font-size: 0.75rem;
    }
    .ql-editor .ql-size-large {
        font-size: 1.5rem;
    }
    .ql-editor .ql-size-huge {
        font-size: 2.5rem;
    }
    .ql-editor .ql-direction-rtl {
        direction: rtl;
        text-align: inherit;
    }
    .ql-editor .ql-align-center {
        text-align: center;
    }
    .ql-editor .ql-align-justify {
        text-align: justify;
    }
    .ql-editor .ql-align-right {
        text-align: right;
    }
    .ql-editor.ql-blank::before {
        color: dt('form.field.placeholder.color');
        content: attr(data-placeholder);
        font-style: italic;
        inset-inline-start: 15px;
        pointer-events: none;
        position: absolute;
        inset-inline-end: 15px;
    }
    .ql-snow.ql-toolbar:after,
    .ql-snow .ql-toolbar:after {
        clear: both;
        content: '';
        display: table;
    }
    .ql-snow.ql-toolbar button,
    .ql-snow .ql-toolbar button {
        background: none;
        border: none;
        cursor: pointer;
        display: inline-block;
        float: left;
        height: 24px;
        padding-block: 3px;
        padding-inline: 5px;
        width: 28px;
    }
    .ql-snow.ql-toolbar button svg,
    .ql-snow .ql-toolbar button svg {
        float: left;
        height: 100%;
    }
    .ql-snow.ql-toolbar button:active:hover,
    .ql-snow .ql-toolbar button:active:hover {
        outline: none;
    }
    .ql-snow.ql-toolbar input.ql-image[type='file'],
    .ql-snow .ql-toolbar input.ql-image[type='file'] {
        display: none;
    }
    .ql-snow.ql-toolbar button:hover,
    .ql-snow .ql-toolbar button:hover,
    .ql-snow.ql-toolbar button:focus,
    .ql-snow .ql-toolbar button:focus,
    .ql-snow.ql-toolbar button.ql-active,
    .ql-snow .ql-toolbar button.ql-active,
    .ql-snow.ql-toolbar .ql-picker-label:hover,
    .ql-snow .ql-toolbar .ql-picker-label:hover,
    .ql-snow.ql-toolbar .ql-picker-label.ql-active,
    .ql-snow .ql-toolbar .ql-picker-label.ql-active,
    .ql-snow.ql-toolbar .ql-picker-item:hover,
    .ql-snow .ql-toolbar .ql-picker-item:hover,
    .ql-snow.ql-toolbar .ql-picker-item.ql-selected,
    .ql-snow .ql-toolbar .ql-picker-item.ql-selected {
        color: #06c;
    }
    .ql-snow.ql-toolbar button:hover .ql-fill,
    .ql-snow .ql-toolbar button:hover .ql-fill,
    .ql-snow.ql-toolbar button:focus .ql-fill,
    .ql-snow .ql-toolbar button:focus .ql-fill,
    .ql-snow.ql-toolbar button.ql-active .ql-fill,
    .ql-snow .ql-toolbar button.ql-active .ql-fill,
    .ql-snow.ql-toolbar .ql-picker-label:hover .ql-fill,
    .ql-snow .ql-toolbar .ql-picker-label:hover .ql-fill,
    .ql-snow.ql-toolbar .ql-picker-label.ql-active .ql-fill,
    .ql-snow .ql-toolbar .ql-picker-label.ql-active .ql-fill,
    .ql-snow.ql-toolbar .ql-picker-item:hover .ql-fill,
    .ql-snow .ql-toolbar .ql-picker-item:hover .ql-fill,
    .ql-snow.ql-toolbar .ql-picker-item.ql-selected .ql-fill,
    .ql-snow .ql-toolbar .ql-picker-item.ql-selected .ql-fill,
    .ql-snow.ql-toolbar button:hover .ql-stroke.ql-fill,
    .ql-snow .ql-toolbar button:hover .ql-stroke.ql-fill,
    .ql-snow.ql-toolbar button:focus .ql-stroke.ql-fill,
    .ql-snow .ql-toolbar button:focus .ql-stroke.ql-fill,
    .ql-snow.ql-toolbar button.ql-active .ql-stroke.ql-fill,
    .ql-snow .ql-toolbar button.ql-active .ql-stroke.ql-fill,
    .ql-snow.ql-toolbar .ql-picker-label:hover .ql-stroke.ql-fill,
    .ql-snow .ql-toolbar .ql-picker-label:hover .ql-stroke.ql-fill,
    .ql-snow.ql-toolbar .ql-picker-label.ql-active .ql-stroke.ql-fill,
    .ql-snow .ql-toolbar .ql-picker-label.ql-active .ql-stroke.ql-fill,
    .ql-snow.ql-toolbar .ql-picker-item:hover .ql-stroke.ql-fill,
    .ql-snow .ql-toolbar .ql-picker-item:hover .ql-stroke.ql-fill,
    .ql-snow.ql-toolbar .ql-picker-item.ql-selected .ql-stroke.ql-fill,
    .ql-snow .ql-toolbar .ql-picker-item.ql-selected .ql-stroke.ql-fill {
        fill: #06c;
    }
    .ql-snow.ql-toolbar button:hover .ql-stroke,
    .ql-snow .ql-toolbar button:hover .ql-stroke,
    .ql-snow.ql-toolbar button:focus .ql-stroke,
    .ql-snow .ql-toolbar button:focus .ql-stroke,
    .ql-snow.ql-toolbar button.ql-active .ql-stroke,
    .ql-snow .ql-toolbar button.ql-active .ql-stroke,
    .ql-snow.ql-toolbar .ql-picker-label:hover .ql-stroke,
    .ql-snow .ql-toolbar .ql-picker-label:hover .ql-stroke,
    .ql-snow.ql-toolbar .ql-picker-label.ql-active .ql-stroke,
    .ql-snow .ql-toolbar .ql-picker-label.ql-active .ql-stroke,
    .ql-snow.ql-toolbar .ql-picker-item:hover .ql-stroke,
    .ql-snow .ql-toolbar .ql-picker-item:hover .ql-stroke,
    .ql-snow.ql-toolbar .ql-picker-item.ql-selected .ql-stroke,
    .ql-snow .ql-toolbar .ql-picker-item.ql-selected .ql-stroke,
    .ql-snow.ql-toolbar button:hover .ql-stroke-miter,
    .ql-snow .ql-toolbar button:hover .ql-stroke-miter,
    .ql-snow.ql-toolbar button:focus .ql-stroke-miter,
    .ql-snow .ql-toolbar button:focus .ql-stroke-miter,
    .ql-snow.ql-toolbar button.ql-active .ql-stroke-miter,
    .ql-snow.ql-toolbar button.ql-active .ql-stroke-miter,
    .ql-snow.ql-toolbar .ql-picker-label:hover .ql-stroke-miter,
    .ql-snow .ql-toolbar .ql-picker-label:hover .ql-stroke-miter,
    .ql-snow.ql-toolbar .ql-picker-label.ql-active .ql-stroke-miter,
    .ql-snow .ql-toolbar .ql-picker-label.ql-active .ql-stroke-miter,
    .ql-snow.ql-toolbar .ql-picker-item:hover .ql-stroke-miter,
    .ql-snow .ql-toolbar .ql-picker-item:hover .ql-stroke-miter,
    .ql-snow.ql-toolbar .ql-picker-item.ql-selected .ql-stroke-miter,
    .ql-snow .ql-toolbar .ql-picker-item.ql-selected .ql-stroke-miter {
        stroke: #06c;
    }
    @media (pointer: coarse) {
        .ql-snow.ql-toolbar button:hover:not(.ql-active),
        .ql-snow .ql-toolbar button:hover:not(.ql-active) {
            color: #444;
        }
        .ql-snow.ql-toolbar button:hover:not(.ql-active) .ql-fill,
        .ql-snow .ql-toolbar button:hover:not(.ql-active) .ql-fill,
        .ql-snow.ql-toolbar button:hover:not(.ql-active) .ql-stroke.ql-fill,
        .ql-snow .ql-toolbar button:hover:not(.ql-active) .ql-stroke.ql-fill {
            fill: #444;
        }
        .ql-snow.ql-toolbar button:hover:not(.ql-active) .ql-stroke,
        .ql-snow .ql-toolbar button:hover:not(.ql-active) .ql-stroke,
        .ql-snow.ql-toolbar button:hover:not(.ql-active) .ql-stroke-miter,
        .ql-snow .ql-toolbar button:hover:not(.ql-active) .ql-stroke-miter {
            stroke: #444;
        }
    }
    .ql-snow {
        box-sizing: border-box;
    }
    .ql-snow * {
        box-sizing: border-box;
    }
    .ql-snow .ql-hidden {
        display: none;
    }
    .ql-snow .ql-out-bottom,
    .ql-snow .ql-out-top {
        visibility: hidden;
    }
    .ql-snow .ql-tooltip {
        position: absolute;
        transform: translateY(10px);
    }
    .ql-snow .ql-tooltip a {
        cursor: pointer;
        text-decoration: none;
    }
    .ql-snow .ql-tooltip.ql-flip {
        transform: translateY(-10px);
    }
    .ql-snow .ql-formats {
        display: inline-block;
        vertical-align: middle;
    }
    .ql-snow .ql-formats:after {
        clear: both;
        content: '';
        display: table;
    }
    .ql-snow .ql-stroke {
        fill: none;
        stroke: #444;
        stroke-linecap: round;
        stroke-linejoin: round;
        stroke-width: 2;
    }
    .ql-snow .ql-stroke-miter {
        fill: none;
        stroke: #444;
        stroke-miterlimit: 10;
        stroke-width: 2;
    }
    .ql-snow .ql-fill,
    .ql-snow .ql-stroke.ql-fill {
        fill: #444;
    }
    .ql-snow .ql-empty {
        fill: none;
    }
    .ql-snow .ql-even {
        fill-rule: evenodd;
    }
    .ql-snow .ql-thin,
    .ql-snow .ql-stroke.ql-thin {
        stroke-width: 1;
    }
    .ql-snow .ql-transparent {
        opacity: 0.4;
    }
    .ql-snow .ql-direction svg:last-child {
        display: none;
    }
    .ql-snow .ql-direction.ql-active svg:last-child {
        display: inline;
    }
    .ql-snow .ql-direction.ql-active svg:first-child {
        display: none;
    }
    .ql-snow .ql-editor h1 {
        font-size: 2rem;
    }
    .ql-snow .ql-editor h2 {
        font-size: 1.5rem;
    }
    .ql-snow .ql-editor h3 {
        font-size: 1.17rem;
    }
    .ql-snow .ql-editor h4 {
        font-size: 1rem;
    }
    .ql-snow .ql-editor h5 {
        font-size: 0.83rem;
    }
    .ql-snow .ql-editor h6 {
        font-size: 0.67rem;
    }
    .ql-snow .ql-editor a {
        text-decoration: underline;
    }
    .ql-snow .ql-editor blockquote {
        border-inline-start: 4px solid #ccc;
        margin-block-end: 5px;
        margin-block-start: 5px;
        padding-inline-start: 16px;
    }
    .ql-snow .ql-editor code,
    .ql-snow .ql-editor pre {
        background: #f0f0f0;
        border-radius: 3px;
    }
    .ql-snow .ql-editor pre {
        white-space: pre-wrap;
        margin-block-end: 5px;
        margin-block-start: 5px;
        padding: 5px 10px;
    }
    .ql-snow .ql-editor code {
        font-size: 85%;
        padding: 2px 4px;
    }
    .ql-snow .ql-editor pre.ql-syntax {
        background: #23241f;
        color: #f8f8f2;
        overflow: visible;
    }
    .ql-snow .ql-editor img {
        max-width: 100%;
    }
    .ql-snow .ql-picker {
        color: #444;
        display: inline-block;
        float: left;
        inset-inline-start: 0;
        font-size: 14px;
        font-weight: 500;
        height: 24px;
        position: relative;
        vertical-align: middle;
    }
    .ql-snow .ql-picker-label {
        cursor: pointer;
        display: inline-block;
        height: 100%;
        padding-inline-start: 8px;
        padding-inline-end: 2px;
        position: relative;
        width: 100%;
    }
    .ql-snow .ql-picker-label::before {
        display: inline-block;
        line-height: 22px;
    }
    .ql-snow .ql-picker-options {
        background: #fff;
        display: none;
        min-width: 100%;
        padding: 4px 8px;
        position: absolute;
        white-space: nowrap;
    }
    .ql-snow .ql-picker-options .ql-picker-item {
        cursor: pointer;
        display: block;
        padding-block-end: 5px;
        padding-block-start: 5px;
    }
    .ql-snow .ql-picker.ql-expanded .ql-picker-label {
        color: #ccc;
        z-index: 2;
    }
    .ql-snow .ql-picker.ql-expanded .ql-picker-label .ql-fill {
        fill: #ccc;
    }
    .ql-snow .ql-picker.ql-expanded .ql-picker-label .ql-stroke {
        stroke: #ccc;
    }
    .ql-snow .ql-picker.ql-expanded .ql-picker-options {
        display: block;
        margin-block-start: -1px;
        top: 100%;
        z-index: 1;
    }
    .ql-snow .ql-color-picker,
    .ql-snow .ql-icon-picker {
        width: 28px;
    }
    .ql-snow .ql-color-picker .ql-picker-label,
    .ql-snow .ql-icon-picker .ql-picker-label {
        padding: 2px 4px;
    }
    .ql-snow .ql-color-picker .ql-picker-label svg,
    .ql-snow .ql-icon-picker .ql-picker-label svg {
        inset-inline-end: 4px;
    }
    .ql-snow .ql-icon-picker .ql-picker-options {
        padding: 4px 0;
    }
    .ql-snow .ql-icon-picker .ql-picker-item {
        height: 24px;
        width: 24px;
        padding: 2px 4px;
    }
    .ql-snow .ql-color-picker .ql-picker-options {
        padding: 3px 5px;
        width: 152px;
    }
    .ql-snow .ql-color-picker .ql-picker-item {
        border: 1px solid transparent;
        float: left;
        height: 16px;
        margin: 2px;
        padding: 0;
        width: 16px;
    }
    .ql-snow .ql-picker:not(.ql-color-picker):not(.ql-icon-picker) svg {
        position: absolute;
        margin-block-start: -9px;
        inset-inline-end: 0;
        top: 50%;
        width: 18px;
    }
    .ql-snow .ql-picker.ql-header .ql-picker-label[data-label]:not([data-label=''])::before,
    .ql-snow .ql-picker.ql-font .ql-picker-label[data-label]:not([data-label=''])::before,
    .ql-snow .ql-picker.ql-size .ql-picker-label[data-label]:not([data-label=''])::before,
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-label]:not([data-label=''])::before,
    .ql-snow .ql-picker.ql-font .ql-picker-item[data-label]:not([data-label=''])::before,
    .ql-snow .ql-picker.ql-size .ql-picker-item[data-label]:not([data-label=''])::before {
        content: attr(data-label);
    }
    .ql-snow .ql-picker.ql-header {
        width: 98px;
    }
    .ql-snow .ql-picker.ql-header .ql-picker-label::before,
    .ql-snow .ql-picker.ql-header .ql-picker-item::before {
        content: 'Normal';
    }
    .ql-snow .ql-picker.ql-header .ql-picker-label[data-value='1']::before,
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-value='1']::before {
        content: 'Heading 1';
    }
    .ql-snow .ql-picker.ql-header .ql-picker-label[data-value='2']::before,
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-value='2']::before {
        content: 'Heading 2';
    }
    .ql-snow .ql-picker.ql-header .ql-picker-label[data-value='3']::before,
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-value='3']::before {
        content: 'Heading 3';
    }
    .ql-snow .ql-picker.ql-header .ql-picker-label[data-value='4']::before,
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-value='4']::before {
        content: 'Heading 4';
    }
    .ql-snow .ql-picker.ql-header .ql-picker-label[data-value='5']::before,
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-value='5']::before {
        content: 'Heading 5';
    }
    .ql-snow .ql-picker.ql-header .ql-picker-label[data-value='6']::before,
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-value='6']::before {
        content: 'Heading 6';
    }
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-value='1']::before {
        font-size: 2rem;
    }
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-value='2']::before {
        font-size: 1.5rem;
    }
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-value='3']::before {
        font-size: 1.17rem;
    }
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-value='4']::before {
        font-size: 1rem;
    }
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-value='5']::before {
        font-size: 0.83rem;
    }
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-value='6']::before {
        font-size: 0.67rem;
    }
    .ql-snow .ql-picker.ql-font {
        width: 108px;
    }
    .ql-snow .ql-picker.ql-font .ql-picker-label::before,
    .ql-snow .ql-picker.ql-font .ql-picker-item::before {
        content: 'Sans Serif';
    }
    .ql-snow .ql-picker.ql-font .ql-picker-label[data-value='serif']::before,
    .ql-snow .ql-picker.ql-font .ql-picker-item[data-value='serif']::before {
        content: 'Serif';
    }
    .ql-snow .ql-picker.ql-font .ql-picker-label[data-value='monospace']::before,
    .ql-snow .ql-picker.ql-font .ql-picker-item[data-value='monospace']::before {
        content: 'Monospace';
    }
    .ql-snow .ql-picker.ql-font .ql-picker-item[data-value='serif']::before {
        font-family:
            Georgia,
            Times New Roman,
            serif;
    }
    .ql-snow .ql-picker.ql-font .ql-picker-item[data-value='monospace']::before {
        font-family:
            Monaco,
            Courier New,
            monospace;
    }
    .ql-snow .ql-picker.ql-size {
        width: 98px;
    }
    .ql-snow .ql-picker.ql-size .ql-picker-label::before,
    .ql-snow .ql-picker.ql-size .ql-picker-item::before {
        content: 'Normal';
    }
    .ql-snow .ql-picker.ql-size .ql-picker-label[data-value='small']::before,
    .ql-snow .ql-picker.ql-size .ql-picker-item[data-value='small']::before {
        content: 'Small';
    }
    .ql-snow .ql-picker.ql-size .ql-picker-label[data-value='large']::before,
    .ql-snow .ql-picker.ql-size .ql-picker-item[data-value='large']::before {
        content: 'Large';
    }
    .ql-snow .ql-picker.ql-size .ql-picker-label[data-value='huge']::before,
    .ql-snow .ql-picker.ql-size .ql-picker-item[data-value='huge']::before {
        content: 'Huge';
    }
    .ql-snow .ql-picker.ql-size .ql-picker-item[data-value='small']::before {
        font-size: 10px;
    }
    .ql-snow .ql-picker.ql-size .ql-picker-item[data-value='large']::before {
        font-size: 18px;
    }
    .ql-snow .ql-picker.ql-size .ql-picker-item[data-value='huge']::before {
        font-size: 32px;
    }
    .ql-snow .ql-color-picker.ql-background .ql-picker-item {
        background: #fff;
    }
    .ql-snow .ql-color-picker.ql-color .ql-picker-item {
        background: #000;
    }
    .ql-toolbar.ql-snow {
        border: 1px solid #ccc;
        box-sizing: border-box;
        font-family: 'Helvetica Neue', 'Helvetica', 'Arial', sans-serif;
        padding: 8px;
    }
    .ql-toolbar.ql-snow .ql-formats {
        margin-inline-end: 15px;
    }
    .ql-toolbar.ql-snow .ql-picker-label {
        border: 1px solid transparent;
    }
    .ql-toolbar.ql-snow .ql-picker-options {
        border: 1px solid transparent;
        box-shadow: rgba(0, 0, 0, 0.2) 0 2px 8px;
    }
    .ql-toolbar.ql-snow .ql-picker.ql-expanded .ql-picker-label {
        border-color: #ccc;
    }
    .ql-toolbar.ql-snow .ql-picker.ql-expanded .ql-picker-options {
        border-color: #ccc;
    }
    .ql-toolbar.ql-snow .ql-color-picker .ql-picker-item.ql-selected,
    .ql-toolbar.ql-snow .ql-color-picker .ql-picker-item:hover {
        border-color: #000;
    }
    .ql-toolbar.ql-snow + .ql-container.ql-snow {
        border-block-start: 0;
    }
    .ql-snow .ql-tooltip {
        background: #fff;
        border: 1px solid #ccc;
        box-shadow: 0 0 5px #ddd;
        color: #444;
        padding: 5px 12px;
        white-space: nowrap;
    }
    .ql-snow .ql-tooltip::before {
        content: 'Visit URL:';
        line-height: 26px;
        margin-inline-end: 8px;
    }
    .ql-snow .ql-tooltip input[type='text'] {
        display: none;
        border: 1px solid #ccc;
        font-size: 13px;
        height: 26px;
        margin: 0;
        padding: 3px 5px;
        width: 170px;
    }
    .ql-snow .ql-tooltip a.ql-preview {
        display: inline-block;
        max-width: 200px;
        overflow-x: hidden;
        text-overflow: ellipsis;
        vertical-align: top;
    }
    .ql-snow .ql-tooltip a.ql-action::after {
        border-inline-end: 1px solid #ccc;
        content: 'Edit';
        margin-inline-start: 16px;
        padding-inline-end: 8px;
    }
    .ql-snow .ql-tooltip a.ql-remove::before {
        content: 'Remove';
        margin-inline-start: 8px;
    }
    .ql-snow .ql-tooltip a {
        line-height: 26px;
    }
    .ql-snow .ql-tooltip.ql-editing a.ql-preview,
    .ql-snow .ql-tooltip.ql-editing a.ql-remove {
        display: none;
    }
    .ql-snow .ql-tooltip.ql-editing input[type='text'] {
        display: inline-block;
    }
    .ql-snow .ql-tooltip.ql-editing a.ql-action::after {
        border-inline-end: 0;
        content: 'Save';
        padding-inline-end: 0;
    }
    .ql-snow .ql-tooltip[data-mode='link']::before {
        content: 'Enter link:';
    }
    .ql-snow .ql-tooltip[data-mode='formula']::before {
        content: 'Enter formula:';
    }
    .ql-snow .ql-tooltip[data-mode='video']::before {
        content: 'Enter video:';
    }
    .ql-snow a {
        color: #06c;
    }
    .ql-container.ql-snow {
        border: 1px solid #ccc;
    }

    .ark-editor {
        display: block;
    }

    .ark-editor .ark-editor-toolbar {
        background: dt('editor.toolbar.background');
        border-start-end-radius: dt('editor.toolbar.border.radius');
        border-start-start-radius: dt('editor.toolbar.border.radius');
    }

    .ark-editor .ark-editor-toolbar.ql-snow {
        border: 1px solid dt('editor.toolbar.border.color');
    }

    .ark-editor .ark-editor-toolbar.ql-snow .ql-stroke {
        stroke: dt('editor.toolbar.item.color');
    }

    .ark-editor .ark-editor-toolbar.ql-snow .ql-fill {
        fill: dt('editor.toolbar.item.color');
    }

    .ark-editor .ark-editor-toolbar.ql-snow .ql-picker .ql-picker-label {
        border: 0 none;
        color: dt('editor.toolbar.item.color');
    }

    .ark-editor .ark-editor-toolbar.ql-snow .ql-picker .ql-picker-label:hover {
        color: dt('editor.toolbar.item.hover.color');
    }

    .ark-editor .ark-editor-toolbar.ql-snow .ql-picker .ql-picker-label:hover .ql-stroke {
        stroke: dt('editor.toolbar.item.hover.color');
    }

    .ark-editor .ark-editor-toolbar.ql-snow .ql-picker .ql-picker-label:hover .ql-fill {
        fill: dt('editor.toolbar.item.hover.color');
    }

    .ark-editor .ark-editor-toolbar.ql-snow .ql-picker.ql-expanded .ql-picker-label {
        color: dt('editor.toolbar.item.active.color');
    }

    .ark-editor .ark-editor-toolbar.ql-snow .ql-picker.ql-expanded .ql-picker-label .ql-stroke {
        stroke: dt('editor.toolbar.item.active.color');
    }

    .ark-editor .ark-editor-toolbar.ql-snow .ql-picker.ql-expanded .ql-picker-label .ql-fill {
        fill: dt('editor.toolbar.item.active.color');
    }

    .ark-editor .ark-editor-toolbar.ql-snow .ql-picker.ql-expanded .ql-picker-options {
        background: dt('editor.overlay.background');
        border: 1px solid dt('editor.overlay.border.color');
        box-shadow: dt('editor.overlay.shadow');
        border-radius: dt('editor.overlay.border.radius');
        padding: dt('editor.overlay.padding');
    }

    .ark-editor .ark-editor-toolbar.ql-snow .ql-picker.ql-expanded .ql-picker-options .ql-picker-item {
        color: dt('editor.overlay.option.color');
        border-radius: dt('editor.overlay.option.border.radius');
    }

    .ark-editor .ark-editor-toolbar.ql-snow .ql-picker.ql-expanded .ql-picker-options .ql-picker-item:hover {
        background: dt('editor.overlay.option.focus.background');
        color: dt('editor.overlay.option.focus.color');
    }

    .ark-editor .ark-editor-toolbar.ql-snow .ql-picker.ql-expanded:not(.ql-color-picker, .ql-icon-picker) .ql-picker-item {
        padding: dt('editor.overlay.option.padding');
    }

    .ark-editor .ark-editor-content {
        border-end-end-radius: dt('editor.content.border.radius');
        border-end-start-radius: dt('editor.content.border.radius');
    }

    .ark-editor .ark-editor-content.ql-snow {
        border: 1px solid dt('editor.content.border.color');
    }

    .ark-editor .ark-editor-content .ql-editor {
        background: dt('editor.content.background');
        color: dt('editor.content.color');
        border-end-end-radius: dt('editor.content.border.radius');
        border-end-start-radius: dt('editor.content.border.radius');
    }

    .ark-editor .ql-snow.ql-toolbar button:hover,
    .ark-editor .ql-snow.ql-toolbar button:focus {
        color: dt('editor.toolbar.item.hover.color');
    }

    .ark-editor .ql-snow.ql-toolbar button:hover .ql-stroke,
    .ark-editor .ql-snow.ql-toolbar button:focus .ql-stroke {
        stroke: dt('editor.toolbar.item.hover.color');
    }

    .ark-editor .ql-snow.ql-toolbar button:hover .ql-fill,
    .ark-editor .ql-snow.ql-toolbar button:focus .ql-fill {
        fill: dt('editor.toolbar.item.hover.color');
    }

    .ark-editor .ql-snow.ql-toolbar button.ql-active,
    .ark-editor .ql-snow.ql-toolbar .ql-picker-label.ql-active,
    .ark-editor .ql-snow.ql-toolbar .ql-picker-item.ql-selected {
        color: dt('editor.toolbar.item.active.color');
    }

    .ark-editor .ql-snow.ql-toolbar button.ql-active .ql-stroke,
    .ark-editor .ql-snow.ql-toolbar .ql-picker-label.ql-active .ql-stroke,
    .ark-editor .ql-snow.ql-toolbar .ql-picker-item.ql-selected .ql-stroke {
        stroke: dt('editor.toolbar.item.active.color');
    }

    .ark-editor .ql-snow.ql-toolbar button.ql-active .ql-fill,
    .ark-editor .ql-snow.ql-toolbar .ql-picker-label.ql-active .ql-fill,
    .ark-editor .ql-snow.ql-toolbar .ql-picker-item.ql-selected .ql-fill {
        fill: dt('editor.toolbar.item.active.color');
    }

    .ark-editor .ql-snow.ql-toolbar button.ql-active .ql-picker-label,
    .ark-editor .ql-snow.ql-toolbar .ql-picker-label.ql-active .ql-picker-label,
    .ark-editor .ql-snow.ql-toolbar .ql-picker-item.ql-selected .ql-picker-label {
        color: dt('editor.toolbar.item.active.color');
    }
`;var qt={root:({instance:t})=>[`ark-editor`,{"ark-invalid":t.invalid()}],toolbar:`ark-editor-toolbar`,content:`ark-editor-content`};var qe=(()=>{class t extends re{name=`editor`;style=$e;classes=qt;static ɵfac=(()=>{let e;return function(l){return(e||(e=sh(t)))(l||t)}})();static ɵprov=B({token:t,factory:t.ɵfac})}return t})();var mt=[`header`];var ut=[[[`ark-header`]]];var bt=[`ark-header`];function ft(t,F){t&1&&Sm(0)}function kt(t,F){if(t&1&&(Es(0,`div`,2),iT(1),fm(2,ft,1,0,`ng-container`,3),Cl()),t&2){let e=nT();TT(e.cx(`toolbar`)),wm(`arkBind`,e.ptm(`toolbar`)),hC(2),wm(`ngTemplateOutlet`,e.headerTemplate||e._headerTemplate)}}function ht(t,F){if(t&1&&(Es(0,`div`,2)(1,`span`,4)(2,`select`,5)(3,`option`,6),FT(4,`Heading`),Cl(),Es(5,`option`,7),FT(6,`Subheading`),Cl(),Es(7,`option`,8),FT(8,`Normal`),Cl()(),Es(9,`select`,9)(10,`option`,8),FT(11,`Sans Serif`),Cl(),Es(12,`option`,10),FT(13,`Serif`),Cl(),Es(14,`option`,11),FT(15,`Monospace`),Cl()()(),Es(16,`span`,4),bm(17,`button`,12)(18,`button`,13)(19,`button`,14),Cl(),Es(20,`span`,4),bm(21,`select`,15)(22,`select`,16),Cl(),Es(23,`span`,4),bm(24,`button`,17)(25,`button`,18),Es(26,`select`,19),bm(27,`option`,8),Es(28,`option`,20),FT(29,`center`),Cl(),Es(30,`option`,21),FT(31,`right`),Cl(),Es(32,`option`,22),FT(33,`justify`),Cl()()(),Es(34,`span`,4),bm(35,`button`,23)(36,`button`,24)(37,`button`,25),Cl(),Es(38,`span`,4),bm(39,`button`,26),Cl()()),t&2){let e=nT();TT(e.cx(`toolbar`)),wm(`arkBind`,e.ptm(`toolbar`)),hC(),wm(`arkBind`,e.ptm(`formats`)),hC(),wm(`arkBind`,e.ptm(`header`)),hC(),wm(`arkBind`,e.ptm(`option`)),hC(2),wm(`arkBind`,e.ptm(`option`)),hC(2),wm(`arkBind`,e.ptm(`option`)),hC(2),wm(`arkBind`,e.ptm(`select`)),hC(),wm(`arkBind`,e.ptm(`option`)),hC(2),wm(`arkBind`,e.ptm(`option`)),hC(2),wm(`arkBind`,e.ptm(`option`)),hC(2),wm(`arkBind`,e.ptm(`formats`)),hC(),wm(`arkBind`,e.ptm(`bold`)),hC(),wm(`arkBind`,e.ptm(`italic`)),hC(),wm(`arkBind`,e.ptm(`underline`)),hC(),wm(`arkBind`,e.ptm(`formats`)),hC(),wm(`arkBind`,e.ptm(`color`)),hC(),wm(`arkBind`,e.ptm(`background`)),hC(),wm(`arkBind`,e.ptm(`formats`)),hC(),wm(`arkBind`,e.ptm(`list`)),hC(),wm(`arkBind`,e.ptm(`list`)),hC(),wm(`arkBind`,e.ptm(`select`)),hC(),wm(`arkBind`,e.ptm(`option`)),hC(),wm(`arkBind`,e.ptm(`option`)),hC(2),wm(`arkBind`,e.ptm(`option`)),hC(2),wm(`arkBind`,e.ptm(`option`)),hC(2),wm(`arkBind`,e.ptm(`formats`)),hC(),wm(`arkBind`,e.ptm(`link`)),hC(),wm(`arkBind`,e.ptm(`image`)),hC(),wm(`arkBind`,e.ptm(`codeBlock`)),hC(),wm(`arkBind`,e.ptm(`formats`)),hC(),wm(`arkBind`,e.ptm(`clean`))}}var et=new T(`EDITOR_INSTANCE`);var vt={provide:ye,useExisting:Di(()=>k),multi:!0};var k=(()=>{class t extends C{componentName=`Editor`;$pcEditor=I(et,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=I(Te,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`])),this.flushDelayedCommand()}style;styleClass;placeholder;formats;modules;bounds;scrollingContainer;debug;tabMovesFocus=!0;get readonly(){return this._readonly}set readonly(e){this._readonly=e,this.quill&&(this._readonly?this.quill.disable():this.quill.enable())}onEditorInit=new ht$1;onTextChange=new ht$1;onSelectionChange=new ht$1;onEditorChange=new ht$1;onFocus=new ht$1;onBlur=new ht$1;toolbar;value;delayedCommand=null;_readonly=!1;quill;dynamicQuill;headerTemplate;templates;_headerTemplate;get isAttachedQuillEditorToDOM(){return this.quillElements?.editorElement?.isConnected}quillElements;focusListener=null;blurListener=null;_componentStyle=I(qe);constructor(){super(),tg(()=>{this.initQuillElements(),this.initQuillEditor()})}onAfterContentInit(){this.templates.forEach(e=>{e.getType()===`header`&&(this.headerTemplate=e.template)})}writeControlValue(e){if(this.value=e,this.quill)if(e){let o=()=>{this.quill.setContents(this.quill.clipboard.convert(this.dynamicQuill.version.startsWith(`2`)?{html:this.value}:this.value))};this.isAttachedQuillEditorToDOM?o():this.delayedCommand=o}else{let o=()=>{this.quill.setText(``)};this.isAttachedQuillEditorToDOM?o():this.delayedCommand=o}}getQuill(){return this.quill}initQuillEditor(){iH(this.platformId)||(this.dynamicQuill?this.createQuillEditor():import(`./chunk-CUpKjogE.js`).then(e=>{this.dynamicQuill=e.default,this.createQuillEditor()}).catch(e=>console.error(e.message)))}flushDelayedCommand(){if(this.quill&&this.delayedCommand&&this.isAttachedQuillEditorToDOM){let e=this.delayedCommand;this.delayedCommand=null,e()}}configureTabMovesFocus(){let e=this.quill?.keyboard?.bindings;if(e)for(let o of[`Tab`,9,`9`]){let l=e[o];Array.isArray(l)&&(e[o]=l.filter(p=>{if(!p)return!1;let d=Array.isArray(p.format)?p.format.length>0:typeof p.format==`object`&&p.format!==null?Object.keys(p.format).length>0:!!p.format,m=p.shiftKey===!0;return d||m}))}}createQuillEditor(){this.initQuillElements();let{toolbarElement:e,editorElement:o}=this.quillElements,l={toolbar:e},p=this.modules?r(r({},l),this.modules):l;this.quill=new this.dynamicQuill(o,{modules:p,placeholder:this.placeholder,readOnly:this.readonly,theme:`snow`,formats:this.formats,bounds:this.bounds,debug:this.debug,scrollingContainer:this.scrollingContainer}),this.tabMovesFocus&&this.configureTabMovesFocus();let d=this.dynamicQuill.version.startsWith(`2`);this.value&&(this.isAttachedQuillEditorToDOM?this.quill.setContents(this.quill.clipboard.convert(d?{html:this.value}:this.value)):this.delayedCommand=()=>{this.quill.setContents(this.quill.clipboard.convert(d?{html:this.value}:this.value))}),this.quill.on(`text-change`,(z,V,O)=>{if(O===`user`){let P=d?this.quill.getSemanticHTML():Qt(o,`.ql-editor`)?.innerHTML,pt=this.quill.getText().trim();P===`<p><br></p>`&&(P=null),this.onTextChange.emit({htmlValue:P,textValue:pt,delta:z,source:O}),this.onModelChange(P),this.onModelTouched()}}),this.quill.on(`selection-change`,(z,V,O)=>{this.onSelectionChange.emit({range:z,oldRange:V,source:O})}),this.quill.on(`editor-change`,(z,...V)=>{this.onEditorChange.emit({eventName:z,args:V})});let m=this.quill.root;this.focusListener=()=>{this.onFocus.emit({source:`user`})},this.blurListener=()=>{this.onBlur.emit({source:`user`})},m.addEventListener(`focus`,this.focusListener),m.addEventListener(`blur`,this.blurListener),this.flushDelayedCommand(),this.onEditorInit.emit({editor:this.quill})}onDestroy(){if(this.quill&&this.quill.root){let e=this.quill.root;this.focusListener&&(e.removeEventListener(`focus`,this.focusListener),this.focusListener=null),this.blurListener&&(e.removeEventListener(`blur`,this.blurListener),this.blurListener=null)}}initQuillElements(){this.quillElements||(this.quillElements={editorElement:Qt(this.el.nativeElement,`div[data-arkc-section="content"]`),toolbarElement:Qt(this.el.nativeElement,`div[data-arkc-section="toolbar"]`)})}static ɵfac=function(o){return new(o||t)};static ɵcmp=zw({type:t,selectors:[[`ark-editor`]],contentQueries:function(o,l,p){if(o&1&&xm(p,$f,5)(p,mt,4)(p,Qf,4),o&2){let d;aT(d=cT())&&(l.toolbar=d.first),aT(d=cT())&&(l.headerTemplate=d.first),aT(d=cT())&&(l.templates=d)}},hostVars:2,hostBindings:function(o,l){o&2&&TT(l.cn(l.cx(`root`),l.styleClass))},inputs:{style:`style`,styleClass:`styleClass`,placeholder:`placeholder`,formats:`formats`,modules:`modules`,bounds:`bounds`,scrollingContainer:`scrollingContainer`,debug:`debug`,tabMovesFocus:[2,`tabMovesFocus`,`tabMovesFocus`,F_],readonly:`readonly`},outputs:{onEditorInit:`onInit`,onTextChange:`onTextChange`,onSelectionChange:`onSelectionChange`,onEditorChange:`onEditorChange`,onFocus:`onFocus`,onBlur:`onBlur`},features:[GT([vt,qe,{provide:et,useExisting:t},{provide:te,useExisting:t}]),Xw([Te]),lm],ngContentSelectors:bt,decls:3,vars:6,consts:[[3,`class`,`arkBind`,4,`ngIf`],[3,`ngStyle`,`arkBind`],[3,`arkBind`],[4,`ngTemplateOutlet`],[1,`ql-formats`,3,`arkBind`],[1,`ql-header`,3,`arkBind`],[`value`,`1`,3,`arkBind`],[`value`,`2`,3,`arkBind`],[`selected`,``,3,`arkBind`],[1,`ql-font`,3,`arkBind`],[`value`,`serif`,3,`arkBind`],[`value`,`monospace`,3,`arkBind`],[`aria-label`,`Bold`,`type`,`button`,1,`ql-bold`,3,`arkBind`],[`aria-label`,`Italic`,`type`,`button`,1,`ql-italic`,3,`arkBind`],[`aria-label`,`Underline`,`type`,`button`,1,`ql-underline`,3,`arkBind`],[1,`ql-color`,3,`arkBind`],[1,`ql-background`,3,`arkBind`],[`value`,`ordered`,`aria-label`,`Ordered List`,`type`,`button`,1,`ql-list`,3,`arkBind`],[`value`,`bullet`,`aria-label`,`Unordered List`,`type`,`button`,1,`ql-list`,3,`arkBind`],[1,`ql-align`,3,`arkBind`],[`value`,`center`,3,`arkBind`],[`value`,`right`,3,`arkBind`],[`value`,`justify`,3,`arkBind`],[`aria-label`,`Insert Link`,`type`,`button`,1,`ql-link`,3,`arkBind`],[`aria-label`,`Insert Image`,`type`,`button`,1,`ql-image`,3,`arkBind`],[`aria-label`,`Insert Code Block`,`type`,`button`,1,`ql-code-block`,3,`arkBind`],[`aria-label`,`Remove Styles`,`type`,`button`,1,`ql-clean`,3,`arkBind`]],template:function(o,l){o&1&&(oT(ut),fm(0,kt,3,4,`div`,0)(1,ht,40,33,`div`,0),bm(2,`div`,1)),o&2&&(wm(`ngIf`,l.toolbar||l.headerTemplate||l._headerTemplate),hC(),wm(`ngIf`,!l.toolbar&&!l.headerTemplate&&!l._headerTemplate),hC(),TT(l.cx(`content`)),wm(`ngStyle`,l.style)(`arkBind`,l.ptm(`content`)))},dependencies:[xS,yS,IS,ES,Zf,ve$1,Te],encapsulation:2})}return t})();var x=(()=>{class t{static ɵfac=function(o){return new(o||t)};static ɵmod=yl({type:t});static ɵinj=Ei({imports:[k,Zf,Zf]})}return t})();var wt=()=>({height:`320px`});var tt=(()=>{class t{text;static ɵfac=function(o){return new(o||t)};static ɵcmp=zw({type:t,selectors:[[`basic-doc`]],decls:9,vars:4,consts:[[1,`card`],[3,`ngModelChange`,`ngModel`]],template:function(o,l){o&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`A model can be bound using the standard `),Es(3,`i`),FT(4,`ngModel`),Cl(),FT(5,` directive.`),Cl()(),Es(6,`div`,0)(7,`ark-editor`,1),KC(),Jm(`ngModelChange`,function(d){return VT(l.text,d)||(l.text=d),d}),Cl()(),bm(8,`app-code`)),o&2&&(hC(7),wT(zT(3,wt)),Xm(`ngModel`,l.text),JC())},dependencies:[Fn,Mn,en,x,k,va,q],encapsulation:2})}return t})();var gt=()=>({height:`320px`});function yt(t,F){t&1&&(Es(0,`span`,4),bm(1,`button`,5)(2,`button`,6)(3,`button`,7),Cl())}var ot=(()=>{class t{text=`<div>Hello World!</div><div>PrimeNG <b>Editor</b> Rocks</div><div><br></div>`;static ɵfac=function(o){return new(o||t)};static ɵcmp=zw({type:t,selectors:[[`customtoolbar-doc`]],decls:11,vars:4,consts:[[`header`,``],[`href`,`http://quilljs.com/docs/modules/toolbar/`],[1,`card`],[3,`ngModelChange`,`ngModel`],[1,`ql-formats`],[`type`,`button`,`aria-label`,`Bold`,1,`ql-bold`],[`type`,`button`,`aria-label`,`Italic`,1,`ql-italic`],[`type`,`button`,`aria-label`,`Underline`,1,`ql-underline`]],template:function(o,l){if(o&1){let p=tT();Es(0,`app-docsectiontext`)(1,`p`),FT(2,`Editor provides a default toolbar with common options, to customize it define your elements inside the header element. Refer to `),Es(3,`a`,1),FT(4,`Quill documentation`),Cl(),FT(5,` for available controls.`),Cl()(),Es(6,`div`,2)(7,`ark-editor`,3),KC(),Jm(`ngModelChange`,function(m){return yf(p),VT(l.text,m)||(l.text=m),vf(m)}),fm(8,yt,4,0,`ng-template`,null,0,c_),Cl()(),bm(10,`app-code`)}o&2&&(hC(7),wT(zT(3,gt)),Xm(`ngModel`,l.text),JC())},dependencies:[Fn,Mn,en,x,k,va,q],encapsulation:2})}return t})();var lt=(()=>{class t{code={typescript:`import { EditorModule } from 'ark-ng/editor';`};static ɵfac=function(o){return new(o||t)};static ɵcmp=zw({type:t,selectors:[[`import-doc`]],decls:1,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(o,l){o&1&&bm(0,`app-code`,0),o&2&&wm(`code`,l.code)(`hideToggleCode`,!0)},dependencies:[va],encapsulation:2})}return t})();var xt=()=>({height:`320px`});var it=(()=>{class t{value=``;docs=[{data:Y(`Editor`),key:`Editor`}];static ɵfac=function(o){return new(o||t)};static ɵcmp=zw({type:t,selectors:[[`editor-pt-viewer`]],decls:2,vars:5,consts:[[3,`docs`],[3,`ngModelChange`,`ngModel`]],template:function(o,l){o&1&&(Es(0,`app-docptviewer`,0)(1,`ark-editor`,1),KC(),Jm(`ngModelChange`,function(d){return VT(l.value,d)||(l.value=d),d}),Cl()()),o&2&&(wm(`docs`,l.docs),hC(),wT(zT(4,xt)),Xm(`ngModel`,l.value),JC())},dependencies:[xS,le,x,k,Fn,Mn,en],encapsulation:2})}return t})();var rt=(()=>{class t{docs=[{id:`pt.viewer`,label:`Viewer`,component:it},{id:`pt.doc.editor`,label:`Editor PT Options`,component:ve,data:Y(`Editor`)}];static ɵfac=function(o){return new(o||t)};static ɵcmp=zw({type:t,selectors:[[`editor-pt-component`]],decls:5,vars:1,consts:[[1,`doc-main`],[1,`doc-intro`],[3,`docs`]],template:function(o,l){o&1&&(Es(0,`div`,0)(1,`div`,1)(2,`h1`),FT(3,`Editor Pass Through`),Cl()(),bm(4,`app-docsection`,2),Cl()),o&2&&(hC(4),wm(`docs`,l.docs))},dependencies:[We],encapsulation:2})}return t})();var nt=(()=>{class t{static ɵfac=function(o){return new(o||t)};static ɵcmp=zw({type:t,selectors:[[`quill-doc`]],decls:7,vars:1,consts:[[`href`,`https://quilljs.com/`],[3,`hideToggleCode`]],template:function(o,l){o&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`Editor uses `),Es(3,`a`,0),FT(4,`Quill`),Cl(),FT(5,` editor underneath so it needs to be installed as a dependency.`),Cl()(),bm(6,`app-code`,1)),o&2&&(hC(6),wm(`hideToggleCode`,!0))},dependencies:[va,q],encapsulation:2})}return t})();var Mt=()=>({height:`320px`});function Tt(t,F){t&1&&(Es(0,`ark-message`,4),FT(1,`Content is required.`),Cl())}var at=(()=>{class t{fb;messageService=I(Wf);items;exampleForm;formSubmitted=!1;constructor(e){this.fb=e,this.exampleForm=this.fb.group({text:[``,ce.required]})}onSubmit(){this.formSubmitted=!0,this.exampleForm.valid&&(this.messageService.add({severity:`success`,summary:`Success`,detail:`Form is submitted`,life:3e3}),this.exampleForm.reset(),this.formSubmitted=!1)}isInvalid(e){let o=this.exampleForm.get(e);return o?.invalid&&(o.touched||this.formSubmitted)}static ɵfac=function(o){return new(o||t)(P(Sn))};static ɵcmp=zw({type:t,selectors:[[`reactiveforms-doc`]],decls:16,vars:6,consts:[[1,`card`],[1,`flex`,`flex-col`,`gap-4`,3,`ngSubmit`,`formGroup`],[1,`flex`,`flex-col`,`gap-1`],[`formControlName`,`text`,3,`invalid`],[`severity`,`error`,`size`,`small`,`variant`,`simple`],[`arkButton`,``,`severity`,`secondary`,`type`,`submit`],[`arkButtonLabel`,``]],template:function(o,l){o&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`Editor can also be used with reactive forms. In this case, the `),Es(3,`i`),FT(4,`formControlName`),Cl(),FT(5,` property is used to bind the component to a form control.`),Cl()(),bm(6,`ark-toast`),Es(7,`div`,0)(8,`form`,1),Nm(`ngSubmit`,function(){return l.onSubmit()}),Es(9,`div`,2)(10,`ark-editor`,3),KC(),Cl(),Gb(11,Tt,2,0,`ark-message`,4),Cl(),Es(12,`button`,5)(13,`span`,6),FT(14,`Submit`),Cl()()()(),bm(15,`app-code`)),o&2&&(hC(8),wm(`formGroup`,l.exampleForm),hC(2),wT(zT(5,Mt)),wm(`invalid`,l.isInvalid(`text`)),JC(),hC(),Wb(l.isInvalid(`text`)?11:-1))},dependencies:[On,In,Mn,En,Qt$1,nn,x,k,jt,ct$1,rt$1,je,q9,Q9,N1,va,q],encapsulation:2})}return t})();var Dt=()=>({height:`320px`});var st=(()=>{class t{text=`Always bet on Prime!`;static ɵfac=function(o){return new(o||t)};static ɵcmp=zw({type:t,selectors:[[`readonly-doc`]],decls:9,vars:5,consts:[[1,`card`],[3,`ngModelChange`,`ngModel`,`readonly`]],template:function(o,l){o&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`When `),Es(3,`i`),FT(4,`readonly`),Cl(),FT(5,` is present, the value cannot be edited.`),Cl()(),Es(6,`div`,0)(7,`ark-editor`,1),KC(),Jm(`ngModelChange`,function(d){return VT(l.text,d)||(l.text=d),d}),Cl()(),bm(8,`app-code`)),o&2&&(hC(7),wT(zT(4,Dt)),Xm(`ngModel`,l.text),wm(`readonly`,!0),JC())},dependencies:[Fn,Mn,en,x,k,va,q],encapsulation:2})}return t})();var Bt=()=>({height:`320px`});function _t(t,F){t&1&&(Es(0,`ark-message`,6),FT(1,`Content is required.`),Cl())}var dt=(()=>{class t{messageService=I(Wf);text;onSubmit(e){e.valid&&(this.messageService.add({severity:`success`,summary:`Success`,detail:`Form Submitted`,life:3e3}),e.resetForm())}static ɵfac=function(o){return new(o||t)};static ɵcmp=zw({type:t,selectors:[[`templatedrivenforms-doc`]],decls:13,vars:6,consts:[[`exampleForm`,`ngForm`],[`content`,`ngModel`],[1,`card`],[1,`flex`,`flex-col`,`gap-4`,3,`ngSubmit`],[1,`flex`,`flex-col`,`gap-1`],[`name`,`content`,`required`,``,3,`ngModelChange`,`ngModel`,`invalid`],[`severity`,`error`,`size`,`small`,`variant`,`simple`],[`arkButton`,``,`severity`,`secondary`,`type`,`submit`],[`arkButtonLabel`,``]],template:function(o,l){if(o&1){let p=tT();bm(0,`app-docsectiontext`)(1,`ark-toast`),Es(2,`div`,2)(3,`form`,3,0),Nm(`ngSubmit`,function(){yf(p);let m=lT(4);return vf(l.onSubmit(m))}),Es(5,`div`,4)(6,`ark-editor`,5,1),KC(),Jm(`ngModelChange`,function(m){return yf(p),VT(l.text,m)||(l.text=m),vf(m)}),Cl(),Gb(8,_t,2,0,`ark-message`,6),Cl(),Es(9,`button`,7)(10,`span`,8),FT(11,`Submit`),Cl()()()(),bm(12,`app-code`)}if(o&2){let p=lT(4),d=lT(7);hC(6),wT(zT(5,Bt)),Xm(`ngModel`,l.text),wm(`invalid`,d.invalid&&(d.touched||p.submitted)),JC(),hC(2),Wb(d.invalid&&(d.touched||p.submitted)?8:-1)}},dependencies:[Fn,In,Mn,En,ct,en,Yt,x,k,jt,ct$1,rt$1,je,q9,Q9,N1,va,q],encapsulation:2})}return t})();var Ft=()=>[`Editor`];var gl=[{path:``,component:(()=>{class t{ptComponent=rt;docs=[{id:`import`,label:`Import`,component:lt},{id:`quill`,label:`Quill`,component:nt},{id:`basic`,label:`Basic`,component:tt},{id:`readonly`,label:`ReadOnly`,component:st},{id:`template`,label:`Template`,component:ot},{id:`forms`,label:`Forms`,children:[{id:`templatedriven`,label:`Template Driven`,component:dt},{id:`reactive`,label:`Reactive Forms`,component:at}]},{id:`accessibility`,label:`Accessibility`,component:Ze}];static ɵfac=function(o){return new(o||t)};static ɵcmp=zw({type:t,selectors:[[`ng-component`]],decls:1,vars:4,consts:[[`docTitle`,`Angular Editor Component`,`header`,`Editor`,`description`,`Editor is rich text editor component based on Quill.`,`themeDocs`,`editor`,3,`docs`,`apiDocs`,`ptDocs`]],template:function(o,l){o&1&&bm(0,`app-doc`,0),o&2&&wm(`docs`,l.docs)(`apiDocs`,zT(3,Ft))(`ptDocs`,l.ptComponent)},dependencies:[ta],encapsulation:2})}return t})()}];export{gl as default};