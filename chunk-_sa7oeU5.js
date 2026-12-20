import{s as ta}from"./chunk-DmzuOfK-.js";import{t as va}from"./chunk-DI4RYcpO.js";import{Ba as bm,Fo as wm,Jo as zw,Qa as hC,Si as FT,_ as Ht,bi as Es,fi as Cl,x as ys}from"./main-YKVHQFDT.js";import{i as q}from"./chunk-CMVKuj3C.js";var f=(()=>{class n{code={typescript:`provideArkNG({
    theme: 'default',
    csp: {
        nonce: '...'
    }
})`};static ɵfac=function(r){return new(r||n)};static ɵcmp=zw({type:n,selectors:[[`csp-doc`]],decls:7,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(r,p){r&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`The `),Es(3,`i`),FT(4,`nonce`),Cl(),FT(5,` value to use on dynamically generated style elements in core.`),Cl()(),bm(6,`app-code`,0)),r&2&&(hC(6),wm(`code`,p.code)(`hideToggleCode`,!0))},dependencies:[q,va],encapsulation:2})}return n})();var g=(()=>{class n{code={typescript:`import { Component, OnInit } from '@angular/core';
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
}`};static ɵfac=function(r){return new(r||n)};static ɵcmp=zw({type:n,selectors:[[`dynamic-doc`]],decls:7,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(r,p){r&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`Inject the `),Es(3,`i`),FT(4,`ArkNG`),Cl(),FT(5,` service to your application to update the initial configuration at runtime.`),Cl()(),bm(6,`app-code`,0)),r&2&&(hC(6),wm(`code`,p.code)(`hideToggleCode`,!0))},dependencies:[q,va],encapsulation:2})}return n})();var h=(()=>{class n{code={typescript:`import { PrimeNGConfig } from 'ark-ng/api';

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
}`};static ɵfac=function(r){return new(r||n)};static ɵcmp=zw({type:n,selectors:[[`filtermode-doc`]],decls:4,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(r,p){r&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`Default filter modes to display on DataTable filter menus.`),Cl()(),bm(3,`app-code`,0)),r&2&&(hC(3),wm(`code`,p.code)(`hideToggleCode`,!0))},dependencies:[q,va],encapsulation:2})}return n})();var v=(()=>{class n{static ɵfac=function(r){return new(r||n)};static ɵcmp=zw({type:n,selectors:[[`inputvariant-doc`]],decls:10,vars:1,consts:[[3,`hideToggleCode`]],template:function(r,p){r&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` Input fields come in two styles, default is `),Es(3,`i`),FT(4,`outlined`),Cl(),FT(5,` with borders around the field whereas `),Es(6,`i`),FT(7,`filled`),Cl(),FT(8,` alternative adds a background color to the field. A theme such as Material may add more additional design changes per each variant. `),Cl()(),bm(9,`app-code`,0)),r&2&&(hC(9),wm(`hideToggleCode`,!0))},dependencies:[va,q],encapsulation:2})}return n})();var y=(()=>{class n{static ɵfac=function(r){return new(r||n)};static ɵcmp=zw({type:n,selectors:[[`api-doc`]],decls:577,vars:0,consts:[[1,`doc-tablewrapper`],[1,`doc-table`]],template:function(r,p){r&1&&(Es(0,`app-docsectiontext`)(1,`h3`),FT(2,`Locale Options`),Cl()(),Es(3,`div`,0)(4,`table`,1)(5,`thead`)(6,`tr`)(7,`th`),FT(8,`Key`),Cl(),Es(9,`th`),FT(10,`Value`),Cl()()(),Es(11,`tbody`)(12,`tr`)(13,`td`),FT(14,`startsWith`),Cl(),Es(15,`td`),FT(16,`Starts with`),Cl()(),Es(17,`tr`)(18,`td`),FT(19,`contains`),Cl(),Es(20,`td`),FT(21,`Contains`),Cl()(),Es(22,`tr`)(23,`td`),FT(24,`notContains`),Cl(),Es(25,`td`),FT(26,`Not contains`),Cl()(),Es(27,`tr`)(28,`td`),FT(29,`endsWith`),Cl(),Es(30,`td`),FT(31,`Ends with`),Cl()(),Es(32,`tr`)(33,`td`),FT(34,`equals`),Cl(),Es(35,`td`),FT(36,`Equals`),Cl()(),Es(37,`tr`)(38,`td`),FT(39,`notEquals`),Cl(),Es(40,`td`),FT(41,`Not equals`),Cl()(),Es(42,`tr`)(43,`td`),FT(44,`noFilter`),Cl(),Es(45,`td`),FT(46,`No Filter`),Cl()(),Es(47,`tr`)(48,`td`),FT(49,`lt`),Cl(),Es(50,`td`),FT(51,`Less than`),Cl()(),Es(52,`tr`)(53,`td`),FT(54,`lte`),Cl(),Es(55,`td`),FT(56,`Less than or equal to`),Cl()(),Es(57,`tr`)(58,`td`),FT(59,`gt`),Cl(),Es(60,`td`),FT(61,`Greater than`),Cl()(),Es(62,`tr`)(63,`td`),FT(64,`gte`),Cl(),Es(65,`td`),FT(66,`Greater than or equal to`),Cl()(),Es(67,`tr`)(68,`td`),FT(69,`dateIs`),Cl(),Es(70,`td`),FT(71,`Date is`),Cl()(),Es(72,`tr`)(73,`td`),FT(74,`dateIsNot`),Cl(),Es(75,`td`),FT(76,`Date is not`),Cl()(),Es(77,`tr`)(78,`td`),FT(79,`dateBefore`),Cl(),Es(80,`td`),FT(81,`Date is before`),Cl()(),Es(82,`tr`)(83,`td`),FT(84,`dateAfter`),Cl(),Es(85,`td`),FT(86,`Date is after`),Cl()(),Es(87,`tr`)(88,`td`),FT(89,`clear`),Cl(),Es(90,`td`),FT(91,`Clear`),Cl()(),Es(92,`tr`)(93,`td`),FT(94,`apply`),Cl(),Es(95,`td`),FT(96,`Apply`),Cl()(),Es(97,`tr`)(98,`td`),FT(99,`matchAll`),Cl(),Es(100,`td`),FT(101,`Match All`),Cl()(),Es(102,`tr`)(103,`td`),FT(104,`matchAny`),Cl(),Es(105,`td`),FT(106,`Match Any`),Cl()(),Es(107,`tr`)(108,`td`),FT(109,`addRule`),Cl(),Es(110,`td`),FT(111,`Add Rule`),Cl()(),Es(112,`tr`)(113,`td`),FT(114,`removeRule`),Cl(),Es(115,`td`),FT(116,`Remove Rule`),Cl()(),Es(117,`tr`)(118,`td`),FT(119,`accept`),Cl(),Es(120,`td`),FT(121,`Yes`),Cl()(),Es(122,`tr`)(123,`td`),FT(124,`reject`),Cl(),Es(125,`td`),FT(126,`No`),Cl()(),Es(127,`tr`)(128,`td`),FT(129,`choose`),Cl(),Es(130,`td`),FT(131,`Choose`),Cl()(),Es(132,`tr`)(133,`td`),FT(134,`upload`),Cl(),Es(135,`td`),FT(136,`Upload`),Cl()(),Es(137,`tr`)(138,`td`),FT(139,`cancel`),Cl(),Es(140,`td`),FT(141,`Cancel`),Cl()(),Es(142,`tr`)(143,`td`),FT(144,`completed`),Cl(),Es(145,`td`),FT(146,`Completed`),Cl()(),Es(147,`tr`)(148,`td`),FT(149,`pending`),Cl(),Es(150,`td`),FT(151,`Pending`),Cl()(),Es(152,`tr`)(153,`td`),FT(154,`fileSizeTypes`),Cl(),Es(155,`td`),FT(156,`['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB']`),Cl()(),Es(157,`tr`)(158,`td`),FT(159,`dayNames`),Cl(),Es(160,`td`),FT(161,`['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']`),Cl()(),Es(162,`tr`)(163,`td`),FT(164,`dayNamesShort`),Cl(),Es(165,`td`),FT(166,`['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']`),Cl()(),Es(167,`tr`)(168,`td`),FT(169,`dayNamesMin`),Cl(),Es(170,`td`),FT(171,`['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']`),Cl()(),Es(172,`tr`)(173,`td`),FT(174,`monthNames`),Cl(),Es(175,`td`),FT(176,`['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']`),Cl()(),Es(177,`tr`)(178,`td`),FT(179,`monthNamesShort`),Cl(),Es(180,`td`),FT(181,`['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']`),Cl()(),Es(182,`tr`)(183,`td`),FT(184,`chooseYear`),Cl(),Es(185,`td`),FT(186,`Choose Year`),Cl()(),Es(187,`tr`)(188,`td`),FT(189,`chooseMonth`),Cl(),Es(190,`td`),FT(191,`Choose Month`),Cl()(),Es(192,`tr`)(193,`td`),FT(194,`chooseDate`),Cl(),Es(195,`td`),FT(196,`Choose Date`),Cl()(),Es(197,`tr`)(198,`td`),FT(199,`prevDecade`),Cl(),Es(200,`td`),FT(201,`Previous Decade`),Cl()(),Es(202,`tr`)(203,`td`),FT(204,`nextDecade`),Cl(),Es(205,`td`),FT(206,`Next Decade`),Cl()(),Es(207,`tr`)(208,`td`),FT(209,`prevYear`),Cl(),Es(210,`td`),FT(211,`Previous Year`),Cl()(),Es(212,`tr`)(213,`td`),FT(214,`nextYear`),Cl(),Es(215,`td`),FT(216,`Next Year`),Cl()(),Es(217,`tr`)(218,`td`),FT(219,`prevMonth`),Cl(),Es(220,`td`),FT(221,`Previous Month`),Cl()(),Es(222,`tr`)(223,`td`),FT(224,`nextMonth`),Cl(),Es(225,`td`),FT(226,`Next Month`),Cl()(),Es(227,`tr`)(228,`td`),FT(229,`prevHour`),Cl(),Es(230,`td`),FT(231,`Previous Hour`),Cl()(),Es(232,`tr`)(233,`td`),FT(234,`nextHour`),Cl(),Es(235,`td`),FT(236,`Next Hour`),Cl()(),Es(237,`tr`)(238,`td`),FT(239,`prevMinute`),Cl(),Es(240,`td`),FT(241,`Previous Minute`),Cl()(),Es(242,`tr`)(243,`td`),FT(244,`nextMinute`),Cl(),Es(245,`td`),FT(246,`Next Minute`),Cl()(),Es(247,`tr`)(248,`td`),FT(249,`prevSecond`),Cl(),Es(250,`td`),FT(251,`Previous Second`),Cl()(),Es(252,`tr`)(253,`td`),FT(254,`nextSecond`),Cl(),Es(255,`td`),FT(256,`Next Second`),Cl()(),Es(257,`tr`)(258,`td`),FT(259,`am`),Cl(),Es(260,`td`),FT(261,`am`),Cl()(),Es(262,`tr`)(263,`td`),FT(264,`pm`),Cl(),Es(265,`td`),FT(266,`pm`),Cl()(),Es(267,`tr`)(268,`td`),FT(269,`today`),Cl(),Es(270,`td`),FT(271,`Today`),Cl()(),Es(272,`tr`)(273,`td`),FT(274,`weekHeader`),Cl(),Es(275,`td`),FT(276,`Wk`),Cl()(),Es(277,`tr`)(278,`td`),FT(279,`firstDayOfWeek`),Cl(),Es(280,`td`),FT(281,`0`),Cl()(),Es(282,`tr`)(283,`td`),FT(284,`dateFormat`),Cl(),Es(285,`td`),FT(286,`mm/dd/yy`),Cl()(),Es(287,`tr`)(288,`td`),FT(289,`weak`),Cl(),Es(290,`td`),FT(291,`Weak`),Cl()(),Es(292,`tr`)(293,`td`),FT(294,`medium`),Cl(),Es(295,`td`),FT(296,`Medium`),Cl()(),Es(297,`tr`)(298,`td`),FT(299,`strong`),Cl(),Es(300,`td`),FT(301,`Strong`),Cl()(),Es(302,`tr`)(303,`td`),FT(304,`passwordPrompt`),Cl(),Es(305,`td`),FT(306,`Enter a password`),Cl()(),Es(307,`tr`)(308,`td`),FT(309,`emptyFilterMessage`),Cl(),Es(310,`td`),FT(311,`No results found'`),Cl()(),Es(312,`tr`)(313,`td`),FT(314,`searchMessage`),Cl(),Es(315,`td`),FT(316,`{0} results are available`),Cl()(),Es(317,`tr`)(318,`td`),FT(319,`selectionMessage`),Cl(),Es(320,`td`),FT(321,`{0} items selected`),Cl()(),Es(322,`tr`)(323,`td`),FT(324,`emptySelectionMessage`),Cl(),Es(325,`td`),FT(326,`No selected item`),Cl()(),Es(327,`tr`)(328,`td`),FT(329,`emptySearchMessage`),Cl(),Es(330,`td`),FT(331,`No results found`),Cl()(),Es(332,`tr`)(333,`td`),FT(334,`emptyMessage`),Cl(),Es(335,`td`),FT(336,`No available options`),Cl()(),Es(337,`tr`)(338,`td`),FT(339,`aria.trueLabel`),Cl(),Es(340,`td`),FT(341,`True`),Cl()(),Es(342,`tr`)(343,`td`),FT(344,`aria.falseLabel`),Cl(),Es(345,`td`),FT(346,`False`),Cl()(),Es(347,`tr`)(348,`td`),FT(349,`aria.nullLabel`),Cl(),Es(350,`td`),FT(351,`Not Selected`),Cl()(),Es(352,`tr`)(353,`td`),FT(354,`aria.star`),Cl(),Es(355,`td`),FT(356,`1 star`),Cl()(),Es(357,`tr`)(358,`td`),FT(359,`aria.stars`),Cl(),Es(360,`td`),FT(361,`{star} stars`),Cl()(),Es(362,`tr`)(363,`td`),FT(364,`aria.selectAll`),Cl(),Es(365,`td`),FT(366,`All items selected`),Cl()(),Es(367,`tr`)(368,`td`),FT(369,`aria.unselectAll`),Cl(),Es(370,`td`),FT(371,`All items unselected`),Cl()(),Es(372,`tr`)(373,`td`),FT(374,`aria.close`),Cl(),Es(375,`td`),FT(376,`Close`),Cl()(),Es(377,`tr`)(378,`td`),FT(379,`aria.previous`),Cl(),Es(380,`td`),FT(381,`Previous`),Cl()(),Es(382,`tr`)(383,`td`),FT(384,`aria.next`),Cl(),Es(385,`td`),FT(386,`Next`),Cl()(),Es(387,`tr`)(388,`td`),FT(389,`aria.navigation`),Cl(),Es(390,`td`),FT(391,`Navigation`),Cl()(),Es(392,`tr`)(393,`td`),FT(394,`aria.scrollTop`),Cl(),Es(395,`td`),FT(396,`Scroll Top`),Cl()(),Es(397,`tr`)(398,`td`),FT(399,`aria.moveTop`),Cl(),Es(400,`td`),FT(401,`Move Top`),Cl()(),Es(402,`tr`)(403,`td`),FT(404,`aria.moveUp`),Cl(),Es(405,`td`),FT(406,`Move Up`),Cl()(),Es(407,`tr`)(408,`td`),FT(409,`aria.moveDown`),Cl(),Es(410,`td`),FT(411,`Move Down`),Cl()(),Es(412,`tr`)(413,`td`),FT(414,`aria.moveBottom`),Cl(),Es(415,`td`),FT(416,`Move Bottom`),Cl()(),Es(417,`tr`)(418,`td`),FT(419,`aria.moveToTarget`),Cl(),Es(420,`td`),FT(421,`Move to Target`),Cl()(),Es(422,`tr`)(423,`td`),FT(424,`aria.moveToSource`),Cl(),Es(425,`td`),FT(426,`Move to Source`),Cl()(),Es(427,`tr`)(428,`td`),FT(429,`aria.moveAllToTarget`),Cl(),Es(430,`td`),FT(431,`Move All to Target`),Cl()(),Es(432,`tr`)(433,`td`),FT(434,`aria.moveAllToSource`),Cl(),Es(435,`td`),FT(436,`Move All to Source`),Cl()(),Es(437,`tr`)(438,`td`),FT(439,`aria.pageLabel`),Cl(),Es(440,`td`),FT(441,`{page}`),Cl()(),Es(442,`tr`)(443,`td`),FT(444,`aria.firstPageLabel`),Cl(),Es(445,`td`),FT(446,`First Page`),Cl()(),Es(447,`tr`)(448,`td`),FT(449,`aria.lastPageLabel`),Cl(),Es(450,`td`),FT(451,`Last Page`),Cl()(),Es(452,`tr`)(453,`td`),FT(454,`aria.nextPageLabel`),Cl(),Es(455,`td`),FT(456,`Next Page`),Cl()(),Es(457,`tr`)(458,`td`),FT(459,`aria.prevPageLabel`),Cl(),Es(460,`td`),FT(461,`Previous Page`),Cl()(),Es(462,`tr`)(463,`td`),FT(464,`aria.rowsPerPageLabel`),Cl(),Es(465,`td`),FT(466,`Rows per page`),Cl()(),Es(467,`tr`)(468,`td`),FT(469,`aria.jumpToPageDropdownLabel`),Cl(),Es(470,`td`),FT(471,`Jump to Page Dropdown`),Cl()(),Es(472,`tr`)(473,`td`),FT(474,`aria.jumpToPageInputLabel`),Cl(),Es(475,`td`),FT(476,`Jump to Page Input`),Cl()(),Es(477,`tr`)(478,`td`),FT(479,`aria.selectRow`),Cl(),Es(480,`td`),FT(481,`Row Selected`),Cl()(),Es(482,`tr`)(483,`td`),FT(484,`aria.unselectRow`),Cl(),Es(485,`td`),FT(486,`Row Unselected`),Cl()(),Es(487,`tr`)(488,`td`),FT(489,`aria.expandRow`),Cl(),Es(490,`td`),FT(491,`Row Expanded`),Cl()(),Es(492,`tr`)(493,`td`),FT(494,`aria.collapseRow`),Cl(),Es(495,`td`),FT(496,`Row Collapsed`),Cl()(),Es(497,`tr`)(498,`td`),FT(499,`aria.showFilterMenu`),Cl(),Es(500,`td`),FT(501,`Show Filter Menu`),Cl()(),Es(502,`tr`)(503,`td`),FT(504,`aria.hideFilterMenu`),Cl(),Es(505,`td`),FT(506,`Hide Filter Menu`),Cl()(),Es(507,`tr`)(508,`td`),FT(509,`aria.filterOperator`),Cl(),Es(510,`td`),FT(511,`Filter Operator`),Cl()(),Es(512,`tr`)(513,`td`),FT(514,`aria.filterConstraint`),Cl(),Es(515,`td`),FT(516,`Filter Constraint`),Cl()(),Es(517,`tr`)(518,`td`),FT(519,`aria.editRow`),Cl(),Es(520,`td`),FT(521,`Row Edit`),Cl()(),Es(522,`tr`)(523,`td`),FT(524,`aria.saveEdit`),Cl(),Es(525,`td`),FT(526,`Save Edit`),Cl()(),Es(527,`tr`)(528,`td`),FT(529,`aria.cancelEdit`),Cl(),Es(530,`td`),FT(531,`Cancel Edit`),Cl()(),Es(532,`tr`)(533,`td`),FT(534,`aria.listView`),Cl(),Es(535,`td`),FT(536,`List View`),Cl()(),Es(537,`tr`)(538,`td`),FT(539,`aria.gridView`),Cl(),Es(540,`td`),FT(541,`Grid View`),Cl()(),Es(542,`tr`)(543,`td`),FT(544,`aria.slide`),Cl(),Es(545,`td`),FT(546,`Slide`),Cl()(),Es(547,`tr`)(548,`td`),FT(549,`aria.slideNumber`),Cl(),Es(550,`td`),FT(551,`{slideNumber}`),Cl()(),Es(552,`tr`)(553,`td`),FT(554,`aria.zoomImage`),Cl(),Es(555,`td`),FT(556,`Zoom Image`),Cl()(),Es(557,`tr`)(558,`td`),FT(559,`aria.zoomIn`),Cl(),Es(560,`td`),FT(561,`Zoom In`),Cl()(),Es(562,`tr`)(563,`td`),FT(564,`aria.zoomOut`),Cl(),Es(565,`td`),FT(566,`Zoom Out`),Cl()(),Es(567,`tr`)(568,`td`),FT(569,`aria.rotateRight`),Cl(),Es(570,`td`),FT(571,`Rotate Right`),Cl()(),Es(572,`tr`)(573,`td`),FT(574,`aria.rotateLeft`),Cl(),Es(575,`td`),FT(576,`Rotate Left`),Cl()()()()())},dependencies:[q],encapsulation:2})}return n})();var T=(()=>{class n{static ɵfac=function(r){return new(r||n)};static ɵcmp=zw({type:n,selectors:[[`repository-doc`]],decls:6,vars:0,consts:[[`href`,`https://github.com/primefaces/primelocale`]],template:function(r,p){r&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` Ready to use settings for locales are available at the community supported `),Es(3,`a`,0),FT(4,`PrimeLocale`),Cl(),FT(5,` repository. We'd appreciate if you could contribute to this repository with pull requests and share it with the rest of the community. `),Cl()())},dependencies:[q],encapsulation:2})}return n})();var D=(()=>{class n{code={typescript:`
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
}`};static ɵfac=function(r){return new(r||n)};static ɵcmp=zw({type:n,selectors:[[`ngx-translate-doc`]],decls:4,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(r,p){r&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`The translations can be changed dynamically at runtime, here is an example with ngx-translate.`),Cl()(),bm(3,`app-code`,0)),r&2&&(hC(3),wm(`code`,p.code)(`hideToggleCode`,!0))},dependencies:[q,va],encapsulation:2})}return n})();var C=(()=>{class n{code={typescript:`provideArkNG({
    theme: 'default',
    translation: {
        accept: 'Aceptar',
        reject: 'Rechazar',
        //translations
    }
})`};static ɵfac=function(r){return new(r||n)};static ɵcmp=zw({type:n,selectors:[[`translation-doc`]],decls:4,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(r,p){r&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`A translation is specified using the translation property during initialization.`),Cl(),bm(3,`app-code`,0),Cl()),r&2&&(hC(3),wm(`code`,p.code)(`hideToggleCode`,!0))},dependencies:[q,va],encapsulation:2})}return n})();var M=(()=>{class n{code={typescript:`import '../theme';
import { ApplicationConfig } from '@angular/core';
import { provideArkNG } from 'ark-ng/config';

export const appConfig: ApplicationConfig = {
    providers: [
        provideArkNG({ /* options */ })
    ]
};`};static ɵfac=function(r){return new(r||n)};static ɵcmp=zw({type:n,selectors:[[`provider-doc`]],decls:7,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(r,p){r&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`The initial configuration is defined by the `),Es(3,`i`),FT(4,`provideArkNG`),Cl(),FT(5,` provider during application startup.`),Cl()(),bm(6,`app-code`,0)),r&2&&(hC(6),wm(`code`,p.code)(`hideToggleCode`,!0))},dependencies:[q,va],encapsulation:2})}return n})();var A=(()=>{class n{code={typescript:`provideArkNG({
    theme: 'default',
    ripple: true
})`};static ɵfac=function(r){return new(r||n)};static ɵcmp=zw({type:n,selectors:[[`ripple-doc`]],decls:4,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(r,p){r&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`Ripple is an optional animation for the supported components such as buttons. It is disabled by default.`),Cl()(),bm(3,`app-code`,0)),r&2&&(hC(3),wm(`code`,p.code)(`hideToggleCode`,!0))},dependencies:[q,va],encapsulation:2})}return n})();var b=(()=>{class n{static ɵfac=function(r){return new(r||n)};static ɵcmp=zw({type:n,selectors:[[`overlayappendto-doc`]],decls:13,vars:1,consts:[[3,`hideToggleCode`]],template:function(r,p){r&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`Defines the default location of the overlays; `),Es(3,`i`),FT(4,`self`),Cl(),FT(5,` refers to the host element and `),Es(6,`i`),FT(7,`body`),Cl(),FT(8,` targets the document body. Defaults to `),Es(9,`i`),FT(10,`self`),Cl(),FT(11,`.`),Cl()(),bm(12,`app-code`,0)),r&2&&(hC(12),wm(`hideToggleCode`,!0))},dependencies:[va,q],encapsulation:2})}return n})();var N=(()=>{class n{code={typescript:`// src/theme.ts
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
};`};static ɵfac=function(r){return new(r||n)};static ɵcmp=zw({type:n,selectors:[[`theme-doc`]],decls:19,vars:2,consts:[[`routerLink`,`/theming`],[3,`code`,`hideToggleCode`]],template:function(r,p){r&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` ArkNG requires an explicit theme source at compile time: register your project's `),Es(3,`i`),FT(4,`src/theme.ts`),Cl(),FT(5,` via `),Es(6,`i`),FT(7,`ark-ng/theme`),Cl(),FT(8,`, pass a custom file created with `),Es(9,`i`),FT(10,`defineArkTheme(...)`),Cl(),FT(11,`, or opt into the built-in style with `),Es(12,`i`),FT(13,`theme: 'default'`),Cl(),FT(14,`. See the `),Es(15,`a`,0),FT(16,`theming`),Cl(),FT(17,` documentation for details. `),Cl()(),bm(18,`app-code`,1)),r&2&&(hC(18),wm(`code`,p.code)(`hideToggleCode`,!0))},dependencies:[ys,Ht,q,va],encapsulation:2})}return n})();var w=(()=>{class n{code={typescript:`import { PrimeNGConfig } from 'ark-ng/api';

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
}`};static ɵfac=function(r){return new(r||n)};static ɵcmp=zw({type:n,selectors:[[`zindex-doc`]],decls:7,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(r,p){r&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` ZIndexes are managed automatically to make sure layering of overlay components work seamlessly when combining multiple components. Still there may be cases where you'd like to configure the configure default values such as a custom layout where header section is fixed. In a case like this, dropdown needs to be displayed below the application header but a modal dialog should be displayed above. PrimeNG configuration offers the `),Es(3,`i`),FT(4,`zIndex`),Cl(),FT(5,` property to customize the default values for components categories. Default values are described below and can be customized when setting up PrimeNG. `),Cl()(),bm(6,`app-code`,0)),r&2&&(hC(6),wm(`code`,p.code)(`hideToggleCode`,!0))},dependencies:[q,va],encapsulation:2})}return n})();var ke=[{path:``,component:(()=>{class n{docs=[{id:`provider`,label:`Provider`,component:M},{id:`dynamic`,label:`Dynamic`,component:g},{id:`theme`,label:`Theme`,component:N},{id:`ripple`,label:`Ripple`,component:A},{id:`inputvariant`,label:`InputVariant`,component:v},{id:`overlayappendto`,label:`OverlayAppendTo`,component:b},{id:`zIndex`,label:`ZIndex`,component:w},{id:`csp`,label:`CSP`,children:[{id:`csp-nonce`,label:`Nonce`,component:f}]},{id:`filter-mode`,label:`Filter Mode`,component:h},{id:`locale`,label:`Locale`,children:[{id:`translation`,label:`Translation`,component:C},{id:`Runtime`,label:`Runtime`,component:D},{id:`repository`,label:`Repository`,component:T},{id:`api`,label:`API`,component:y}]}];static ɵfac=function(r){return new(r||n)};static ɵcmp=zw({type:n,selectors:[[`configuration`]],decls:1,vars:1,consts:[[`docTitle`,`Configuration - PrimeNG`,`header`,`Configuration`,`description`,`Application wide configuration for PrimeNG.`,`docType`,`page`,3,`docs`]],template:function(r,p){r&1&&bm(0,`app-doc`,0),r&2&&wm(`docs`,p.docs)},dependencies:[ta],encapsulation:2})}return n})()}];export{ke as default};