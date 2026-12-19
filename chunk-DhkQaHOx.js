import{s as ta}from"./chunk-jiR0FXnT.js";import{t as va}from"./chunk-Df45BnuQ.js";import{Ci as Es,Ho as zw,Pi as Il,Qa as hC,Ti as FT,_ as Ht,jo as wm,mi as Cm,x as ys}from"./main-F4VLWWUR.js";import{i as q}from"./chunk-DhFVnSif.js";var f=(()=>{class n{code={typescript:`provideArkNG({
    theme: 'default',
    csp: {
        nonce: '...'
    }
})`};static ɵfac=function(r){return new(r||n)};static ɵcmp=zw({type:n,selectors:[[`csp-doc`]],decls:7,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(r,p){r&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`The `),Es(3,`i`),FT(4,`nonce`),Il(),FT(5,` value to use on dynamically generated style elements in core.`),Il()(),wm(6,`app-code`,0)),r&2&&(hC(6),Cm(`code`,p.code)(`hideToggleCode`,!0))},dependencies:[q,va],encapsulation:2})}return n})();var g=(()=>{class n{code={typescript:`import { Component, OnInit } from '@angular/core';
import { ArkNG } from 'ark-ng/config';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {

    constructor(private arkng: ArkNG) {}

    ngOnInit() {
        this.arkng.ripple.set(true);
    }
}`};static ɵfac=function(r){return new(r||n)};static ɵcmp=zw({type:n,selectors:[[`dynamic-doc`]],decls:7,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(r,p){r&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`Inject the `),Es(3,`i`),FT(4,`ArkNG`),Il(),FT(5,` service to your application to update the initial configuration at runtime.`),Il()(),wm(6,`app-code`,0)),r&2&&(hC(6),Cm(`code`,p.code)(`hideToggleCode`,!0))},dependencies:[q,va],encapsulation:2})}return n})();var h=(()=>{class n{code={typescript:`import { PrimeNGConfig } from 'ark-ng/api';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {

    constructor(private primengConfig: PrimeNGConfig) {}

    ngOnInit() {
        primengConfig.filterMatchModeOptions = {
            text: [FilterMatchMode.STARTS_WITH, FilterMatchMode.CONTAINS, FilterMatchMode.NOT_CONTAINS, FilterMatchMode.ENDS_WITH, FilterMatchMode.EQUALS, FilterMatchMode.NOT_EQUALS],
            numeric: [FilterMatchMode.EQUALS, FilterMatchMode.NOT_EQUALS, FilterMatchMode.LESS_THAN, FilterMatchMode.LESS_THAN_OR_EQUAL_TO, FilterMatchMode.GREATER_THAN, FilterMatchMode.GREATER_THAN_OR_EQUAL_TO],
            date: [FilterMatchMode.DATE_IS, FilterMatchMode.DATE_IS_NOT, FilterMatchMode.DATE_BEFORE, FilterMatchMode.DATE_AFTER]
        };
    }
}`};static ɵfac=function(r){return new(r||n)};static ɵcmp=zw({type:n,selectors:[[`filtermode-doc`]],decls:4,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(r,p){r&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`Default filter modes to display on DataTable filter menus.`),Il()(),wm(3,`app-code`,0)),r&2&&(hC(3),Cm(`code`,p.code)(`hideToggleCode`,!0))},dependencies:[q,va],encapsulation:2})}return n})();var v=(()=>{class n{static ɵfac=function(r){return new(r||n)};static ɵcmp=zw({type:n,selectors:[[`inputvariant-doc`]],decls:10,vars:1,consts:[[3,`hideToggleCode`]],template:function(r,p){r&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` Input fields come in two styles, default is `),Es(3,`i`),FT(4,`outlined`),Il(),FT(5,` with borders around the field whereas `),Es(6,`i`),FT(7,`filled`),Il(),FT(8,` alternative adds a background color to the field. A theme such as Material may add more additional design changes per each variant. `),Il()(),wm(9,`app-code`,0)),r&2&&(hC(9),Cm(`hideToggleCode`,!0))},dependencies:[va,q],encapsulation:2})}return n})();var y=(()=>{class n{static ɵfac=function(r){return new(r||n)};static ɵcmp=zw({type:n,selectors:[[`api-doc`]],decls:577,vars:0,consts:[[1,`doc-tablewrapper`],[1,`doc-table`]],template:function(r,p){r&1&&(Es(0,`app-docsectiontext`)(1,`h3`),FT(2,`Locale Options`),Il()(),Es(3,`div`,0)(4,`table`,1)(5,`thead`)(6,`tr`)(7,`th`),FT(8,`Key`),Il(),Es(9,`th`),FT(10,`Value`),Il()()(),Es(11,`tbody`)(12,`tr`)(13,`td`),FT(14,`startsWith`),Il(),Es(15,`td`),FT(16,`Starts with`),Il()(),Es(17,`tr`)(18,`td`),FT(19,`contains`),Il(),Es(20,`td`),FT(21,`Contains`),Il()(),Es(22,`tr`)(23,`td`),FT(24,`notContains`),Il(),Es(25,`td`),FT(26,`Not contains`),Il()(),Es(27,`tr`)(28,`td`),FT(29,`endsWith`),Il(),Es(30,`td`),FT(31,`Ends with`),Il()(),Es(32,`tr`)(33,`td`),FT(34,`equals`),Il(),Es(35,`td`),FT(36,`Equals`),Il()(),Es(37,`tr`)(38,`td`),FT(39,`notEquals`),Il(),Es(40,`td`),FT(41,`Not equals`),Il()(),Es(42,`tr`)(43,`td`),FT(44,`noFilter`),Il(),Es(45,`td`),FT(46,`No Filter`),Il()(),Es(47,`tr`)(48,`td`),FT(49,`lt`),Il(),Es(50,`td`),FT(51,`Less than`),Il()(),Es(52,`tr`)(53,`td`),FT(54,`lte`),Il(),Es(55,`td`),FT(56,`Less than or equal to`),Il()(),Es(57,`tr`)(58,`td`),FT(59,`gt`),Il(),Es(60,`td`),FT(61,`Greater than`),Il()(),Es(62,`tr`)(63,`td`),FT(64,`gte`),Il(),Es(65,`td`),FT(66,`Greater than or equal to`),Il()(),Es(67,`tr`)(68,`td`),FT(69,`dateIs`),Il(),Es(70,`td`),FT(71,`Date is`),Il()(),Es(72,`tr`)(73,`td`),FT(74,`dateIsNot`),Il(),Es(75,`td`),FT(76,`Date is not`),Il()(),Es(77,`tr`)(78,`td`),FT(79,`dateBefore`),Il(),Es(80,`td`),FT(81,`Date is before`),Il()(),Es(82,`tr`)(83,`td`),FT(84,`dateAfter`),Il(),Es(85,`td`),FT(86,`Date is after`),Il()(),Es(87,`tr`)(88,`td`),FT(89,`clear`),Il(),Es(90,`td`),FT(91,`Clear`),Il()(),Es(92,`tr`)(93,`td`),FT(94,`apply`),Il(),Es(95,`td`),FT(96,`Apply`),Il()(),Es(97,`tr`)(98,`td`),FT(99,`matchAll`),Il(),Es(100,`td`),FT(101,`Match All`),Il()(),Es(102,`tr`)(103,`td`),FT(104,`matchAny`),Il(),Es(105,`td`),FT(106,`Match Any`),Il()(),Es(107,`tr`)(108,`td`),FT(109,`addRule`),Il(),Es(110,`td`),FT(111,`Add Rule`),Il()(),Es(112,`tr`)(113,`td`),FT(114,`removeRule`),Il(),Es(115,`td`),FT(116,`Remove Rule`),Il()(),Es(117,`tr`)(118,`td`),FT(119,`accept`),Il(),Es(120,`td`),FT(121,`Yes`),Il()(),Es(122,`tr`)(123,`td`),FT(124,`reject`),Il(),Es(125,`td`),FT(126,`No`),Il()(),Es(127,`tr`)(128,`td`),FT(129,`choose`),Il(),Es(130,`td`),FT(131,`Choose`),Il()(),Es(132,`tr`)(133,`td`),FT(134,`upload`),Il(),Es(135,`td`),FT(136,`Upload`),Il()(),Es(137,`tr`)(138,`td`),FT(139,`cancel`),Il(),Es(140,`td`),FT(141,`Cancel`),Il()(),Es(142,`tr`)(143,`td`),FT(144,`completed`),Il(),Es(145,`td`),FT(146,`Completed`),Il()(),Es(147,`tr`)(148,`td`),FT(149,`pending`),Il(),Es(150,`td`),FT(151,`Pending`),Il()(),Es(152,`tr`)(153,`td`),FT(154,`fileSizeTypes`),Il(),Es(155,`td`),FT(156,`['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB']`),Il()(),Es(157,`tr`)(158,`td`),FT(159,`dayNames`),Il(),Es(160,`td`),FT(161,`['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']`),Il()(),Es(162,`tr`)(163,`td`),FT(164,`dayNamesShort`),Il(),Es(165,`td`),FT(166,`['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']`),Il()(),Es(167,`tr`)(168,`td`),FT(169,`dayNamesMin`),Il(),Es(170,`td`),FT(171,`['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']`),Il()(),Es(172,`tr`)(173,`td`),FT(174,`monthNames`),Il(),Es(175,`td`),FT(176,`['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']`),Il()(),Es(177,`tr`)(178,`td`),FT(179,`monthNamesShort`),Il(),Es(180,`td`),FT(181,`['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']`),Il()(),Es(182,`tr`)(183,`td`),FT(184,`chooseYear`),Il(),Es(185,`td`),FT(186,`Choose Year`),Il()(),Es(187,`tr`)(188,`td`),FT(189,`chooseMonth`),Il(),Es(190,`td`),FT(191,`Choose Month`),Il()(),Es(192,`tr`)(193,`td`),FT(194,`chooseDate`),Il(),Es(195,`td`),FT(196,`Choose Date`),Il()(),Es(197,`tr`)(198,`td`),FT(199,`prevDecade`),Il(),Es(200,`td`),FT(201,`Previous Decade`),Il()(),Es(202,`tr`)(203,`td`),FT(204,`nextDecade`),Il(),Es(205,`td`),FT(206,`Next Decade`),Il()(),Es(207,`tr`)(208,`td`),FT(209,`prevYear`),Il(),Es(210,`td`),FT(211,`Previous Year`),Il()(),Es(212,`tr`)(213,`td`),FT(214,`nextYear`),Il(),Es(215,`td`),FT(216,`Next Year`),Il()(),Es(217,`tr`)(218,`td`),FT(219,`prevMonth`),Il(),Es(220,`td`),FT(221,`Previous Month`),Il()(),Es(222,`tr`)(223,`td`),FT(224,`nextMonth`),Il(),Es(225,`td`),FT(226,`Next Month`),Il()(),Es(227,`tr`)(228,`td`),FT(229,`prevHour`),Il(),Es(230,`td`),FT(231,`Previous Hour`),Il()(),Es(232,`tr`)(233,`td`),FT(234,`nextHour`),Il(),Es(235,`td`),FT(236,`Next Hour`),Il()(),Es(237,`tr`)(238,`td`),FT(239,`prevMinute`),Il(),Es(240,`td`),FT(241,`Previous Minute`),Il()(),Es(242,`tr`)(243,`td`),FT(244,`nextMinute`),Il(),Es(245,`td`),FT(246,`Next Minute`),Il()(),Es(247,`tr`)(248,`td`),FT(249,`prevSecond`),Il(),Es(250,`td`),FT(251,`Previous Second`),Il()(),Es(252,`tr`)(253,`td`),FT(254,`nextSecond`),Il(),Es(255,`td`),FT(256,`Next Second`),Il()(),Es(257,`tr`)(258,`td`),FT(259,`am`),Il(),Es(260,`td`),FT(261,`am`),Il()(),Es(262,`tr`)(263,`td`),FT(264,`pm`),Il(),Es(265,`td`),FT(266,`pm`),Il()(),Es(267,`tr`)(268,`td`),FT(269,`today`),Il(),Es(270,`td`),FT(271,`Today`),Il()(),Es(272,`tr`)(273,`td`),FT(274,`weekHeader`),Il(),Es(275,`td`),FT(276,`Wk`),Il()(),Es(277,`tr`)(278,`td`),FT(279,`firstDayOfWeek`),Il(),Es(280,`td`),FT(281,`0`),Il()(),Es(282,`tr`)(283,`td`),FT(284,`dateFormat`),Il(),Es(285,`td`),FT(286,`mm/dd/yy`),Il()(),Es(287,`tr`)(288,`td`),FT(289,`weak`),Il(),Es(290,`td`),FT(291,`Weak`),Il()(),Es(292,`tr`)(293,`td`),FT(294,`medium`),Il(),Es(295,`td`),FT(296,`Medium`),Il()(),Es(297,`tr`)(298,`td`),FT(299,`strong`),Il(),Es(300,`td`),FT(301,`Strong`),Il()(),Es(302,`tr`)(303,`td`),FT(304,`passwordPrompt`),Il(),Es(305,`td`),FT(306,`Enter a password`),Il()(),Es(307,`tr`)(308,`td`),FT(309,`emptyFilterMessage`),Il(),Es(310,`td`),FT(311,`No results found'`),Il()(),Es(312,`tr`)(313,`td`),FT(314,`searchMessage`),Il(),Es(315,`td`),FT(316,`{0} results are available`),Il()(),Es(317,`tr`)(318,`td`),FT(319,`selectionMessage`),Il(),Es(320,`td`),FT(321,`{0} items selected`),Il()(),Es(322,`tr`)(323,`td`),FT(324,`emptySelectionMessage`),Il(),Es(325,`td`),FT(326,`No selected item`),Il()(),Es(327,`tr`)(328,`td`),FT(329,`emptySearchMessage`),Il(),Es(330,`td`),FT(331,`No results found`),Il()(),Es(332,`tr`)(333,`td`),FT(334,`emptyMessage`),Il(),Es(335,`td`),FT(336,`No available options`),Il()(),Es(337,`tr`)(338,`td`),FT(339,`aria.trueLabel`),Il(),Es(340,`td`),FT(341,`True`),Il()(),Es(342,`tr`)(343,`td`),FT(344,`aria.falseLabel`),Il(),Es(345,`td`),FT(346,`False`),Il()(),Es(347,`tr`)(348,`td`),FT(349,`aria.nullLabel`),Il(),Es(350,`td`),FT(351,`Not Selected`),Il()(),Es(352,`tr`)(353,`td`),FT(354,`aria.star`),Il(),Es(355,`td`),FT(356,`1 star`),Il()(),Es(357,`tr`)(358,`td`),FT(359,`aria.stars`),Il(),Es(360,`td`),FT(361,`{star} stars`),Il()(),Es(362,`tr`)(363,`td`),FT(364,`aria.selectAll`),Il(),Es(365,`td`),FT(366,`All items selected`),Il()(),Es(367,`tr`)(368,`td`),FT(369,`aria.unselectAll`),Il(),Es(370,`td`),FT(371,`All items unselected`),Il()(),Es(372,`tr`)(373,`td`),FT(374,`aria.close`),Il(),Es(375,`td`),FT(376,`Close`),Il()(),Es(377,`tr`)(378,`td`),FT(379,`aria.previous`),Il(),Es(380,`td`),FT(381,`Previous`),Il()(),Es(382,`tr`)(383,`td`),FT(384,`aria.next`),Il(),Es(385,`td`),FT(386,`Next`),Il()(),Es(387,`tr`)(388,`td`),FT(389,`aria.navigation`),Il(),Es(390,`td`),FT(391,`Navigation`),Il()(),Es(392,`tr`)(393,`td`),FT(394,`aria.scrollTop`),Il(),Es(395,`td`),FT(396,`Scroll Top`),Il()(),Es(397,`tr`)(398,`td`),FT(399,`aria.moveTop`),Il(),Es(400,`td`),FT(401,`Move Top`),Il()(),Es(402,`tr`)(403,`td`),FT(404,`aria.moveUp`),Il(),Es(405,`td`),FT(406,`Move Up`),Il()(),Es(407,`tr`)(408,`td`),FT(409,`aria.moveDown`),Il(),Es(410,`td`),FT(411,`Move Down`),Il()(),Es(412,`tr`)(413,`td`),FT(414,`aria.moveBottom`),Il(),Es(415,`td`),FT(416,`Move Bottom`),Il()(),Es(417,`tr`)(418,`td`),FT(419,`aria.moveToTarget`),Il(),Es(420,`td`),FT(421,`Move to Target`),Il()(),Es(422,`tr`)(423,`td`),FT(424,`aria.moveToSource`),Il(),Es(425,`td`),FT(426,`Move to Source`),Il()(),Es(427,`tr`)(428,`td`),FT(429,`aria.moveAllToTarget`),Il(),Es(430,`td`),FT(431,`Move All to Target`),Il()(),Es(432,`tr`)(433,`td`),FT(434,`aria.moveAllToSource`),Il(),Es(435,`td`),FT(436,`Move All to Source`),Il()(),Es(437,`tr`)(438,`td`),FT(439,`aria.pageLabel`),Il(),Es(440,`td`),FT(441,`{page}`),Il()(),Es(442,`tr`)(443,`td`),FT(444,`aria.firstPageLabel`),Il(),Es(445,`td`),FT(446,`First Page`),Il()(),Es(447,`tr`)(448,`td`),FT(449,`aria.lastPageLabel`),Il(),Es(450,`td`),FT(451,`Last Page`),Il()(),Es(452,`tr`)(453,`td`),FT(454,`aria.nextPageLabel`),Il(),Es(455,`td`),FT(456,`Next Page`),Il()(),Es(457,`tr`)(458,`td`),FT(459,`aria.prevPageLabel`),Il(),Es(460,`td`),FT(461,`Previous Page`),Il()(),Es(462,`tr`)(463,`td`),FT(464,`aria.rowsPerPageLabel`),Il(),Es(465,`td`),FT(466,`Rows per page`),Il()(),Es(467,`tr`)(468,`td`),FT(469,`aria.jumpToPageDropdownLabel`),Il(),Es(470,`td`),FT(471,`Jump to Page Dropdown`),Il()(),Es(472,`tr`)(473,`td`),FT(474,`aria.jumpToPageInputLabel`),Il(),Es(475,`td`),FT(476,`Jump to Page Input`),Il()(),Es(477,`tr`)(478,`td`),FT(479,`aria.selectRow`),Il(),Es(480,`td`),FT(481,`Row Selected`),Il()(),Es(482,`tr`)(483,`td`),FT(484,`aria.unselectRow`),Il(),Es(485,`td`),FT(486,`Row Unselected`),Il()(),Es(487,`tr`)(488,`td`),FT(489,`aria.expandRow`),Il(),Es(490,`td`),FT(491,`Row Expanded`),Il()(),Es(492,`tr`)(493,`td`),FT(494,`aria.collapseRow`),Il(),Es(495,`td`),FT(496,`Row Collapsed`),Il()(),Es(497,`tr`)(498,`td`),FT(499,`aria.showFilterMenu`),Il(),Es(500,`td`),FT(501,`Show Filter Menu`),Il()(),Es(502,`tr`)(503,`td`),FT(504,`aria.hideFilterMenu`),Il(),Es(505,`td`),FT(506,`Hide Filter Menu`),Il()(),Es(507,`tr`)(508,`td`),FT(509,`aria.filterOperator`),Il(),Es(510,`td`),FT(511,`Filter Operator`),Il()(),Es(512,`tr`)(513,`td`),FT(514,`aria.filterConstraint`),Il(),Es(515,`td`),FT(516,`Filter Constraint`),Il()(),Es(517,`tr`)(518,`td`),FT(519,`aria.editRow`),Il(),Es(520,`td`),FT(521,`Row Edit`),Il()(),Es(522,`tr`)(523,`td`),FT(524,`aria.saveEdit`),Il(),Es(525,`td`),FT(526,`Save Edit`),Il()(),Es(527,`tr`)(528,`td`),FT(529,`aria.cancelEdit`),Il(),Es(530,`td`),FT(531,`Cancel Edit`),Il()(),Es(532,`tr`)(533,`td`),FT(534,`aria.listView`),Il(),Es(535,`td`),FT(536,`List View`),Il()(),Es(537,`tr`)(538,`td`),FT(539,`aria.gridView`),Il(),Es(540,`td`),FT(541,`Grid View`),Il()(),Es(542,`tr`)(543,`td`),FT(544,`aria.slide`),Il(),Es(545,`td`),FT(546,`Slide`),Il()(),Es(547,`tr`)(548,`td`),FT(549,`aria.slideNumber`),Il(),Es(550,`td`),FT(551,`{slideNumber}`),Il()(),Es(552,`tr`)(553,`td`),FT(554,`aria.zoomImage`),Il(),Es(555,`td`),FT(556,`Zoom Image`),Il()(),Es(557,`tr`)(558,`td`),FT(559,`aria.zoomIn`),Il(),Es(560,`td`),FT(561,`Zoom In`),Il()(),Es(562,`tr`)(563,`td`),FT(564,`aria.zoomOut`),Il(),Es(565,`td`),FT(566,`Zoom Out`),Il()(),Es(567,`tr`)(568,`td`),FT(569,`aria.rotateRight`),Il(),Es(570,`td`),FT(571,`Rotate Right`),Il()(),Es(572,`tr`)(573,`td`),FT(574,`aria.rotateLeft`),Il(),Es(575,`td`),FT(576,`Rotate Left`),Il()()()()())},dependencies:[q],encapsulation:2})}return n})();var T=(()=>{class n{static ɵfac=function(r){return new(r||n)};static ɵcmp=zw({type:n,selectors:[[`repository-doc`]],decls:6,vars:0,consts:[[`href`,`https://github.com/primefaces/primelocale`]],template:function(r,p){r&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` Ready to use settings for locales are available at the community supported `),Es(3,`a`,0),FT(4,`PrimeLocale`),Il(),FT(5,` repository. We'd appreciate if you could contribute to this repository with pull requests and share it with the rest of the community. `),Il()())},dependencies:[q],encapsulation:2})}return n})();var D=(()=>{class n{code={typescript:`
import { Component, OnInit } from '@angular/core';
import { ArkNG } from 'ark-ng/config';
import { TranslateService } from '@ngx-translate/core';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {

    constructor(private config: ArkNG, private translateService: TranslateService) {}

    ngOnInit() {
        this.translateService.setDefaultLang('en');
    }

    translate(lang: string) {
        this.translateService.use(lang);
        this.translateService.get('arkng').subscribe(res => this.config.setTranslation(res));
    }
}`};static ɵfac=function(r){return new(r||n)};static ɵcmp=zw({type:n,selectors:[[`ngx-translate-doc`]],decls:4,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(r,p){r&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`The translations can be changed dynamically at runtime, here is an example with ngx-translate.`),Il()(),wm(3,`app-code`,0)),r&2&&(hC(3),Cm(`code`,p.code)(`hideToggleCode`,!0))},dependencies:[q,va],encapsulation:2})}return n})();var C=(()=>{class n{code={typescript:`provideArkNG({
    theme: 'default',
    translation: {
        accept: 'Aceptar',
        reject: 'Rechazar',
        //translations
    }
})`};static ɵfac=function(r){return new(r||n)};static ɵcmp=zw({type:n,selectors:[[`translation-doc`]],decls:4,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(r,p){r&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`A translation is specified using the translation property during initialization.`),Il(),wm(3,`app-code`,0),Il()),r&2&&(hC(3),Cm(`code`,p.code)(`hideToggleCode`,!0))},dependencies:[q,va],encapsulation:2})}return n})();var M=(()=>{class n{code={typescript:`import '../theme';
import { ApplicationConfig } from '@angular/core';
import { provideArkNG } from 'ark-ng/config';

export const appConfig: ApplicationConfig = {
    providers: [
        provideArkNG({ /* options */ })
    ]
};`};static ɵfac=function(r){return new(r||n)};static ɵcmp=zw({type:n,selectors:[[`provider-doc`]],decls:7,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(r,p){r&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`The initial configuration is defined by the `),Es(3,`i`),FT(4,`provideArkNG`),Il(),FT(5,` provider during application startup.`),Il()(),wm(6,`app-code`,0)),r&2&&(hC(6),Cm(`code`,p.code)(`hideToggleCode`,!0))},dependencies:[q,va],encapsulation:2})}return n})();var A=(()=>{class n{code={typescript:`provideArkNG({
    theme: 'default',
    ripple: true
})`};static ɵfac=function(r){return new(r||n)};static ɵcmp=zw({type:n,selectors:[[`ripple-doc`]],decls:4,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(r,p){r&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`Ripple is an optional animation for the supported components such as buttons. It is disabled by default.`),Il()(),wm(3,`app-code`,0)),r&2&&(hC(3),Cm(`code`,p.code)(`hideToggleCode`,!0))},dependencies:[q,va],encapsulation:2})}return n})();var b=(()=>{class n{static ɵfac=function(r){return new(r||n)};static ɵcmp=zw({type:n,selectors:[[`overlayappendto-doc`]],decls:13,vars:1,consts:[[3,`hideToggleCode`]],template:function(r,p){r&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`Defines the default location of the overlays; `),Es(3,`i`),FT(4,`self`),Il(),FT(5,` refers to the host element and `),Es(6,`i`),FT(7,`body`),Il(),FT(8,` targets the document body. Defaults to `),Es(9,`i`),FT(10,`self`),Il(),FT(11,`.`),Il()(),wm(12,`app-code`,0)),r&2&&(hC(12),Cm(`hideToggleCode`,!0))},dependencies:[va,q],encapsulation:2})}return n})();var N=(()=>{class n{code={typescript:`// src/theme.ts
import { registerArkTheme } from 'ark-ng/theme';

export default registerArkTheme({
    options: {
        prefix: 'ark',
        darkModeSelector: 'system',
        cssLayer: false
    }
});

// src/app/app.config.ts
import '../theme';
import { ApplicationConfig } from '@angular/core';
import { provideArkNG } from 'ark-ng/config';

export const appConfig: ApplicationConfig = {
    providers: [
        provideArkNG({
            ripple: true
        })
    ]
};`};static ɵfac=function(r){return new(r||n)};static ɵcmp=zw({type:n,selectors:[[`theme-doc`]],decls:19,vars:2,consts:[[`routerLink`,`/theming`],[3,`code`,`hideToggleCode`]],template:function(r,p){r&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` ArkNG requires an explicit theme source at compile time: register your project's `),Es(3,`i`),FT(4,`src/theme.ts`),Il(),FT(5,` via `),Es(6,`i`),FT(7,`ark-ng/theme`),Il(),FT(8,`, pass a custom file created with `),Es(9,`i`),FT(10,`defineArkTheme(...)`),Il(),FT(11,`, or opt into the built-in style with `),Es(12,`i`),FT(13,`theme: 'default'`),Il(),FT(14,`. See the `),Es(15,`a`,0),FT(16,`theming`),Il(),FT(17,` documentation for details. `),Il()(),wm(18,`app-code`,1)),r&2&&(hC(18),Cm(`code`,p.code)(`hideToggleCode`,!0))},dependencies:[ys,Ht,q,va],encapsulation:2})}return n})();var w=(()=>{class n{code={typescript:`import { PrimeNGConfig } from 'ark-ng/api';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {

    constructor(private primengConfig: PrimeNGConfig) {}

    ngOnInit() {
        this.primengConfig.zIndex = {
            modal: 1100,    // dialog, sidebar
            overlay: 1000,  // dropdown, overlaypanel
            menu: 1000,     // overlay menus
            tooltip: 1100   // tooltip
        };
    }
}`};static ɵfac=function(r){return new(r||n)};static ɵcmp=zw({type:n,selectors:[[`zindex-doc`]],decls:7,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(r,p){r&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` ZIndexes are managed automatically to make sure layering of overlay components work seamlessly when combining multiple components. Still there may be cases where you'd like to configure the configure default values such as a custom layout where header section is fixed. In a case like this, dropdown needs to be displayed below the application header but a modal dialog should be displayed above. PrimeNG configuration offers the `),Es(3,`i`),FT(4,`zIndex`),Il(),FT(5,` property to customize the default values for components categories. Default values are described below and can be customized when setting up PrimeNG. `),Il()(),wm(6,`app-code`,0)),r&2&&(hC(6),Cm(`code`,p.code)(`hideToggleCode`,!0))},dependencies:[q,va],encapsulation:2})}return n})();var ke=[{path:``,component:(()=>{class n{docs=[{id:`provider`,label:`Provider`,component:M},{id:`dynamic`,label:`Dynamic`,component:g},{id:`theme`,label:`Theme`,component:N},{id:`ripple`,label:`Ripple`,component:A},{id:`inputvariant`,label:`InputVariant`,component:v},{id:`overlayappendto`,label:`OverlayAppendTo`,component:b},{id:`zIndex`,label:`ZIndex`,component:w},{id:`csp`,label:`CSP`,children:[{id:`csp-nonce`,label:`Nonce`,component:f}]},{id:`filter-mode`,label:`Filter Mode`,component:h},{id:`locale`,label:`Locale`,children:[{id:`translation`,label:`Translation`,component:C},{id:`Runtime`,label:`Runtime`,component:D},{id:`repository`,label:`Repository`,component:T},{id:`api`,label:`API`,component:y}]}];static ɵfac=function(r){return new(r||n)};static ɵcmp=zw({type:n,selectors:[[`configuration`]],decls:1,vars:1,consts:[[`docTitle`,`Configuration - PrimeNG`,`header`,`Configuration`,`description`,`Application wide configuration for PrimeNG.`,`docType`,`page`,3,`docs`]],template:function(r,p){r&1&&wm(0,`app-doc`,0),r&2&&Cm(`docs`,p.docs)},dependencies:[ta],encapsulation:2})}return n})()}];export{ke as default};