"use client";

import { useLayoutEffect, useRef, type CSSProperties, type MouseEventHandler } from "react";
import { create as createQR } from "qrcode"; // SITE CHANGE: sync QR encoder (browser-safe) for the WhatsApp QR tile
import { WHATSAPP_LINK } from "@/config/site"; // SITE CHANGE: WhatsApp link encoded into the ring QR tile

// Fonts now loaded self-hosted via src/index.css (@font-face: Inter + Plus Jakarta Sans,
// latin subset, font-display: swap, preloaded). SIL Open Font License 1.1.
const FONTS = "";

// Images inlined as data URIs so the component makes no outside request.
const IMG = {
  h: "data:image/webp;base64,UklGRgQJAABXRUJQVlA4IPgIAADQXwCdASpoAeABPm02lkkkIrGmIPKJqjANiWlu2TTQGx66oBxcJl61Nh7ElQF7q658t1qgn/49Onwb/p88ftyaOyAv9MBMR8XWwwZa0La3WHeaIRYPDCwy2F7YdsMGN8FjiIqop0m1cCO2lJ8CNoJ2Z25PFsMoiViMrwIyma24o06L+RoyPrbMNuCKLzhfmDHvaJgTfwlfD5gIJzwUl86lAAvKbei+nsy4ifXqXb/sI7mxghAF9XzUPprDARlijPrEKMfSEEAJytHA8rD2bh0qKfAVFxnr2rb4BgSw4aaLIBXDVUChD+HryXfIukUknJqHZf8icQ/ymTvSzJ6hqKICBlMblgUypUPyLV+z2T7OLcUw3A6mHR1N2WkB8BF/+TMQdTdYp6gD7WMSAnHKjpePrIREsSy2WWjxhAunNDfZ6miphkBv6M12BwI44AKplduWDr+776zMP89Cs/v+KFQRkIPyOOULdQ46TNO8zOMzEMgwxX8nDhBaV4KAixdBEqXs1+hAPHW4geXMKJqb+rRqjyipBCy/ERaDHyLwD55yxiE+A3M8NNe9pg8WiruN/FQoeEPYgY81zlFbc4UTlw/iA7h8aCbScxP55J2KMd9wPc/XpnMeY5AKHkOvT1TLBzJJlf4FyqdjrNfNgtHhYjdVBgNbpN/6Vu4E4j+/M4dB37MVuVvM0sgw8FcKHvlQfAochEaJsMHG3CXr9x+nX6uTWmQiKIoudKVqFy5/J+ADnNaYlDf6QZVPXPmRDtLn8Utki2Zz5edOKwUeSCLHQFz2hw51vMEbBucCspGqeafWXTaOWFIIBPUFocmKvvpE36GXbwBPKHJxGWcjRWE6IuKzLj/8JRP4bewxFOxh2Tnpk/hK2qiraQ3rd2NrLOdVISwxElLWwbLwZ1lEdXw49SSZ3Lx+rTZKeLsxJERCOFOEwGjgHfLEknmmfKPgqgAmRsIeI9+dlvKeumji1+eZFcHwmYJPDQ1UgKXhE3UsUM8Of8Jd9muvSYeCY8D6/AqAJZKItwLqEHSAAP7R/0RLLJoWbCfh5fBoDe8tX6xlrdYRjt84Uj3e+hzpLKoz/NX/LWEYvrHfbrmzdOk/nWgl5AY0tDwYhK5oP/K3UAUoe7JaUFoQHa9bp+ta+qrUZae7917U3pCAkE+5DvrET8Nernid0oT63xpm7YFHy6wAskPJr1sRq+UfZThrw5APMHZXy/9ANYWCbIvN/xszn7RjjR4lQcryUmn+3o0sur4S/rMJYzFkOByESD9zH7ruqt8s5PvZpni0TQDByfpiL/YxfAnBlhdc3tbKR2/Cda4fCX6NWbSxpNUjlO2zz39bfme7XnvWc/7G7rgdBoaSKMQOMsDnoypSJCJtmlXPVQbOobzG/n8D6cafKYBtGxMmKVE7v4udL0IJf2okyLZS9hU8jwFZ0h2hgKfN/cyYy2aKmZ1dx7vCC+g7sdhcOJzbGPy1FuOKQrN4sgfhbjZKRpkWqamvovVryBBHNd6gLWKEYUPAXWo2K5Zm7O4hYHFh4A4AABJAvD5+1NVksHpx8vwCKe1qR7BFWNDijAAw3aGCYykl75wHn33NDAcRdwnM8P2esSk5J5SM3ZMa7Y1VZjqgsibbGsW9XdM1rsjuH6T6jEgvyb/uWPwnY/NS0bMKThH/EJCRzOufqQdREQoeNswAHPxddMBlV+hvnG335SZ18TffjmJ2MbFj4tQTdHYrZZcQ8CBmZfDo3ugYZnxphhmGlIFOwE0wIIVIIUe3tXkb6rh8jm+rSuPi/7DVJAYZvr2hczYWRalDfHiwX8qjd76msOnhkFFVk+RAsmyJCl0cEOOIyh2ZpipBZGW9vU5Ex7TwDEqV+RghhNEVbOUsHAnhMjOae4UjsIBiwOFQ2EgtF4bO6KmjWPRav8T1jpbJpQ5PdW2n5dwJmS9/5dy3dz4GTKmeWltAaj0odUcUGeo198CS8ShAeoB/MT4UB5nGRq0wUxHInVZdujLTX3y0wytdUcynWjDXYXwJly3Qifvc1RYjaeSV3i9NxHhQRspiYymJlNgiocdSmuJIZD1fnmrtSKjJTVKaYU//tp9Yer1jZkK8A6fP8ocDy3usBXY3HYzcCLTat1VCAmcSJqzS7VKeMQ3qQiZo4sSKBklIzQyPzY5BVIqgHBN5p5Bth8N+IrFmWyr7cSW7jQDLKHp6zk9rav4AwSSMr4Uhh4dNS6BzfCruTApSXzD+/AtOzMn8LmdGfi+koVnhrYDsFfqhyhWqnSeLzq9wsaFOh95o+DlcYpszhAPSyAaBrI4c8O6gnPNNMkF5YGGrO1rjJiC/cZReORCy6PRrV+SaZKnh3ksTaP4II7ydORWQNXEs7eo9eQUvBINSRY+E4WSQtrsRuH5JiQ7VWRoCN5KInvjs+ICHLOcbacVKi/3TutbwjFCoOmfZc+/5IzXE8yYc23WNKAtsuICpvBRq3+p8ZmNIbPIu0kD60TVaBhuKQwEgYBlpQllibtBEGsWXMkH4etp/Z7Ia1Ghfh2URqydpLODW0QlUZMbA7AKw4qLXw8V5YDvV5WuMSQcNIfOFSm3H40vS/AYH6RZ/q70BB8z9qKJIEe8hleiu7kRqNJI+95+5i9YedTLJYGASEr0dzunEPsGibSR+Dpk8LLJhVxzsk6oSOuvvdJyLMB58a/jk6qkcthAFzfQCGUcAfa3M5aNINnR/LhIp3EPguwFMHOC2rPZxCOG/fskM+4QSSace+umS04PIIB/chAxUaJPO3RjUiGQacdUlGYSL6CEIFy16bf7YE6ADVyxwzr97rA3Hfp38wL2lIv/74KqtsOiPtEXik0ZDCBHGJzBG0Tjg0jrgXCiuLi+yelFasHZyiP7x84+cb88PSF3wht+lKTm0iqkhPJGcYBqpVrdpqdO7IHI7gQ0ZvpjJQkGaoX/fU0V9a659j6EUn5Ewd825j7yhjH4gcMpZUTSaQAYqDSAv+Em23cEbFJPbK0ikUsoMdcI2jZIpX0yyQTY4018SeZL/5ahg47+jA1BP1hY9WP8hI7L8sjVOWc9yqe4minX917sAAAAA",
};

