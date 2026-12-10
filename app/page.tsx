
'use client';

import { useMemo, useState } from 'react';
import {
  ArrowLeft, ArrowRight, Check, CheckCircle2, ChevronDown, ChevronRight,
  Clock3, Crown, Gift, Heart, Headphones, Home, Leaf, MessageCircle,
  PackageCheck, Search, ShieldCheck, ShoppingBag, Sparkles, Truck,
  UserRound, X
} from 'lucide-react';

type Screen =
  | 'amazon' | 'invite' | 'onboarding' | 'home' | 'concierge'
  | 'selection' | 'checkout' | 'tracking' | 'delivery' | 'feedback' | 'profile';
type Product = {
  id: number; name: string; category: string; price: number; seller: string;
  why: string; image: string; selected: boolean;
};
type ChatMessage = { who: 'concierge' | 'you'; text: string };

const initialProducts: Product[] = [
  { id: 1, name: 'Seasonal Italian table flowers', category: 'Fresh flowers', price: 78, seller: 'Fioreria Milano', why: 'A sculptural seasonal arrangement in soft ivory and green.', image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=700&q=85', selected: true },
  { id: 2, name: 'Hand-finished stoneware dinner set', category: 'Tableware', price: 186, seller: 'Casa Atelier', why: 'Understated ceramic pieces for an intimate dinner setting.', image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=700&q=85', selected: true },
  { id: 3, name: 'Tuscan pasta & antipasti selection', category: 'Gourmet', price: 94, seller: 'Dispensa Toscana', why: 'A considered selection of Italian favourites for eight guests.', image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=700&q=85', selected: true },
  { id: 4, name: 'Linen table runner · natural', category: 'Home', price: 62, seller: 'Studio Tessile', why: 'Natural linen adds warmth without competing with the table.', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700&q=85', selected: true },
  { id: 5, name: 'Beeswax taper candles · set of 8', category: 'Decor', price: 34, seller: 'Luce Objects', why: 'A soft, warm glow for the evening.', image: 'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?w=700&q=85', selected: true },
  { id: 6, name: 'Small-batch olive oil gift duo', category: 'Guest gifts', price: 48, seller: 'Oliva & Co.', why: 'A thoughtful take-home gesture for each couple.', image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=700&q=85', selected: false },
];

const money = (n: number) => new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);

function Brand() {
  return (
    <span
      className="brand"
      aria-label="amazon privé"
      style={{ gap: 0 }}
    >
      <span
        style={{
          position: 'relative',
          display: 'inline-flex',
          alignItems: 'center',
          paddingBottom: '10px',
          lineHeight: 1,
        }}
      >
        <span>
          amazon <b>privé</b>
        </span>
        <svg
          viewBox="0 0 68 13"
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: 0,
            bottom: '-1px',
            width: '67px',
            height: '12px',
            overflow: 'visible',
          }}
        >
          <path
            d="M2 2.5 C18 12 45 12 62 2.5"
            fill="none"
            stroke="#b39a69"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
          <path
            d="M55.5 2.5 L62 2.5 L59 8"
            fill="none"
            stroke="#b39a69"
            strokeWidth="1.15"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </span>
  );
}

function Photo({ src, alt }: { src: string; alt: string }) {
  return <img src={src} alt={alt} />;
}

export default function Page() {
  const [screen, setScreen] = useState<Screen>('amazon');
  const [history, setHistory] = useState<Screen[]>([]);
  const [selectedPrefs, setSelectedPrefs] = useState<string[]>(['More time for myself', 'Effortless shopping']);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { who: 'concierge', text: 'Good afternoon, Rhea. What can we take care of today?' },
  ]);
  const [draft, setDraft] = useState('');
  const [step, setStep] = useState(0);
  const [paid, setPaid] = useState(false);
  const [rating, setRating] = useState(5);
  const [toast, setToast] = useState('');

  const total = useMemo(() => products.filter(p => p.selected).reduce((sum, p) => sum + p.price, 0), [products]);
  const count = products.filter(p => p.selected).length;

  const go = (next: Screen) => {
    if (next === screen) return;
    setHistory(current => [...current, screen]);
    setScreen(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const back = () => {
    const previous = history[history.length - 1];
    if (previous) {
      setHistory(current => current.slice(0, -1));
      setScreen(previous);
    } else {
      setScreen(screen === 'amazon' ? 'amazon' : 'home');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const home = () => {
    setHistory([]);
    setScreen('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(''), 2300);
  };

  const toggleProduct = (id: number) => setProducts(current => current.map(p => p.id === id ? { ...p, selected: !p.selected } : p));

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    setMessages(current => [...current, { who: 'you', text }]);
    setDraft('');
    window.setTimeout(() => {
      setMessages(current => [...current, {
        who: 'concierge',
        text: text.toLowerCase().includes('budget')
          ? 'Of course. I’ll keep the selection considered and within your preferred spend. Would you like me to prepare a proposal?'
          : 'Absolutely, Rhea. I’ll take care of the details and bring back a considered selection for your approval. Would you like me to include the essentials as well?',
      }]);
    }, 350);
  };

  const nav = [
    { label: 'Home', icon: Home, target: 'home' as Screen },
    { label: 'Concierge', icon: MessageCircle, target: 'concierge' as Screen },
    { label: 'Discover', icon: Sparkles, target: 'selection' as Screen },
    { label: 'Orders', icon: PackageCheck, target: 'tracking' as Screen },
    { label: 'Profile', icon: UserRound, target: 'profile' as Screen },
  ];

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="header-left">
          {screen !== 'amazon' && <button className="back-button header-back" aria-label="Go back" onClick={back}><ArrowLeft size={18} /></button>}
          <button className="amazon-switch" onClick={() => go('amazon')}><span className="switch-dot" /> Amazon <ChevronDown size={13} /></button>
        </div>

        <button className="brand-home" aria-label="Amazon Privé home" onClick={home}>
          <Brand />
        </button>

        <div className="top-actions">
          <button aria-label="Search" onClick={() => go('selection')}><Search size={18} /></button>
          <button aria-label="Profile" onClick={() => go('profile')}><UserRound size={18} /></button>
          <button className="bag-button" aria-label="Shopping bag" onClick={() => go('checkout')}><ShoppingBag size={17} /><span>{count}</span></button>
        </div>
      </header>

      {screen === 'amazon' && <section className="amazon-page">
        <div className="amazon-nav"><span>☰ All</span><span>Today&apos;s Deals</span><span>Customer Service</span><span>Gift Cards</span><span>Sell</span></div>
        <div className="amazon-hero">
          <div><p className="eyebrow">A NEW WAY TO EXPERIENCE AMAZON</p><h1>More time for<br />what matters.</h1><p>Discover a more personal way to shop, with a dedicated concierge who takes care of the details.</p><button className="btn dark" onClick={() => go('invite')}>Discover Amazon Privé <ArrowRight size={16} /></button></div>
          <div className="amazon-hero-image"><Photo src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=90" alt="Warm, considered contemporary home" /><div className="floating-note"><Crown size={17} /><span>Introducing<br /><b>Amazon Privé</b></span></div></div>
        </div>
        <div className="amazon-strip"><span>Inspired living, thoughtfully delivered.</span><span>Explore a new standard of service <ArrowRight size={14} /></span></div>
        <div className="amazon-discover"><p className="eyebrow">A MORE CONSIDERED WAY TO SHOP</p><h2>Discover something for every day.</h2><button className="btn primary" onClick={() => go('invite')}>Explore Amazon Privé <ArrowRight size={15} /></button></div>
      </section>}

      {screen === 'invite' && <section className="invite-page">
        <div className="invite-image"><Photo src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400&q=90" alt="Quiet luxury interior" /><div className="image-caption">A MORE PERSONAL WAY TO EXPERIENCE AMAZON</div></div>
        <div className="invite-copy"><p className="eyebrow">AN INVITATION, EXTENDED</p><h1>Rhea, you&apos;re<br /><i>invited.</i></h1><p className="lead">Meet Amazon Privé. A considered experience designed around your time, your taste and the things that matter to you.</p>
          <div className="benefit-grid">{[[Crown, 'Personal concierge'], [ShieldCheck, 'Trusted marketplace'], [Sparkles, 'Privileged access'], [Truck, 'Priority delivery'], [Heart, 'Personalised shopping'], [Headphones, 'Premium after-care']].map(([Icon, label]: any) => <div className="benefit" key={label}><Icon size={18} /><span>{label}</span></div>)}</div>
          <div className="membership-note"><span>YOUR MEMBERSHIP</span><b>Invitation access · Details to follow</b><small>Explore the experience before completing your preferences.</small></div>
          <button className="btn primary full" onClick={() => { setStep(0); go('onboarding'); }}>Accept your invitation <ArrowRight size={16} /></button>
        </div>
      </section>}

      {screen === 'onboarding' && <section className="onboarding-page">
        <div className="progress-line"><span style={{ width: `${(step + 1) * 33.33}%` }} /></div>
        <div className="onboarding-inner"><p className="eyebrow">A LITTLE ABOUT YOU · 0{step + 1} / 03</p><h1>{step === 0 ? 'Make it yours.' : step === 1 ? 'A few of your favourites.' : 'The details matter.'}</h1>
          <p className="muted">{step === 0 ? 'What does luxury mean to you? Choose what matters most.' : step === 1 ? 'Tell us what you love. You can always change this later.' : 'How should we make things effortless?'}</p>
          {step === 0 ? <div className="choice-grid">{['More time for myself', 'Personal attention', 'Exclusive access', 'Privacy and discretion', 'Effortless shopping'].map((pref, i) => <button className={`choice ${selectedPrefs.includes(pref) ? 'chosen' : ''}`} key={pref} onClick={() => setSelectedPrefs(current => current.includes(pref) ? current.filter(x => x !== pref) : [...current, pref])}><span>{['◷', '♡', '✳', '⌑', '↗'][i]}</span>{pref}{selectedPrefs.includes(pref) && <Check size={16} />}</button>)}</div>
            : step === 1 ? <div className="choice-grid">{['Interiors & design', 'Food & entertaining', 'Fashion & accessories', 'Beauty & wellbeing', 'Travel & experiences', 'Thoughtful gifting'].map((pref, i) => <button className={`choice ${selectedPrefs.includes(pref) ? 'chosen' : ''}`} key={pref} onClick={() => setSelectedPrefs(current => current.includes(pref) ? current.filter(x => x !== pref) : [...current, pref])}><span>{['⌂', '✧', '◇', '♡', '✈', '☆'][i]}</span>{pref}{selectedPrefs.includes(pref) && <Check size={16} />}</button>)}</div>
              : <div className="onboarding-summary"><div><span>YOUR SERVICE STYLE</span><b>{selectedPrefs.length ? selectedPrefs.join(' · ') : 'A little of everything'}</b></div><div><span>YOUR CONCIERGE</span><b>Available whenever you need us</b></div></div>}
          <div className="onboarding-actions"><button className="text-button" onClick={home}>Skip for now</button><button className="btn primary" onClick={() => step < 2 ? setStep(step + 1) : home()}>{step < 2 ? 'Continue' : 'Enter Privé'} <ArrowRight size={16} /></button></div>
        </div>
      </section>}

      {screen === 'home' && <>
        <section className="welcome"><div><p className="eyebrow">THURSDAY, 10 DECEMBER · MILAN</p><h1>Good afternoon, Rhea.<br /><i>What can we take care of today?</i></h1><p>Your time is precious. Let us take the details off your hands.</p></div><div className="welcome-seal"><Crown size={22} /><span>YOUR PRIVATE<br />CONCIERGE</span></div></section>
        <section className="home-content"><button className="concierge-hero" onClick={() => go('concierge')}><div><span className="eyebrow">HERE WHEN YOU NEED US</span><h2>One request.<br /><i>Everything taken care of.</i></h2><p>Tell us what you have in mind. We&apos;ll take it from here.</p><span className="hero-link">Speak to your concierge <ArrowRight size={15} /></span></div><div className="concierge-visual"><Photo src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=900&q=85" alt="Elegant hospitality setting" /><div className="online-pill"><span /> Concierge available</div></div></button>
          <div className="section-heading"><div><p className="eyebrow">A THOUGHTFUL PLACE TO BEGIN</p><h2>Consider it taken care of.</h2></div><button className="text-button" onClick={() => go('selection')}>Explore curated ideas <ArrowRight size={14} /></button></div>
          <div className="home-cards"><button onClick={() => go('selection')}><Photo src="https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=700&q=85" alt="Beautiful tableware" /><span>THE ART OF HOSTING</span><b>Bring everyone together.</b></button><button onClick={() => go('selection')}><Photo src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=700&q=85" alt="Seasonal flowers" /><span>THOUGHTFUL DETAILS</span><b>It&apos;s the little things.</b></button><button onClick={() => go('concierge')}><Photo src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=700&q=85" alt="Restaurant dining" /><span>YOUR PRIVATE CONCIERGE</span><b>Tell us what you have in mind.</b></button></div>
        </section>
      </>}

      {screen === 'concierge' && <section className="chat-page">
        <div className="chat-top"><button className="back-button" aria-label="Go back" onClick={back}><ArrowLeft size={17} /></button><div className="concierge-avatar"><Sparkles size={18} /></div><div><b>Your Privé concierge</b><small><span className="live-dot" /> Available now · Usually replies instantly</small></div><button className="human-button" onClick={() => notify('A human concierge would join this conversation in the full service.')}>Talk to a person</button></div>
        <div className="chat-context"><p className="eyebrow">A MORE PERSONAL SERVICE</p><h1>Good afternoon, Rhea.</h1><p>Tell me what you have in mind. No need to search, compare or coordinate. That&apos;s what I&apos;m here for.</p></div>
        <div className="messages">{messages.map((message, index) => <div className={`message ${message.who === 'you' ? 'mine' : ''}`} key={index}>{message.who === 'concierge' && <span className="mini-avatar"><Sparkles size={13} /></span>}<div><small>{message.who === 'you' ? 'You' : 'Your concierge'}</small><p>{message.text}</p></div></div>)}</div>
        <div className="suggestion-chips"><button onClick={() => setDraft('Help me plan a dinner for eight')}>Plan a dinner for eight</button><button onClick={() => setDraft('I need a thoughtful gift')}>Find a thoughtful gift</button><button onClick={() => setDraft('Help me with my home')}>Something for my home</button></div>
        <div className="chat-compose"><input value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') send(); }} placeholder="Tell us what you have in mind…" /><button aria-label="Send message" onClick={send}><ArrowRight size={18} /></button></div>
        <button className="proposal-link" onClick={() => go('selection')}>View your dinner-for-eight proposal <ArrowRight size={15} /></button>
      </section>}

      {screen === 'selection' && <section className="selection-page">
        <div className="page-intro"><p className="eyebrow">PERSONALLY CURATED FOR RHEA</p><h1>Your dinner<br /><i>for eight.</i></h1><p>A considered selection for an evening around the table. Every detail, thoughtfully brought together.</p><div className="proposal-meta"><span><Clock3 size={14} /> Requested for today, 6 PM</span><span><ShieldCheck size={14} /> Verified independent sellers</span></div></div>
        <div className="selection-layout"><div className="product-list">{products.map(product => <article className={`product-row ${!product.selected ? 'not-selected' : ''}`} key={product.id}><div className="product-photo"><Photo src={product.image} alt={product.name} /></div><div className="product-info"><span className="eyebrow">{product.category.toUpperCase()}</span><h3>{product.name}</h3><p>{product.why}</p><small><ShieldCheck size={12} /> {product.seller} · Verified seller</small><div className="product-mobile-price">{money(product.price)}</div></div><div className="product-actions"><b>{money(product.price)}</b><button className={product.selected ? 'selected-toggle selected' : 'selected-toggle'} onClick={() => toggleProduct(product.id)}>{product.selected ? <><Check size={14} /> Added</> : <><span>+</span> Add</>}</button></div></article>)}</div>
          <aside className="proposal-card"><p className="eyebrow">YOUR CONSIDERED SELECTION</p><h3>A lovely evening, made simple.</h3><div className="proposal-total"><span>{count} items selected</span><b>{money(total)}</b></div><p className="small-note">Prices shown are illustrative for this concept prototype.</p><button className="btn primary full" onClick={() => go('checkout')}>Continue to checkout <ArrowRight size={15} /></button><button className="text-button full" onClick={() => go('concierge')}>Ask your concierge a question</button></aside>
        </div>
      </section>}

      {screen === 'checkout' && <section className="checkout-page">
        <div className="checkout-head"><p className="eyebrow">A SINGLE, SIMPLE CHECKOUT</p><h1>Everything,<br /><i>in one order.</i></h1><p>One approval. Coordinated delivery. No juggling multiple sellers.</p></div>
        <div className="checkout-layout"><div className="checkout-details"><div className="checkout-block"><div className="block-title"><span>01</span><h3>Delivery details</h3></div><div className="address-card"><Home size={19} /><div><b>Home · Rhea Moretti</b><p>Via della Spiga 18, 20121 Milano, Italy</p></div><button onClick={() => notify('Address editing is simulated.')}>Edit</button></div><div className="delivery-slot"><Truck size={19} /><div><b>Today, 4 PM – 6 PM</b><p>Coordinated delivery · Priority service</p></div><CheckCircle2 size={18} /></div></div>
          <div className="checkout-block"><div className="block-title"><span>02</span><h3>Delivery preferences</h3></div><label className="check-row"><input type="checkbox" defaultChecked /><span>Please coordinate all deliveries together</span></label><label className="check-row"><input type="checkbox" /><span>Gift wrap eligible items</span></label><label className="check-row"><input type="checkbox" defaultChecked /><span>Leave a note with my order</span></label></div>
          <div className="checkout-block"><div className="block-title"><span>03</span><h3>Payment method</h3></div><div className="payment-card"><ShieldCheck size={19} /><div><b>Visa ending in 2048</b><p>Secure payment · Demonstration only</p></div><CheckCircle2 size={18} /></div></div></div>
          <aside className="order-summary"><p className="eyebrow">ORDER SUMMARY</p><h3>Your dinner essentials</h3>{products.filter(p => p.selected).map(p => <div className="summary-line" key={p.id}><span>{p.name}</span><b>{money(p.price)}</b></div>)}<div className="summary-line"><span>Coordinated delivery</span><b>Included</b></div><div className="summary-total"><span>Total</span><b>{money(total)}</b></div><p className="small-note">This is a non-transactional prototype. No payment will be collected.</p><button className="btn primary full" onClick={() => { setPaid(true); go('tracking'); }}>Confirm order <ArrowRight size={15} /></button></aside>
        </div>
      </section>}

      {screen === 'tracking' && <section className="tracking-page"><div className="tracking-icon"><PackageCheck size={30} /></div><p className="eyebrow">YOUR ORDER IS IN GOOD HANDS</p><h1>{paid ? 'It’s taken care of.' : 'Your order.'}</h1><p className="tracking-lead">Your dinner essentials are being brought together. We&apos;ll keep you updated, without the noise.</p><div className="eta-card"><span>ESTIMATED DELIVERY</span><b>Today, 4 PM – 6 PM</b><small>Via della Spiga 18 · Milano</small></div><div className="timeline">{[['Order confirmed', 'Your selection has been approved.', 'complete'], ['Sellers preparing', 'Your items are being carefully prepared.', 'active'], ['Coordinated collection', 'We’ll bring everything together.', ''], ['On its way', 'Your delivery is on the way.', '']].map(([title, description, status], index) => <div className={`timeline-item ${status}`} key={title}><span className="timeline-dot">{status === 'complete' ? <Check size={13} /> : index + 1}</span><div><b>{title}</b><p>{description}</p></div></div>)}</div><div className="tracking-actions"><button className="btn primary" onClick={() => go('delivery')}>Delivery details <ArrowRight size={15} /></button><button className="text-button" onClick={() => go('concierge')}>Contact concierge</button></div></section>}

      {screen === 'delivery' && <section className="delivery-page"><div className="delivery-photo"><Photo src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600&q=90" alt="Beautifully prepared home and table" /><div className="delivery-overlay"><p className="eyebrow">THE PRIVÉ DIFFERENCE</p><h1>Delivered<br /><i>with care.</i></h1></div></div><div className="delivery-copy"><div><p className="eyebrow">A THOUGHTFUL FINISH</p><h2>It&apos;s more than a delivery.</h2><p>Every detail has been considered, from the first conversation to the moment everything arrives at your door. One coordinated experience, thoughtfully delivered.</p></div><div className="delivery-perks"><span><PackageCheck size={17} /> Carefully brought together</span><span><Heart size={17} /> A personal note, just for you</span><span><Leaf size={17} /> Thoughtful packaging</span></div><button className="btn primary" onClick={() => go('feedback')}>How did we do? <ArrowRight size={15} /></button></div></section>}

      {screen === 'feedback' && <section className="feedback-page"><div className="feedback-mark"><Heart size={27} /></div><p className="eyebrow">A NOTE FROM YOUR CONCIERGE</p><h1>Was everything<br /><i>as you expected?</i></h1><p>Your feedback helps us make the next experience even more personal.</p><div className="rating-row">{[1, 2, 3, 4, 5].map(n => <button key={n} className={rating >= n ? 'rated' : ''} onClick={() => setRating(n)}>★</button>)}</div><textarea placeholder="Anything you’d like us to know? (optional)" /><label className="check-row remember"><input type="checkbox" defaultChecked /><span>Remember my preferences for next time</span></label><button className="btn primary full" onClick={() => { notify('Thank you, Rhea. Your feedback has been shared.'); go('home'); }}>Send feedback <ArrowRight size={15} /></button><button className="text-button full" onClick={() => go('concierge')}>Speak to your concierge</button></section>}

      {screen === 'profile' && <section className="profile-page"><p className="eyebrow">YOUR PRIVÉ, YOUR WAY</p><h1>A little more<br /><i>personal.</i></h1><div className="profile-card"><div className="profile-avatar">R</div><div><b>Rhea Moretti</b><p>Privé member · Milan</p></div><span className="member-label"><Crown size={13} /> PRIVÉ</span></div><div className="profile-links">{[['Personal preferences', 'Your tastes, thoughtfully remembered'], ['Favourite brands', 'The names you love'], ['Saved addresses', 'Places we can deliver to'], ['Important dates', 'Never miss a meaningful moment'], ['Previous requests', 'Your concierge history'], ['Privacy & permissions', 'You’re always in control'], ['Membership & benefits', 'Your Privé membership']].map(([title, description]) => <button key={title} onClick={() => notify(`${title} settings are available in this prototype.`)}><span><b>{title}</b><small>{description}</small></span><ChevronRight size={17} /></button>)}</div><button className="btn outline full" onClick={() => go('amazon')}>Switch to regular Amazon</button></section>}

      {screen !== 'amazon' && screen !== 'invite' && screen !== 'onboarding' && <nav className="bottom-nav">{nav.map(({ label, icon: Icon, target }) => <button key={label} className={screen === target ? 'active' : ''} onClick={() => go(target)}><Icon size={18} /><span>{label}</span></button>)}</nav>}
      {toast && <div className="toast"><CheckCircle2 size={16} />{toast}<button aria-label="Dismiss notification" onClick={() => setToast('')}><X size={13} /></button></div>}
    </main>
  );
}
