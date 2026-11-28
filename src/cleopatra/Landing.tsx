import React from 'react';
import { PHARMACY_WHATSAPP } from '../config';
import { COPY } from './copy';
import goldPhoto from '../photos/cleopatra-gold.jpg';
import bluePhoto from '../photos/cleopatra-blue.jpg';
import './landing.css';

/* Owner slots. Leave a price empty and its row (and the price in the bottom bar) is not shown.
   INGREDIENTS: paste the list exactly as printed on the pack, or leave empty. */
const PRICES = { gold: { one: '', two: '' }, blue: { one: '', two: '' } };
const INGREDIENTS = { gold: '', blue: '' };

export function CleopatraLanding({ lang, variant }: { lang: string; variant: 'gold' | 'blue' }) {
    const L = COPY[variant][lang] ? lang : 'en';
    const c = COPY[variant][L];
    const price = PRICES[variant];
    const ing = INGREDIENTS[variant].trim();
    const href = 'https://wa.me/' + PHARMACY_WHATSAPP + '?text=' + encodeURIComponent(c.wa);
    const btn = <a className="cl-btn" href={href} target="_blank" rel="noopener noreferrer">{c.btn}</a>;
    const asList = typeof c.feats[0] === 'string';
    return <div className="cl" lang={L} data-variant={variant}>
        <section data-aida="attention">
            <p className="cl-kicker">{c.kicker}</p>
            {c.label && <p className="cl-label">{c.label}</p>}
            <h1>{c.h1}</h1>
            {c.sub && <p className="cl-sub">{c.sub}</p>}
            <div className="cl-photo"><img src={variant === 'gold' ? goldPhoto : bluePhoto} alt={c.alt} width={800} height={1000} /></div>
            {btn}
        </section>
        {c.scenes && <section data-aida="attention">
            {c.scenes.map((s, i) => <div className="cl-scene" key={i}><p className="cl-scene-l">{s[0]}</p><p className="cl-scene-t">{s[1]}</p></div>)}
            {c.bridge && <div className="cl-bridge">{c.bridge[0]} <span>{c.bridge[1]}</span></div>}
        </section>}
        <section data-aida="interest"><h2>{c.ih}</h2><p className="cl-lead">{c.ip}</p></section>
        <section data-aida="desire">
            {asList
                ? <ul className="cl-flist">{(c.feats as string[]).map((f, i) => <li key={i}>{f}</li>)}</ul>
                : (c.feats as [string, string][]).map((f, i) => <div className="cl-feature" key={i}><h3>{f[0]}</h3><p>{f[1]}</p></div>)}
        </section>
        <section data-aida="desire">
            <div className="cl-size"><p className="cl-size-l">{c.sizeL}</p><p className="cl-size-n">250<span> g</span></p><p>{c.sizeN}</p></div>
        </section>
        {ing && <section data-aida="desire"><div className="cl-ing"><h2>{c.ingH}</h2><p>{ing}</p></div></section>}
        <section data-aida="desire">
            <div className="cl-trust"><h2>{c.trustH}</h2><ul>{c.trust.map((t, i) => <li key={i}><span className="cl-tick" aria-hidden="true" /><span>{t}</span></li>)}</ul></div>
        </section>
        <section data-aida="desire">
            <h2>{c.howH}</h2>
            {c.how.map((t, i) => <div className="cl-step" key={i}><span className="cl-num" aria-hidden="true">{i + 1}</span><p>{t}</p></div>)}
        </section>
        <section data-aida="desire">
            <h2>{c.faqH}</h2>
            {c.faq.map((q, i) => <div className="cl-q" key={i}><h3>{q[0]}</h3><p>{q[1]}</p></div>)}
        </section>
        <section data-aida="action">
            <div className="cl-action">
                <h2>{c.actH}</h2>
                {price.one && <div className="cl-row"><span>{c.l1}</span><b>{price.one}</b></div>}
                {price.two && <div className="cl-row"><span>{c.l2}</span><b>{price.two}</b></div>}
                {btn}
                <p className="cl-note">{c.note}</p>
            </div>
        </section>
        <div className="cl-sticky"><a href={href} target="_blank" rel="noopener noreferrer"><span>{c.btn}</span>{price.one && <b>{price.one}</b>}</a></div>
    </div>;
}