// The design is a fixed 1440x981 stage; it is scaled to the section's width.
const CSS = `
:where(.oh *){box-sizing:border-box;margin:0;padding:0}
.oh{position:relative;width:100%;height:calc(981px * var(--oh-s,1));overflow:hidden;background:#fbfaf7}
.oh .oh-stage{position:absolute;left:0;top:0;width:1440px;height:981px;transform:scale(var(--oh-s,1));transform-origin:0 0;font-family:var(--font-sans);color:#111;-webkit-font-smoothing:antialiased;line-height:normal;letter-spacing:normal;text-align:left;font-weight:400}
.oh a{color:inherit;text-decoration:none}
.oh .abs{position:absolute}

/* nav */
.oh .logo{left:84px;top:30px;font-size:22px;font-weight:600;letter-spacing:-.035em;line-height:28px}
.oh .logo sup{font-size:10px;font-weight:500;vertical-align:top;position:relative;top:-1px;margin-left:1px;line-height:inherit}
.oh .menu{left:0;right:0;top:26px;margin-inline:auto;width:max-content;height:38px;border-radius:19px;background:#fbfaf7;box-shadow:inset 0 0 0 1px #ebe9e4,0 1px 2px rgba(0,0,0,.03);display:flex;align-items:center;padding:0 4px;gap:2px}
.oh .menu a{height:30px;padding:0 18px;width:auto;border-radius:15px;display:grid;place-items:center;font-size:13.4px;font-weight:500;color:#1b1b1b;letter-spacing:-.01em;white-space:nowrap;transition:background .25s}
.oh .menu a:hover{background:#f1efea}
.oh .menu a.on{background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.06),0 4px 10px -4px rgba(0,0,0,.08)}
@media (max-width: 1279px){
  .oh .menu a{padding:0 14px}
}
.oh .app{left:1224px;top:26px;width:133px;height:38px;border-radius:19px;background:#151515;color:#fff;display:flex;align-items:center;justify-content:center;gap:7px;font-size:13.5px;font-weight:500;letter-spacing:-.01em}
.oh .app svg,.oh .btn svg{width:12px;height:12px;transition:transform .3s cubic-bezier(.3,1.4,.5,1)}
.oh .app:hover svg{transform:translate(2px,-2px)}

/* headline */
.oh .h1{left:0;right:0;top:131px;text-align:center;font-family:var(--font-display);color:#121212}
.oh .h1 .l1{display:block;font-weight:600;font-size:90px;line-height:88px;letter-spacing:-.04em;word-spacing:.09em;transform:translateX(-4.5px) scaleX(.96)}
.oh .h1 .l2{display:block;font-style:italic;font-weight:500;font-size:86px;line-height:88px;letter-spacing:-.035em;word-spacing:.09em;transform:translateX(2.5px) scaleX(1)}
.oh .sub{left:0;right:0;top:325px;text-align:center;font-size:16.5px;line-height:21.5px;color:#8b8a87;letter-spacing:-.01em}
.oh .btn{top:392px;height:48px;border-radius:24px;display:flex;align-items:center;justify-content:center;gap:10px;font-size:15.5px;font-weight:500;letter-spacing:-.015em;cursor:pointer}
.oh .go{left:541px;width:180px;background:#141414;color:#fff;box-shadow:0 10px 24px -12px rgba(0,0,0,.5)}
.oh .go:hover svg{transform:translateX(3px)}
.oh .watch{left:736px;width:160px;background:#fdfcfa;box-shadow:inset 0 0 0 1px #ecebe7,0 6px 18px -12px rgba(0,0,0,.18)}
.oh .watch i{width:21px;height:21px;border-radius:50%;background:#141414;display:grid;place-items:center}
.oh .watch i svg{width:8px;height:8px;margin-left:1.5px}

/* centre: the head in its orbit of cards */
.oh .scene{left:0;top:0;width:1440px;height:981px;perspective:1980px;perspective-origin:907px 747px;pointer-events:none}
.oh .world{position:absolute;inset:0;transform-style:preserve-3d}
.oh .man{position:absolute;left:359px;top:462px;width:720px;height:537px;max-width:none;transform:translateZ(0)}
.oh .ringwrap{position:absolute;left:729px;top:689px;width:0;height:0;transform-style:preserve-3d}
.oh .orb{position:absolute;left:0;top:0;transform-style:preserve-3d;transform:rotateX(15.7deg) rotateZ(-2.8deg)}
.oh .spin,.oh .pnl{position:absolute;left:0;top:0;transform-style:preserve-3d}
.oh .path{position:absolute;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(30,30,30,.15);clip-path:inset(0 0 50% 0)}
.oh .st{position:absolute;overflow:hidden;transition:opacity .5s}
.oh .pn{position:absolute;left:0;top:0;border-radius:14px;overflow:hidden}
.oh .pn.glass{background:linear-gradient(100deg,#efefed,#f8f8f7 42%,#e3e3e1);box-shadow:inset 0 0 0 1px #fff,inset 0 -14px 24px rgba(0,0,0,.04)}
.oh .pn.tile{background:#ccc center/cover no-repeat;box-shadow:inset 0 0 0 2px rgba(255,255,255,.6)}
.oh .pn.drk{background:linear-gradient(90deg,#2c2c2c,#8d8d8d 65%,#d9d9d7)}
.oh .pn .ct{position:absolute;inset:0;transition:opacity .35s}
.oh .bk .pn .ct{opacity:0}
.oh .bk .pn,.oh .bk .pn.tile,.oh .bk .pn.drk{background:#ebebe9!important;box-shadow:none}
.oh .pn i{position:absolute;left:20px;top:50%;width:27px;height:27px;margin-top:-13.5px;border-radius:8px;display:grid;place-items:center;box-shadow:inset 0 1px 0 rgba(255,255,255,.55)}
.oh .pn i svg{width:13px;height:13px}
.oh .pn b{position:absolute;left:58px;font-size:16px;font-weight:500;letter-spacing:-.025em;color:#191919;line-height:20px}
.oh .pn small{position:absolute;left:58px;font-size:10.4px;color:#7d7c79;letter-spacing:-.005em;white-space:nowrap}
.oh .pn img,.oh .pn svg{position:relative;max-width:100%;max-height:100%;display:block}
.oh .ic-g{background:linear-gradient(150deg,#e2fc94,#acdf40)}.oh .ic-p{background:linear-gradient(150deg,#d2c3ff,#9c84f4)}.oh .ic-o{background:linear-gradient(150deg,#ffc996,#ff964a)}.oh .ic-b{background:linear-gradient(150deg,#b9d4ff,#5e8ff0)}.oh .ic-k{background:linear-gradient(150deg,#ffc0d2,#ef6f98)}.oh .ic-t{background:linear-gradient(150deg,#a8f0de,#38c4a2)}
.oh .lines{left:0;top:0;width:1440px;height:981px;pointer-events:none;overflow:visible}
.oh .lines path{fill:none;stroke:#cfcdc8;stroke-width:1.1}
.oh .lines .pulse{stroke:#8f8d88;stroke-width:1.4;stroke-linecap:round;stroke-dasharray:26 600;animation:oh-pulse 5.5s cubic-bezier(.45,0,.3,1) 2.6s infinite both}
.oh .lines .pulse.r{animation-delay:4.4s}

/* floating cards */
.oh .card{position:absolute;border-radius:24px;background:#fdfdfc;box-shadow:0 1px 0 rgba(255,255,255,.9) inset,0 0 0 1px rgba(0,0,0,.035),0 22px 40px -22px rgba(40,35,25,.28)}
.oh .cardL{left:110px;top:264px;width:201px;height:197px;transform:rotate(-6deg)}
.oh .cardR{left:1137px;top:366px;width:187px;height:185px;transform:rotate(8deg);border-radius:22px}
.oh .cardL .wave{position:absolute;left:30px;top:31px;width:33px;height:33px;border-radius:50%;background:#f0efec;display:flex;align-items:center;justify-content:center;gap:2.4px}
.oh .wave b{width:2px;border-radius:2px;background:#151515;animation:oh-eq 1.2s ease-in-out infinite}
.oh .wave b:nth-child(1){height:5px;animation-delay:-.2s}.oh .wave b:nth-child(2){height:11px;animation-delay:-.5s}.oh .wave b:nth-child(3){height:16px;animation-delay:-.1s}.oh .wave b:nth-child(4){height:11px;animation-delay:-.7s}.oh .wave b:nth-child(5){height:5px;animation-delay:-.35s}
.oh .card h4{position:absolute;font-size:17px;line-height:20px;font-weight:500;letter-spacing:-.025em;color:#151515}
.oh .card p{position:absolute;font-size:13.5px;line-height:17px;color:#8c8b88;letter-spacing:-.01em}
.oh .cardL h4{left:31px;top:83px;font-size:17.5px;line-height:20.5px}.oh .cardL p{left:31px;top:128px}
.oh .cardR h4{left:27px;top:81px;font-size:17.5px;line-height:20.5px}.oh .cardR p{left:25px;top:129px}
.oh .stack{position:absolute;left:30px;top:26px;display:flex}
.oh .stack i{width:30px;height:30px;border-radius:50%;background:#ccc center/cover;box-shadow:0 0 0 2px #fdfdfc;margin-right:-8px;filter:grayscale(.25)}
.oh .stack i.plus{background:#fff;display:grid;place-items:center;font-style:normal;font-size:17px;font-weight:300;color:#222;box-shadow:0 4px 12px -4px rgba(0,0,0,.18),0 0 0 2px #fdfdfc;filter:none}

/* badge */
.oh .badge{left:1265px;top:165px;width:90px;height:90px}
.oh .badge .orb{width:90px;height:90px;animation:oh-spin 22s linear infinite}
.oh .badge text{font-family:var(--font-sans);font-size:8.6px;font-weight:600;letter-spacing:.2em;fill:#232323}
.oh .badge .star{position:absolute;left:30.5px;top:30.5px;width:29px;height:29px}

/* corners */
.oh .tl-line{left:84px;top:731px;width:29px;height:2px;background:#d9d7d2;border-radius:1px}
.oh .trusted{left:84px;top:747px;font-size:15.5px;line-height:19.5px;color:#8b8a87;letter-spacing:-.01em}
.oh .avs{left:84px;top:803px;display:flex}
.oh .avs i{width:32px;height:32px;border-radius:50%;background:#bbb center/cover;box-shadow:0 0 0 2.5px #fbfaf7;margin-right:-8px;filter:grayscale(.2)}
.oh .avs i.plus{background:#fff;display:grid;place-items:center;font-style:normal;font-size:20px;font-weight:300;color:#1d1d1d;box-shadow:0 6px 16px -6px rgba(0,0,0,.22),0 0 0 2.5px #fbfaf7;filter:none}
.oh .br-star{left:1271px;top:771px;width:22px;height:24px}
.oh .br-line{left:1224px;top:814px;width:28px;height:2px;background:#d9d7d2;border-radius:1px}
.oh .calm{left:1270px;top:810px;font-size:16.2px;line-height:18.5px;color:#8b8a87;letter-spacing:-.01em}

/* motion */
@keyframes oh-rise{from{opacity:0;translate:0 18px;filter:blur(12px)}to{opacity:1;translate:0 0;filter:none}}
@keyframes oh-drop{from{opacity:0;transform:translateY(-12px)}to{opacity:1;transform:none}}
@keyframes oh-head{from{opacity:0;transform:translateY(70px) scale(.96);filter:blur(14px)}to{opacity:1;transform:none;filter:none}}
@keyframes oh-popL{from{opacity:0;transform:rotate(-16deg) translate(-30px,20px) scale(.86);filter:blur(8px)}to{opacity:1;transform:rotate(-6deg);filter:none}}
@keyframes oh-popR{from{opacity:0;transform:rotate(18deg) translate(30px,20px) scale(.86);filter:blur(8px)}to{opacity:1;transform:rotate(8deg);filter:none}}
@keyframes oh-floatA{0%,100%{translate:0 0;rotate:0deg}50%{translate:0 -9px;rotate:-1.2deg}}
@keyframes oh-floatB{0%,100%{translate:0 0;rotate:0deg}50%{translate:0 -8px;rotate:1.4deg}}
@keyframes oh-draw{from{stroke-dashoffset:var(--len)}to{stroke-dashoffset:0}}
@keyframes oh-pulse{0%{stroke-dashoffset:26;opacity:0}8%{opacity:1}55%{opacity:1}70%,100%{stroke-dashoffset:-330;opacity:0}}
@keyframes oh-spin{to{transform:rotate(360deg)}}
@keyframes oh-twinkle{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(.78) rotate(45deg)}}
@keyframes oh-eq{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.45)}}
@keyframes oh-pop{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
@keyframes oh-ringin{from{transform:translateY(60px) scale(.72)}to{transform:none}}
@keyframes oh-facein{from{opacity:0}to{opacity:1}}

.oh .in-nav{animation:oh-drop .8s cubic-bezier(.2,.8,.2,1) .1s both}
.oh .h1 .l1{animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) .25s both}
.oh .h1 .l2{animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) .42s both}
.oh .sub{animation:oh-rise .9s cubic-bezier(.2,.8,.2,1) .62s both}
.oh .go{animation:oh-rise .8s cubic-bezier(.2,.8,.2,1) .78s both}
.oh .watch{animation:oh-rise .8s cubic-bezier(.2,.8,.2,1) .86s both}
.oh .man{animation:oh-head 1.5s cubic-bezier(.2,.8,.2,1) .45s both}
.oh .ringwrap{animation:oh-ringin 1.8s cubic-bezier(.2,.8,.2,1) .7s both}
.oh .st,.oh .path{animation:oh-facein 1.2s ease .9s both}
.oh .cardL{animation:oh-popL 1.1s cubic-bezier(.2,1.25,.35,1) 1.05s both}
.oh .cardR{animation:oh-popR 1.1s cubic-bezier(.2,1.25,.35,1) 1.2s both}
.oh .cardL .float{animation:oh-floatA 6s ease-in-out 2.2s infinite}
.oh .cardR .float{animation:oh-floatB 6.8s ease-in-out 2.6s infinite}
.oh .float{position:absolute;inset:0;border-radius:inherit}
.oh .lines .base{stroke-dasharray:var(--len);animation:oh-draw 1.3s cubic-bezier(.5,0,.2,1) 1.5s both}
.oh .badge{animation:oh-pop .9s cubic-bezier(.2,1.3,.4,1) 1s both}
.oh .badge .star,.oh .br-star{animation:oh-twinkle 4s ease-in-out 2s infinite}
.oh .corner{animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) 1.25s both}
.oh .avs i{animation:oh-pop .6s cubic-bezier(.2,1.4,.4,1) both}
.oh .avs i:nth-child(1){animation-delay:1.4s}.oh .avs i:nth-child(2){animation-delay:1.48s}.oh .avs i:nth-child(3){animation-delay:1.56s}.oh .avs i:nth-child(4){animation-delay:1.64s}.oh .avs i:nth-child(5){animation-delay:1.74s}

/* screenshots and ?still: show the settled design */
.oh.still *,.oh.still *::before{animation:none!important}
.oh.still .lines .pulse{display:none}
`;

