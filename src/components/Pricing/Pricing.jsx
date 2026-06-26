import React, { useState, useEffect } from 'react'
import { ArrowPath } from '../../assets/svgs'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { pricingMatrix } from '../../data/pricingMatrix'

const CURRENCY_SYMBOLS = { USD: '$', INR: '₹', EUR: '€' };

// Tiny Pub/Sub Store to completely isolate state from the parent layout
const createPricingStore = () => {
  let state = { currency: 'USD', isAnnual: false };
  const listeners = new Set();
  return {
    getState: () => state,
    setCurrency: (c) => { state = { ...state, currency: c }; listeners.forEach(l => l()); },
    setIsAnnual: (a) => { state = { ...state, isAnnual: a }; listeners.forEach(l => l()); },
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    }
  };
};

export const pricingStore = createPricingStore();

// Fully Isolated Price Text Node Component
const PriceDisplay = React.memo(({ planName }) => {
  const [state, setState] = useState(pricingStore.getState());
  
  useEffect(() => {
    return pricingStore.subscribe(() => setState(pricingStore.getState()));
  }, []);

  const symbol = CURRENCY_SYMBOLS[state.currency];
  const monthlyPrice = pricingMatrix[state.currency][planName];
  const displayedPrice = state.isAnnual ? Math.round(monthlyPrice * 12 * 0.8) : monthlyPrice;
  const displayPeriod = state.isAnnual ? '/yr' : '/mo';

  return (
    <div className="mb-6 flex items-baseline gap-1">
      <span className="text-5xl font-black text-primary font-heading tracking-tighter">{symbol}{displayedPrice}</span>
      <span className="text-secondary/60 font-medium text-sm tracking-widest uppercase">{displayPeriod}</span>
    </div>
  );
});

const BillingToggle = React.memo(() => {
  const [isAnnual, setIsAnnual] = useState(pricingStore.getState().isAnnual);
  
  useEffect(() => {
    return pricingStore.subscribe(() => setIsAnnual(pricingStore.getState().isAnnual));
  }, []);

  const handleBillingKeyDown = (e) => {
    let nextAnnual = isAnnual;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'End') {
      e.preventDefault();
      nextAnnual = true;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'Home') {
      e.preventDefault();
      nextAnnual = false;
    }
    
    if (nextAnnual !== isAnnual) {
      pricingStore.setIsAnnual(nextAnnual);
      document.getElementById(`billing-tab-${nextAnnual ? 'annual' : 'monthly'}`)?.focus();
    }
  };

  return (
    <div className="relative flex items-center bg-surface/40 backdrop-blur-md p-1 rounded-sm border border-white/5" role="radiogroup" aria-label="Billing cycle">
      <div 
        className={`absolute top-1 bottom-1 w-[calc(50%-4px)] bg-primary/10 rounded-sm shadow-sm transition-transform duration-300 ease-out ${isAnnual ? 'translate-x-[calc(100%+4px)]' : 'translate-x-0'}`}
        aria-hidden="true"
      ></div>
      <button 
        id="billing-tab-monthly"
        onClick={() => pricingStore.setIsAnnual(false)}
        onKeyDown={handleBillingKeyDown}
        tabIndex={!isAnnual ? 0 : -1}
        className={`relative z-10 px-6 py-2 font-bold text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm ${!isAnnual ? 'text-primary' : 'text-secondary hover:text-primary'}`}
        role="radio"
        aria-checked={!isAnnual}
      >
        Monthly
      </button>
      <button 
        id="billing-tab-annual"
        onClick={() => pricingStore.setIsAnnual(true)}
        onKeyDown={handleBillingKeyDown}
        tabIndex={isAnnual ? 0 : -1}
        className={`relative z-10 px-6 py-2 font-bold text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm flex items-center gap-2 ${isAnnual ? 'text-primary' : 'text-secondary hover:text-primary'}`}
        role="radio"
        aria-checked={isAnnual}
      >
        Annual <span className="text-[10px] bg-accent/20 text-accent px-2 py-0.5 rounded-sm">-20%</span>
      </button>
    </div>
  );
});

