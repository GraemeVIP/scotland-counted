import Image from "next/image";
import s from "./samples.module.css";

const sizes = "(max-width: 760px) 94vw, (max-width: 1300px) 30vw, 380px";

export default function SampleAds() {
  return (
    <section className={s.section} id="examples" aria-labelledby="examples-heading">
      <h2 id="examples-heading">We’ll design your advert for you.</h2>
      <p className={s.intro}>You don’t need to send us a logo, photos or even a line of text. We’ll write the words, source the images and design the whole advert. It’s included in the price. You get the final say before it goes live.</p>
      <p className={s.caption}>Three sample adverts for fictional businesses</p>
      <div className={s.gallery}>
        <figure className={s.move}>
          <div className={s.copy}>
            <p className={s.brand}>
              <svg width="34" height="34" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 12 17 5l15 7v15l-15 7L3 27zM3 12l14 7 15-7M17 19v15M10 9l15 7v7"/>
              </svg>
              Neuk Removals
            </p>
            <h3>You take the keys.<br /><em>We’ll take the lot.</em></h3>
            <p>Moving in Fife? Get one fixed price for the packing, the van and the team.</p>
            <span className={s.action}>Get my moving quote <span aria-hidden="true">↗</span></span>
          </div>
          <div className={s.portrait}>
            <Image src="/images/brand/advert-sample-move.webp" sizes={sizes} fill alt="A removals worker carrying a houseplant in a moving box" />
          </div>
        </figure>
        <figure className={s.heat}>
          <div className={s.portrait}>
            <Image src="/images/brand/advert-sample-heat.webp" sizes={sizes} fill alt="A heating engineer servicing a boiler" />
            <span className={s.stamp}>Glasgow<br /><strong>24/7</strong>callouts</span>
          </div>
          <div className={s.copy}>
            <p className={s.brand}>
              <svg width="29" height="34" viewBox="0 0 32 38" fill="currentColor" aria-hidden="true">
                <path d="M15 1C17 13 1 14 2 25c.4 7 6 12 13 12-8-7 2-12 3-18 4 5 9 12 1 18 15-3 15-18 8-25 1 5-2 7-3 7C25 11 21 5 15 1Z"/>
              </svg>
              Brae &amp; Ember
            </p>
            <h3>Boiler packed in?</h3>
            <p>We’ll price the repair first. If you need a new boiler, we’ll quote for the full job, including fitting and removal.</p>
            <span className={s.action}>Book an engineer <span aria-hidden="true">↗</span></span>
          </div>
        </figure>
        <figure className={s.solar}>
          <div className={s.copy}>
            <p className={s.brand}>
              <svg width="32" height="32" viewBox="0 0 36 36" stroke="currentColor" strokeWidth="2.4" fill="none" aria-hidden="true">
                <circle cx="18" cy="18" r="8"/><path d="M18 1v5m0 24v5M1 18h5m24 0h5M6 6l4 4m16 16 4 4M6 30l4-4m16-16 4-4"/>
              </svg>
              Braeside Solar
            </p>
            <h3>What could your<br />roof save you?</h3>
            <p>We’ll use your roof and your electricity bill to price up solar panels with and without a battery.</p>
          </div>
          <div className={s.portrait}>
            <Image src="/images/brand/advert-sample-solar.webp" sizes={sizes} fill alt="Sunlight on rooftop solar panels above a Scottish family home" />
          </div>
          <span className={s.action}>Get my free estimate <span aria-hidden="true">↗</span></span>
        </figure>
      </div>
    </section>
  );
}