const CHAT = '<svg viewBox="0 0 12 12"><path d="M6 1.3C3.2 1.3 1.2 3.1 1.2 5.4c0 1.2.6 2.3 1.6 3l-.4 2 2.1-1.1c.5.1 1 .2 1.5.2 2.8 0 4.8-1.8 4.8-4.1S8.8 1.3 6 1.3z" fill="#fff"/></svg>';

// SITE CHANGE: QR code (sync, browser-safe) encoding the WhatsApp link from site.ts.
function qrSvg(text: string, size = 46): string {
  const qr = createQR(text, { margin: 2 }), m = qr.modules, n = m.size, cell = size / n, d: string[] = [];
  const data = m.data as Record<string, number>;
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++)
    if (data[r * n + c]) d.push(`<rect x="${c * cell}" y="${r * cell}" width="${cell}" height="${cell}" fill="#000000"/>`);
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${n} ${n}" xmlns="http://www.w3.org/2000/svg">${d.join("")}</svg>`;
}

// SITE CHANGE: brand-palette gym illustrations drawn on soft gradient tiles (no external photos).
function gymSvg(kind: string): string {
  const g: Record<string, string> = {
    kettlebell: `<path fill="#141414" d="M24 6c-2.2 0-4 1.8-4 4v6c0 2.2 1.8 4 4 4s4-1.8 4-4v-6c0-2.2-1.8-4-4-4Zm0 16c-1.1 0-2-.9-2-2v-6c0-1.1.9-2 2-2s2 .9 2 2v6c0 1.1-.9 2-2 2Z"/><path fill="#141414" d="M24 2c-1.1 0-2 .9-2 2v8c0 1.1.9 2 2 2s2-.9 2-2v-8c0-1.1-.9-2-2-2Z"/>`,
    dumbbell: `<path fill="#141414" d="M10 22h28v4H10Z"/><rect x="6" y="16" width="12" height="16" fill="#141414"/><rect x="30" y="16" width="12" height="16" fill="#141414"/>`,
    barbell: `<path fill="#141414" d="M24 2c-2.2 0-4 1.8-4 4v2c0 2.2 1.8 4 4 4s4-1.8 4-4v-2c0-2.2-1.8-4-4-4Zm-8 4h2v4h-2Zm16 0h2v4h-2Z"/><path fill="#141414" d="M16 24h16v4H16Z"/>`,
    stopwatch: `<path fill="#141414" d="M24 4c-5.5 0-10 4.5-10 10s4.5 10 10 10 10-4.5 10-10-4.5-10-10-10Zm0 18c-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8-3.6 8-8 8Z"/><path fill="#141414" d="M24 26c-1.1 0-2 .9-2 2v4c0 1.1.9 2 2 2s2-.9 2-2v-4c0-1.1-.9-2-2-2ZM22 14h4v2h-4Z"/>`,
    bottle: `<path fill="#141414" d="M16 10h16v28h-16Z"/><path fill="#141414" d="M18 6h12v4h-12Z"/><path fill="#141414" d="M20 2c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2s2-.9 2-2v-2c0-1.1-.9-2-2-2Z"/>`,
  };
  return `<svg width="46" height="46" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">${g[kind] || g.kettlebell}</svg>`;
}

