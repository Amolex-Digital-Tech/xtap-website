import Link from "next/link";

/** X TAP site header: name, page links and the order button. */
export function XtapHeader() {
  return (
    <header className="xt-hdr">
      <div className="xt-bar">
        <Link href="/" className="xt-brand" aria-label="X TAP by Amolex, home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="xt-logo" src="/logos/xtap-logo.svg" alt="X TAP by Amolex" width={1056} height={287} />
          <span className="xt-by">by Amolex</span>
        </Link>
        <nav className="xt-nav" aria-label="Main">
          <Link href="/#how">How it works</Link>
          <Link href="/#price">Price</Link>
          <Link href="/demo">Demo</Link>
          <Link href="/#questions">Questions</Link>
        </nav>
        <Link href="/#order" className="btn btn-primary xt-cta">Order now</Link>
      </div>
    </header>
  );
}