const CurrencySwitcher = React.memo(() => {
  const [currency, setCurrency] = useState(pricingStore.getState().currency);
  
  useEffect(() => {
    return pricingStore.subscribe(() => setCurrency(pricingStore.getState().currency));
  }, []);

  const currencies = Object.keys(pricingMatrix);
  
  const handleCurrencyKeyDown = (e, curIndex) => {
    let nextIndex = curIndex;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      nextIndex = (curIndex + 1) % currencies.length;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      nextIndex = (curIndex - 1 + currencies.length) % currencies.length;
    } else if (e.key === 'Home') {
      e.preventDefault();
      nextIndex = 0;
    } else if (e.key === 'End') {
      e.preventDefault();
      nextIndex = currencies.length - 1;
    }
    
    if (nextIndex !== curIndex) {
      pricingStore.setCurrency(currencies[nextIndex]);
      document.getElementById(`currency-tab-${currencies[nextIndex]}`)?.focus();
    }
  };

  return (
    <div className="flex items-center gap-1 bg-surface/40 backdrop-blur-md p-1 rounded-sm border border-white/5" role="radiogroup" aria-label="Currency selection">
      {currencies.map((cur, idx) => (
        <button
          key={cur}
          id={`currency-tab-${cur}`}
          onClick={() => pricingStore.setCurrency(cur)}
          onKeyDown={(e) => handleCurrencyKeyDown(e, idx)}
          tabIndex={currency === cur ? 0 : -1}
          className={`px-4 py-2 rounded-sm text-sm font-bold transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${currency === cur ? 'bg-primary/10 text-primary shadow-sm' : 'text-secondary hover:text-primary hover:bg-surface/50'}`}
          role="radio"
          aria-checked={currency === cur}
        >
          {cur}
        </button>
      ))}
    </div>
  );
});

const PlanCard = React.memo(({ name, isPopular, features }) => {
  return (
    <article className={`card p-8 flex flex-col group ${isPopular ? 'border-primary/50 relative md:-translate-y-4 md:hover:-translate-y-6 shadow-[0_0_40px_rgba(17,76,90,0.4)]' : 'border-surface/20'}`}>
      {isPopular && (
        <div className="absolute top-0 right-0 bg-primary text-background text-xs font-black px-4 py-1.5 rounded-bl-lg rounded-tr-lg tracking-widest">MOST POPULAR</div>
      )}
      <div className="tech-label mb-2 opacity-100 text-secondary">{name.toUpperCase()}</div>
      <p className="body-text mb-8 text-sm h-10">
        {name === 'Basic' && 'Perfect for small teams getting started.'}
        {name === 'Pro' && 'For growing businesses needing more power.'}
        {name === 'Enterprise' && 'Custom solutions for large organizations.'}
      </p>
      
      {/* 
        This is the only component that updates when pricing state changes.
        Parent card NEVER re-renders. 
      */}
      <PriceDisplay planName={name} />
      
      <ul className="space-y-4 mb-8 flex-1 body-text text-sm" aria-label={`Features for ${name} plan`}>
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-center gap-3">
            <div className={`p-1 rounded-sm ${isPopular ? 'bg-primary/20 text-primary' : 'bg-surface/50 text-secondary'}`}>
               <img src={ArrowPath} className={`w-3.5 h-3.5 transition-transform duration-500 group-hover:rotate-180`} alt="" aria-hidden="true" loading="lazy" />
            </div>
            {feature}
          </li>
        ))}
      </ul>
      <button className={isPopular ? "button-primary w-full" : "button-secondary w-full"} aria-label={`Choose ${name} plan`}>
        {name === 'Enterprise' ? 'Contact Sales' : `Choose ${name}`}
      </button>
    </article>
  )
});

export default function Pricing() {
  const revealRef = useScrollReveal();
  return (
    <section id="pricing" className="section bg-background relative z-10" ref={revealRef}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--color-surface)_0%,_transparent_70%)] opacity-20 pointer-events-none"></div>
      <div className="container">
        <div className="text-center w-full max-w-[48rem] mx-auto mb-16 md:mb-24">
          <div className="tech-label justify-center">
            <span className="w-2 h-2 bg-accent rounded-full animate-ping mr-2"></span>
            003 TARIFFS
          </div>
          <h2 className="heading mb-6 w-full">Simple, transparent <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-highlight">pricing</span></h2>
          <p className="subtitle w-full mb-10">No hidden fees. Just clear, predictable pricing for powerful AI workflows.</p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <BillingToggle />
            <CurrencySwitcher />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-[72rem] mx-auto">
          <PlanCard 
            name="Basic" 
            isPopular={false}
            features={['5 Custom Agents', 'Basic Analytics', 'Community Support']}
          />
          <PlanCard 
            name="Pro" 
            isPopular={true}
            features={['Unlimited Agents', 'Advanced Neural Analytics', 'Priority 24/7 Support']}
          />
          <PlanCard 
            name="Enterprise" 
            isPopular={false}
            features={['Dedicated Infrastructure', 'Custom SLA & Training', 'On-Premise Deployment']}
          />
        </div>
      </div>
    </section>
  )
}