// SITE CHANGE: mini UI cards built in HTML/CSS (no images).
function miniHTML(kind: string, W: number, H: number): string {
  const pad = 10, iw = W - 2 * pad;
  if (kind === 'fee-paid') {
    return `<div style="position:absolute;left:${pad}px;top:${pad}px;width:${iw}px;height:${H - 2 * pad}px;border:2px solid#141414;border-radius:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;color:#141414;font:600 11px var(--font-sans);text-align:center"><div style="width:14px;height:14px;border:2px solid#141414;border-radius:50%;display:grid;place-items:center"><span style="font:700 10px system-ui;line-height:1">✓</span></div><div>Fee paid</div></div>`;
  }
  if (kind === 'message') {
    return `<div style="position:absolute;left:${pad}px;top:${pad}px;width:${iw}px;height:${H - 2 * pad}px;display:flex;align-items:center;justify-content:center"><div style="max-width:${iw - 16}px;background:#fff;color:#141414;padding:8px 10px;border-radius:10px;font:400 10px var(--font-sans);line-height:1.35;box-shadow:0 1px 2px rgba(0,0,0,.08)">Your plan ends on 24 Dec.</div></div>`;
  }
  if (kind === 'initials') {
    let chips = "";
    for (const ch of ["M", "J", "S"]) chips += `<div style="width:22px;height:22px;border-radius:50%;background:#f5f3ef;color:#141414;display:grid;place-items:center;font:600 11px var(--font-sans);border:1px solid#d9d7d2">${ch}</div>`;
    return `<div style="position:absolute;left:${pad}px;top:${pad}px;display:flex;gap:6px;align-items:center;justify-content:center">${chips}</div>`;
  }
  // expiry chip with progress bar
  return `<div style="position:absolute;left:${pad}px;top:${pad}px;width:${iw}px;height:${H - 2 * pad}px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;color:#141414;font:600 11px var(--font-sans);text-align:center"><div>7 days left</div><div style="width:${iw - 12}px;height:6px;background:#d9d7d2;border-radius:3px;overflow:hidden"><div style="width:70%;height:100%;background:#e2fc94"></div></div></div>`;
}
type Panel = [number, number, number, number, string, any?, string?, any?];
// [angle, arc, y, height, kind, extra, contentType, contentSub]
// contentType ∈ {text, mini, qr, gym}; contentSub = ringCards index (text) | mini kind | qr | gym kind
const P: Panel[] = [
  [-18.1, 33.5, -34.3, 84.2, 'card', ['ic-g', 'h'], 'text', 1],   // SITE CHANGE: Saved
  [-4.9, 29.2, 102, 74.5, 'card', ['ic-p'], 'mini', 'fee-paid'],   // SITE CHANGE: fee-paid chip
  [47.3, 38.9, 43.6, 74.1, 'card', ['ic-o'], 'text', 2],           // SITE CHANGE: Remind
  [-41.5, 29.6, 86.4, 89.7, 'tile', 'm', 'gym', 'dumbbell'],       // SITE CHANGE: gym imagery
  [44.3, 29, 157.6, 75.6, 'tile', 'n', 'gym', 'barbell'],          // SITE CHANGE: gym imagery
  [-103.8, 24, -30, 92, 'card', ['ic-b'], 'text', 0],              // SITE CHANGE: Scan
  [112.6, 20.8, -22, 90, 'drk', undefined, 'mini', 'message'],     // SITE CHANGE: WhatsApp bubble on dark
  [-105.2, 21, 90.9, 73, 'tile', 'h', 'qr'],                       // SITE CHANGE: scannable QR tile
  [-127.3, 16, 72.5, 78, 'glass', undefined, 'mini', 'initials'],  // SITE CHANGE: member initials chips
  [115.5, 25, 120, 70, 'card', ['ic-k'], 'text', 3],               // SITE CHANGE: Renew
  [150, 22, -30, 92, 'card', ['ic-t'], 'mini', 'expiry'],          // SITE CHANGE: 7 days left chip
  [178, 26, 70, 84, 'tile', 'm', 'gym', 'stopwatch'],              // SITE CHANGE: gym imagery
  [-150, 22, -25, 100, 'glass', undefined, 'gym', 'kettlebell'],   // SITE CHANGE: gym imagery
  [-175, 18, 150, 50, 'card', undefined, 'text', 4],              // SITE CHANGE: Track (text card on glass)
];

