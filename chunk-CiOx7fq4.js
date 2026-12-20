import{Aa as Zy,Ai as I,Ca as Xw,Co as tT,Ea as Ym,Fi as JC,Fo as wm,Fr as ce,Gr as Zf,Ha as cT,Ho as ye,Ii as Jm,Ir as te$1,Ji as Om,Jo as zw,Lo as xS,Oo as vf,Pa as aT,Pr as Te,Qa as hC,Ri as KC,Sa as Xm,Si as FT,Uo as yf,Vo as yS,Wo as yl,Xi as P,Ya as fm,Zr as re,Zt as $e,bi as Es,dn as en,fi as Cl,fo as nT,ha as VT,lo as lm,oa as T,oi as B,pi as Cm,qi as Nm,rn as Mn,sa as TT,tn as Fn,wi as GT,xo as sh,yi as Ei}from"./main-YKVHQFDT.js";var te=(()=>{class t{commandSource=new ye;responseSource=new ye;commandHandler=this.commandSource.asObservable();responseHandler=this.responseSource.asObservable();sendCommand(e){e&&this.commandSource.next(e)}sendResponse(e){e&&this.responseSource.next(e)}static ɵfac=function(n){return new(n||t)};static ɵprov=B({token:t,factory:t.ɵfac})}return t})();var ne=`
    .ark-terminal {
        display: block;
        height: dt('terminal.height');
        overflow: auto;
        background: dt('terminal.background');
        color: dt('terminal.color');
        border: 1px solid dt('terminal.border.color');
        padding: dt('terminal.padding');
        border-radius: dt('terminal.border.radius');
    }

    .ark-terminal-prompt {
        display: flex;
        align-items: center;
    }

    .ark-terminal-prompt-value {
        flex: 1 1 auto;
        border: 0 none;
        background: transparent;
        color: inherit;
        padding: 0;
        outline: 0 none;
        font-family: inherit;
        font-feature-settings: inherit;
        font-size: 1rem;
    }

    .ark-terminal-prompt-label {
        margin-inline-end: dt('terminal.prompt.gap');
    }

    .ark-terminal-input::-ms-clear {
        display: none;
    }

    .ark-terminal-command-response {
        margin: dt('terminal.command.response.margin');
    }
`;var oe={root:()=>[`ark-terminal ark-component`],welcomeMessage:`ark-terminal-welcome-message`,commandList:`ark-terminal-command-list`,command:`ark-terminal-command`,commandValue:`ark-terminal-command-value`,commandResponse:`ark-terminal-command-response`,prompt:`ark-terminal-prompt`,promptLabel:`ark-terminal-prompt-label`,promptValue:`ark-terminal-prompt-value`};var M=(()=>{class t extends re{name=`terminal`;style=ne;classes=oe;static ɵfac=(()=>{let e;return function(i){return(e||(e=sh(t)))(i||t)}})();static ɵprov=B({token:t,factory:t.ɵfac})}return t})();var ae=[`in`];function me(t,x){if(t&1&&(Es(0,`div`,2),FT(1),Cl()),t&2){let e=nT();TT(e.cx(`welcomeMessage`)),wm(`arkBind`,e.ptm(`welcomeMessage`)),hC(),Ym(e.welcomeMessage)}}function se(t,x){if(t&1&&(Es(0,`div`,2)(1,`span`,2),FT(2),Cl(),Es(3,`span`,2),FT(4),Cl(),Es(5,`div`,2),FT(6),Cl()()),t&2){let e=x.$implicit,n=nT();TT(n.cx(`command`)),wm(`arkBind`,n.ptm(`command`)),hC(),TT(n.cx(`promptLabel`)),wm(`arkBind`,n.ptm(`promptLabel`)),hC(),Ym(n.prompt),hC(),TT(n.cx(`commandValue`)),wm(`arkBind`,n.ptm(`commandValue`)),hC(),Ym(e.text),hC(),TT(n.cx(`commandResponse`)),wm(`arkBind`,n.ptm(`commandResponse`)),Cm(`aria-live`,`polite`),hC(),Ym(e.response)}}var ie=new T(`TERMINAL_INSTANCE`);var pe=(()=>{class t extends ce{terminalService;componentName=`Terminal`;$pcTerminal=I(ie,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=I(Te,{self:!0});welcomeMessage;prompt;styleClass;commands=[];command;container;commandProcessed;subscription;_componentStyle=I(M);inputRef;onHostClick(){this.focus(this.inputRef?.nativeElement)}constructor(e){super(),this.terminalService=e,this.subscription=e.responseHandler.subscribe(n=>{this.commands[this.commands.length-1].response=n,this.commandProcessed=!0})}onAfterViewInit(){this.container=this.el.nativeElement}onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`])),this.commandProcessed&&(this.container.scrollTop=this.container.scrollHeight,this.commandProcessed=!1)}set response(e){e&&(this.commands[this.commands.length-1].response=e,this.commandProcessed=!0)}handleCommand(e){e.keyCode==13&&(this.commands.push({text:this.command}),this.terminalService.sendCommand(this.command),this.command=``)}focus(e){e.focus()}onDestroy(){this.subscription&&this.subscription.unsubscribe()}static ɵfac=function(n){return new(n||t)(P(te))};static ɵcmp=zw({type:t,selectors:[[`ark-terminal`]],viewQuery:function(n,i){if(n&1&&Om(ae,5),n&2){let l;aT(l=cT())&&(i.inputRef=l.first)}},hostVars:2,hostBindings:function(n,i){n&1&&Nm(`click`,function(){return i.onHostClick()}),n&2&&TT(i.cn(i.cx(`root`),i.styleClass))},inputs:{welcomeMessage:`welcomeMessage`,prompt:`prompt`,styleClass:`styleClass`,response:`response`},features:[GT([M,{provide:ie,useExisting:t},{provide:te$1,useExisting:t}]),Xw([Te]),lm],decls:8,vars:16,consts:[[`in`,``],[3,`class`,`arkBind`,4,`ngIf`],[3,`arkBind`],[3,`class`,`arkBind`,4,`ngFor`,`ngForOf`],[`type`,`text`,`autocomplete`,`off`,`autofocus`,``,3,`ngModelChange`,`keydown`,`ngModel`,`arkBind`]],template:function(n,i){if(n&1){let l=tT();fm(0,me,2,4,`div`,1),Es(1,`div`,2),fm(2,se,7,16,`div`,3),Cl(),Es(3,`div`,2)(4,`span`,2),FT(5),Cl(),Es(6,`input`,4,0),KC(),Jm(`ngModelChange`,function(d){return yf(l),VT(i.command,d)||(i.command=d),vf(d)}),Nm(`keydown`,function(d){return i.handleCommand(d)}),Cl()()}n&2&&(wm(`ngIf`,i.welcomeMessage),hC(),TT(i.cx(`commandList`)),wm(`arkBind`,i.ptm(`commandList`)),hC(),wm(`ngForOf`,i.commands),hC(),TT(i.cx(`prompt`)),wm(`arkBind`,i.ptm(`prompt`)),hC(),TT(i.cx(`promptLabel`)),wm(`arkBind`,i.ptm(`promptLabel`)),hC(),Ym(i.prompt),hC(),TT(i.cx(`promptValue`)),Xm(`ngModel`,i.command),wm(`arkBind`,i.ptm(`promptValue`)),JC())},dependencies:[xS,Zy,yS,Fn,$e,Mn,en,Zf,Te],encapsulation:2})}return t})();var Fe=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵmod=yl({type:t});static ɵinj=Ei({imports:[pe,Zf,Zf]})}return t})();export{pe as n,te as r,Fe as t};