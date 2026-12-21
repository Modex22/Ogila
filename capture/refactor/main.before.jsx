import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import data from "./data.json";
import "./style.css";
const { products, sections: s, logos } = data;
const path = () => location.pathname;
const title = (x) => x.replaceAll("-", " ").toUpperCase();
function Icon({ name }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      aria-hidden="true"
    >
      {name === "search" ? (
        <>
          <circle cx="10" cy="10" r="6.5" />
          <path d="m15 15 6 6" />
        </>
      ) : name === "bag" ? (
        <>
          <path d="M5 8h14l1 13H4L5 8Z" />
          <path d="M8 8V6a4 4 0 0 1 8 0v2" />
        </>
      ) : name === "user" ? (
        <>
          <circle cx="12" cy="6" r="3" />
          <path d="M5 21v-3a7 7 0 0 1 14 0v3H5Z" />
        </>
      ) : name === "menu" ? (
        <path d="M3 7h18M3 16h18" />
      ) : (
        <path d="m5 5 14 14M19 5 5 19" />
      )}
    </svg>
  );
}
function App() {
  const [url, setUrl] = useState(path()),
    [menu, setMenu] = useState(""),
    [panel, setPanel] = useState(""),
    [query, setQuery] = useState(""),
    [scrolled, setScrolled] = useState(false),
    [region, setRegion] = useState("Australia · AUD"),
    [bag, setBag] = useState(() => {
      try {
        return JSON.parse(localStorage.getItem("afends-bag")) || [];
      } catch {
        return [];
      }
    }),
    [quick, setQuick] = useState(null),
    [size, setSize] = useState(""),
    [notice, setNotice] = useState("");
  const home = url === "/";
  const current = products.find((p) => p.href === url);
  const close = () => {
    setPanel("");
    setMenu("");
    setQuick(null);
    setNotice("");
  };
  function go(href) {
    history.pushState({}, "", href);
    setUrl(href);
    close();
    window.scrollTo(0, 0);
  }
  useEffect(() => {
    const pop = () => {
      setUrl(path());
      close();
    };
    const scroll = () => setScrolled(scrollY > 30);
    const esc = (e) => {
      if (e.key === "Escape") close();
    };
    addEventListener("popstate", pop);
    addEventListener("scroll", scroll);
    addEventListener("keydown", esc);
    return () => {
      removeEventListener("popstate", pop);
      removeEventListener("scroll", scroll);
      removeEventListener("keydown", esc);
    };
  }, []);
  useEffect(() => {
    localStorage.setItem("afends-bag", JSON.stringify(bag));
  }, [bag]);
  useEffect(() => {
    document.body.style.overflow = panel || quick ? "hidden" : "";
    const previous = document.activeElement;
    const trap = (e) => {
      if (e.key !== "Tab" || (!panel && !quick)) return;
      const items = [
        ...document.querySelectorAll(
          ".drawer button,.drawer a,.drawer input,.drawer select,.drawer summary",
        ),
      ].filter((x) => x.offsetParent !== null);
      const first = items[0],
        last = items.at(-1);
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", trap);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", trap);
      previous?.focus();
    };
  }, [panel, quick]);
  function add(p, selected) {
    if (!selected) {
      setNotice("Please select a size.");
      return;
    }
    setBag((old) => {
      const found = old.find((x) => x.id === p.id && x.size === selected);
      return found
        ? old.map((x) => (x === found ? { ...x, qty: x.qty + 1 } : x))
        : [...old, { id: p.id, size: selected, qty: 1 }];
    });
    setQuick(null);
    setPanel("bag");
    setNotice("");
  }
  const Link = ({ to, children, ...props }) => (
    <a
      href={to}
      onClick={(e) => {
        if (!e.ctrlKey && !e.metaKey) {
          e.preventDefault();
          go(to);
        }
      }}
      {...props}
    >
      {children}
    </a>
  );
  function Card({ p }) {
    return (
      <article className="product-card">
        <Link to={p.href} className="product-image">
          <img src={p.images[0]} alt={p.name} loading="lazy" />
          {p.images[1] && (
            <img
              className="alternate"
              src={p.images[1]}
              alt=""
              loading="lazy"
            />
          )}
          <span className="material">
            {p.id.includes("hemp")
              ? "HEMP"
              : p.id.includes("recycled")
                ? "RECYCLED"
                : "ORGANIC"}
          </span>
        </Link>
        <button
          className="quick"
          aria-label={`Quick add ${p.name}`}
          onClick={() => {
            setQuick(p);
            setSize("");
            setNotice("");
          }}
        >
          ＋
        </button>
        <Link to={p.href}>
          <strong>{p.name.split(" - ")[0].toUpperCase()}</strong>
          <span>{p.name.split(" - ")[1]?.toUpperCase()}</span>
          <b>{p.price || "View product"}</b>
        </Link>
      </article>
    );
  }
  function Merch({ gender, index }) {
    const [tab, setTab] = useState("SHOP BY COLLECTION");
    const track = useRef();
    const tabs =
      gender === "womens"
        ? ["SHOP BY COLLECTION", "DRESSES", "SKIRTS", "TOPS", "SWIMWEAR"]
        : ["SHOP BY COLLECTION", "TEES", "BOARDSHORTS", "SHIRTS", "SHORTS"];
    const matches = (p) =>
      tab === "SHOP BY COLLECTION" ||
      new RegExp(
        tab === "DRESSES"
          ? "dress"
          : tab === "SKIRTS"
            ? "skirt"
            : tab === "TOPS"
              ? "top|tee"
              : tab === "SWIMWEAR"
                ? "swim|tankini|bikini"
                : tab === "TEES"
                  ? "tee"
                  : tab === "SHIRTS"
                    ? "shirt"
                    : tab === "BOARDSHORTS"
                      ? "boardshort"
                      : "short",
        "i",
      ).test(p.name);
    const list = products.filter((p) => p.gender === gender && matches(p));
    return (
      <section className="merch" data-section={gender}>
        <Link
          className="collection-banner"
          to={`/collections/all-${gender}-clothing`}
        >
          <img src={s[index].images[0].src} alt={`${gender} collection`} />
          <div>
            <h2>ALL {gender === "womens" ? "WOMENS" : "MEN'S"} CLOTHING</h2>
            <b>SHOP NOW ►</b>
          </div>
        </Link>
        <div className="merch-content">
          <h2 className="mobile-title">
            ALL {gender === "womens" ? "WOMENS" : "MEN'S"} CLOTHING
          </h2>
          <div className="tabs">
            {tabs.map((t) => (
              <button
                key={t}
                className={t === tab ? "active" : ""}
                onClick={() => {
                  setTab(t);
                  track.current?.scrollTo({ left: 0 });
                }}
              >
                {t}
              </button>
            ))}
          </div>
          <select
            className="mobile-tabs"
            value={tab}
            onChange={(e) => setTab(e.target.value)}
            aria-label={`${gender} collection`}
          >
            {tabs.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          <div className="product-track" ref={track}>
            {list.map((p) => (
              <Card key={p.id} p={p} />
            ))}
          </div>
          {list.length > 3 && (
            <button
              className="next"
              aria-label={`Next ${gender} products`}
              onClick={() =>
                track.current.scrollBy({
                  left: track.current.clientWidth * 0.8,
                  behavior: "smooth",
                })
              }
            >
              →
            </button>
          )}
        </div>
      </section>
    );
  }
  function Newsletter() {
    const [done, setDone] = useState(false);
    return (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setDone(true);
        }}
      >
        <p>Sign up to be the first to know about new drops and sales.</p>
        <input aria-label="First name" placeholder="First Name" required />
        <input aria-label="Email" type="email" placeholder="Email" required />
        <div className="interests">
          <label>
            <input type="checkbox" /> Womens
          </label>
          <label>
            <input type="checkbox" /> Mens
          </label>
        </div>
        <button className="black" type="submit">
          SIGN UP ►
        </button>
        {done && (
          <p role="status">
            Preview only — your details have not been submitted.
          </p>
        )}
      </form>
    );
  }
  function Footer() {
    const root = useRef();
    useEffect(() => {
      const sync = () =>
        root.current
          ?.querySelectorAll(".footer-columns>details")
          .forEach((d) => (d.open = innerWidth >= 750));
      sync();
      addEventListener("resize", sync);
      return () => removeEventListener("resize", sync);
    }, []);
    return (
      <footer ref={root} data-section="footer">
        <div className="footer-columns">
          {[
            [
              "HELP DESK",
              "Contact us",
              "Delivery & shipping",
              "Returns",
              "Start a return",
              "Size guide",
              "Care guide",
              "Our fibres",
              "FAQ",
              "Gift cards",
            ],
            [
              "CULTURE & STORES",
              "About us",
              "Concept stores",
              "Sustainability",
              "Blogs",
              "Careers",
            ],
            [
              "CONNECT",
              "Instagram",
              "Facebook",
              "YouTube",
              "Pinterest",
              "TikTok",
            ],
          ].map((col) => (
            <details key={col[0]} open>
              <summary>{col[0]}</summary>
              {col.slice(1).map((t) => (
                <a
                  key={t}
                  href={
                    new URL(
                      data.footerLinks.find(
                        (x) => x.text.toLowerCase() === t.toLowerCase(),
                      )?.href || "/",
                      "https://afends.com",
                    ).href
                  }
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.toUpperCase()} ↗
                </a>
              ))}
            </details>
          ))}
          <div>
            <h2>SUBSCRIBE</h2>
            <Newsletter />
          </div>
        </div>
        <div className="footer-bottom">
          <div>
            <div className="payments">
              VISA　●●　▣　PayPal　zip　Pay　G Pay　shop Pay
            </div>
            <p>
              QUESTION EVERYTHING © 2026 AFENDS PTY LTD · TERMS & CONDITIONS ·
              PRIVACY POLICY
            </p>
          </div>
          <em>
            AFENDS acknowledges the Bundjalung people as the traditional
            custodians of country that we live and work on today. We pay our
            respects to elders past and present and extend that respect to all
            aboriginal and Torres Strait Islander people today.
          </em>
        </div>
      </footer>
    );
  }
  const category = (gender, t) =>
    `/collections/${t === "Shop All" ? `all-${gender}-clothing` : `${gender}-${t.toLowerCase().replaceAll(" ", "-")}`}`;
  function Mega() {
    return (
      <div className="mega" onMouseLeave={() => setMenu("")}>
        <div className="mega-links">
          {(menu === "CULTURE"
            ? [
                ["NEWS", ...s[5].images.slice(0, 5).map((i) => i.alt)],
                [
                  "INSIDE AFENDS",
                  "About the brand",
                  "Stores",
                  "Sustainability",
                ],
              ]
            : [
                ["New Arrivals", "Best Sellers", "Shop All", "Essentials"],
                menu === "WOMENS"
                  ? [
                      "All Tops",
                      "Tees",
                      "Sleeveless",
                      "Long Sleeves",
                      "Jumpers & Hoodies",
                      "Jackets",
                    ]
                  : [
                      "All Tops",
                      "Tees",
                      "Shirts",
                      "Long Sleeves",
                      "Jumpers & Hoodies",
                      "Jackets",
                    ],
                ["All Bottoms", "Skirts", "Shorts", "Pants", "Jeans"],
                ["Accessories", "Headwear", "Sale"],
              ]
          ).map((col, i) => (
            <div key={i}>
              {col.map((t) => (
                <Link
                  key={t}
                  to={
                    menu === "CULTURE"
                      ? "/blogs/behind-the-brand"
                      : category(menu.toLowerCase(), t)
                  }
                >
                  {t}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <img
          src={s[menu === "MENS" ? 3 : 1].images[0].src}
          alt="Latest collection"
        />
      </div>
    );
  }
  function Collection() {
    const [sort, setSort] = useState("Featured"),
      [filter, setFilter] = useState("All"),
      [show, setShow] = useState(false);
    const gender = url.includes("womens") ? "womens" : "mens";
    const slug = url.split("/").pop();
    let list = products.filter((p) => p.gender === gender);
    const types = [
      "All",
      "Dress",
      "Top",
      "Skirt",
      "Tee",
      "Shirt",
      "Short",
      "Pant",
    ];
    const inferred = types.find(
      (t) => t !== "All" && slug.includes(t.toLowerCase()),
    );
    if (filter !== "All" || inferred)
      list = list.filter((p) =>
        p.name
          .toLowerCase()
          .includes((filter !== "All" ? filter : inferred).toLowerCase()),
      );
    if (sort === "A–Z")
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sort.includes("Price"))
      list = [...list].sort(
        (a, b) =>
          (Number(a.price?.replace(/[^\d.]/g, "")) || 0) -
          (Number(b.price?.replace(/[^\d.]/g, "")) || 0),
      );
    if (sort === "Price: high to low") list.reverse();
    return (
      <main className="collection-page">
        <div className="breadcrumbs">
          <Link to="/">HOME</Link> / {title(slug)}
        </div>
        <h1>{title(slug)}</h1>
        <div className="collection-toolbar">
          <button onClick={() => setShow(!show)}>
            FILTER {show ? "−" : "+"}
          </button>
          <span>{list.length} products</span>
          <label>
            SORT BY{" "}
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              {[
                "Featured",
                "A–Z",
                "Price: low to high",
                "Price: high to low",
              ].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
        </div>
        {show && (
          <div className="filter-options">
            {types.map((t) => (
              <button
                key={t}
                className={filter === t ? "selected" : ""}
                onClick={() => setFilter(t)}
              >
                {t}
              </button>
            ))}
          </div>
        )}
        <div className="catalog">
          {list.map((p) => (
            <Card p={p} key={p.id} />
          ))}
        </div>
        {!list.length && (
          <p className="empty">
            No products in this preview match the selected category.{" "}
            <button onClick={() => setFilter("All")}>Clear filter</button>
          </p>
        )}
      </main>
    );
  }
  function Product({ p }) {
    const [selected, setSelected] = useState("");
    return (
      <main className="product-page">
        <div className="product-photos">
          {p.images.map((im, i) => (
            <img key={im} src={im} alt={`${p.name} view ${i + 1}`} />
          ))}
        </div>
        <div className="product-info">
          <p>
            <Link to={`/collections/${p.gender}-new-arrivals`}>
              {p.gender.toUpperCase()}
            </Link>{" "}
            / {p.name.split(" - ")[0].toUpperCase()}
          </p>
          <h1>{p.name.split(" - ")[0].toUpperCase()}</h1>
          <h2>{p.name.split(" - ").slice(1).join(" - ")}</h2>
          <p>{p.price}</p>
          <hr />
          <p>Colour: {p.name.split(" - ").at(-1)}</p>
          <label>SELECT SIZE</label>
          <div className="sizes">
            {["XS", "S", "M", "L", "XL"].map((z) => (
              <button
                key={z}
                aria-pressed={selected === z}
                className={selected === z ? "selected" : ""}
                onClick={() => setSelected(z)}
              >
                {z}
              </button>
            ))}
          </div>
          <button className="black" onClick={() => add(p, selected)}>
            ADD TO BAG
          </button>
          <p role="status">{notice}</p>
          <details open>
            <summary>DETAILS</summary>
            <p>{p.name}. Explore the latest Afends collection.</p>
          </details>
          <details>
            <summary>SIZE & FIT</summary>
            <p>
              Choose your usual size. Refer to the original product listing for
              full garment measurements.
            </p>
          </details>
          <details>
            <summary>DELIVERY & RETURNS</summary>
            <p>
              This is a local storefront preview. Orders and payments are not
              processed.
            </p>
          </details>
        </div>
      </main>
    );
  }
  return (
    <>
      <header
        className={`${home && !scrolled && !menu ? "transparent" : ""}`}
        data-section="header"
      >
        <div className="announcement">FREE SHIPPING ON ORDERS OVER $150</div>
        <div className="nav">
          <div className="desktop-nav">
            {["WOMENS", "MENS", "CULTURE"].map((n) => (
              <button
                key={n}
                onMouseEnter={() => setMenu(n)}
                onFocus={() => setMenu(n)}
                onClick={() => setMenu(menu === n ? "" : n)}
                aria-expanded={menu === n}
              >
                {n}
              </button>
            ))}
          </div>
          <div className="mobile-nav">
            <button aria-label="Open menu" onClick={() => setPanel("menu")}>
              <Icon name="menu" />
            </button>
            <button aria-label="Search" onClick={() => setPanel("search")}>
              <Icon name="search" />
            </button>
          </div>
          <Link to="/" className="logo">
            <img src={logos[home && !scrolled && !menu ? 1 : 0]} alt="AFENDS" />
          </Link>
          <div className="actions">
            <button className="region" onClick={() => setPanel("region")}>
              {region.split(" · ")[1]}⌄
            </button>
            <button
              className="desktop-search"
              aria-label="Search"
              onClick={() => setPanel("search")}
            >
              <Icon name="search" />
            </button>
            <button
              aria-label="Account information"
              onClick={() => setPanel("account")}
            >
              <Icon name="user" />
            </button>
            <button aria-label="Shopping bag" onClick={() => setPanel("bag")}>
              <Icon name="bag" />
              <span>{bag.reduce((n, x) => n + x.qty, 0) || ""}</span>
            </button>
          </div>
        </div>
        {menu && <Mega />}
      </header>
      {home ? (
        <main>
          <section className="hero" data-section="hero">
            <video
              className="desktop-video"
              src={s[0].videos[0].src}
              poster={s[0].videos[0].poster}
              autoPlay
              muted
              loop
              playsInline
            />
            <video
              className="mobile-video"
              src={s[0].videos[1].src}
              poster={s[0].videos[1].poster}
              autoPlay
              muted
              loop
              playsInline
            />
            <Link
              to="/collections/womens-new-arrivals"
              className="hero-link"
              aria-label="Shop December Capsule"
            />
            <div className="hero-copy">
              <h1>DECEMBER CAPSULE '26</h1>
              <Link to="/collections/womens-new-arrivals">SHOP NOW ►</Link>
            </div>
            <button
              className="pause-video"
              aria-label="Pause or play campaign video"
              onClick={(e) => {
                document
                  .querySelectorAll("video")
                  .forEach((v) => (v.paused ? v.play() : v.pause()));
                e.currentTarget.textContent =
                  e.currentTarget.textContent === "Ⅱ" ? "▶" : "Ⅱ";
              }}
            >
              Ⅱ
            </button>
          </section>
          <Merch gender="womens" index={1} />
          <section className="best" data-section="best">
            {s[2].images.map((im, i) => (
              <Link
                key={im.src}
                to={`/collections/${i ? "mens" : "womens"}-best-sellers`}
              >
                <img
                  src={im.src}
                  alt={`${i ? "Mens" : "Womens"} best sellers`}
                />
                <div>
                  <h2>BEST SELLERS</h2>
                  <span>SHOP {i ? "MENS" : "WOMENS"} ►</span>
                </div>
              </Link>
            ))}
          </section>
          <Merch gender="mens" index={3} />
          <section className="news" data-section="news">
            <div className="marquee">{"AFENDS NEWS .　".repeat(12)}</div>
            <div className="news-track">
              {s[5].images.map((im, i) => (
                <a
                  key={im.src}
                  href={`https://afends.com${s[5].links[i]?.href || "/blogs/behind-the-brand"}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={im.src} alt={im.alt} loading="lazy" />
                </a>
              ))}
            </div>
          </section>
          <section className="values" data-section="values">
            {s[6].images.map((im, i) => (
              <div key={im.src}>
                <img src={im.src} alt="" />
                <b>
                  {
                    [
                      "QUESTION EVERYTHING",
                      "HEMP REVOLUTION",
                      "",
                      "CULTIVATING CHANGE",
                      "KEEP IT KETTLE-ISH",
                    ][i]
                  }
                </b>
              </div>
            ))}
          </section>
        </main>
      ) : current ? (
        <Product key={current.id} p={current} />
      ) : url.startsWith("/collections") ? (
        <Collection key={url} />
      ) : (
        <main className="culture-page">
          <h1>AFENDS NEWS</h1>
          <div className="news-track">
            {s[5].images.map((im, i) => (
              <a
                key={im.src}
                href={`https://afends.com${s[5].links[i]?.href}`}
                target="_blank"
                rel="noreferrer"
              >
                <img src={im.src} alt={im.alt} />
                <h2>{im.alt} ↗</h2>
              </a>
            ))}
          </div>
        </main>
      )}
      <Footer />
      {(panel || quick) && (
        <div className="overlay" onClick={close}>
          <aside
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-label={quick ? "Choose size" : panel}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close"
              aria-label="Close"
              autoFocus
              onClick={close}
            >
              <Icon name="close" />
            </button>
            {quick ? (
              <>
                <h2>QUICK ADD</h2>
                <img
                  className="quick-preview"
                  src={quick.images[0]}
                  alt={quick.name}
                />
                <h3>{quick.name}</h3>
                <p>{quick.price}</p>
                <div className="sizes">
                  {["XS", "S", "M", "L", "XL"].map((z) => (
                    <button
                      key={z}
                      className={z === size ? "selected" : ""}
                      onClick={() => setSize(z)}
                    >
                      {z}
                    </button>
                  ))}
                </div>
                <button className="black" onClick={() => add(quick, size)}>
                  ADD TO BAG
                </button>
                <p role="status">{notice}</p>
              </>
            ) : panel === "search" ? (
              <>
                <h2>SEARCH</h2>
                <input
                  className="search-input"
                  aria-label="Search products"
                  placeholder="Search products…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  autoFocus
                />
                <div className="search-results">
                  {products
                    .filter((p) =>
                      p.name.toLowerCase().includes(query.toLowerCase()),
                    )
                    .map((p) => (
                      <Link key={p.id} to={p.href}>
                        <img src={p.images[0]} alt="" />
                        <span>
                          {p.name}
                          <br />
                          <b>{p.price}</b>
                        </span>
                      </Link>
                    ))}
                </div>
                {!products.some((p) =>
                  p.name.toLowerCase().includes(query.toLowerCase()),
                ) && <p>No matching products found.</p>}
              </>
            ) : panel === "bag" ? (
              <>
                <h2>YOUR BAG ({bag.reduce((n, x) => n + x.qty, 0)})</h2>
                {!bag.length ? (
                  <>
                    <p>Your bag is currently empty.</p>
                    <button
                      className="black"
                      onClick={() => go("/collections/womens-new-arrivals")}
                    >
                      CONTINUE SHOPPING
                    </button>
                  </>
                ) : (
                  <>
                    {bag.map((x, i) => {
                      const p = products.find((p) => p.id === x.id);
                      return (
                        p && (
                          <div className="bag-item" key={x.id + x.size}>
                            <img src={p.images[0]} alt={p.name} />
                            <div>
                              <Link to={p.href}>{p.name}</Link>
                              <p>
                                Size: {x.size} · {p.price}
                              </p>
                              <button
                                aria-label={`Decrease quantity of ${p.name}`}
                                onClick={() =>
                                  setBag(
                                    bag.flatMap((b, j) =>
                                      j !== i
                                        ? [b]
                                        : b.qty > 1
                                          ? [{ ...b, qty: b.qty - 1 }]
                                          : [],
                                    ),
                                  )
                                }
                              >
                                −
                              </button>{" "}
                              {x.qty}{" "}
                              <button
                                aria-label={`Increase quantity of ${p.name}`}
                                onClick={() =>
                                  setBag(
                                    bag.map((b, j) =>
                                      j === i ? { ...b, qty: b.qty + 1 } : b,
                                    ),
                                  )
                                }
                              >
                                ＋
                              </button>
                              <button
                                className="remove"
                                onClick={() =>
                                  setBag(bag.filter((_, j) => j !== i))
                                }
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        )
                      );
                    })}
                    <p className="preview-note">
                      Local preview — checkout is not connected.
                    </p>
                    <button className="black" onClick={close}>
                      CONTINUE SHOPPING
                    </button>
                  </>
                )}
              </>
            ) : panel === "region" ? (
              <>
                <h2>REGION & CURRENCY</h2>
                <p>
                  Prices in this preview retain the captured source currency.
                </p>
                {[
                  "Australia · AUD",
                  "Nigeria · NGN",
                  "United States · USD",
                  "United Kingdom · GBP",
                  "Europe · EUR",
                ].map((r) => (
                  <button
                    className="region-option"
                    key={r}
                    onClick={() => {
                      setRegion(r);
                      close();
                    }}
                  >
                    {r} {r === region ? "✓" : ""}
                  </button>
                ))}
              </>
            ) : panel === "account" ? (
              <>
                <h2>YOUR ACCOUNT</h2>
                <p>Account services are not connected in this local preview.</p>
                <button className="black" onClick={close}>
                  CONTINUE EXPLORING
                </button>
              </>
            ) : (
              <>
                <h2>EXPLORE</h2>
                {["womens", "mens"].map((g) => (
                  <details open key={g}>
                    <summary>{g.toUpperCase()}</summary>
                    {[
                      "New Arrivals",
                      "Best Sellers",
                      "Shop All",
                      "Tees",
                      "Shirts",
                      "Pants",
                      "Accessories",
                      "Sale",
                    ].map((t) => (
                      <Link key={t} to={category(g, t)}>
                        {t}
                      </Link>
                    ))}
                  </details>
                ))}
                <Link to="/blogs/behind-the-brand">CULTURE</Link>
              </>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