function inner(k: string, x: any, W: string, H: number, label: string, caption: string, contentType?: string, contentSub?: any) {
  const wf = parseFloat(W);
  if (k === 'card' && contentType === 'text') {
    const bgKey = x?.[1]; const hz = bgKey && (IMG as Record<string, string>)[bgKey] ? 'background:linear-gradient(90deg,rgba(251,251,250,.96) 38%,rgba(251,251,250,.3)),url(' + (IMG as Record<string, string>)[bgKey] + ') center/cover;' : '';
    const bw = Math.max(0, wf - 74);
    return '<div class="pn glass" style="width:' + W + 'px;height:' + H + 'px;' + hz + '"><div class="ct"><i class="' + x?.[0] + '">' + CHAT + '</i><b style="top:' + (H / 2 - 21) + 'px">' + label + '</b><small style="top:' + (H / 2 + 4) + 'px;width:' + bw + 'px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:block">' + caption + '</small></div></div>'; }
  if (contentType === 'mini') {
    return '<div class="pn ' + (k === 'card' ? 'glass' : k) + '" style="width:' + W + 'px;height:' + H + 'px">' + miniHTML(contentSub, wf, H) + '</div>'; }
  if (contentType === 'qr') {
    return '<div class="pn tile" style="width:' + W + 'px;height:' + H + 'px;background:#fff;position:relative"><div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center">' + qrSvg(WHATSAPP_LINK) + '</div></div>'; }
  if (contentType === 'gym') {
    const grad = contentSub === 'kettlebell' ? 'linear-gradient(135deg,#e2fc94,#acdf40)' : contentSub === 'dumbbell' ? 'linear-gradient(135deg,#d2c3ff,#9c84f4)' : contentSub === 'barbell' ? 'linear-gradient(135deg,#ffc996,#ff964a)' : contentSub === 'stopwatch' ? 'linear-gradient(135deg,#b9d4ff,#5e8ff0)' : 'linear-gradient(135deg,#ffc0d2,#ef6f98)';
    return '<div class="pn tile" style="width:' + W + 'px;height:' + H + 'px;background:' + grad + ';position:relative"><div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center">' + gymSvg(contentSub) + '</div></div>'; }
  return '<div class="pn ' + k + '" style="width:' + W + 'px;height:' + H + 'px"></div>'; }

const Arrow = ({ d }: { d: string }) => (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
);

// SITE CHANGE: nav items, the top-right button and both CTAs take labels and hrefs from src/config/site.ts.
export interface OrbitHeroProps {
  brand?: string;
  tagline?: string;
  titleLine1?: string;
  titleLine2?: string;
  /** Use "\n" for the line break. */
  subtitle?: string;
  primaryCta?: string;
  primaryCtaHref?: string;
  secondaryCta?: string;
  secondaryCtaHref?: string;
  nav?: { label: string; href: string }[];
  navButton?: { label: string; href: string };
  ringCards?: { label: string; caption: string }[];
  floatingCards?: { label: string; caption: string }[];
  trustCorner?: string;
  calmCorner?: string;
  /** Seconds for one full turn of the card ring. */
  ringSeconds?: number;
  className?: string;
}

// SITE CHANGE: all copy below is sourced from src/config/site.ts in App.tsx; neutral defaults keep the component usable standalone.
export function OrbitHero({
  brand = "REMYND",
  tagline = "",
  titleLine1 = "Never lose a",
  titleLine2 = "a renewing member.",
  /** Use "\n" for the line break. */
  subtitle = "Automatic WhatsApp renewal reminders for gyms.\nMembers scan once. You see everyone in one place.",
  primaryCta = "Get a live demo",
  primaryCtaHref = "#",
  secondaryCta = "How it works",
  secondaryCtaHref = "#how-it-works",
  nav = [
    { label: "How it works", href: "#how-it-works" },
    { label: "Owner app", href: "#owner-app" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],
  navButton = { label: "WhatsApp us", href: "#" },
  ringCards = [
    { label: "Scan", caption: "Members join by QR code" },
    { label: "Saved", caption: "Plans live in your sheet" },
    { label: "Remind", caption: "WhatsApp nudge before expiry" },
    { label: "Renew", caption: "One-tap renewal link" },
    { label: "Track", caption: "See who is expiring" },
    { label: "Paid", caption: "Mark paid in one tap" },
  ],
  floatingCards = [
    { label: "Scan & join", caption: "Members scan a QR card to sign up." },
    { label: "Auto reminders", caption: "A WhatsApp nudge before each plan expires." },
  ],
  trustCorner = "Made for independent gyms.",
  calmCorner = "Less chasing.\nMore renewals.",
  /** Seconds for one full turn of the card ring. */
  ringSeconds = 46,
  className,
}: OrbitHeroProps) {
  const root = useRef<HTMLElement>(null);
  const spinRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const badgeText = (tagline || brand).toUpperCase();

  // SITE CHANGE: in-page anchors scroll smoothly; external links open in a new tab.
  const goTo = (href: string): MouseEventHandler<HTMLAnchorElement> => (e) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };
  const isExternal = (href: string) => /^(https?:|mailto:|tel:)/i.test(href);

  // Scale the 1440px stage to the section's width.
  useLayoutEffect(() => {
    const el = root.current!;
    const ro = new ResizeObserver(([e]) => el.style.setProperty("--oh-s", String(e.contentRect.width / 1440)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // A ring of curved glass panels around the head. Each panel is cut into thin vertical strips placed on a
  // cylinder (R), so it bends. The ring is tilted (pitch/roll on .orb) and seen from below.
  useLayoutEffect(() => {
    const rootEl = root.current!, spin = spinRef.current!;
    if (navigator.webdriver || /[?&]still/.test(location.search)) rootEl.classList.add("still");
    const R = 339, MAXSTEP = 3.4, SPEED = 360 / ringSeconds;
    spin.innerHTML = "";
    spin.parentNode!.querySelector(".path")?.remove();
    const path = document.createElement("div"); path.className = "path";
    path.style.cssText = "width:" + 2 * (R + 3) + "px;height:" + 2 * (R + 3) + "px;left:" + -(R + 3) + "px;top:" + -(R + 3) + "px;transform:translateY(-52px) rotateX(90deg)";
    spin.parentNode!.insertBefore(path, spin);
    // Safari / iOS WebKit mis-renders the sliced 3D ring (mirrored and unclipped cards),
    // so it gets flat cards positioned with the same projection, computed in JS.
    if (/Apple/.test(navigator.vendor) || /[?&]flat/.test(location.search)) {
      const scene = rootEl.querySelector(".scene")!;
      const layer = document.createElement("div");
      path.remove();
      layer.style.cssText = "position:absolute;left:0;top:0";
      scene.appendChild(layer);
      const rad = Math.PI / 180, D = 1980, rz = -2.8 * rad, rx = 15.7 * rad;
      const cards = P.map(p => {
        const W = R * p[1] * rad, H = p[3], rc = p[6] === "text" ? ringCards[p[7]] : undefined;
        const el = document.createElement("div");
        el.style.cssText = "position:absolute;left:0;top:0;width:" + W.toFixed(1) + "px;height:" + H + "px";
        el.innerHTML = inner(p[4], p[5], W.toFixed(1), H, rc?.label || "", rc?.caption || "", p[6], p[7]);
        layer.appendChild(el);
        return { el, phi: p[0], y: p[2], W, H };
      });
      const draw = (a: number) => cards.forEach((c) => {
        const t = (c.phi + a) * rad, facing = Math.cos(t);
        const x = R * Math.sin(t), z = R * facing;
        const x1 = x * Math.cos(rz) - c.y * Math.sin(rz), y1 = x * Math.sin(rz) + c.y * Math.cos(rz);
        const y2 = y1 * Math.cos(rx) - z * Math.sin(rx), z2 = y1 * Math.sin(rx) + z * Math.cos(rx);
        const k = D / (D - z2), X = 907 + (729 + x1 - 907) * k, Y = 747 + (689 + y2 - 747) * k;
        c.el.style.opacity = String(Math.max(0, Math.min(1, (facing - 0.2) / 0.25)));
        c.el.style.zIndex = String(Math.round(z2) + 500);
        c.el.style.transform = "translate(" + (X - c.W / 2).toFixed(1) + "px," + (Y - c.H / 2).toFixed(1) + "px) rotate(-2.8deg) scale(" + (k * Math.max(0.3, facing)).toFixed(3) + "," + k.toFixed(3) + ")";
      });
      draw(0);
      let visible = true, id = 0;
      const seen = new IntersectionObserver((es) => { visible = es[0].isIntersecting; });
      seen.observe(rootEl);
      const start = performance.now();
      const tick = (now: number) => { if (visible) draw((now - start) / 1000 * SPEED); id = requestAnimationFrame(tick); };
      if (!rootEl.classList.contains("still")) id = requestAnimationFrame(tick);
      return () => { seen.disconnect(); cancelAnimationFrame(id); layer.remove(); path.remove(); };
    }
    const panels = P.map(p => {
      const phi = p[0], arc = p[1], y = p[2], H = p[3], k = p[4], n = Math.ceil(arc / MAXSTEP), d = arc / n, rad = Math.PI / 180,
        W = R * arc * rad, slice = W / n, chord = 2 * R * Math.sin(d * rad / 2) + 1.2, el = document.createElement("div");
      let html = "";
      el.className = "pnl";
      el.dataset.phi = phi.toFixed(3);
      const contentType = p[6], contentSub = p[7];
      let rlabel = "", rcap = "";
      if (contentType === 'text') { const rc = ringCards[contentSub]; rlabel = rc?.label || ""; rcap = rc?.caption || ""; }
      for (let j = 0; j < n; j++) {
        const a = phi - arc / 2 + d * (j + .5);
        html += '<div class="st" style="width:' + chord.toFixed(2) + 'px;height:' + H + 'px;left:' + (-chord / 2).toFixed(2) + 'px;top:' + (y - H / 2) + 'px;transform:rotateY(' + a.toFixed(3) + 'deg) translateZ(' + (R * Math.cos(d * rad / 2)).toFixed(2) + 'px)"><div style="position:absolute;top:0;left:' + (-(j * slice) - (chord - slice) / 2).toFixed(2) + 'px">' + inner(k, p[5], W.toFixed(1), H, rlabel, rcap, contentType, contentSub) + '</div></div>';
      }
      el.innerHTML = html; spin.appendChild(el);
      const strips = Array.from(el.children).map((s, j) => ({ s, a: phi - arc / 2 + d * (j + .5), back: null as boolean | null }));
      return { el, strips };
    });
    const place = (a: number) => {
      spin.style.transform = "rotateY(" + a.toFixed(2) + "deg)";
      panels.forEach((p) => p.strips.forEach((t) => {
        const b = Math.cos((t.a + a) * Math.PI / 180) < 0.02;
        if (b !== t.back) { t.back = b; t.s.classList.toggle("bk", b); }
      }));
    };
    place(0);
    const onVis = () => { pausedRef.current = document.hidden; };
    document.addEventListener("visibilitychange", onVis);
    const io = new IntersectionObserver((es) => { pausedRef.current = !es[0].isIntersecting; }, { threshold: 0 });
    io.observe(rootEl);
    if (rootEl.classList.contains("still")) return () => path.remove();
    let raf = 0;
    const t0 = performance.now();
    const f = (now: number) => {
      if (pausedRef.current) { raf = requestAnimationFrame(f); return; }
      place((now - t0) / 1000 * SPEED);
      raf = requestAnimationFrame(f);
    };
    f(t0);
    return () => { io.disconnect(); document.removeEventListener("visibilitychange", onVis); cancelAnimationFrame(raf); path.remove(); };
  }, [ringSeconds, ringCards]);

  const MOBILE_CSS = `.chip{display:inline-block;width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.5);background:rgba(255,255,255,.12);color:#fff;font:700 12px/1 system-ui,sans-serif;line-height:34px;margin:0 6px}

@media (max-width: 767px){
  .oh{height:auto!important;padding-bottom:28px}
  .oh .oh-stage{position:static;display:flex;flex-direction:column;align-items:center;width:100%;height:auto;transform:none}
  .oh .logo,.oh .app,.oh .menu,.oh .h1,.oh .sub,.oh .btn,.oh .corner{position:static}
  .oh .logo{order:-3;align-self:flex-start;margin:16px 0 -36px 20px;line-height:44px}
  .oh .app{order:-2;align-self:flex-end;margin-right:16px;height:44px;border-radius:22px}
  .oh .menu{order:-1;margin-top:12px;max-width:calc(100% - 24px);height:auto;border-radius:24px;padding:2px}
  .oh .menu a{height:44px;border-radius:22px;padding:0 10px;font-size:13px}
  .oh .h1{width:100%;padding:0 16px;margin-top:32px}
  .oh .h1 .l1,.oh .h1 .l2{font-size:clamp(34px,11vw,56px);line-height:1.08;transform:none}
  .oh .sub{padding:0 24px;margin-top:14px;font-size:16px;line-height:1.5}
  .oh .btn{width:min(280px,calc(100% - 48px));margin-top:12px;flex:none}
  .oh .scene{position:relative;flex:none;align-self:flex-start;left:50%;margin:-420px 0 calc(-561px * (1 - var(--oh-s,.27) * 1.8)) -729px;transform:scale(calc(var(--oh-s,.27) * 1.8));transform-origin:729px 420px}
  .oh .badge,.oh .lines,.oh .tl-line,.oh .br-line,.oh .br-star{display:none}
  .oh .oh-stage>.card{position:relative;left:auto;top:auto;width:calc(100% - 40px);height:auto;margin-top:14px;padding:18px 20px;transform:none;animation:none}
  .oh .card .float{position:static!important}
  .oh .card .wave,.oh .card .chip{display:none}
  .oh .card h4,.oh .card p{position:static}
  .oh .card p{margin-top:6px}
  .oh .corner{margin-top:18px;text-align:center}
}
`;
  const sub = subtitle.split("\n");
  return (
    <section ref={root} className={"oh" + (className ? " " + className : "")}>
      <style>{FONTS + CSS}</style>
      <style>{MOBILE_CSS}</style>
      <div className="oh-stage">
        <a className="abs logo in-nav">{brand}<sup>°</sup></a>
        <nav className="abs menu in-nav">
          {nav.map((n, i) => (
            <a key={i} href={n.href} onClick={goTo(n.href)} {...(isExternal(n.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              {n.label}
            </a>
          ))}
        </nav>
        <a className="abs app in-nav" href={navButton.href} onClick={goTo(navButton.href)} {...(isExternal(navButton.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{navButton.label}</a>

        <h1 className="abs h1"><span className="l1">{titleLine1}</span><span className="l2">{titleLine2}</span></h1>
        <p className="abs sub">{sub.map((l, i) => (<span key={i}>{i > 0 && <br />}{l}</span>))}</p>
        <a className="abs btn go" href={primaryCtaHref} onClick={goTo(primaryCtaHref)} {...(isExternal(primaryCtaHref) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{primaryCta} <Arrow d="M1.5 6h9M7 2.5L10.5 6 7 9.5" /></a>
        <a className="abs btn watch" href={secondaryCtaHref} onClick={goTo(secondaryCtaHref)} {...(isExternal(secondaryCtaHref) ? { target: "_blank", rel: "noopener noreferrer" } : {})}><i><svg viewBox="0 0 8 8"><path d="M1 .6v6.8L7 4z" fill="#fff" /></svg></i>{secondaryCta}</a>

        <svg className="abs lines" viewBox="0 0 1440 981">
          <path className="base" style={{ "--len": "240" } as CSSProperties} d="M219 446C219 520 262 598 420 612" />
          <path className="base" style={{ "--len": "230" } as CSSProperties} d="M1216 548C1214 604 1176 646 1016 662" />
          <path className="pulse" d="M219 446C219 520 262 598 420 612" />
          <path className="pulse r" d="M1216 548C1214 604 1176 646 1016 662" />
        </svg>
        <div className="abs scene"><div className="world">
          <img className="man" src="/images/hero-man.webp" alt="Members join by scanning a QR card" />
          <div className="ringwrap"><div className="orb"><div className="spin" ref={spinRef} /></div></div>
        </div></div>

        <div className="card cardL"><div className="float card" style={{ position: "absolute", inset: 0, boxShadow: "none", background: "transparent" }}>
          <span className="wave"><b /><b /><b /><b /><b /></span>
          <h4>{floatingCards[0]?.label}</h4>
          <p>{floatingCards[0]?.caption}</p>
        </div></div>
        <div className="card cardR"><div className="float card" style={{ position: "absolute", inset: 0, boxShadow: "none", background: "transparent" }}>
          <span className="chip" aria-hidden="true">◆</span>
          <h4>{floatingCards[1]?.label}</h4>
          <p>{floatingCards[1]?.caption}</p>
        </div></div>

        <div className="abs badge">
          <svg className="orb" viewBox="0 0 90 90"><defs><path id="oh-circ" d="M45 45m-36 0a36 36 0 1 1 72 0a36 36 0 1 1 -72 0" /></defs>
            <text><textPath href="#oh-circ" startOffset="0" textLength={String(badgeText.length * 7)}>{badgeText}</textPath></text></svg>
          <svg className="star" viewBox="-15 -15 30 30"><path d="M0-15C1-4 3-1.6 13 0C3 1.6 1 4 0 15C-1 4-3 1.6-13 0C-3-1.6-1-4 0-15Z" fill="#141414" /></svg>
        </div>

        <span className="abs tl-line corner" />
        <p className="abs trusted corner">{trustCorner.split("\\n").map((l, i) => (<span key={i}>{i > 0 && <br />}{l}</span>))}</p>

        <svg className="abs br-star" viewBox="-11 -12 22 24"><path d="M0-12C.8-3.2 2.4-1.2 10 0C2.4 1.2.8 3.2 0 12C-.8 3.2-2.4 1.2-10 0C-2.4-1.2-.8-3.2 0-12Z" fill="#141414" /></svg>
        <span className="abs br-line corner" />
        <p className="abs calm corner">{calmCorner.split("\\n").map((l, i) => (<span key={i}>{i > 0 && <br />}{l}</span>))}</p>
      </div>
    </section>
  );
}

export default OrbitHero;
