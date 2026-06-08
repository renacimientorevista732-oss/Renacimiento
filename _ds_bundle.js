/* @ds-bundle: {"format":3,"namespace":"RenacimientoDesignSystem_74cf3b","components":[{"name":"Avatar","sourcePath":"components/core/Avatar.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Kicker","sourcePath":"components/core/Kicker.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"ArticleCard","sourcePath":"components/editorial/ArticleCard.jsx"},{"name":"EditionCover","sourcePath":"components/editorial/EditionCover.jsx"},{"name":"FilterTabs","sourcePath":"components/editorial/FilterTabs.jsx"},{"name":"PullQuote","sourcePath":"components/editorial/PullQuote.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"NewsletterField","sourcePath":"components/forms/NewsletterField.jsx"}],"sourceHashes":{"assets/ds-bundle.js":"3168dd0a5d4a","components/core/Avatar.jsx":"9ffc45b70114","components/core/Badge.jsx":"6cef6a4e0d27","components/core/Button.jsx":"a591c0ea73a8","components/core/Kicker.jsx":"a410dae051d2","components/core/Tag.jsx":"75aa87fb9510","components/editorial/ArticleCard.jsx":"8e3cb8b95a48","components/editorial/EditionCover.jsx":"f1149f201ace","components/editorial/FilterTabs.jsx":"150739a2bbf4","components/editorial/PullQuote.jsx":"f9e6c4d9d228","components/forms/Input.jsx":"e56e70b2e211","components/forms/NewsletterField.jsx":"9a953cd572f1","ui_kits/magazine/AboutScreen.jsx":"09deeadc3609","ui_kits/magazine/ArchivoScreen.jsx":"125a20638c8b","ui_kits/magazine/ArticleScreen.jsx":"af07a1f40d3b","ui_kits/magazine/EditionDetailScreen.jsx":"6aa15b7012b3","ui_kits/magazine/Flipbook.jsx":"93d35f68cc6d","ui_kits/magazine/HomeScreen.jsx":"2935dc7b8f2e","ui_kits/magazine/ListingScreen.jsx":"4d4f33cea0ea","ui_kits/magazine/SiteChrome.jsx":"aeda910a622f","ui_kits/magazine/data.js":"7327c3ddb6d3"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.RenacimientoDesignSystem_74cf3b = window.RenacimientoDesignSystem_74cf3b || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// assets/ds-bundle.js
try { (() => {
/* @ds-bundle: {"format":3,"namespace":"RenacimientoDesignSystem_74cf3b","components":[{"name":"Avatar","sourcePath":"components/core/Avatar.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Kicker","sourcePath":"components/core/Kicker.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"ArticleCard","sourcePath":"components/editorial/ArticleCard.jsx"},{"name":"EditionCover","sourcePath":"components/editorial/EditionCover.jsx"},{"name":"FilterTabs","sourcePath":"components/editorial/FilterTabs.jsx"},{"name":"PullQuote","sourcePath":"components/editorial/PullQuote.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"NewsletterField","sourcePath":"components/forms/NewsletterField.jsx"}],"sourceHashes":{"components/core/Avatar.jsx":"9ffc45b70114","components/core/Badge.jsx":"6cef6a4e0d27","components/core/Button.jsx":"a591c0ea73a8","components/core/Kicker.jsx":"a410dae051d2","components/core/Tag.jsx":"75aa87fb9510","components/editorial/ArticleCard.jsx":"8e3cb8b95a48","components/editorial/EditionCover.jsx":"f1149f201ace","components/editorial/FilterTabs.jsx":"150739a2bbf4","components/editorial/PullQuote.jsx":"f9e6c4d9d228","components/forms/Input.jsx":"e56e70b2e211","components/forms/NewsletterField.jsx":"9a953cd572f1","ui_kits/magazine/AboutScreen.jsx":"09deeadc3609","ui_kits/magazine/ArchivoScreen.jsx":"125a20638c8b","ui_kits/magazine/ArticleScreen.jsx":"af07a1f40d3b","ui_kits/magazine/EditionDetailScreen.jsx":"03b5f960f560","ui_kits/magazine/Flipbook.jsx":"93d35f68cc6d","ui_kits/magazine/HomeScreen.jsx":"9dc79a3f8dad","ui_kits/magazine/ListingScreen.jsx":"4d4f33cea0ea","ui_kits/magazine/SiteChrome.jsx":"df47792809f5","ui_kits/magazine/data.js":"7327c3ddb6d3"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {
  const __ds_ns = window.RenacimientoDesignSystem_74cf3b = window.RenacimientoDesignSystem_74cf3b || {};
  const __ds_scope = {};
  __ds_ns.__errors = __ds_ns.__errors || [];

  // components/core/Avatar.jsx
  try {
    (() => {
      function _extends() {
        return _extends = Object.assign ? Object.assign.bind() : function (n) {
          for (var e = 1; e < arguments.length; e++) {
            var t = arguments[e];
            for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
          }
          return n;
        }, _extends.apply(null, arguments);
      }
      /**
       * Renacimiento — Avatar
       * Round portrait for people (Personas). Falls back to initials on warm paper.
       */
      function Avatar({
        src = null,
        name = '',
        size = 48,
        ring = false,
        // coral ring for featured people
        style = {},
        ...rest
      }) {
        const initials = name.split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
        return /*#__PURE__*/React.createElement("div", _extends({
          style: {
            width: size,
            height: size,
            borderRadius: '50%',
            overflow: 'hidden',
            flex: '0 0 auto',
            background: 'var(--indigo-100)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: ring ? '0 0 0 2px var(--paper-1), 0 0 0 4px var(--coral-600)' : 'none',
            ...style
          }
        }, rest), src ? /*#__PURE__*/React.createElement("img", {
          src: src,
          alt: name,
          style: {
            width: '100%',
            height: '100%',
            objectFit: 'cover'
          }
        }) : /*#__PURE__*/React.createElement("span", {
          style: {
            fontFamily: 'var(--font-title)',
            fontWeight: 700,
            color: 'var(--indigo-700)',
            fontSize: size * 0.38,
            letterSpacing: '0.02em'
          }
        }, initials));
      }
      Object.assign(__ds_scope, {
        Avatar
      });
    })();
  } catch (e) {
    __ds_ns.__errors.push({
      path: "components/core/Avatar.jsx",
      error: String(e && e.message || e)
    });
  }

  // components/core/Badge.jsx
  try {
    (() => {
      function _extends() {
        return _extends = Object.assign ? Object.assign.bind() : function (n) {
          for (var e = 1; e < arguments.length; e++) {
            var t = arguments[e];
            for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
          }
          return n;
        }, _extends.apply(null, arguments);
      }
      /**
       * Renacimiento — Badge
       * Compact marker. `edition` renders the magazine's "EDICIÓN 01" number badge;
       * `tone` variants for small status/metadata pills.
       */
      function Badge({
        children,
        edition = null,
        // when set, renders "EDICIÓN {n}" style
        tone = 'ink',
        // 'ink' | 'coral' | 'indigo' | 'yellow'
        style = {},
        ...rest
      }) {
        if (edition != null) {
          return /*#__PURE__*/React.createElement("span", _extends({
            style: {
              display: 'inline-flex',
              alignItems: 'baseline',
              gap: '6px',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              color: 'var(--ink-900)',
              ...style
            }
          }, rest), /*#__PURE__*/React.createElement("span", {
            style: {
              fontSize: '11px',
              letterSpacing: 'var(--ls-kicker)',
              fontFamily: 'var(--font-title)',
              color: 'var(--coral-600)'
            }
          }, "EDICI\xD3N"), /*#__PURE__*/React.createElement("span", {
            style: {
              fontSize: '20px',
              lineHeight: 1
            }
          }, String(edition).padStart(2, '0')));
        }
        const tones = {
          ink: {
            bg: 'var(--ink-900)',
            fg: 'var(--paper-1)'
          },
          coral: {
            bg: 'var(--coral-100)',
            fg: 'var(--coral-700)'
          },
          indigo: {
            bg: 'var(--indigo-100)',
            fg: 'var(--indigo-700)'
          },
          yellow: {
            bg: 'var(--yellow-100)',
            fg: 'var(--orange-600)'
          }
        };
        const t = tones[tone] || tones.ink;
        return /*#__PURE__*/React.createElement("span", _extends({
          style: {
            display: 'inline-flex',
            alignItems: 'center',
            padding: '3px 9px',
            borderRadius: 'var(--radius-sm)',
            fontFamily: 'var(--font-title)',
            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: 'var(--ls-label)',
            textTransform: 'uppercase',
            background: t.bg,
            color: t.fg,
            ...style
          }
        }, rest), children);
      }
      Object.assign(__ds_scope, {
        Badge
      });
    })();
  } catch (e) {
    __ds_ns.__errors.push({
      path: "components/core/Badge.jsx",
      error: String(e && e.message || e)
    });
  }

  // components/core/Button.jsx
  try {
    (() => {
      function _extends() {
        return _extends = Object.assign ? Object.assign.bind() : function (n) {
          for (var e = 1; e < arguments.length; e++) {
            var t = arguments[e];
            for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
          }
          return n;
        }, _extends.apply(null, arguments);
      }
      /**
       * Renacimiento — Button
       * Editorial, square-ish, no lift on hover (darkens to the -700 step).
       */
      function Button({
        children,
        variant = 'primary',
        // 'primary' | 'secondary' | 'ghost' | 'link'
        size = 'md',
        // 'sm' | 'md' | 'lg'
        icon = null,
        // optional leading node (e.g. <img> lucide)
        iconRight = null,
        disabled = false,
        href = null,
        type = 'button',
        onClick,
        style = {},
        ...rest
      }) {
        const sizes = {
          sm: {
            fontSize: '13px',
            padding: '8px 16px',
            gap: '6px'
          },
          md: {
            fontSize: '15px',
            padding: '12px 24px',
            gap: '8px'
          },
          lg: {
            fontSize: '17px',
            padding: '15px 32px',
            gap: '10px'
          }
        };
        const base = {
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'var(--font-title)',
          letterSpacing: 'var(--ls-label)',
          lineHeight: 1,
          border: '1px solid transparent',
          borderRadius: 'var(--radius-md)',
          cursor: disabled ? 'not-allowed' : 'pointer',
          textDecoration: 'none',
          transition: 'background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out)',
          whiteSpace: 'nowrap',
          opacity: disabled ? 0.5 : 1,
          ...sizes[size]
        };
        const variants = {
          primary: {
            background: 'var(--color-primary)',
            color: 'var(--color-primary-ink)'
          },
          secondary: {
            background: 'transparent',
            color: 'var(--ink-900)',
            borderColor: 'var(--ink-900)'
          },
          ghost: {
            background: 'transparent',
            color: 'var(--ink-700)'
          },
          link: {
            background: 'transparent',
            color: 'var(--link)',
            padding: 0,
            borderRadius: 0,
            textTransform: 'none'
          }
        };
        const hoverEnter = e => {
          if (disabled) return;
          if (variant === 'primary') e.currentTarget.style.background = 'var(--color-primary-hover)';
          if (variant === 'secondary') {
            e.currentTarget.style.background = 'var(--ink-900)';
            e.currentTarget.style.color = 'var(--paper-1)';
          }
          if (variant === 'ghost') e.currentTarget.style.background = 'var(--paper-3)';
          if (variant === 'link') e.currentTarget.style.color = 'var(--link-hover)';
        };
        const hoverLeave = e => {
          if (disabled) return;
          const v = variants[variant];
          e.currentTarget.style.background = v.background;
          e.currentTarget.style.color = v.color;
        };
        const Tag = href ? 'a' : 'button';
        const tagProps = href ? {
          href
        } : {
          type,
          disabled
        };
        return /*#__PURE__*/React.createElement(Tag, _extends({}, tagProps, {
          onClick: onClick,
          onMouseEnter: hoverEnter,
          onMouseLeave: hoverLeave,
          style: {
            ...base,
            ...variants[variant],
            ...style
          }
        }, rest), icon, children, iconRight);
      }
      Object.assign(__ds_scope, {
        Button
      });
    })();
  } catch (e) {
    __ds_ns.__errors.push({
      path: "components/core/Button.jsx",
      error: String(e && e.message || e)
    });
  }

  // components/core/Kicker.jsx
  try {
    (() => {
      function _extends() {
        return _extends = Object.assign ? Object.assign.bind() : function (n) {
          for (var e = 1; e < arguments.length; e++) {
            var t = arguments[e];
            for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
          }
          return n;
        }, _extends.apply(null, arguments);
      }
      /**
       * Renacimiento — Kicker
       * The editorial eyebrow above a headline: optional ink top-rule + uppercase
       * wide-spaced label in the accent color.
       */
      function Kicker({
        children,
        color = 'var(--color-primary)',
        rule = false,
        // show the 1.5px ink top-rule
        style = {},
        ...rest
      }) {
        return /*#__PURE__*/React.createElement("div", _extends({
          style: {
            borderTop: rule ? '1.5px solid var(--ink-900)' : 'none',
            paddingTop: rule ? '10px' : 0,
            ...style
          }
        }, rest), /*#__PURE__*/React.createElement("span", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 'var(--fs-kicker)',
            fontWeight: 700,
            letterSpacing: 'var(--ls-kicker)',
            textTransform: 'uppercase',
            color
          }
        }, children));
      }
      Object.assign(__ds_scope, {
        Kicker
      });
    })();
  } catch (e) {
    __ds_ns.__errors.push({
      path: "components/core/Kicker.jsx",
      error: String(e && e.message || e)
    });
  }

  // components/core/Tag.jsx
  try {
    (() => {
      function _extends() {
        return _extends = Object.assign ? Object.assign.bind() : function (n) {
          for (var e = 1; e < arguments.length; e++) {
            var t = arguments[e];
            for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
          }
          return n;
        }, _extends.apply(null, arguments);
      }
      const CAT = {
        personas: 'var(--cat-personas)',
        iniciativas: 'var(--cat-iniciativas)',
        opinion: 'var(--cat-opinion)',
        ediciones: 'var(--cat-ediciones)',
        neutral: 'var(--ink-700)'
      };

      /**
       * Renacimiento — Tag
       * Category label / filter chip. `pill` for filters, default for inline labels.
       */
      function Tag({
        children,
        category = 'neutral',
        // personas | iniciativas | opinion | ediciones | neutral
        pill = false,
        active = false,
        onClick,
        style = {},
        ...rest
      }) {
        const color = CAT[category] || CAT.neutral;
        const interactive = !!onClick;
        const base = {
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          fontFamily: 'var(--font-title)',
          fontSize: '12px',
          fontWeight: 700,
          letterSpacing: 'var(--ls-kicker)',
          textTransform: 'uppercase',
          lineHeight: 1,
          cursor: interactive ? 'pointer' : 'default',
          transition: 'all var(--dur-fast) var(--ease-out)',
          ...style
        };
        if (pill) {
          return /*#__PURE__*/React.createElement("span", _extends({
            onClick: onClick,
            style: {
              ...base,
              padding: '7px 14px',
              borderRadius: 'var(--radius-pill)',
              color: active ? '#fff' : color,
              background: active ? color : 'transparent',
              border: `1px solid ${active ? color : 'var(--color-border-strong)'}`
            }
          }, rest), children);
        }

        // inline label with a leading dot
        return /*#__PURE__*/React.createElement("span", _extends({
          onClick: onClick,
          style: {
            ...base,
            color
          }
        }, rest), /*#__PURE__*/React.createElement("span", {
          style: {
            width: 7,
            height: 7,
            borderRadius: '50%',
            background: color,
            display: 'inline-block'
          }
        }), children);
      }
      Object.assign(__ds_scope, {
        Tag
      });
    })();
  } catch (e) {
    __ds_ns.__errors.push({
      path: "components/core/Tag.jsx",
      error: String(e && e.message || e)
    });
  }

  // components/editorial/ArticleCard.jsx
  try {
    (() => {
      function _extends() {
        return _extends = Object.assign ? Object.assign.bind() : function (n) {
          for (var e = 1; e < arguments.length; e++) {
            var t = arguments[e];
            for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
          }
          return n;
        }, _extends.apply(null, arguments);
      }
      /**
       * Renacimiento — ArticleCard
       * The core editorial unit: image, category kicker, headline, standfirst, byline.
       * `layout="horizontal"` puts the image beside the text (feature rows).
       */
      const CAT = {
        personas: {
          c: 'var(--cat-personas)',
          label: 'Personas'
        },
        iniciativas: {
          c: 'var(--cat-iniciativas)',
          label: 'Iniciativas'
        },
        opinion: {
          c: 'var(--cat-opinion)',
          label: 'Opinión'
        },
        ediciones: {
          c: 'var(--cat-ediciones)',
          label: 'Ediciones'
        },
        neutral: {
          c: 'var(--ink-700)',
          label: ''
        }
      };
      function Img({
        src,
        ratio = '4 / 3'
      }) {
        return /*#__PURE__*/React.createElement("div", {
          style: {
            aspectRatio: ratio,
            overflow: 'hidden',
            background: 'var(--paper-2)',
            borderRadius: 'var(--radius-md)',
            position: 'relative'
          }
        }, src ? /*#__PURE__*/React.createElement("img", {
          className: "ac-img",
          src: src,
          alt: "",
          style: {
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            transition: 'transform var(--dur-slow) var(--ease-out)'
          }
        }) : /*#__PURE__*/React.createElement("div", {
          style: {
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--ink-300)',
            fontFamily: 'var(--font-title)',
            fontSize: 13,
            letterSpacing: 'var(--ls-kicker)',
            textTransform: 'uppercase'
          }
        }, "Imagen"));
      }
      function ArticleCard({
        title,
        standfirst = '',
        category = 'neutral',
        categoryLabel = null,
        image = null,
        author = '',
        date = '',
        href = '#',
        layout = 'vertical',
        // 'vertical' | 'horizontal'
        size = 'md',
        // 'sm' | 'md' | 'lg'
        style = {},
        ...rest
      }) {
        const cat = CAT[category] || CAT.neutral;
        const label = categoryLabel || cat.label;
        const horizontal = layout === 'horizontal';
        const titleSize = size === 'lg' ? '30px' : size === 'sm' ? '19px' : '23px';
        const onEnter = e => {
          const img = e.currentTarget.querySelector('.ac-img');
          if (img) img.style.transform = 'scale(1.04)';
          const h = e.currentTarget.querySelector('.ac-title');
          if (h) h.style.color = 'var(--coral-700)';
        };
        const onLeave = e => {
          const img = e.currentTarget.querySelector('.ac-img');
          if (img) img.style.transform = 'scale(1)';
          const h = e.currentTarget.querySelector('.ac-title');
          if (h) h.style.color = 'var(--ink-900)';
        };
        return /*#__PURE__*/React.createElement("a", _extends({
          href: href,
          onMouseEnter: onEnter,
          onMouseLeave: onLeave,
          style: {
            display: horizontal ? 'grid' : 'flex',
            gridTemplateColumns: horizontal ? '1.1fr 1fr' : undefined,
            flexDirection: horizontal ? undefined : 'column',
            gap: horizontal ? 'var(--space-5)' : 'var(--space-4)',
            textDecoration: 'none',
            color: 'inherit',
            ...style
          }
        }, rest), image !== false && /*#__PURE__*/React.createElement(Img, {
          src: image,
          ratio: horizontal ? '4 / 3' : size === 'lg' ? '16 / 10' : '4 / 3'
        }), /*#__PURE__*/React.createElement("div", {
          style: {
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            justifyContent: horizontal ? 'center' : 'flex-start'
          }
        }, label && /*#__PURE__*/React.createElement("span", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 'var(--fs-kicker)',
            fontWeight: 700,
            letterSpacing: 'var(--ls-kicker)',
            textTransform: 'uppercase',
            color: cat.c
          }
        }, label), /*#__PURE__*/React.createElement("h3", {
          className: "ac-title",
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: titleSize,
            lineHeight: 1.1,
            margin: 0,
            color: 'var(--ink-900)',
            transition: 'color var(--dur-fast) var(--ease-out)',
            textWrap: 'balance'
          }
        }, title), standfirst && /*#__PURE__*/React.createElement("p", {
          style: {
            margin: 0,
            fontFamily: 'var(--font-body)',
            fontSize: '15px',
            lineHeight: 1.5,
            color: 'var(--ink-500)',
            maxWidth: '46ch'
          }
        }, standfirst), (author || date) && /*#__PURE__*/React.createElement("p", {
          style: {
            margin: '4px 0 0',
            fontFamily: 'var(--font-body)',
            fontSize: '13px',
            color: 'var(--ink-400)',
            letterSpacing: 'var(--ls-label)'
          }
        }, author, author && date ? '  ·  ' : '', date)));
      }
      Object.assign(__ds_scope, {
        ArticleCard
      });
    })();
  } catch (e) {
    __ds_ns.__errors.push({
      path: "components/editorial/ArticleCard.jsx",
      error: String(e && e.message || e)
    });
  }

  // components/editorial/EditionCover.jsx
  try {
    (() => {
      function _extends() {
        return _extends = Object.assign ? Object.assign.bind() : function (n) {
          for (var e = 1; e < arguments.length; e++) {
            var t = arguments[e];
            for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
          }
          return n;
        }, _extends.apply(null, arguments);
      }
      /**
       * Renacimiento — EditionCover
       * The magazine-cover card for the Ediciones grid / archive. A lifted portrait
       * cover, then edition number, title and date below.
       */
      function EditionCover({
        number,
        title,
        date = '',
        cover = null,
        // cover image URL
        href = '#',
        width = 'auto',
        style = {},
        ...rest
      }) {
        const onEnter = e => {
          const c = e.currentTarget.querySelector('.ec-cover');
          if (c) c.style.transform = 'translateY(-4px)';
        };
        const onLeave = e => {
          const c = e.currentTarget.querySelector('.ec-cover');
          if (c) c.style.transform = 'translateY(0)';
        };
        return /*#__PURE__*/React.createElement("a", _extends({
          href: href,
          onMouseEnter: onEnter,
          onMouseLeave: onLeave,
          style: {
            display: 'block',
            textDecoration: 'none',
            color: 'inherit',
            width,
            ...style
          }
        }, rest), /*#__PURE__*/React.createElement("div", {
          className: "ec-cover",
          style: {
            aspectRatio: '3 / 4',
            background: cover ? 'var(--ink-900)' : 'var(--indigo-700)',
            borderRadius: 'var(--radius-sm)',
            overflow: 'hidden',
            boxShadow: 'var(--shadow-cover)',
            transition: 'transform var(--dur-base) var(--ease-out)',
            position: 'relative'
          }
        }, cover ? /*#__PURE__*/React.createElement("img", {
          src: cover,
          alt: `Portada — ${title}`,
          style: {
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block'
          }
        }) : /*#__PURE__*/React.createElement("div", {
          style: {
            position: 'absolute',
            inset: 0,
            padding: 'var(--space-5)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            color: 'var(--paper-1)'
          }
        }, /*#__PURE__*/React.createElement("span", {
          style: {
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '22px',
            letterSpacing: '-0.01em'
          }
        }, "RENACIMIENTO"), /*#__PURE__*/React.createElement("span", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: '13px',
            letterSpacing: 'var(--ls-kicker)',
            textTransform: 'uppercase',
            color: 'var(--yellow-400)'
          }
        }, "Edici\xF3n ", String(number).padStart(2, '0')))), /*#__PURE__*/React.createElement("div", {
          style: {
            marginTop: 'var(--space-3)'
          }
        }, /*#__PURE__*/React.createElement("span", {
          style: {
            display: 'inline-flex',
            alignItems: 'baseline',
            gap: 6
          }
        }, /*#__PURE__*/React.createElement("span", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: '11px',
            letterSpacing: 'var(--ls-kicker)',
            textTransform: 'uppercase',
            color: 'var(--coral-600)',
            fontWeight: 700
          }
        }, "Edici\xF3n ", String(number).padStart(2, '0')), date && /*#__PURE__*/React.createElement("span", {
          style: {
            fontFamily: 'var(--font-body)',
            fontSize: '12px',
            color: 'var(--ink-400)'
          }
        }, "\xB7 ", date)), /*#__PURE__*/React.createElement("h4", {
          style: {
            margin: '4px 0 0',
            fontFamily: 'var(--font-title)',
            fontSize: '19px',
            lineHeight: 1.1,
            color: 'var(--ink-900)'
          }
        }, title)));
      }
      Object.assign(__ds_scope, {
        EditionCover
      });
    })();
  } catch (e) {
    __ds_ns.__errors.push({
      path: "components/editorial/EditionCover.jsx",
      error: String(e && e.message || e)
    });
  }

  // components/editorial/FilterTabs.jsx
  try {
    (() => {
      function _extends() {
        return _extends = Object.assign ? Object.assign.bind() : function (n) {
          for (var e = 1; e < arguments.length; e++) {
            var t = arguments[e];
            for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
          }
          return n;
        }, _extends.apply(null, arguments);
      }
      /**
       * Renacimiento — FilterTabs
       * Horizontal category filter for the Artículos listing. Underline-style tabs;
       * the active tab gets a coral underline + ink label.
       */
      function FilterTabs({
        options = [],
        // [{ value, label }] or ['Todos', ...]
        value,
        onChange,
        style = {},
        ...rest
      }) {
        const items = options.map(o => typeof o === 'string' ? {
          value: o,
          label: o
        } : o);
        return /*#__PURE__*/React.createElement("div", _extends({
          role: "tablist",
          style: {
            display: 'flex',
            gap: 'var(--space-6)',
            borderBottom: '1px solid var(--color-border)',
            ...style
          }
        }, rest), items.map(it => {
          const active = it.value === value;
          return /*#__PURE__*/React.createElement("button", {
            key: it.value,
            role: "tab",
            "aria-selected": active,
            onClick: () => onChange && onChange(it.value),
            style: {
              appearance: 'none',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '0 0 14px',
              marginBottom: '-1px',
              fontFamily: 'var(--font-title)',
              fontSize: '15px',
              letterSpacing: 'var(--ls-label)',
              textTransform: 'uppercase',
              color: active ? 'var(--ink-900)' : 'var(--ink-400)',
              borderBottom: `2px solid ${active ? 'var(--coral-600)' : 'transparent'}`,
              transition: 'color var(--dur-fast) var(--ease-out)'
            },
            onMouseEnter: e => {
              if (!active) e.currentTarget.style.color = 'var(--ink-700)';
            },
            onMouseLeave: e => {
              if (!active) e.currentTarget.style.color = 'var(--ink-400)';
            }
          }, it.label);
        }));
      }
      Object.assign(__ds_scope, {
        FilterTabs
      });
    })();
  } catch (e) {
    __ds_ns.__errors.push({
      path: "components/editorial/FilterTabs.jsx",
      error: String(e && e.message || e)
    });
  }

  // components/editorial/PullQuote.jsx
  try {
    (() => {
      function _extends() {
        return _extends = Object.assign ? Object.assign.bind() : function (n) {
          for (var e = 1; e < arguments.length; e++) {
            var t = arguments[e];
            for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
          }
          return n;
        }, _extends.apply(null, arguments);
      }
      /**
       * Renacimiento — PullQuote
       * Large editorial quote in Franklin Gothic Condensed, with a coral lead rule.
       */
      function PullQuote({
        children,
        cite = null,
        align = 'left',
        // 'left' | 'center'
        style = {},
        ...rest
      }) {
        const centered = align === 'center';
        return /*#__PURE__*/React.createElement("figure", _extends({
          style: {
            margin: 0,
            maxWidth: '24ch',
            ...(centered ? {
              textAlign: 'center',
              maxWidth: '20ch',
              marginInline: 'auto'
            } : {}),
            ...style
          }
        }, rest), !centered && /*#__PURE__*/React.createElement("span", {
          style: {
            display: 'block',
            width: 48,
            height: 3,
            background: 'var(--coral-600)',
            marginBottom: 'var(--space-4)'
          }
        }), /*#__PURE__*/React.createElement("blockquote", {
          style: {
            margin: 0,
            fontFamily: 'var(--font-title)',
            fontSize: 'clamp(1.6rem, 1.2rem + 1.8vw, 2.4rem)',
            lineHeight: 1.12,
            color: 'var(--ink-900)',
            textWrap: 'balance'
          }
        }, children), cite && /*#__PURE__*/React.createElement("figcaption", {
          style: {
            marginTop: 'var(--space-4)',
            fontFamily: 'var(--font-title)',
            fontSize: 'var(--fs-kicker)',
            letterSpacing: 'var(--ls-kicker)',
            textTransform: 'uppercase',
            color: 'var(--coral-700)',
            fontWeight: 700
          }
        }, cite));
      }
      Object.assign(__ds_scope, {
        PullQuote
      });
    })();
  } catch (e) {
    __ds_ns.__errors.push({
      path: "components/editorial/PullQuote.jsx",
      error: String(e && e.message || e)
    });
  }

  // components/forms/Input.jsx
  try {
    (() => {
      function _extends() {
        return _extends = Object.assign ? Object.assign.bind() : function (n) {
          for (var e = 1; e < arguments.length; e++) {
            var t = arguments[e];
            for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
          }
          return n;
        }, _extends.apply(null, arguments);
      }
      /**
       * Renacimiento — Input
       * Quiet editorial text field. Underline style by default; `box` for a bordered
       * field. Indigo focus.
       */
      function Input({
        value,
        onChange,
        placeholder = '',
        type = 'text',
        variant = 'box',
        // 'box' | 'underline'
        label = null,
        icon = null,
        // leading node
        size = 'md',
        // 'sm' | 'md' | 'lg'
        style = {},
        inputStyle = {},
        ...rest
      }) {
        const [focus, setFocus] = React.useState(false);
        const pads = {
          sm: '8px 12px',
          md: '12px 14px',
          lg: '15px 16px'
        };
        const fonts = {
          sm: '14px',
          md: '16px',
          lg: '17px'
        };
        const fieldBase = {
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          background: variant === 'box' ? 'var(--paper-0)' : 'transparent',
          border: variant === 'box' ? `1px solid ${focus ? 'var(--indigo-500)' : 'var(--color-border-strong)'}` : 'none',
          borderBottom: variant === 'underline' ? `1.5px solid ${focus ? 'var(--indigo-700)' : 'var(--color-border-strong)'}` : undefined,
          borderRadius: variant === 'box' ? 'var(--radius-md)' : 0,
          padding: variant === 'box' ? pads[size] : '10px 0',
          boxShadow: focus && variant === 'box' ? '0 0 0 3px rgba(56,56,128,0.12)' : 'none',
          transition: 'border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)'
        };
        return /*#__PURE__*/React.createElement("label", {
          style: {
            display: 'block',
            ...style
          }
        }, label && /*#__PURE__*/React.createElement("span", {
          style: {
            display: 'block',
            fontFamily: 'var(--font-title)',
            fontSize: '12px',
            letterSpacing: 'var(--ls-kicker)',
            textTransform: 'uppercase',
            color: 'var(--ink-500)',
            marginBottom: '8px'
          }
        }, label), /*#__PURE__*/React.createElement("span", {
          style: fieldBase
        }, icon, /*#__PURE__*/React.createElement("input", _extends({
          type: type,
          value: value,
          onChange: onChange,
          placeholder: placeholder,
          onFocus: () => setFocus(true),
          onBlur: () => setFocus(false),
          style: {
            flex: 1,
            border: 'none',
            outline: 'none',
            background: 'transparent',
            fontFamily: 'var(--font-body)',
            fontSize: fonts[size],
            color: 'var(--ink-900)',
            minWidth: 0,
            ...inputStyle
          }
        }, rest))));
      }
      Object.assign(__ds_scope, {
        Input
      });
    })();
  } catch (e) {
    __ds_ns.__errors.push({
      path: "components/forms/Input.jsx",
      error: String(e && e.message || e)
    });
  }

  // components/forms/NewsletterField.jsx
  try {
    (() => {
      function _extends() {
        return _extends = Object.assign ? Object.assign.bind() : function (n) {
          for (var e = 1; e < arguments.length; e++) {
            var t = arguments[e];
            for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
          }
          return n;
        }, _extends.apply(null, arguments);
      }
      /**
       * Renacimiento — NewsletterField
       * Inline email + submit for the boletín. `tone="inverse"` for use on the indigo
       * newsletter panel; default for paper.
       */
      function NewsletterField({
        placeholder = 'tu@correo.com',
        buttonLabel = 'Suscribirme',
        tone = 'default',
        // 'default' | 'inverse'
        onSubmit,
        style = {},
        ...rest
      }) {
        const [email, setEmail] = React.useState('');
        const inverse = tone === 'inverse';
        const submit = e => {
          e.preventDefault();
          onSubmit && onSubmit(email);
        };
        return /*#__PURE__*/React.createElement("form", _extends({
          onSubmit: submit,
          style: {
            display: 'flex',
            gap: '8px',
            background: inverse ? 'rgba(255,255,255,0.08)' : 'var(--paper-0)',
            border: `1px solid ${inverse ? 'rgba(255,255,255,0.25)' : 'var(--color-border-strong)'}`,
            borderRadius: 'var(--radius-md)',
            padding: '6px 6px 6px 16px',
            maxWidth: 420,
            ...style
          }
        }, rest), /*#__PURE__*/React.createElement("input", {
          type: "email",
          required: true,
          value: email,
          onChange: e => setEmail(e.target.value),
          placeholder: placeholder,
          style: {
            flex: 1,
            border: 'none',
            outline: 'none',
            background: 'transparent',
            fontFamily: 'var(--font-body)',
            fontSize: '15px',
            color: inverse ? 'var(--paper-1)' : 'var(--ink-900)',
            minWidth: 0
          }
        }), /*#__PURE__*/React.createElement("button", {
          type: "submit",
          style: {
            flex: '0 0 auto',
            border: 'none',
            cursor: 'pointer',
            background: 'var(--coral-600)',
            color: '#fff',
            fontFamily: 'var(--font-title)',
            fontSize: '14px',
            letterSpacing: 'var(--ls-label)',
            padding: '10px 18px',
            borderRadius: 'var(--radius-sm)',
            transition: 'background var(--dur-fast) var(--ease-out)'
          },
          onMouseEnter: e => e.currentTarget.style.background = 'var(--coral-700)',
          onMouseLeave: e => e.currentTarget.style.background = 'var(--coral-600)'
        }, buttonLabel));
      }
      Object.assign(__ds_scope, {
        NewsletterField
      });
    })();
  } catch (e) {
    __ds_ns.__errors.push({
      path: "components/forms/NewsletterField.jsx",
      error: String(e && e.message || e)
    });
  }

  // ui_kits/magazine/AboutScreen.jsx
  try {
    (() => {
      // Renacimiento UI kit — Nosotros + Contacto
      function AboutScreen({
        onNavigate
      }) {
        const {
          PullQuote,
          Button,
          Input,
          NewsletterField
        } = window.RENA;
        const principles = [['Humanidad', 'Las personas en el centro de cada historia.'], ['Esperanza', 'Una mirada constructiva, nunca ingenua, de la realidad.'], ['Credibilidad', 'Rigor editorial y respeto por quienes protagonizan los hechos.'], ['Construcción colectiva', 'Creemos en lo que se hace en comunidad.']];
        return /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("section", {
          style: {
            maxWidth: 'var(--container-text)',
            margin: '0 auto',
            padding: 'var(--space-9) var(--gutter) var(--space-7)',
            textAlign: 'center'
          }
        }, /*#__PURE__*/React.createElement("span", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 'var(--fs-kicker)',
            fontWeight: 700,
            letterSpacing: 'var(--ls-kicker)',
            textTransform: 'uppercase',
            color: 'var(--coral-600)'
          }
        }, "Nosotros"), /*#__PURE__*/React.createElement("h1", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 'var(--fs-h1)',
            margin: '14px 0 18px',
            color: 'var(--ink-900)',
            textWrap: 'balance'
          }
        }, "Una revista para volver a creer"), /*#__PURE__*/React.createElement("p", {
          style: {
            fontFamily: 'var(--font-body)',
            fontSize: 'var(--fs-lead)',
            fontWeight: 300,
            lineHeight: 1.55,
            color: 'var(--ink-700)'
          }
        }, "Renacimiento difunde el pensamiento vitalista y visibiliza a las personas, organizaciones e iniciativas que generan un impacto positivo en la sociedad. Creemos en el periodismo como un acto de esperanza.")), /*#__PURE__*/React.createElement("section", {
          style: {
            background: 'var(--paper-2)'
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            maxWidth: 'var(--container)',
            margin: '0 auto',
            padding: 'var(--space-8) var(--gutter)'
          }
        }, /*#__PURE__*/React.createElement(PullQuote, {
          align: "center",
          cite: "Manifiesto Renacimiento"
        }, "Renacer no es empezar de cero; es volver a creer en lo que podemos construir juntos."))), /*#__PURE__*/React.createElement("section", {
          style: {
            maxWidth: 'var(--container)',
            margin: 'var(--space-9) auto 0',
            padding: '0 var(--gutter)'
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            borderTop: '1.5px solid var(--ink-900)',
            paddingTop: 'var(--space-4)',
            marginBottom: 'var(--space-6)'
          }
        }, /*#__PURE__*/React.createElement("span", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 'var(--fs-kicker)',
            fontWeight: 700,
            letterSpacing: 'var(--ls-kicker)',
            textTransform: 'uppercase',
            color: 'var(--coral-600)'
          }
        }, "Principios editoriales")), /*#__PURE__*/React.createElement("div", {
          style: {
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 'var(--grid-gap)'
          }
        }, principles.map(([h, b], i) => /*#__PURE__*/React.createElement("div", {
          key: i
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 18,
            color: 'var(--coral-600)',
            marginBottom: 8
          }
        }, String(i + 1).padStart(2, '0')), /*#__PURE__*/React.createElement("h3", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 22,
            margin: '0 0 8px',
            color: 'var(--ink-900)'
          }
        }, h), /*#__PURE__*/React.createElement("p", {
          style: {
            fontFamily: 'var(--font-body)',
            fontSize: 15,
            lineHeight: 1.55,
            color: 'var(--ink-500)',
            margin: 0
          }
        }, b))))), /*#__PURE__*/React.createElement("section", {
          style: {
            maxWidth: 'var(--container)',
            margin: 'var(--space-9) auto 0',
            padding: '0 var(--gutter)'
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 'var(--space-8)',
            alignItems: 'start',
            background: 'var(--indigo-700)',
            borderRadius: 'var(--radius-lg)',
            padding: 'var(--space-8)'
          }
        }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 'var(--fs-kicker)',
            fontWeight: 700,
            letterSpacing: 'var(--ls-kicker)',
            textTransform: 'uppercase',
            color: 'var(--yellow-400)'
          }
        }, "Contacto"), /*#__PURE__*/React.createElement("h2", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 'var(--fs-h3)',
            margin: '12px 0 14px',
            color: 'var(--paper-1)'
          }
        }, "Escr\xEDbenos"), /*#__PURE__*/React.createElement("p", {
          style: {
            fontFamily: 'var(--font-body)',
            fontSize: 15,
            lineHeight: 1.6,
            color: 'rgba(250,247,242,0.82)',
            margin: '0 0 24px'
          }
        }, "\xBFConoces una historia que merezca ser contada? \xBFUna persona o iniciativa que inspira? Cu\xE9ntanos."), /*#__PURE__*/React.createElement("div", {
          style: {
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            fontFamily: 'var(--font-body)',
            fontSize: 15,
            color: 'var(--paper-1)'
          }
        }, /*#__PURE__*/React.createElement("span", null, "hola@renacimiento.co"), /*#__PURE__*/React.createElement("span", null, "Bogot\xE1 \xB7 Colombia"))), /*#__PURE__*/React.createElement("form", {
          onSubmit: e => e.preventDefault(),
          style: {
            display: 'flex',
            flexDirection: 'column',
            gap: 16
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 12
          }
        }, /*#__PURE__*/React.createElement(Input, {
          label: "Nombre",
          placeholder: "Tu nombre"
        }), /*#__PURE__*/React.createElement(Input, {
          label: "Correo",
          placeholder: "tu@correo.com",
          type: "email"
        })), /*#__PURE__*/React.createElement("label", {
          style: {
            display: 'block'
          }
        }, /*#__PURE__*/React.createElement("span", {
          style: {
            display: 'block',
            fontFamily: 'var(--font-title)',
            fontSize: 12,
            letterSpacing: 'var(--ls-kicker)',
            textTransform: 'uppercase',
            color: 'var(--indigo-300)',
            marginBottom: 8
          }
        }, "Mensaje"), /*#__PURE__*/React.createElement("textarea", {
          rows: 4,
          placeholder: "Cu\xE9ntanos la historia\u2026",
          style: {
            width: '100%',
            resize: 'vertical',
            border: '1px solid var(--color-border-strong)',
            borderRadius: 'var(--radius-md)',
            padding: '12px 14px',
            fontFamily: 'var(--font-body)',
            fontSize: 16,
            color: 'var(--ink-900)',
            background: 'var(--paper-0)',
            outline: 'none'
          }
        })), /*#__PURE__*/React.createElement(Button, {
          variant: "primary",
          type: "submit",
          style: {
            alignSelf: 'flex-start'
          }
        }, "Enviar mensaje")))));
      }
      Object.assign(window, {
        AboutScreen
      });
    })();
  } catch (e) {
    __ds_ns.__errors.push({
      path: "ui_kits/magazine/AboutScreen.jsx",
      error: String(e && e.message || e)
    });
  }

  // ui_kits/magazine/ArchivoScreen.jsx
  try {
    (() => {
      // Renacimiento UI kit — Archivo histórico / Ediciones (hemeroteca)
      function ArchivoScreen({
        onNavigate
      }) {
        const {
          EditionCover,
          Input
        } = window.RENA;
        const base = window.RENA_DATA.editions;
        // build a richer archive grouped by year
        const archive = {
          2026: base,
          2025: [{
            number: 12,
            title: 'Manos que reconstruyen',
            date: 'Dic 2025',
            cover: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&q=70&auto=format&fit=crop'
          }, {
            number: 11,
            title: 'El valor de lo simple',
            date: 'Nov 2025',
            cover: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=70&auto=format&fit=crop'
          }, {
            number: 10,
            title: 'Comunidad',
            date: 'Oct 2025',
            cover: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&q=70&auto=format&fit=crop'
          }, {
            number: 9,
            title: 'Semillas',
            date: 'Sep 2025',
            cover: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600&q=70&auto=format&fit=crop'
          }]
        };
        const years = Object.keys(archive).map(Number).sort((a, b) => b - a);
        const [year, setYear] = React.useState('Todos');
        const [q, setQ] = React.useState('');
        const shown = years.filter(y => year === 'Todos' || y === year);
        return /*#__PURE__*/React.createElement("main", {
          style: {
            maxWidth: 'var(--container)',
            margin: '0 auto',
            padding: 'var(--space-8) var(--gutter) 0'
          }
        }, /*#__PURE__*/React.createElement("header", {
          style: {
            textAlign: 'center',
            marginBottom: 'var(--space-7)'
          }
        }, /*#__PURE__*/React.createElement("span", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 'var(--fs-kicker)',
            fontWeight: 700,
            letterSpacing: 'var(--ls-kicker)',
            textTransform: 'uppercase',
            color: 'var(--coral-600)'
          }
        }, "Hemeroteca digital"), /*#__PURE__*/React.createElement("h1", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 'var(--fs-h1)',
            margin: '12px 0 14px',
            color: 'var(--ink-900)'
          }
        }, "Archivo hist\xF3rico"), /*#__PURE__*/React.createElement("p", {
          style: {
            fontFamily: 'var(--font-body)',
            fontSize: 'var(--fs-lead)',
            fontWeight: 300,
            color: 'var(--ink-500)',
            maxWidth: '50ch',
            margin: '0 auto'
          }
        }, "Cada edici\xF3n de Renacimiento, conservada para siempre. L\xE9elas en el visor o desc\xE1rgalas en PDF.")), /*#__PURE__*/React.createElement("div", {
          style: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 'var(--space-5)',
            borderBottom: '1px solid var(--color-border)',
            paddingBottom: 'var(--space-4)',
            marginBottom: 'var(--space-7)'
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            display: 'flex',
            gap: 'var(--space-5)'
          }
        }, ['Todos', ...years].map(y => /*#__PURE__*/React.createElement("button", {
          key: y,
          onClick: () => setYear(y),
          style: {
            appearance: 'none',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '0 0 14px',
            marginBottom: -17,
            fontFamily: 'var(--font-title)',
            fontSize: 16,
            letterSpacing: 'var(--ls-label)',
            color: y === year ? 'var(--ink-900)' : 'var(--ink-400)',
            borderBottom: `2px solid ${y === year ? 'var(--coral-600)' : 'transparent'}`
          }
        }, y))), /*#__PURE__*/React.createElement("div", {
          style: {
            width: 240
          }
        }, /*#__PURE__*/React.createElement(Input, {
          variant: "underline",
          placeholder: "Buscar por t\xEDtulo o n\xFAmero\u2026",
          value: q,
          onChange: e => setQ(e.target.value),
          icon: /*#__PURE__*/React.createElement("svg", {
            width: "16",
            height: "16",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "var(--ink-400)",
            strokeWidth: "2"
          }, /*#__PURE__*/React.createElement("circle", {
            cx: "11",
            cy: "11",
            r: "7"
          }), /*#__PURE__*/React.createElement("path", {
            d: "m21 21-4.3-4.3"
          }))
        }))), shown.map(y => {
          const eds = archive[y].filter(e => !q || (e.title + ' ' + e.number).toLowerCase().includes(q.toLowerCase()));
          if (!eds.length) return null;
          return /*#__PURE__*/React.createElement("section", {
            key: y,
            style: {
              marginBottom: 'var(--space-8)'
            }
          }, /*#__PURE__*/React.createElement("div", {
            style: {
              display: 'flex',
              alignItems: 'baseline',
              gap: 'var(--space-4)',
              marginBottom: 'var(--space-5)'
            }
          }, /*#__PURE__*/React.createElement("h2", {
            style: {
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: 28,
              color: 'var(--ink-900)',
              margin: 0
            }
          }, y), /*#__PURE__*/React.createElement("span", {
            style: {
              flex: 1,
              height: 1,
              background: 'var(--color-border)'
            }
          }), /*#__PURE__*/React.createElement("span", {
            style: {
              fontFamily: 'var(--font-body)',
              fontSize: 13,
              color: 'var(--ink-400)'
            }
          }, eds.length, " ediciones")), /*#__PURE__*/React.createElement("div", {
            style: {
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: 'var(--grid-gap)'
            }
          }, eds.map(e => /*#__PURE__*/React.createElement(EditionCover, {
            key: e.number,
            number: e.number,
            title: e.title,
            date: e.date,
            cover: e.cover,
            onClick: ev => {
              ev.preventDefault();
              onNavigate('edition');
            }
          }))));
        }));
      }
      Object.assign(window, {
        ArchivoScreen
      });
    })();
  } catch (e) {
    __ds_ns.__errors.push({
      path: "ui_kits/magazine/ArchivoScreen.jsx",
      error: String(e && e.message || e)
    });
  }

  // ui_kits/magazine/ArticleScreen.jsx
  try {
    (() => {
      // Renacimiento UI kit — Article (individual)
      function ArticleScreen({
        onNavigate
      }) {
        const {
          Kicker,
          PullQuote,
          Avatar,
          ArticleCard
        } = window.RENA;
        const f = window.RENA_DATA.featured;
        const related = window.RENA_DATA.recent.slice(0, 3);
        return /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("article", null, /*#__PURE__*/React.createElement("header", {
          style: {
            maxWidth: 'var(--container-text)',
            margin: '0 auto',
            padding: 'var(--space-8) var(--gutter) var(--space-6)',
            textAlign: 'center'
          }
        }, /*#__PURE__*/React.createElement(Kicker, {
          color: "var(--cat-iniciativas)",
          style: {
            display: 'inline-block'
          }
        }, "Iniciativas \xB7 Impacto positivo"), /*#__PURE__*/React.createElement("h1", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 'var(--fs-h1)',
            lineHeight: 1.04,
            margin: '16px 0 18px',
            color: 'var(--ink-900)',
            textWrap: 'balance'
          }
        }, f.title), /*#__PURE__*/React.createElement("p", {
          style: {
            fontFamily: 'var(--font-body)',
            fontSize: 'var(--fs-lead)',
            fontWeight: 300,
            lineHeight: 1.5,
            color: 'var(--ink-700)',
            maxWidth: '54ch',
            margin: '0 auto var(--space-5)'
          }
        }, f.standfirst), /*#__PURE__*/React.createElement("div", {
          style: {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12
          }
        }, /*#__PURE__*/React.createElement(Avatar, {
          name: f.author,
          src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=70&auto=format&fit=crop",
          size: 40
        }), /*#__PURE__*/React.createElement("span", {
          style: {
            fontFamily: 'var(--font-body)',
            fontSize: 14,
            color: 'var(--ink-500)'
          }
        }, /*#__PURE__*/React.createElement("strong", {
          style: {
            color: 'var(--ink-900)',
            fontWeight: 700
          }
        }, f.author), " \xB7 ", f.date, " \xB7 ", f.read, " de lectura"))), /*#__PURE__*/React.createElement("figure", {
          style: {
            margin: '0 auto var(--space-7)',
            maxWidth: 'var(--container)',
            padding: '0 var(--gutter)'
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            aspectRatio: '21 / 9',
            overflow: 'hidden',
            borderRadius: 'var(--radius-md)'
          }
        }, /*#__PURE__*/React.createElement("img", {
          src: f.image,
          alt: "",
          style: {
            width: '100%',
            height: '100%',
            objectFit: 'cover'
          }
        })), /*#__PURE__*/React.createElement("figcaption", {
          style: {
            fontFamily: 'var(--font-body)',
            fontStyle: 'italic',
            fontSize: 13,
            color: 'var(--ink-400)',
            marginTop: 10,
            textAlign: 'center'
          }
        }, "El p\xE1ramo recuperado, hoy un corredor de vida. Fotograf\xEDa: archivo Renacimiento.")), /*#__PURE__*/React.createElement("div", {
          style: {
            maxWidth: 'var(--container-text)',
            margin: '0 auto',
            padding: '0 var(--gutter)',
            fontFamily: 'var(--font-body)',
            fontSize: 'var(--fs-body)',
            lineHeight: 'var(--lh-body)',
            color: 'var(--ink-900)'
          }
        }, /*#__PURE__*/React.createElement("p", {
          style: {
            margin: '0 0 1.2em'
          }
        }, /*#__PURE__*/React.createElement("span", {
          style: {
            float: 'left',
            fontFamily: 'var(--font-title)',
            fontSize: 76,
            lineHeight: 0.78,
            paddingRight: 12,
            paddingTop: 6,
            color: 'var(--coral-600)'
          }
        }, "C"), "uando llegaron, el terreno era apenas una ladera erosionada y silenciosa. Hoy, veinte familias caminan entre frailejones j\xF3venes y arroyos que volvieron a correr. La historia de esta cooperativa es, sobre todo, una historia de paciencia colectiva."), /*#__PURE__*/React.createElement("p", {
          style: {
            margin: '0 0 1.2em'
          }
        }, "\"No plantamos un \xE1rbol, plantamos una manera de mirar el futuro\", dice una de sus fundadoras mientras se\xF1ala el horizonte. La frase resume el esp\xEDritu vitalista que anima cada jornada: la convicci\xF3n de que renacer es posible cuando se hace en comunidad."), /*#__PURE__*/React.createElement(PullQuote, {
          cite: "Ana, fundadora de la cooperativa",
          style: {
            margin: 'var(--space-7) 0',
            maxWidth: '100%'
          }
        }, "No plantamos un \xE1rbol, plantamos una manera de mirar el futuro."), /*#__PURE__*/React.createElement("p", {
          style: {
            margin: '0 0 1.2em'
          }
        }, "El proyecto comenz\xF3 con una pregunta sencilla: \xBFqu\xE9 pasar\xEDa si en lugar de esperar la ayuda, la construy\xE9ramos nosotros mismos? La respuesta tom\xF3 a\xF1os, pero cada temporada de lluvias trajo nuevas se\xF1ales de vida. Las semillas, recolectadas a mano, se convirtieron en viveros; los viveros, en bosques j\xF3venes."), /*#__PURE__*/React.createElement("h3", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 'var(--fs-h3)',
            margin: 'var(--space-6) 0 0.5em',
            color: 'var(--ink-900)'
          }
        }, "Una econom\xEDa del cuidado"), /*#__PURE__*/React.createElement("p", {
          style: {
            margin: '0 0 1.2em'
          }
        }, "M\xE1s all\xE1 de la restauraci\xF3n ecol\xF3gica, la cooperativa ha tejido una econom\xEDa basada en el cuidado mutuo. El excedente se reinvierte en la escuela rural, en la salud comunitaria y en becas para los j\xF3venes que quieran quedarse a sembrar futuro en su propia tierra."), /*#__PURE__*/React.createElement("p", {
          style: {
            margin: '0 0 1.2em'
          }
        }, "La lecci\xF3n, dicen, es replicable. Y por eso abren sus puertas a quien quiera aprender: porque la esperanza, cuando se comparte, se multiplica."))), /*#__PURE__*/React.createElement("section", {
          style: {
            maxWidth: 'var(--container)',
            margin: 'var(--space-9) auto 0',
            padding: '0 var(--gutter)'
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            borderTop: '1.5px solid var(--ink-900)',
            paddingTop: 'var(--space-4)',
            marginBottom: 'var(--space-6)'
          }
        }, /*#__PURE__*/React.createElement("span", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 'var(--fs-kicker)',
            fontWeight: 700,
            letterSpacing: 'var(--ls-kicker)',
            textTransform: 'uppercase',
            color: 'var(--coral-600)'
          }
        }, "Seguir leyendo")), /*#__PURE__*/React.createElement("div", {
          style: {
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 'var(--grid-gap)'
          }
        }, related.map((a, i) => /*#__PURE__*/React.createElement(ArticleCard, {
          key: i,
          category: a.category,
          title: a.title,
          standfirst: a.standfirst,
          image: a.image,
          author: a.author,
          date: a.date,
          size: "sm",
          onClick: e => {
            e.preventDefault();
            onNavigate('article');
          }
        })))));
      }
      Object.assign(window, {
        ArticleScreen
      });
    })();
  } catch (e) {
    __ds_ns.__errors.push({
      path: "ui_kits/magazine/ArticleScreen.jsx",
      error: String(e && e.message || e)
    });
  }

  // ui_kits/magazine/EditionDetailScreen.jsx
  try {
    (() => {
      // Renacimiento UI kit — Edition detail (individual edition + integrated flipbook)
      const FLIP_PAGES = (() => {
        const lorem = 'En cada edición reunimos historias, personas e iniciativas que demuestran que las buenas acciones, sostenidas en el tiempo, transforman comunidades enteras. El pensamiento vitalista nos recuerda que renacer no es empezar de cero, sino volver a creer en lo que podemos construir juntos, con paciencia y esperanza compartida.';
        const ph = (id, w = 480) => `https://images.unsplash.com/photo-${id}?w=${w}&q=70&auto=format&fit=crop`;
        return [{
          cover: true,
          num: '',
          img: ph('1490750967868-88aa4486c946', 700)
        }, {
          kicker: 'Editorial',
          title: 'Volver a creer',
          body: lorem,
          num: '2',
          img: ph('1518495973542-4542c06a5843')
        }, {
          kicker: 'Personas que inspiran',
          title: 'La maestra del páramo',
          body: lorem,
          num: '3',
          img: ph('1509062522246-3755977927d7')
        }, {
          kicker: 'Iniciativas',
          title: 'Huertas que alimentan barrios',
          body: lorem,
          num: '4',
          img: ph('1416879595882-3373a0480b5b')
        }, {
          kicker: 'Reportaje',
          title: 'El bosque que volvió',
          body: lorem,
          num: '5',
          img: ph('1500382017468-9049fed747ef')
        }, {
          kicker: 'Opinión',
          title: 'Una economía del cuidado',
          body: lorem,
          num: '6',
          img: ph('1473773508845-188df298d2d1')
        }, {
          kicker: 'Galería',
          title: 'Rostros del cambio',
          body: lorem,
          num: '7',
          img: ph('1506794778202-cad84cf45f1d')
        }, {
          kicker: 'Cierre',
          title: 'Sembrar futuro',
          body: lorem,
          num: '8',
          img: ph('1444703686981-a3abbc4d4fe3')
        }];
      })();
      function EditionDetailScreen({
        onNavigate
      }) {
        const {
          Flipbook,
          Button
        } = window.RENA;
        const ed = window.RENA_DATA.editions[0];
        const prev = window.RENA_DATA.editions[1];
        return /*#__PURE__*/React.createElement("main", {
          style: {
            maxWidth: 'var(--container)',
            margin: '0 auto',
            padding: 'var(--space-7) var(--gutter) 0'
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            display: 'flex',
            gap: 8,
            fontFamily: 'var(--font-title)',
            fontSize: 12,
            letterSpacing: 'var(--ls-label)',
            textTransform: 'uppercase',
            color: 'var(--ink-400)',
            marginBottom: 'var(--space-5)'
          }
        }, /*#__PURE__*/React.createElement("a", {
          href: "#",
          onClick: e => {
            e.preventDefault();
            onNavigate('Ediciones');
          },
          style: {
            color: 'var(--ink-400)'
          }
        }, "Ediciones"), /*#__PURE__*/React.createElement("span", null, "/"), /*#__PURE__*/React.createElement("span", {
          style: {
            color: 'var(--ink-700)'
          }
        }, "Edici\xF3n 04")), /*#__PURE__*/React.createElement("div", {
          style: {
            display: 'grid',
            gridTemplateColumns: '1fr 1.5fr',
            gap: 'var(--space-8)',
            alignItems: 'start'
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            position: 'sticky',
            top: 96
          }
        }, /*#__PURE__*/React.createElement("span", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 'var(--fs-kicker)',
            fontWeight: 700,
            letterSpacing: 'var(--ls-kicker)',
            textTransform: 'uppercase',
            color: 'var(--coral-600)'
          }
        }, "Edici\xF3n ", String(ed.number).padStart(2, '0'), " \xB7 ", ed.date), /*#__PURE__*/React.createElement("h1", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 'var(--fs-h2)',
            margin: '12px 0 16px',
            color: 'var(--ink-900)',
            lineHeight: 1.05
          }
        }, ed.title), /*#__PURE__*/React.createElement("p", {
          style: {
            fontFamily: 'var(--font-body)',
            fontSize: 16,
            lineHeight: 1.6,
            color: 'var(--ink-700)',
            margin: '0 0 24px'
          }
        }, "Una edici\xF3n completa dedicada a la fuerza de lo colectivo: cooperativas que restauran territorios, maestras que reinventan la escuela y comunidades que demuestran que la esperanza, cuando se comparte, se multiplica."), /*#__PURE__*/React.createElement("div", {
          style: {
            display: 'flex',
            gap: 'var(--space-3)',
            marginBottom: 'var(--space-6)'
          }
        }, /*#__PURE__*/React.createElement(Button, {
          variant: "primary",
          icon: /*#__PURE__*/React.createElement("svg", {
            width: "17",
            height: "17",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            style: {
              marginRight: 2
            }
          }, /*#__PURE__*/React.createElement("path", {
            d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"
          }))
        }, "Descargar PDF"), /*#__PURE__*/React.createElement(Button, {
          variant: "secondary"
        }, "Compartir")), /*#__PURE__*/React.createElement("dl", {
          style: {
            borderTop: '1px solid var(--color-border)',
            paddingTop: 'var(--space-4)',
            display: 'grid',
            gridTemplateColumns: 'auto 1fr',
            gap: '10px 20px',
            margin: 0,
            fontFamily: 'var(--font-body)',
            fontSize: 14
          }
        }, [['Número', '04'], ['Fecha', 'Junio 2026'], ['Páginas', '48'], ['Idioma', 'Español']].map(([k, v]) => /*#__PURE__*/React.createElement(React.Fragment, {
          key: k
        }, /*#__PURE__*/React.createElement("dt", {
          style: {
            color: 'var(--ink-400)',
            textTransform: 'uppercase',
            fontSize: 11,
            letterSpacing: 'var(--ls-label)',
            fontFamily: 'var(--font-title)'
          }
        }, k), /*#__PURE__*/React.createElement("dd", {
          style: {
            margin: 0,
            color: 'var(--ink-900)'
          }
        }, v))))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
          style: {
            marginBottom: 'var(--space-3)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline'
          }
        }, /*#__PURE__*/React.createElement("span", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 12,
            letterSpacing: 'var(--ls-kicker)',
            textTransform: 'uppercase',
            color: 'var(--ink-400)'
          }
        }, "Visor \xB7 flipbook"), /*#__PURE__*/React.createElement("span", {
          style: {
            fontFamily: 'var(--font-body)',
            fontSize: 12,
            color: 'var(--ink-400)'
          }
        }, "\u2190 \u2192 para pasar p\xE1gina")), /*#__PURE__*/React.createElement(Flipbook, {
          pages: FLIP_PAGES
        }))), /*#__PURE__*/React.createElement("nav", {
          style: {
            marginTop: 'var(--space-9)',
            borderTop: '1.5px solid var(--ink-900)',
            paddingTop: 'var(--space-5)',
            display: 'flex',
            justifyContent: 'space-between'
          }
        }, /*#__PURE__*/React.createElement("a", {
          href: "#",
          onClick: e => {
            e.preventDefault();
            onNavigate('edition');
          },
          style: {
            display: 'flex',
            flexDirection: 'column',
            gap: 4
          }
        }, /*#__PURE__*/React.createElement("span", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 11,
            letterSpacing: 'var(--ls-kicker)',
            textTransform: 'uppercase',
            color: 'var(--ink-400)'
          }
        }, "\u2190 Edici\xF3n anterior"), /*#__PURE__*/React.createElement("span", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 18,
            color: 'var(--ink-900)'
          }
        }, "Edici\xF3n ", String(prev.number).padStart(2, '0'), " \xB7 ", prev.title)), /*#__PURE__*/React.createElement("a", {
          href: "#",
          onClick: e => {
            e.preventDefault();
            onNavigate('Ediciones');
          },
          style: {
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
            textAlign: 'right'
          }
        }, /*#__PURE__*/React.createElement("span", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 11,
            letterSpacing: 'var(--ls-kicker)',
            textTransform: 'uppercase',
            color: 'var(--ink-400)'
          }
        }, "Todas las ediciones \u2192"), /*#__PURE__*/React.createElement("span", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 18,
            color: 'var(--ink-900)'
          }
        }, "Archivo hist\xF3rico"))));
      }
      Object.assign(window, {
        EditionDetailScreen
      });
    })();
  } catch (e) {
    __ds_ns.__errors.push({
      path: "ui_kits/magazine/EditionDetailScreen.jsx",
      error: String(e && e.message || e)
    });
  }

  // ui_kits/magazine/Flipbook.jsx
  try {
    (() => {
      // Renacimiento UI kit — Flipbook viewer (page-turn, spread, zoom, fullscreen, keyboard)
      // Recreation for the design system: pages are styled magazine spreads, not a real PDF.

      function FlipPage({
        page,
        side
      }) {
        // page: { img, kicker, title, body, num, cover }
        const isCover = page.cover;
        return /*#__PURE__*/React.createElement("div", {
          style: {
            width: '100%',
            height: '100%',
            position: 'relative',
            overflow: 'hidden',
            background: isCover ? 'var(--indigo-700)' : 'var(--paper-0)',
            boxShadow: side === 'left' ? 'inset -14px 0 24px -16px rgba(0,0,0,0.28)' : 'inset 14px 0 24px -16px rgba(0,0,0,0.28)'
          }
        }, page.img && /*#__PURE__*/React.createElement("img", {
          src: page.img,
          alt: "",
          style: {
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: isCover ? '100%' : '52%',
            objectFit: 'cover'
          }
        }), isCover ? /*#__PURE__*/React.createElement("div", {
          style: {
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(33,33,78,0.1), rgba(33,33,78,0.85))',
            padding: '32px 28px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            color: 'var(--paper-1)'
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 24,
            letterSpacing: '-0.01em'
          }
        }, "RENACIMIENTO"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 12,
            letterSpacing: 'var(--ls-kicker)',
            textTransform: 'uppercase',
            color: 'var(--yellow-400)',
            marginBottom: 8
          }
        }, "Edici\xF3n 04 \xB7 Junio 2026"), /*#__PURE__*/React.createElement("div", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 30,
            lineHeight: 1.05
          }
        }, "La fuerza de lo colectivo"))) : /*#__PURE__*/React.createElement("div", {
          style: {
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            top: '52%',
            padding: '22px 26px',
            display: 'flex',
            flexDirection: 'column'
          }
        }, page.kicker && /*#__PURE__*/React.createElement("div", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 10,
            letterSpacing: 'var(--ls-kicker)',
            textTransform: 'uppercase',
            color: 'var(--coral-600)',
            fontWeight: 700,
            marginBottom: 6
          }
        }, page.kicker), page.title && /*#__PURE__*/React.createElement("div", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 20,
            lineHeight: 1.08,
            color: 'var(--ink-900)',
            marginBottom: 8
          }
        }, page.title), page.body && /*#__PURE__*/React.createElement("div", {
          style: {
            fontFamily: 'var(--font-body)',
            fontSize: 9.5,
            lineHeight: 1.55,
            color: 'var(--ink-700)',
            columnCount: 2,
            columnGap: 16,
            flex: 1,
            overflow: 'hidden'
          }
        }, page.body)), page.num && /*#__PURE__*/React.createElement("div", {
          style: {
            position: 'absolute',
            bottom: 8,
            [side === 'left' ? 'left' : 'right']: 16,
            fontFamily: 'var(--font-body)',
            fontSize: 9,
            color: isCover ? 'rgba(255,255,255,0.6)' : 'var(--ink-400)'
          }
        }, page.num));
      }
      function Flipbook({
        pages
      }) {
        const [spread, setSpread] = React.useState(0); // spread 0 = pages[0..1]
        const [turn, setTurn] = React.useState(null); // {dir, progress}
        const [zoom, setZoom] = React.useState(1);
        const [fs, setFs] = React.useState(false);
        const total = pages.length;
        const maxSpread = Math.ceil(total / 2) - 1;
        const busy = React.useRef(false);
        const go = dir => {
          if (busy.current) return;
          const next = spread + dir;
          if (next < 0 || next > maxSpread) return;
          busy.current = true;
          setTurn({
            dir
          });
          setTimeout(() => {
            setSpread(next);
            setTurn(null);
            busy.current = false;
          }, 680);
        };
        React.useEffect(() => {
          const onKey = e => {
            if (e.key === 'ArrowRight') go(1);
            if (e.key === 'ArrowLeft') go(-1);
            if (e.key === '+' || e.key === '=') setZoom(z => Math.min(2, z + 0.25));
            if (e.key === '-') setZoom(z => Math.max(1, z - 0.25));
            if (e.key === 'Escape') setFs(false);
          };
          window.addEventListener('keydown', onKey);
          return () => window.removeEventListener('keydown', onKey);
        });
        const L = pages[spread * 2];
        const R = pages[spread * 2 + 1];
        // turning leaf content
        let frontPage, backPage;
        if (turn) {
          if (turn.dir === 1) {
            frontPage = R;
            backPage = pages[(spread + 1) * 2];
          } else {
            frontPage = L;
            backPage = pages[(spread - 1) * 2 + 1];
          }
        }
        const PW = 320,
          PH = 420; // page size

        const Ctrl = ({
          onClick,
          children,
          label,
          disabled
        }) => /*#__PURE__*/React.createElement("button", {
          onClick: onClick,
          disabled: disabled,
          "aria-label": label,
          title: label,
          style: {
            width: 40,
            height: 40,
            borderRadius: 'var(--radius-pill)',
            border: '1px solid var(--color-border-strong)',
            background: 'var(--paper-0)',
            color: 'var(--ink-700)',
            cursor: disabled ? 'not-allowed' : 'pointer',
            opacity: disabled ? 0.4 : 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'background var(--dur-fast)'
          },
          onMouseEnter: e => {
            if (!disabled) e.currentTarget.style.background = 'var(--paper-2)';
          },
          onMouseLeave: e => e.currentTarget.style.background = 'var(--paper-0)'
        }, children);
        const stage = /*#__PURE__*/React.createElement("div", {
          style: {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 'var(--space-5)'
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            perspective: 2200,
            transform: `scale(${zoom})`,
            transition: 'transform var(--dur-base) var(--ease-out)'
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            position: 'relative',
            display: 'flex',
            width: PW * 2,
            height: PH,
            boxShadow: 'var(--shadow-lg)',
            background: 'var(--paper-0)'
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            width: PW,
            height: PH
          }
        }, L && /*#__PURE__*/React.createElement(FlipPage, {
          page: L,
          side: "left"
        })), /*#__PURE__*/React.createElement("div", {
          style: {
            width: PW,
            height: PH
          }
        }, R && /*#__PURE__*/React.createElement(FlipPage, {
          page: R,
          side: "right"
        })), /*#__PURE__*/React.createElement("div", {
          style: {
            position: 'absolute',
            left: PW - 12,
            top: 0,
            width: 24,
            height: '100%',
            background: 'linear-gradient(90deg, rgba(0,0,0,0.12), rgba(0,0,0,0) 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.12))',
            pointerEvents: 'none'
          }
        }), turn && /*#__PURE__*/React.createElement("div", {
          style: {
            position: 'absolute',
            top: 0,
            left: turn.dir === 1 ? PW : 0,
            width: PW,
            height: PH,
            transformStyle: 'preserve-3d',
            transformOrigin: turn.dir === 1 ? 'left center' : 'right center',
            animation: `${turn.dir === 1 ? 'flipFwd' : 'flipBack'} 0.68s var(--ease-in-out) forwards`,
            zIndex: 5
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            position: 'absolute',
            inset: 0,
            backfaceVisibility: 'hidden'
          }
        }, frontPage && /*#__PURE__*/React.createElement(FlipPage, {
          page: frontPage,
          side: turn.dir === 1 ? 'right' : 'left'
        })), /*#__PURE__*/React.createElement("div", {
          style: {
            position: 'absolute',
            inset: 0,
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)'
          }
        }, backPage && /*#__PURE__*/React.createElement(FlipPage, {
          page: backPage,
          side: turn.dir === 1 ? 'left' : 'right'
        }))))), /*#__PURE__*/React.createElement("div", {
          style: {
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-3)'
          }
        }, /*#__PURE__*/React.createElement(Ctrl, {
          onClick: () => go(-1),
          disabled: spread === 0,
          label: "P\xE1gina anterior"
        }, /*#__PURE__*/React.createElement("svg", {
          width: "18",
          height: "18",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "2"
        }, /*#__PURE__*/React.createElement("path", {
          d: "m15 18-6-6 6-6"
        }))), /*#__PURE__*/React.createElement("span", {
          style: {
            fontFamily: 'var(--font-body)',
            fontSize: 13,
            color: 'var(--ink-500)',
            minWidth: 92,
            textAlign: 'center'
          }
        }, spread === 0 ? 'Portada' : `${spread * 2}–${Math.min(spread * 2 + 1, total - 1)}`, " ", /*#__PURE__*/React.createElement("span", {
          style: {
            color: 'var(--ink-300)'
          }
        }, "/ ", total)), /*#__PURE__*/React.createElement(Ctrl, {
          onClick: () => go(1),
          disabled: spread === maxSpread,
          label: "P\xE1gina siguiente"
        }, /*#__PURE__*/React.createElement("svg", {
          width: "18",
          height: "18",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "2"
        }, /*#__PURE__*/React.createElement("path", {
          d: "m9 18 6-6-6-6"
        }))), /*#__PURE__*/React.createElement("span", {
          style: {
            width: 1,
            height: 24,
            background: 'var(--color-border)',
            margin: '0 6px'
          }
        }), /*#__PURE__*/React.createElement(Ctrl, {
          onClick: () => setZoom(z => Math.max(1, z - 0.25)),
          disabled: zoom <= 1,
          label: "Alejar"
        }, /*#__PURE__*/React.createElement("svg", {
          width: "18",
          height: "18",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "2"
        }, /*#__PURE__*/React.createElement("circle", {
          cx: "11",
          cy: "11",
          r: "7"
        }), /*#__PURE__*/React.createElement("path", {
          d: "m21 21-4.3-4.3M8 11h6"
        }))), /*#__PURE__*/React.createElement(Ctrl, {
          onClick: () => setZoom(z => Math.min(2, z + 0.25)),
          disabled: zoom >= 2,
          label: "Acercar"
        }, /*#__PURE__*/React.createElement("svg", {
          width: "18",
          height: "18",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "2"
        }, /*#__PURE__*/React.createElement("circle", {
          cx: "11",
          cy: "11",
          r: "7"
        }), /*#__PURE__*/React.createElement("path", {
          d: "m21 21-4.3-4.3M11 8v6M8 11h6"
        }))), /*#__PURE__*/React.createElement(Ctrl, {
          onClick: () => setFs(true),
          label: "Pantalla completa"
        }, /*#__PURE__*/React.createElement("svg", {
          width: "17",
          height: "17",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "2"
        }, /*#__PURE__*/React.createElement("path", {
          d: "M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"
        })))));
        return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("style", null, `
        @keyframes flipFwd { from { transform: rotateY(0deg);} to { transform: rotateY(-180deg);} }
        @keyframes flipBack { from { transform: rotateY(0deg);} to { transform: rotateY(180deg);} }
        @media (prefers-reduced-motion: reduce){ [style*="flipFwd"],[style*="flipBack"]{ animation-duration: 0.01s !important;} }
      `), /*#__PURE__*/React.createElement("div", {
          style: {
            background: 'var(--paper-2)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--color-border)',
            padding: 'var(--space-7) var(--space-5)'
          }
        }, stage), fs && /*#__PURE__*/React.createElement("div", {
          style: {
            position: 'fixed',
            inset: 0,
            zIndex: 600,
            background: 'rgba(20,20,40,0.94)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column'
          }
        }, /*#__PURE__*/React.createElement("button", {
          onClick: () => setFs(false),
          "aria-label": "Cerrar",
          style: {
            position: 'absolute',
            top: 24,
            right: 28,
            width: 44,
            height: 44,
            borderRadius: 'var(--radius-pill)',
            border: '1px solid rgba(255,255,255,0.3)',
            background: 'transparent',
            color: '#fff',
            cursor: 'pointer',
            fontSize: 20
          }
        }, "\u2715"), /*#__PURE__*/React.createElement("div", {
          style: {
            transform: 'scale(1.45)'
          }
        }, stage)));
      }
      Object.assign(window, {
        Flipbook
      });
    })();
  } catch (e) {
    __ds_ns.__errors.push({
      path: "ui_kits/magazine/Flipbook.jsx",
      error: String(e && e.message || e)
    });
  }

  // ui_kits/magazine/HomeScreen.jsx
  try {
    (() => {
      // Renacimiento UI kit — Home (Inicio)
      function HomeHero({
        onNavigate
      }) {
        const f = window.RENA_DATA.featured;
        const {
          Kicker,
          Button
        } = window.RENA;
        return /*#__PURE__*/React.createElement("section", {
          style: {
            maxWidth: 'var(--container)',
            margin: '0 auto',
            padding: 'var(--space-8) var(--gutter) var(--space-7)'
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            display: 'grid',
            gridTemplateColumns: '1.15fr 1fr',
            gap: 'var(--space-7)',
            alignItems: 'center'
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            aspectRatio: '4 / 3',
            overflow: 'hidden',
            borderRadius: 'var(--radius-md)',
            boxShadow: 'var(--shadow-md)'
          }
        }, /*#__PURE__*/React.createElement("img", {
          src: f.image,
          alt: "",
          style: {
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block'
          }
        })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Kicker, {
          rule: true,
          color: "var(--cat-iniciativas)"
        }, f.kicker, " \xB7 Art\xEDculo destacado"), /*#__PURE__*/React.createElement("h1", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 'var(--fs-h1)',
            lineHeight: 1.04,
            margin: '14px 0 16px',
            color: 'var(--ink-900)',
            textWrap: 'balance'
          }
        }, f.title), /*#__PURE__*/React.createElement("p", {
          style: {
            fontFamily: 'var(--font-body)',
            fontSize: 'var(--fs-lead)',
            fontWeight: 300,
            lineHeight: 1.5,
            color: 'var(--ink-700)',
            maxWidth: '46ch',
            margin: '0 0 22px'
          }
        }, f.standfirst), /*#__PURE__*/React.createElement("div", {
          style: {
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-4)'
          }
        }, /*#__PURE__*/React.createElement(Button, {
          variant: "primary",
          onClick: () => onNavigate && onNavigate('article')
        }, "Leer art\xEDculo"), /*#__PURE__*/React.createElement("span", {
          style: {
            fontFamily: 'var(--font-body)',
            fontSize: 14,
            color: 'var(--ink-400)'
          }
        }, f.author, " \xB7 ", f.read, " de lectura")))));
      }
      function SectionHead({
        kicker,
        title,
        color,
        action,
        onAction
      }) {
        return /*#__PURE__*/React.createElement("div", {
          style: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            borderTop: '1.5px solid var(--ink-900)',
            paddingTop: 'var(--space-4)',
            marginBottom: 'var(--space-6)'
          }
        }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 'var(--fs-kicker)',
            fontWeight: 700,
            letterSpacing: 'var(--ls-kicker)',
            textTransform: 'uppercase',
            color: color || 'var(--coral-600)'
          }
        }, kicker), /*#__PURE__*/React.createElement("h2", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 'var(--fs-h3)',
            margin: '4px 0 0',
            color: 'var(--ink-900)'
          }
        }, title)), action && /*#__PURE__*/React.createElement("a", {
          href: "#",
          onClick: e => {
            e.preventDefault();
            onAction && onAction();
          },
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 13,
            letterSpacing: 'var(--ls-label)',
            textTransform: 'uppercase',
            color: 'var(--coral-700)',
            whiteSpace: 'nowrap'
          }
        }, action, " \u2192"));
      }
      function RecentSection({
        onNavigate
      }) {
        const {
          ArticleCard
        } = window.RENA;
        const items = window.RENA_DATA.recent;
        return /*#__PURE__*/React.createElement("section", {
          style: {
            maxWidth: 'var(--container)',
            margin: '0 auto',
            padding: '0 var(--gutter)'
          }
        }, /*#__PURE__*/React.createElement(SectionHead, {
          kicker: "Lo m\xE1s reciente",
          title: "Art\xEDculos recientes",
          action: "Ver todos",
          onAction: () => onNavigate('Artículos')
        }), /*#__PURE__*/React.createElement("div", {
          style: {
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 'var(--grid-gap)'
          }
        }, items.map((a, i) => /*#__PURE__*/React.createElement(ArticleCard, {
          key: i,
          category: a.category,
          title: a.title,
          standfirst: a.standfirst,
          image: a.image,
          author: a.author,
          date: a.date,
          size: "sm",
          onClick: e => {
            e.preventDefault();
            onNavigate('article');
          }
        }))));
      }
      function PeopleSection({
        onNavigate
      }) {
        const {
          Avatar
        } = window.RENA;
        const people = window.RENA_DATA.people;
        return /*#__PURE__*/React.createElement("section", {
          style: {
            background: 'var(--paper-2)',
            marginTop: 'var(--space-9)'
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            maxWidth: 'var(--container)',
            margin: '0 auto',
            padding: 'var(--space-8) var(--gutter)'
          }
        }, /*#__PURE__*/React.createElement(SectionHead, {
          kicker: "Personas que inspiran",
          title: "Rostros del cambio",
          color: "var(--cat-personas)",
          action: "Conocer a todos",
          onAction: () => onNavigate('Personas')
        }), /*#__PURE__*/React.createElement("div", {
          style: {
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 'var(--grid-gap)'
          }
        }, people.map((p, i) => /*#__PURE__*/React.createElement("a", {
          key: i,
          href: "#",
          onClick: e => {
            e.preventDefault();
            onNavigate('article');
          },
          style: {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: 14,
            textDecoration: 'none'
          }
        }, /*#__PURE__*/React.createElement(Avatar, {
          name: p.name,
          src: p.image,
          size: 108,
          ring: true
        }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 19,
            color: 'var(--ink-900)'
          }
        }, p.name), /*#__PURE__*/React.createElement("div", {
          style: {
            fontFamily: 'var(--font-body)',
            fontSize: 13,
            color: 'var(--ink-500)',
            marginTop: 2
          }
        }, p.role)))))));
      }
      function OpinionInitiatives({
        onNavigate
      }) {
        const {
          ArticleCard,
          PullQuote
        } = window.RENA;
        const init = window.RENA_DATA.recent[1];
        return /*#__PURE__*/React.createElement("section", {
          style: {
            maxWidth: 'var(--container)',
            margin: 'var(--space-9) auto 0',
            padding: '0 var(--gutter)',
            display: 'grid',
            gridTemplateColumns: '1.3fr 1fr',
            gap: 'var(--space-8)'
          }
        }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SectionHead, {
          kicker: "Iniciativas",
          title: "Acciones que transforman",
          color: "var(--cat-iniciativas)",
          action: "Ver iniciativas",
          onAction: () => onNavigate('Iniciativas')
        }), /*#__PURE__*/React.createElement(ArticleCard, {
          layout: "horizontal",
          category: "iniciativas",
          title: init.title,
          standfirst: init.standfirst,
          image: init.image,
          author: init.author,
          date: init.date,
          onClick: e => {
            e.preventDefault();
            onNavigate('article');
          }
        })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SectionHead, {
          kicker: "Opini\xF3n y reflexi\xF3n",
          title: "Pensamiento vitalista",
          color: "var(--cat-opinion)"
        }), /*#__PURE__*/React.createElement(PullQuote, {
          cite: "Editorial Renacimiento"
        }, "Renacer no es empezar de cero; es volver a creer en lo que podemos construir juntos."), /*#__PURE__*/React.createElement("a", {
          href: "#",
          onClick: e => {
            e.preventDefault();
            onNavigate('article');
          },
          style: {
            display: 'inline-block',
            marginTop: 'var(--space-5)',
            fontFamily: 'var(--font-title)',
            fontSize: 13,
            letterSpacing: 'var(--ls-label)',
            textTransform: 'uppercase',
            color: 'var(--coral-700)'
          }
        }, "Leer la columna \u2192")));
      }
      function LastEdition({
        onNavigate
      }) {
        const {
          Button,
          Badge
        } = window.RENA;
        const ed = window.RENA_DATA.editions[0];
        return /*#__PURE__*/React.createElement("section", {
          style: {
            background: 'var(--indigo-700)',
            color: 'var(--paper-1)',
            marginTop: 'var(--space-9)'
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            maxWidth: 'var(--container)',
            margin: '0 auto',
            padding: 'var(--space-9) var(--gutter)',
            display: 'grid',
            gridTemplateColumns: '300px 1fr',
            gap: 'var(--space-8)',
            alignItems: 'center'
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            aspectRatio: '3 / 4',
            borderRadius: 'var(--radius-sm)',
            overflow: 'hidden',
            boxShadow: 'var(--shadow-cover)'
          }
        }, /*#__PURE__*/React.createElement("img", {
          src: ed.cover,
          alt: "",
          style: {
            width: '100%',
            height: '100%',
            objectFit: 'cover'
          }
        })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 'var(--fs-kicker)',
            fontWeight: 700,
            letterSpacing: 'var(--ls-kicker)',
            textTransform: 'uppercase',
            color: 'var(--yellow-400)'
          }
        }, "\xDAltima edici\xF3n \xB7 Edici\xF3n ", String(ed.number).padStart(2, '0')), /*#__PURE__*/React.createElement("h2", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 'var(--fs-h2)',
            margin: '12px 0 14px',
            color: 'var(--paper-1)'
          }
        }, ed.title), /*#__PURE__*/React.createElement("p", {
          style: {
            fontFamily: 'var(--font-body)',
            fontSize: 'var(--fs-lead)',
            fontWeight: 300,
            lineHeight: 1.55,
            color: 'rgba(250,247,242,0.82)',
            maxWidth: '50ch',
            margin: '0 0 24px'
          }
        }, ed.date, " \xB7 Una edici\xF3n completa sobre la fuerza de lo colectivo, lista para leer en nuestro visor tipo flipbook o descargar en PDF."), /*#__PURE__*/React.createElement("div", {
          style: {
            display: 'flex',
            gap: 'var(--space-3)'
          }
        }, /*#__PURE__*/React.createElement(Button, {
          variant: "primary",
          onClick: () => onNavigate('edition')
        }, "Leer la edici\xF3n"), /*#__PURE__*/React.createElement("button", {
          onClick: () => onNavigate('Ediciones'),
          style: {
            border: '1px solid rgba(255,255,255,0.4)',
            background: 'transparent',
            color: 'var(--paper-1)',
            cursor: 'pointer',
            fontFamily: 'var(--font-title)',
            fontSize: 15,
            letterSpacing: 'var(--ls-label)',
            padding: '12px 24px',
            borderRadius: 'var(--radius-md)'
          }
        }, "Ver el archivo hist\xF3rico")))));
      }
      function Mission() {
        return /*#__PURE__*/React.createElement("section", {
          style: {
            maxWidth: 'var(--container-text)',
            margin: 'var(--space-9) auto 0',
            padding: '0 var(--gutter)',
            textAlign: 'center'
          }
        }, /*#__PURE__*/React.createElement("span", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 'var(--fs-kicker)',
            fontWeight: 700,
            letterSpacing: 'var(--ls-kicker)',
            textTransform: 'uppercase',
            color: 'var(--coral-600)'
          }
        }, "Nuestra misi\xF3n"), /*#__PURE__*/React.createElement("p", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 'clamp(1.6rem, 1.1rem + 2vw, 2.6rem)',
            lineHeight: 1.18,
            color: 'var(--ink-900)',
            margin: '16px 0 0',
            textWrap: 'balance'
          }
        }, "Visibilizar a quienes generan un impacto positivo y promover una visi\xF3n constructiva de la realidad, con humanidad, credibilidad y esperanza."));
      }
      function HomeScreen({
        onNavigate
      }) {
        return /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement(HomeHero, {
          onNavigate: onNavigate
        }), /*#__PURE__*/React.createElement(RecentSection, {
          onNavigate: onNavigate
        }), /*#__PURE__*/React.createElement(PeopleSection, {
          onNavigate: onNavigate
        }), /*#__PURE__*/React.createElement(OpinionInitiatives, {
          onNavigate: onNavigate
        }), /*#__PURE__*/React.createElement(LastEdition, {
          onNavigate: onNavigate
        }), /*#__PURE__*/React.createElement(Mission, null));
      }
      Object.assign(window, {
        HomeScreen
      });
    })();
  } catch (e) {
    __ds_ns.__errors.push({
      path: "ui_kits/magazine/HomeScreen.jsx",
      error: String(e && e.message || e)
    });
  }

  // ui_kits/magazine/ListingScreen.jsx
  try {
    (() => {
      // Renacimiento UI kit — Section listing (Artículos / Personas / Iniciativas)
      function ListingScreen({
        section = 'Artículos',
        onNavigate
      }) {
        const {
          FilterTabs,
          ArticleCard,
          Avatar,
          Input
        } = window.RENA;
        const all = window.RENA_DATA.recent.concat([{
          category: 'iniciativas',
          title: 'Bancos de tiempo: una economía hecha de horas',
          standfirst: 'Vecinos que intercambian saberes sin que medie el dinero.',
          author: 'M. Ángel',
          date: '24 may 2026',
          image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=700&q=70&auto=format&fit=crop'
        }, {
          category: 'personas',
          title: 'La bibliotecaria que llega en burro',
          standfirst: 'Libros que cruzan montañas para encontrar a sus lectores.',
          author: 'P. Niño',
          date: '20 may 2026',
          image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=700&q=70&auto=format&fit=crop'
        }, {
          category: 'opinion',
          title: 'El optimismo como método',
          standfirst: 'No es ingenuidad: es una decisión ética sobre cómo mirar el mundo.',
          author: 'Editorial',
          date: '18 may 2026',
          image: false
        }]);
        const [cat, setCat] = React.useState('Todos');
        const [q, setQ] = React.useState('');
        const isPeople = section === 'Personas';
        const people = window.RENA_DATA.people.concat(window.RENA_DATA.people);
        const filtered = all.filter(a => cat === 'Todos' || a.category === cat.toLowerCase());
        return /*#__PURE__*/React.createElement("main", {
          style: {
            maxWidth: 'var(--container)',
            margin: '0 auto',
            padding: 'var(--space-8) var(--gutter) 0'
          }
        }, /*#__PURE__*/React.createElement("header", {
          style: {
            marginBottom: 'var(--space-7)'
          }
        }, /*#__PURE__*/React.createElement("span", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 'var(--fs-kicker)',
            fontWeight: 700,
            letterSpacing: 'var(--ls-kicker)',
            textTransform: 'uppercase',
            color: 'var(--coral-600)'
          }
        }, isPeople ? 'Personas que inspiran' : section), /*#__PURE__*/React.createElement("h1", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 'var(--fs-h1)',
            margin: '12px 0 12px',
            color: 'var(--ink-900)'
          }
        }, isPeople ? 'Rostros del cambio' : section === 'Iniciativas' ? 'Acciones que transforman' : 'Todas las historias'), /*#__PURE__*/React.createElement("p", {
          style: {
            fontFamily: 'var(--font-body)',
            fontSize: 'var(--fs-lead)',
            fontWeight: 300,
            color: 'var(--ink-500)',
            maxWidth: '56ch',
            margin: 0
          }
        }, isPeople ? 'Personas que, con sus actos, generan un impacto positivo en sus comunidades.' : 'Periodismo constructivo sobre quienes construyen una sociedad más esperanzadora.')), !isPeople && /*#__PURE__*/React.createElement("div", {
          style: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: 'var(--space-5)',
            marginBottom: 'var(--space-7)'
          }
        }, /*#__PURE__*/React.createElement(FilterTabs, {
          options: ['Todos', 'Personas', 'Iniciativas', 'Opinion'],
          value: cat,
          onChange: setCat,
          style: {
            flex: 1
          }
        }), /*#__PURE__*/React.createElement("div", {
          style: {
            width: 220,
            marginBottom: 4
          }
        }, /*#__PURE__*/React.createElement(Input, {
          variant: "underline",
          placeholder: "Buscar\u2026",
          value: q,
          onChange: e => setQ(e.target.value),
          icon: /*#__PURE__*/React.createElement("svg", {
            width: "16",
            height: "16",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "var(--ink-400)",
            strokeWidth: "2"
          }, /*#__PURE__*/React.createElement("circle", {
            cx: "11",
            cy: "11",
            r: "7"
          }), /*#__PURE__*/React.createElement("path", {
            d: "m21 21-4.3-4.3"
          }))
        }))), isPeople ? /*#__PURE__*/React.createElement("div", {
          style: {
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 'var(--space-8) var(--grid-gap)'
          }
        }, people.map((p, i) => /*#__PURE__*/React.createElement("a", {
          key: i,
          href: "#",
          onClick: e => {
            e.preventDefault();
            onNavigate('article');
          },
          style: {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: 14,
            textDecoration: 'none'
          }
        }, /*#__PURE__*/React.createElement(Avatar, {
          name: p.name,
          src: p.image,
          size: 132,
          ring: true
        }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 20,
            color: 'var(--ink-900)'
          }
        }, p.name), /*#__PURE__*/React.createElement("div", {
          style: {
            fontFamily: 'var(--font-body)',
            fontSize: 13,
            color: 'var(--ink-500)',
            marginTop: 2
          }
        }, p.role))))) : /*#__PURE__*/React.createElement("div", {
          style: {
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 'var(--space-8) var(--grid-gap)'
          }
        }, filtered.map((a, i) => /*#__PURE__*/React.createElement(ArticleCard, {
          key: i,
          category: a.category,
          title: a.title,
          standfirst: a.standfirst,
          image: a.image,
          author: a.author,
          date: a.date,
          onClick: e => {
            e.preventDefault();
            onNavigate('article');
          }
        }))));
      }
      Object.assign(window, {
        ListingScreen
      });
    })();
  } catch (e) {
    __ds_ns.__errors.push({
      path: "ui_kits/magazine/ListingScreen.jsx",
      error: String(e && e.message || e)
    });
  }

  // ui_kits/magazine/SiteChrome.jsx
  try {
    (() => {
      // Renacimiento UI kit — shared site chrome (header + footer)
      const LOGO = '../../assets/logos/renacimiento-logotipo-transparent.png';
      const ISO = '../../assets/logos/renacimiento-isotipo-transparent.png';
      function SiteHeader({
        active = 'Inicio',
        onNavigate
      }) {
        const nav = window.RENA_DATA.nav;
        const [q, setQ] = React.useState('');
        return /*#__PURE__*/React.createElement("header", {
          style: {
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 100,
            background: 'rgba(250,247,242,0.86)',
            backdropFilter: 'blur(10px)',
            borderBottom: '1px solid var(--color-border)'
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            maxWidth: 'var(--container)',
            margin: '0 auto',
            padding: '0 var(--gutter)',
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-6)',
            height: 156
          }
        }, /*#__PURE__*/React.createElement("a", {
          href: "#",
          onClick: e => {
            e.preventDefault();
            onNavigate && onNavigate('Inicio');
          },
          style: {
            display: 'flex',
            alignItems: 'center',
            flex: '0 0 auto'
          }
        }, /*#__PURE__*/React.createElement("img", {
          src: LOGO,
          alt: "Renacimiento",
          style: {
            height: 100
          }
        })), /*#__PURE__*/React.createElement("nav", {
          style: {
            display: 'flex',
            gap: 'var(--space-5)',
            flex: 1,
            marginLeft: 'var(--space-4)'
          }
        }, nav.map(n => /*#__PURE__*/React.createElement("a", {
          key: n,
          href: "#",
          onClick: e => {
            e.preventDefault();
            onNavigate && onNavigate(n);
          },
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 15,
            letterSpacing: 'var(--ls-label)',
            textTransform: 'uppercase',
            color: n === active ? 'var(--ink-900)' : 'var(--ink-500)',
            paddingBottom: 2,
            borderBottom: n === active ? '2px solid var(--coral-600)' : '2px solid transparent'
          }
        }, n))), /*#__PURE__*/React.createElement("div", {
          style: {
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-3)',
            flex: '0 0 auto'
          }
        }, /*#__PURE__*/React.createElement("span", {
          style: {
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            borderBottom: '1.5px solid var(--color-border-strong)',
            paddingBottom: 4
          }
        }, /*#__PURE__*/React.createElement("svg", {
          width: "16",
          height: "16",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "var(--ink-400)",
          strokeWidth: "2"
        }, /*#__PURE__*/React.createElement("circle", {
          cx: "11",
          cy: "11",
          r: "7"
        }), /*#__PURE__*/React.createElement("path", {
          d: "m21 21-4.3-4.3"
        })), /*#__PURE__*/React.createElement("input", {
          value: q,
          onChange: e => setQ(e.target.value),
          placeholder: "Buscar",
          style: {
            border: 'none',
            outline: 'none',
            background: 'transparent',
            fontFamily: 'var(--font-body)',
            fontSize: 14,
            width: 84,
            color: 'var(--ink-900)'
          }
        })), /*#__PURE__*/React.createElement("button", {
          style: {
            border: 'none',
            cursor: 'pointer',
            background: 'var(--coral-600)',
            color: '#fff',
            fontFamily: 'var(--font-title)',
            fontSize: 13,
            letterSpacing: 'var(--ls-label)',
            padding: '9px 16px',
            borderRadius: 'var(--radius-sm)'
          }
        }, "Suscribirme"))));
      }
      function SiteFooter({
        onNavigate
      }) {
        return /*#__PURE__*/React.createElement("footer", {
          style: {
            background: 'var(--indigo-700)',
            color: 'var(--paper-1)',
            marginTop: 'var(--space-10)'
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            maxWidth: 'var(--container)',
            margin: '0 auto',
            padding: 'var(--space-9) var(--gutter) var(--space-7)'
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            display: 'grid',
            gridTemplateColumns: '1.4fr 1fr 1fr 1.2fr',
            gap: 'var(--space-7)',
            paddingBottom: 'var(--space-7)',
            borderBottom: '1px solid rgba(255,255,255,0.18)'
          }
        }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("img", {
          src: ISO,
          alt: "",
          style: {
            height: 56,
            marginBottom: 'var(--space-4)'
          }
        }), /*#__PURE__*/React.createElement("p", {
          style: {
            fontFamily: 'var(--font-body)',
            fontSize: 15,
            lineHeight: 1.6,
            color: 'rgba(250,247,242,0.8)',
            maxWidth: '34ch',
            margin: 0
          }
        }, "Revista digital dedicada al pensamiento vitalista y a las historias que construyen una sociedad m\xE1s esperanzadora.")), [{
          h: 'Secciones',
          items: ['Artículos', 'Personas', 'Iniciativas', 'Ediciones']
        }, {
          h: 'Revista',
          items: ['Última edición', 'Archivo histórico', 'Nosotros', 'Contacto']
        }].map(col => /*#__PURE__*/React.createElement("div", {
          key: col.h
        }, /*#__PURE__*/React.createElement("h5", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 12,
            letterSpacing: 'var(--ls-kicker)',
            textTransform: 'uppercase',
            color: 'var(--yellow-400)',
            margin: '0 0 16px'
          }
        }, col.h), /*#__PURE__*/React.createElement("ul", {
          style: {
            listStyle: 'none',
            padding: 0,
            margin: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: 10
          }
        }, col.items.map(it => /*#__PURE__*/React.createElement("li", {
          key: it
        }, /*#__PURE__*/React.createElement("a", {
          href: "#",
          onClick: e => {
            e.preventDefault();
            onNavigate && onNavigate(it);
          },
          style: {
            color: 'rgba(250,247,242,0.85)',
            fontFamily: 'var(--font-body)',
            fontSize: 15
          }
        }, it)))))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h5", {
          style: {
            fontFamily: 'var(--font-title)',
            fontSize: 12,
            letterSpacing: 'var(--ls-kicker)',
            textTransform: 'uppercase',
            color: 'var(--yellow-400)',
            margin: '0 0 16px'
          }
        }, "Bolet\xEDn"), /*#__PURE__*/React.createElement("p", {
          style: {
            fontFamily: 'var(--font-body)',
            fontSize: 14,
            color: 'rgba(250,247,242,0.8)',
            margin: '0 0 14px',
            lineHeight: 1.5
          }
        }, "Recibe cada edici\xF3n en tu correo. Sin ruido, solo lo que inspira."), /*#__PURE__*/React.createElement(window.RENA.NewsletterField, {
          tone: "inverse",
          buttonLabel: "Recibir"
        }))), /*#__PURE__*/React.createElement("div", {
          style: {
            paddingTop: 'var(--space-5)',
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: 'var(--font-body)',
            fontSize: 13,
            color: 'rgba(250,247,242,0.6)'
          }
        }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 Renacimiento \xB7 Expresi\xF3n del pensamiento vitalista"), /*#__PURE__*/React.createElement("span", null, "Bogot\xE1 \xB7 Colombia"))));
      }
      Object.assign(window, {
        SiteHeader,
        SiteFooter
      });
    })();
  } catch (e) {
    __ds_ns.__errors.push({
      path: "ui_kits/magazine/SiteChrome.jsx",
      error: String(e && e.message || e)
    });
  }

  // ui_kits/magazine/data.js
  try {
    (() => {
      // Shared sample content for the Renacimiento UI kit (fake editorial data).
      window.RENA_DATA = {
        nav: ['Inicio', 'Artículos', 'Personas', 'Iniciativas', 'Ediciones', 'Nosotros', 'Contacto'],
        featured: {
          category: 'iniciativas',
          kicker: 'Iniciativas',
          title: 'Sembrar futuro: la cooperativa que devolvió la vida a un páramo',
          standfirst: 'Veinte familias convirtieron un terreno olvidado en un laboratorio de esperanza colectiva. Esta es la historia de cómo lo lograron.',
          author: 'Carolina Rojas',
          date: '6 de junio, 2026',
          read: '8 min',
          image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1400&q=75&auto=format&fit=crop'
        },
        recent: [{
          category: 'personas',
          title: 'La maestra que reinventó su escuela rural',
          standfirst: 'Un aula olvidada, vuelta laboratorio de esperanza para todo un pueblo.',
          author: 'Laura Mejía',
          date: '4 jun 2026',
          image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=700&q=70&auto=format&fit=crop'
        }, {
          category: 'iniciativas',
          title: 'Una red de huertas urbanas que alimenta barrios enteros',
          standfirst: 'Del balcón a la mesa: agricultura comunitaria en la ciudad.',
          author: 'Andrés Patiño',
          date: '2 jun 2026',
          image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=700&q=70&auto=format&fit=crop'
        }, {
          category: 'opinion',
          title: 'Renacer no es empezar de cero',
          standfirst: 'Una reflexión sobre el pensamiento vitalista y la construcción colectiva.',
          author: 'Editorial',
          date: '1 jun 2026',
          image: false
        }, {
          category: 'personas',
          title: 'El médico que lleva consultas a pie por la montaña',
          standfirst: 'Doce horas de camino para que nadie quede sin atención.',
          author: 'Sofía Bernal',
          date: '28 may 2026',
          image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=700&q=70&auto=format&fit=crop'
        }],
        people: [{
          name: 'María Restrepo',
          role: 'Educadora · Boyacá',
          image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=70&auto=format&fit=crop'
        }, {
          name: 'Joaquín Vélez',
          role: 'Agricultor regenerativo',
          image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=70&auto=format&fit=crop'
        }, {
          name: 'Diana Salcedo',
          role: 'Médica rural',
          image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=70&auto=format&fit=crop'
        }, {
          name: 'Esteban Cardona',
          role: 'Líder comunitario',
          image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=70&auto=format&fit=crop'
        }],
        editions: [{
          number: 4,
          title: 'La fuerza de lo colectivo',
          date: 'Junio 2026',
          cover: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600&q=75&auto=format&fit=crop'
        }, {
          number: 3,
          title: 'Manos que reconstruyen',
          date: 'Mayo 2026',
          cover: 'https://images.unsplash.com/photo-1473773508845-188df298d2d1?w=600&q=75&auto=format&fit=crop'
        }, {
          number: 2,
          title: 'Raíces y futuro',
          date: 'Abril 2026',
          cover: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=600&q=75&auto=format&fit=crop'
        }, {
          number: 1,
          title: 'Renacer',
          date: 'Marzo 2026',
          cover: 'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=600&q=75&auto=format&fit=crop'
        }]
      };
    })();
  } catch (e) {
    __ds_ns.__errors.push({
      path: "ui_kits/magazine/data.js",
      error: String(e && e.message || e)
    });
  }
  __ds_ns.Avatar = __ds_scope.Avatar;
  __ds_ns.Badge = __ds_scope.Badge;
  __ds_ns.Button = __ds_scope.Button;
  __ds_ns.Kicker = __ds_scope.Kicker;
  __ds_ns.Tag = __ds_scope.Tag;
  __ds_ns.ArticleCard = __ds_scope.ArticleCard;
  __ds_ns.EditionCover = __ds_scope.EditionCover;
  __ds_ns.FilterTabs = __ds_scope.FilterTabs;
  __ds_ns.PullQuote = __ds_scope.PullQuote;
  __ds_ns.Input = __ds_scope.Input;
  __ds_ns.NewsletterField = __ds_scope.NewsletterField;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "assets/ds-bundle.js", error: String((e && e.message) || e) }); }

// components/core/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Renacimiento — Avatar
 * Round portrait for people (Personas). Falls back to initials on warm paper.
 */
function Avatar({
  src = null,
  name = '',
  size = 48,
  ring = false,
  // coral ring for featured people
  style = {},
  ...rest
}) {
  const initials = name.split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      width: size,
      height: size,
      borderRadius: '50%',
      overflow: 'hidden',
      flex: '0 0 auto',
      background: 'var(--indigo-100)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: ring ? '0 0 0 2px var(--paper-1), 0 0 0 4px var(--coral-600)' : 'none',
      ...style
    }
  }, rest), src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: name,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }) : /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-title)',
      fontWeight: 700,
      color: 'var(--indigo-700)',
      fontSize: size * 0.38,
      letterSpacing: '0.02em'
    }
  }, initials));
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Renacimiento — Badge
 * Compact marker. `edition` renders the magazine's "EDICIÓN 01" number badge;
 * `tone` variants for small status/metadata pills.
 */
function Badge({
  children,
  edition = null,
  // when set, renders "EDICIÓN {n}" style
  tone = 'ink',
  // 'ink' | 'coral' | 'indigo' | 'yellow'
  style = {},
  ...rest
}) {
  if (edition != null) {
    return /*#__PURE__*/React.createElement("span", _extends({
      style: {
        display: 'inline-flex',
        alignItems: 'baseline',
        gap: '6px',
        fontFamily: 'var(--font-display)',
        fontWeight: 700,
        color: 'var(--ink-900)',
        ...style
      }
    }, rest), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: '11px',
        letterSpacing: 'var(--ls-kicker)',
        fontFamily: 'var(--font-title)',
        color: 'var(--coral-600)'
      }
    }, "EDICI\xD3N"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: '20px',
        lineHeight: 1
      }
    }, String(edition).padStart(2, '0')));
  }
  const tones = {
    ink: {
      bg: 'var(--ink-900)',
      fg: 'var(--paper-1)'
    },
    coral: {
      bg: 'var(--coral-100)',
      fg: 'var(--coral-700)'
    },
    indigo: {
      bg: 'var(--indigo-100)',
      fg: 'var(--indigo-700)'
    },
    yellow: {
      bg: 'var(--yellow-100)',
      fg: 'var(--orange-600)'
    }
  };
  const t = tones[tone] || tones.ink;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      padding: '3px 9px',
      borderRadius: 'var(--radius-sm)',
      fontFamily: 'var(--font-title)',
      fontSize: '11px',
      fontWeight: 700,
      letterSpacing: 'var(--ls-label)',
      textTransform: 'uppercase',
      background: t.bg,
      color: t.fg,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Renacimiento — Button
 * Editorial, square-ish, no lift on hover (darkens to the -700 step).
 */
function Button({
  children,
  variant = 'primary',
  // 'primary' | 'secondary' | 'ghost' | 'link'
  size = 'md',
  // 'sm' | 'md' | 'lg'
  icon = null,
  // optional leading node (e.g. <img> lucide)
  iconRight = null,
  disabled = false,
  href = null,
  type = 'button',
  onClick,
  style = {},
  ...rest
}) {
  const sizes = {
    sm: {
      fontSize: '13px',
      padding: '8px 16px',
      gap: '6px'
    },
    md: {
      fontSize: '15px',
      padding: '12px 24px',
      gap: '8px'
    },
    lg: {
      fontSize: '17px',
      padding: '15px 32px',
      gap: '10px'
    }
  };
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'var(--font-title)',
    letterSpacing: 'var(--ls-label)',
    lineHeight: 1,
    border: '1px solid transparent',
    borderRadius: 'var(--radius-md)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    textDecoration: 'none',
    transition: 'background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out)',
    whiteSpace: 'nowrap',
    opacity: disabled ? 0.5 : 1,
    ...sizes[size]
  };
  const variants = {
    primary: {
      background: 'var(--color-primary)',
      color: 'var(--color-primary-ink)'
    },
    secondary: {
      background: 'transparent',
      color: 'var(--ink-900)',
      borderColor: 'var(--ink-900)'
    },
    ghost: {
      background: 'transparent',
      color: 'var(--ink-700)'
    },
    link: {
      background: 'transparent',
      color: 'var(--link)',
      padding: 0,
      borderRadius: 0,
      textTransform: 'none'
    }
  };
  const hoverEnter = e => {
    if (disabled) return;
    if (variant === 'primary') e.currentTarget.style.background = 'var(--color-primary-hover)';
    if (variant === 'secondary') {
      e.currentTarget.style.background = 'var(--ink-900)';
      e.currentTarget.style.color = 'var(--paper-1)';
    }
    if (variant === 'ghost') e.currentTarget.style.background = 'var(--paper-3)';
    if (variant === 'link') e.currentTarget.style.color = 'var(--link-hover)';
  };
  const hoverLeave = e => {
    if (disabled) return;
    const v = variants[variant];
    e.currentTarget.style.background = v.background;
    e.currentTarget.style.color = v.color;
  };
  const Tag = href ? 'a' : 'button';
  const tagProps = href ? {
    href
  } : {
    type,
    disabled
  };
  return /*#__PURE__*/React.createElement(Tag, _extends({}, tagProps, {
    onClick: onClick,
    onMouseEnter: hoverEnter,
    onMouseLeave: hoverLeave,
    style: {
      ...base,
      ...variants[variant],
      ...style
    }
  }, rest), icon, children, iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Kicker.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Renacimiento — Kicker
 * The editorial eyebrow above a headline: optional ink top-rule + uppercase
 * wide-spaced label in the accent color.
 */
function Kicker({
  children,
  color = 'var(--color-primary)',
  rule = false,
  // show the 1.5px ink top-rule
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      borderTop: rule ? '1.5px solid var(--ink-900)' : 'none',
      paddingTop: rule ? '10px' : 0,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 'var(--fs-kicker)',
      fontWeight: 700,
      letterSpacing: 'var(--ls-kicker)',
      textTransform: 'uppercase',
      color
    }
  }, children));
}
Object.assign(__ds_scope, { Kicker });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Kicker.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CAT = {
  personas: 'var(--cat-personas)',
  iniciativas: 'var(--cat-iniciativas)',
  opinion: 'var(--cat-opinion)',
  ediciones: 'var(--cat-ediciones)',
  neutral: 'var(--ink-700)'
};

/**
 * Renacimiento — Tag
 * Category label / filter chip. `pill` for filters, default for inline labels.
 */
function Tag({
  children,
  category = 'neutral',
  // personas | iniciativas | opinion | ediciones | neutral
  pill = false,
  active = false,
  onClick,
  style = {},
  ...rest
}) {
  const color = CAT[category] || CAT.neutral;
  const interactive = !!onClick;
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    fontFamily: 'var(--font-title)',
    fontSize: '12px',
    fontWeight: 700,
    letterSpacing: 'var(--ls-kicker)',
    textTransform: 'uppercase',
    lineHeight: 1,
    cursor: interactive ? 'pointer' : 'default',
    transition: 'all var(--dur-fast) var(--ease-out)',
    ...style
  };
  if (pill) {
    return /*#__PURE__*/React.createElement("span", _extends({
      onClick: onClick,
      style: {
        ...base,
        padding: '7px 14px',
        borderRadius: 'var(--radius-pill)',
        color: active ? '#fff' : color,
        background: active ? color : 'transparent',
        border: `1px solid ${active ? color : 'var(--color-border-strong)'}`
      }
    }, rest), children);
  }

  // inline label with a leading dot
  return /*#__PURE__*/React.createElement("span", _extends({
    onClick: onClick,
    style: {
      ...base,
      color
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: '50%',
      background: color,
      display: 'inline-block'
    }
  }), children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/editorial/ArticleCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Renacimiento — ArticleCard
 * The core editorial unit: image, category kicker, headline, standfirst, byline.
 * `layout="horizontal"` puts the image beside the text (feature rows).
 */
const CAT = {
  personas: {
    c: 'var(--cat-personas)',
    label: 'Personas'
  },
  iniciativas: {
    c: 'var(--cat-iniciativas)',
    label: 'Iniciativas'
  },
  opinion: {
    c: 'var(--cat-opinion)',
    label: 'Opinión'
  },
  ediciones: {
    c: 'var(--cat-ediciones)',
    label: 'Ediciones'
  },
  neutral: {
    c: 'var(--ink-700)',
    label: ''
  }
};
function Img({
  src,
  ratio = '4 / 3'
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: ratio,
      overflow: 'hidden',
      background: 'var(--paper-2)',
      borderRadius: 'var(--radius-md)',
      position: 'relative'
    }
  }, src ? /*#__PURE__*/React.createElement("img", {
    className: "ac-img",
    src: src,
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block',
      transition: 'transform var(--dur-slow) var(--ease-out)'
    }
  }) : /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--ink-300)',
      fontFamily: 'var(--font-title)',
      fontSize: 13,
      letterSpacing: 'var(--ls-kicker)',
      textTransform: 'uppercase'
    }
  }, "Imagen"));
}
function ArticleCard({
  title,
  standfirst = '',
  category = 'neutral',
  categoryLabel = null,
  image = null,
  author = '',
  date = '',
  href = '#',
  layout = 'vertical',
  // 'vertical' | 'horizontal'
  size = 'md',
  // 'sm' | 'md' | 'lg'
  style = {},
  ...rest
}) {
  const cat = CAT[category] || CAT.neutral;
  const label = categoryLabel || cat.label;
  const horizontal = layout === 'horizontal';
  const titleSize = size === 'lg' ? '30px' : size === 'sm' ? '19px' : '23px';
  const onEnter = e => {
    const img = e.currentTarget.querySelector('.ac-img');
    if (img) img.style.transform = 'scale(1.04)';
    const h = e.currentTarget.querySelector('.ac-title');
    if (h) h.style.color = 'var(--coral-700)';
  };
  const onLeave = e => {
    const img = e.currentTarget.querySelector('.ac-img');
    if (img) img.style.transform = 'scale(1)';
    const h = e.currentTarget.querySelector('.ac-title');
    if (h) h.style.color = 'var(--ink-900)';
  };
  return /*#__PURE__*/React.createElement("a", _extends({
    href: href,
    onMouseEnter: onEnter,
    onMouseLeave: onLeave,
    style: {
      display: horizontal ? 'grid' : 'flex',
      gridTemplateColumns: horizontal ? '1.1fr 1fr' : undefined,
      flexDirection: horizontal ? undefined : 'column',
      gap: horizontal ? 'var(--space-5)' : 'var(--space-4)',
      textDecoration: 'none',
      color: 'inherit',
      ...style
    }
  }, rest), image !== false && /*#__PURE__*/React.createElement(Img, {
    src: image,
    ratio: horizontal ? '4 / 3' : size === 'lg' ? '16 / 10' : '4 / 3'
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      justifyContent: horizontal ? 'center' : 'flex-start'
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 'var(--fs-kicker)',
      fontWeight: 700,
      letterSpacing: 'var(--ls-kicker)',
      textTransform: 'uppercase',
      color: cat.c
    }
  }, label), /*#__PURE__*/React.createElement("h3", {
    className: "ac-title",
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: titleSize,
      lineHeight: 1.1,
      margin: 0,
      color: 'var(--ink-900)',
      transition: 'color var(--dur-fast) var(--ease-out)',
      textWrap: 'balance'
    }
  }, title), standfirst && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-body)',
      fontSize: '15px',
      lineHeight: 1.5,
      color: 'var(--ink-500)',
      maxWidth: '46ch'
    }
  }, standfirst), (author || date) && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '4px 0 0',
      fontFamily: 'var(--font-body)',
      fontSize: '13px',
      color: 'var(--ink-400)',
      letterSpacing: 'var(--ls-label)'
    }
  }, author, author && date ? '  ·  ' : '', date)));
}
Object.assign(__ds_scope, { ArticleCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editorial/ArticleCard.jsx", error: String((e && e.message) || e) }); }

// components/editorial/EditionCover.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Renacimiento — EditionCover
 * The magazine-cover card for the Ediciones grid / archive. A lifted portrait
 * cover, then edition number, title and date below.
 */
function EditionCover({
  number,
  title,
  date = '',
  cover = null,
  // cover image URL
  href = '#',
  width = 'auto',
  style = {},
  ...rest
}) {
  const onEnter = e => {
    const c = e.currentTarget.querySelector('.ec-cover');
    if (c) c.style.transform = 'translateY(-4px)';
  };
  const onLeave = e => {
    const c = e.currentTarget.querySelector('.ec-cover');
    if (c) c.style.transform = 'translateY(0)';
  };
  return /*#__PURE__*/React.createElement("a", _extends({
    href: href,
    onMouseEnter: onEnter,
    onMouseLeave: onLeave,
    style: {
      display: 'block',
      textDecoration: 'none',
      color: 'inherit',
      width,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "ec-cover",
    style: {
      aspectRatio: '3 / 4',
      background: cover ? 'var(--ink-900)' : 'var(--indigo-700)',
      borderRadius: 'var(--radius-sm)',
      overflow: 'hidden',
      boxShadow: 'var(--shadow-cover)',
      transition: 'transform var(--dur-base) var(--ease-out)',
      position: 'relative'
    }
  }, cover ? /*#__PURE__*/React.createElement("img", {
    src: cover,
    alt: `Portada — ${title}`,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    }
  }) : /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      padding: 'var(--space-5)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      color: 'var(--paper-1)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: '22px',
      letterSpacing: '-0.01em'
    }
  }, "RENACIMIENTO"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: '13px',
      letterSpacing: 'var(--ls-kicker)',
      textTransform: 'uppercase',
      color: 'var(--yellow-400)'
    }
  }, "Edici\xF3n ", String(number).padStart(2, '0')))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--space-3)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'baseline',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: '11px',
      letterSpacing: 'var(--ls-kicker)',
      textTransform: 'uppercase',
      color: 'var(--coral-600)',
      fontWeight: 700
    }
  }, "Edici\xF3n ", String(number).padStart(2, '0')), date && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '12px',
      color: 'var(--ink-400)'
    }
  }, "\xB7 ", date)), /*#__PURE__*/React.createElement("h4", {
    style: {
      margin: '4px 0 0',
      fontFamily: 'var(--font-title)',
      fontSize: '19px',
      lineHeight: 1.1,
      color: 'var(--ink-900)'
    }
  }, title)));
}
Object.assign(__ds_scope, { EditionCover });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editorial/EditionCover.jsx", error: String((e && e.message) || e) }); }

// components/editorial/FilterTabs.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Renacimiento — FilterTabs
 * Horizontal category filter for the Artículos listing. Underline-style tabs;
 * the active tab gets a coral underline + ink label.
 */
function FilterTabs({
  options = [],
  // [{ value, label }] or ['Todos', ...]
  value,
  onChange,
  style = {},
  ...rest
}) {
  const items = options.map(o => typeof o === 'string' ? {
    value: o,
    label: o
  } : o);
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "tablist",
    style: {
      display: 'flex',
      gap: 'var(--space-6)',
      borderBottom: '1px solid var(--color-border)',
      ...style
    }
  }, rest), items.map(it => {
    const active = it.value === value;
    return /*#__PURE__*/React.createElement("button", {
      key: it.value,
      role: "tab",
      "aria-selected": active,
      onClick: () => onChange && onChange(it.value),
      style: {
        appearance: 'none',
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        padding: '0 0 14px',
        marginBottom: '-1px',
        fontFamily: 'var(--font-title)',
        fontSize: '15px',
        letterSpacing: 'var(--ls-label)',
        textTransform: 'uppercase',
        color: active ? 'var(--ink-900)' : 'var(--ink-400)',
        borderBottom: `2px solid ${active ? 'var(--coral-600)' : 'transparent'}`,
        transition: 'color var(--dur-fast) var(--ease-out)'
      },
      onMouseEnter: e => {
        if (!active) e.currentTarget.style.color = 'var(--ink-700)';
      },
      onMouseLeave: e => {
        if (!active) e.currentTarget.style.color = 'var(--ink-400)';
      }
    }, it.label);
  }));
}
Object.assign(__ds_scope, { FilterTabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editorial/FilterTabs.jsx", error: String((e && e.message) || e) }); }

// components/editorial/PullQuote.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Renacimiento — PullQuote
 * Large editorial quote in Franklin Gothic Condensed, with a coral lead rule.
 */
function PullQuote({
  children,
  cite = null,
  align = 'left',
  // 'left' | 'center'
  style = {},
  ...rest
}) {
  const centered = align === 'center';
  return /*#__PURE__*/React.createElement("figure", _extends({
    style: {
      margin: 0,
      maxWidth: '24ch',
      ...(centered ? {
        textAlign: 'center',
        maxWidth: '20ch',
        marginInline: 'auto'
      } : {}),
      ...style
    }
  }, rest), !centered && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      width: 48,
      height: 3,
      background: 'var(--coral-600)',
      marginBottom: 'var(--space-4)'
    }
  }), /*#__PURE__*/React.createElement("blockquote", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-title)',
      fontSize: 'clamp(1.6rem, 1.2rem + 1.8vw, 2.4rem)',
      lineHeight: 1.12,
      color: 'var(--ink-900)',
      textWrap: 'balance'
    }
  }, children), cite && /*#__PURE__*/React.createElement("figcaption", {
    style: {
      marginTop: 'var(--space-4)',
      fontFamily: 'var(--font-title)',
      fontSize: 'var(--fs-kicker)',
      letterSpacing: 'var(--ls-kicker)',
      textTransform: 'uppercase',
      color: 'var(--coral-700)',
      fontWeight: 700
    }
  }, cite));
}
Object.assign(__ds_scope, { PullQuote });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editorial/PullQuote.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Renacimiento — Input
 * Quiet editorial text field. Underline style by default; `box` for a bordered
 * field. Indigo focus.
 */
function Input({
  value,
  onChange,
  placeholder = '',
  type = 'text',
  variant = 'box',
  // 'box' | 'underline'
  label = null,
  icon = null,
  // leading node
  size = 'md',
  // 'sm' | 'md' | 'lg'
  style = {},
  inputStyle = {},
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const pads = {
    sm: '8px 12px',
    md: '12px 14px',
    lg: '15px 16px'
  };
  const fonts = {
    sm: '14px',
    md: '16px',
    lg: '17px'
  };
  const fieldBase = {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    background: variant === 'box' ? 'var(--paper-0)' : 'transparent',
    border: variant === 'box' ? `1px solid ${focus ? 'var(--indigo-500)' : 'var(--color-border-strong)'}` : 'none',
    borderBottom: variant === 'underline' ? `1.5px solid ${focus ? 'var(--indigo-700)' : 'var(--color-border-strong)'}` : undefined,
    borderRadius: variant === 'box' ? 'var(--radius-md)' : 0,
    padding: variant === 'box' ? pads[size] : '10px 0',
    boxShadow: focus && variant === 'box' ? '0 0 0 3px rgba(56,56,128,0.12)' : 'none',
    transition: 'border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)'
  };
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'block',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontFamily: 'var(--font-title)',
      fontSize: '12px',
      letterSpacing: 'var(--ls-kicker)',
      textTransform: 'uppercase',
      color: 'var(--ink-500)',
      marginBottom: '8px'
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: fieldBase
  }, icon, /*#__PURE__*/React.createElement("input", _extends({
    type: type,
    value: value,
    onChange: onChange,
    placeholder: placeholder,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      flex: 1,
      border: 'none',
      outline: 'none',
      background: 'transparent',
      fontFamily: 'var(--font-body)',
      fontSize: fonts[size],
      color: 'var(--ink-900)',
      minWidth: 0,
      ...inputStyle
    }
  }, rest))));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/NewsletterField.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Renacimiento — NewsletterField
 * Inline email + submit for the boletín. `tone="inverse"` for use on the indigo
 * newsletter panel; default for paper.
 */
function NewsletterField({
  placeholder = 'tu@correo.com',
  buttonLabel = 'Suscribirme',
  tone = 'default',
  // 'default' | 'inverse'
  onSubmit,
  style = {},
  ...rest
}) {
  const [email, setEmail] = React.useState('');
  const inverse = tone === 'inverse';
  const submit = e => {
    e.preventDefault();
    onSubmit && onSubmit(email);
  };
  return /*#__PURE__*/React.createElement("form", _extends({
    onSubmit: submit,
    style: {
      display: 'flex',
      gap: '8px',
      background: inverse ? 'rgba(255,255,255,0.08)' : 'var(--paper-0)',
      border: `1px solid ${inverse ? 'rgba(255,255,255,0.25)' : 'var(--color-border-strong)'}`,
      borderRadius: 'var(--radius-md)',
      padding: '6px 6px 6px 16px',
      maxWidth: 420,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("input", {
    type: "email",
    required: true,
    value: email,
    onChange: e => setEmail(e.target.value),
    placeholder: placeholder,
    style: {
      flex: 1,
      border: 'none',
      outline: 'none',
      background: 'transparent',
      fontFamily: 'var(--font-body)',
      fontSize: '15px',
      color: inverse ? 'var(--paper-1)' : 'var(--ink-900)',
      minWidth: 0
    }
  }), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    style: {
      flex: '0 0 auto',
      border: 'none',
      cursor: 'pointer',
      background: 'var(--coral-600)',
      color: '#fff',
      fontFamily: 'var(--font-title)',
      fontSize: '14px',
      letterSpacing: 'var(--ls-label)',
      padding: '10px 18px',
      borderRadius: 'var(--radius-sm)',
      transition: 'background var(--dur-fast) var(--ease-out)'
    },
    onMouseEnter: e => e.currentTarget.style.background = 'var(--coral-700)',
    onMouseLeave: e => e.currentTarget.style.background = 'var(--coral-600)'
  }, buttonLabel));
}
Object.assign(__ds_scope, { NewsletterField });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/NewsletterField.jsx", error: String((e && e.message) || e) }); }

// ui_kits/magazine/AboutScreen.jsx
try { (() => {
// Renacimiento UI kit — Nosotros + Contacto
function AboutScreen({
  onNavigate
}) {
  const {
    PullQuote,
    Button,
    Input,
    NewsletterField
  } = window.RENA;
  const principles = [['Humanidad', 'Las personas en el centro de cada historia.'], ['Esperanza', 'Una mirada constructiva, nunca ingenua, de la realidad.'], ['Credibilidad', 'Rigor editorial y respeto por quienes protagonizan los hechos.'], ['Construcción colectiva', 'Creemos en lo que se hace en comunidad.']];
  return /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: 'var(--container-text)',
      margin: '0 auto',
      padding: 'var(--space-9) var(--gutter) var(--space-7)',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 'var(--fs-kicker)',
      fontWeight: 700,
      letterSpacing: 'var(--ls-kicker)',
      textTransform: 'uppercase',
      color: 'var(--coral-600)'
    }
  }, "Nosotros"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 'var(--fs-h1)',
      margin: '14px 0 18px',
      color: 'var(--ink-900)',
      textWrap: 'balance'
    }
  }, "Una revista para volver a creer"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-lead)',
      fontWeight: 300,
      lineHeight: 1.55,
      color: 'var(--ink-700)'
    }
  }, "Renacimiento difunde el pensamiento vitalista y visibiliza a las personas, organizaciones e iniciativas que generan un impacto positivo en la sociedad. Creemos en el periodismo como un acto de esperanza.")), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--paper-2)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: 'var(--space-8) var(--gutter)'
    }
  }, /*#__PURE__*/React.createElement(PullQuote, {
    align: "center",
    cite: "Manifiesto Renacimiento"
  }, "Renacer no es empezar de cero; es volver a creer en lo que podemos construir juntos."))), /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: 'var(--container)',
      margin: 'var(--space-9) auto 0',
      padding: '0 var(--gutter)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1.5px solid var(--ink-900)',
      paddingTop: 'var(--space-4)',
      marginBottom: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 'var(--fs-kicker)',
      fontWeight: 700,
      letterSpacing: 'var(--ls-kicker)',
      textTransform: 'uppercase',
      color: 'var(--coral-600)'
    }
  }, "Principios editoriales")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 'var(--grid-gap)'
    }
  }, principles.map(([h, b], i) => /*#__PURE__*/React.createElement("div", {
    key: i
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: 18,
      color: 'var(--coral-600)',
      marginBottom: 8
    }
  }, String(i + 1).padStart(2, '0')), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 22,
      margin: '0 0 8px',
      color: 'var(--ink-900)'
    }
  }, h), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 15,
      lineHeight: 1.55,
      color: 'var(--ink-500)',
      margin: 0
    }
  }, b))))), /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: 'var(--container)',
      margin: 'var(--space-9) auto 0',
      padding: '0 var(--gutter)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 'var(--space-8)',
      alignItems: 'start',
      background: 'var(--indigo-700)',
      borderRadius: 'var(--radius-lg)',
      padding: 'var(--space-8)'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 'var(--fs-kicker)',
      fontWeight: 700,
      letterSpacing: 'var(--ls-kicker)',
      textTransform: 'uppercase',
      color: 'var(--yellow-400)'
    }
  }, "Contacto"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 'var(--fs-h3)',
      margin: '12px 0 14px',
      color: 'var(--paper-1)'
    }
  }, "Escr\xEDbenos"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 15,
      lineHeight: 1.6,
      color: 'rgba(250,247,242,0.82)',
      margin: '0 0 24px'
    }
  }, "\xBFConoces una historia que merezca ser contada? \xBFUna persona o iniciativa que inspira? Cu\xE9ntanos."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      fontFamily: 'var(--font-body)',
      fontSize: 15,
      color: 'var(--paper-1)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "hola@renacimiento.co"), /*#__PURE__*/React.createElement("span", null, "Bogot\xE1 \xB7 Colombia"))), /*#__PURE__*/React.createElement("form", {
    onSubmit: e => e.preventDefault(),
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Nombre",
    placeholder: "Tu nombre"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Correo",
    placeholder: "tu@correo.com",
    type: "email"
  })), /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'block'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontFamily: 'var(--font-title)',
      fontSize: 12,
      letterSpacing: 'var(--ls-kicker)',
      textTransform: 'uppercase',
      color: 'var(--indigo-300)',
      marginBottom: 8
    }
  }, "Mensaje"), /*#__PURE__*/React.createElement("textarea", {
    rows: 4,
    placeholder: "Cu\xE9ntanos la historia\u2026",
    style: {
      width: '100%',
      resize: 'vertical',
      border: '1px solid var(--color-border-strong)',
      borderRadius: 'var(--radius-md)',
      padding: '12px 14px',
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      color: 'var(--ink-900)',
      background: 'var(--paper-0)',
      outline: 'none'
    }
  })), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    type: "submit",
    style: {
      alignSelf: 'flex-start'
    }
  }, "Enviar mensaje")))));
}
Object.assign(window, {
  AboutScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/magazine/AboutScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/magazine/ArchivoScreen.jsx
try { (() => {
// Renacimiento UI kit — Archivo histórico / Ediciones (hemeroteca)
function ArchivoScreen({
  onNavigate
}) {
  const {
    EditionCover,
    Input
  } = window.RENA;
  const base = window.RENA_DATA.editions;
  // build a richer archive grouped by year
  const archive = {
    2026: base,
    2025: [{
      number: 12,
      title: 'Manos que reconstruyen',
      date: 'Dic 2025',
      cover: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&q=70&auto=format&fit=crop'
    }, {
      number: 11,
      title: 'El valor de lo simple',
      date: 'Nov 2025',
      cover: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=70&auto=format&fit=crop'
    }, {
      number: 10,
      title: 'Comunidad',
      date: 'Oct 2025',
      cover: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&q=70&auto=format&fit=crop'
    }, {
      number: 9,
      title: 'Semillas',
      date: 'Sep 2025',
      cover: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600&q=70&auto=format&fit=crop'
    }]
  };
  const years = Object.keys(archive).map(Number).sort((a, b) => b - a);
  const [year, setYear] = React.useState('Todos');
  const [q, setQ] = React.useState('');
  const shown = years.filter(y => year === 'Todos' || y === year);
  return /*#__PURE__*/React.createElement("main", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: 'var(--space-8) var(--gutter) 0'
    }
  }, /*#__PURE__*/React.createElement("header", {
    style: {
      textAlign: 'center',
      marginBottom: 'var(--space-7)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 'var(--fs-kicker)',
      fontWeight: 700,
      letterSpacing: 'var(--ls-kicker)',
      textTransform: 'uppercase',
      color: 'var(--coral-600)'
    }
  }, "Hemeroteca digital"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 'var(--fs-h1)',
      margin: '12px 0 14px',
      color: 'var(--ink-900)'
    }
  }, "Archivo hist\xF3rico"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-lead)',
      fontWeight: 300,
      color: 'var(--ink-500)',
      maxWidth: '50ch',
      margin: '0 auto'
    }
  }, "Cada edici\xF3n de Renacimiento, conservada para siempre. L\xE9elas en el visor o desc\xE1rgalas en PDF.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 'var(--space-5)',
      borderBottom: '1px solid var(--color-border)',
      paddingBottom: 'var(--space-4)',
      marginBottom: 'var(--space-7)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-5)'
    }
  }, ['Todos', ...years].map(y => /*#__PURE__*/React.createElement("button", {
    key: y,
    onClick: () => setYear(y),
    style: {
      appearance: 'none',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: '0 0 14px',
      marginBottom: -17,
      fontFamily: 'var(--font-title)',
      fontSize: 16,
      letterSpacing: 'var(--ls-label)',
      color: y === year ? 'var(--ink-900)' : 'var(--ink-400)',
      borderBottom: `2px solid ${y === year ? 'var(--coral-600)' : 'transparent'}`
    }
  }, y))), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 240
    }
  }, /*#__PURE__*/React.createElement(Input, {
    variant: "underline",
    placeholder: "Buscar por t\xEDtulo o n\xFAmero\u2026",
    value: q,
    onChange: e => setQ(e.target.value),
    icon: /*#__PURE__*/React.createElement("svg", {
      width: "16",
      height: "16",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "var(--ink-400)",
      strokeWidth: "2"
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "11",
      cy: "11",
      r: "7"
    }), /*#__PURE__*/React.createElement("path", {
      d: "m21 21-4.3-4.3"
    }))
  }))), shown.map(y => {
    const eds = archive[y].filter(e => !q || (e.title + ' ' + e.number).toLowerCase().includes(q.toLowerCase()));
    if (!eds.length) return null;
    return /*#__PURE__*/React.createElement("section", {
      key: y,
      style: {
        marginBottom: 'var(--space-8)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'baseline',
        gap: 'var(--space-4)',
        marginBottom: 'var(--space-5)'
      }
    }, /*#__PURE__*/React.createElement("h2", {
      style: {
        fontFamily: 'var(--font-display)',
        fontWeight: 700,
        fontSize: 28,
        color: 'var(--ink-900)',
        margin: 0
      }
    }, y), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1,
        height: 1,
        background: 'var(--color-border)'
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 13,
        color: 'var(--ink-400)'
      }
    }, eds.length, " ediciones")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 'var(--grid-gap)'
      }
    }, eds.map(e => /*#__PURE__*/React.createElement(EditionCover, {
      key: e.number,
      number: e.number,
      title: e.title,
      date: e.date,
      cover: e.cover,
      onClick: ev => {
        ev.preventDefault();
        onNavigate('edition');
      }
    }))));
  }));
}
Object.assign(window, {
  ArchivoScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/magazine/ArchivoScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/magazine/ArticleScreen.jsx
try { (() => {
// Renacimiento UI kit — Article (individual)
function ArticleScreen({
  onNavigate
}) {
  const {
    Kicker,
    PullQuote,
    Avatar,
    ArticleCard
  } = window.RENA;
  const f = window.RENA_DATA.featured;
  const related = window.RENA_DATA.recent.slice(0, 3);
  return /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("article", null, /*#__PURE__*/React.createElement("header", {
    style: {
      maxWidth: 'var(--container-text)',
      margin: '0 auto',
      padding: 'var(--space-8) var(--gutter) var(--space-6)',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement(Kicker, {
    color: "var(--cat-iniciativas)",
    style: {
      display: 'inline-block'
    }
  }, "Iniciativas \xB7 Impacto positivo"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 'var(--fs-h1)',
      lineHeight: 1.04,
      margin: '16px 0 18px',
      color: 'var(--ink-900)',
      textWrap: 'balance'
    }
  }, f.title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-lead)',
      fontWeight: 300,
      lineHeight: 1.5,
      color: 'var(--ink-700)',
      maxWidth: '54ch',
      margin: '0 auto var(--space-5)'
    }
  }, f.standfirst), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: f.author,
    src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=70&auto=format&fit=crop",
    size: 40
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'var(--ink-500)'
    }
  }, /*#__PURE__*/React.createElement("strong", {
    style: {
      color: 'var(--ink-900)',
      fontWeight: 700
    }
  }, f.author), " \xB7 ", f.date, " \xB7 ", f.read, " de lectura"))), /*#__PURE__*/React.createElement("figure", {
    style: {
      margin: '0 auto var(--space-7)',
      maxWidth: 'var(--container)',
      padding: '0 var(--gutter)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: '21 / 9',
      overflow: 'hidden',
      borderRadius: 'var(--radius-md)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: f.image,
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  })), /*#__PURE__*/React.createElement("figcaption", {
    style: {
      fontFamily: 'var(--font-body)',
      fontStyle: 'italic',
      fontSize: 13,
      color: 'var(--ink-400)',
      marginTop: 10,
      textAlign: 'center'
    }
  }, "El p\xE1ramo recuperado, hoy un corredor de vida. Fotograf\xEDa: archivo Renacimiento.")), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-text)',
      margin: '0 auto',
      padding: '0 var(--gutter)',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-body)',
      lineHeight: 'var(--lh-body)',
      color: 'var(--ink-900)'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '0 0 1.2em'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      float: 'left',
      fontFamily: 'var(--font-title)',
      fontSize: 76,
      lineHeight: 0.78,
      paddingRight: 12,
      paddingTop: 6,
      color: 'var(--coral-600)'
    }
  }, "C"), "uando llegaron, el terreno era apenas una ladera erosionada y silenciosa. Hoy, veinte familias caminan entre frailejones j\xF3venes y arroyos que volvieron a correr. La historia de esta cooperativa es, sobre todo, una historia de paciencia colectiva."), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '0 0 1.2em'
    }
  }, "\"No plantamos un \xE1rbol, plantamos una manera de mirar el futuro\", dice una de sus fundadoras mientras se\xF1ala el horizonte. La frase resume el esp\xEDritu vitalista que anima cada jornada: la convicci\xF3n de que renacer es posible cuando se hace en comunidad."), /*#__PURE__*/React.createElement(PullQuote, {
    cite: "Ana, fundadora de la cooperativa",
    style: {
      margin: 'var(--space-7) 0',
      maxWidth: '100%'
    }
  }, "No plantamos un \xE1rbol, plantamos una manera de mirar el futuro."), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '0 0 1.2em'
    }
  }, "El proyecto comenz\xF3 con una pregunta sencilla: \xBFqu\xE9 pasar\xEDa si en lugar de esperar la ayuda, la construy\xE9ramos nosotros mismos? La respuesta tom\xF3 a\xF1os, pero cada temporada de lluvias trajo nuevas se\xF1ales de vida. Las semillas, recolectadas a mano, se convirtieron en viveros; los viveros, en bosques j\xF3venes."), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 'var(--fs-h3)',
      margin: 'var(--space-6) 0 0.5em',
      color: 'var(--ink-900)'
    }
  }, "Una econom\xEDa del cuidado"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '0 0 1.2em'
    }
  }, "M\xE1s all\xE1 de la restauraci\xF3n ecol\xF3gica, la cooperativa ha tejido una econom\xEDa basada en el cuidado mutuo. El excedente se reinvierte en la escuela rural, en la salud comunitaria y en becas para los j\xF3venes que quieran quedarse a sembrar futuro en su propia tierra."), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '0 0 1.2em'
    }
  }, "La lecci\xF3n, dicen, es replicable. Y por eso abren sus puertas a quien quiera aprender: porque la esperanza, cuando se comparte, se multiplica."))), /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: 'var(--container)',
      margin: 'var(--space-9) auto 0',
      padding: '0 var(--gutter)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1.5px solid var(--ink-900)',
      paddingTop: 'var(--space-4)',
      marginBottom: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 'var(--fs-kicker)',
      fontWeight: 700,
      letterSpacing: 'var(--ls-kicker)',
      textTransform: 'uppercase',
      color: 'var(--coral-600)'
    }
  }, "Seguir leyendo")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 'var(--grid-gap)'
    }
  }, related.map((a, i) => /*#__PURE__*/React.createElement(ArticleCard, {
    key: i,
    category: a.category,
    title: a.title,
    standfirst: a.standfirst,
    image: a.image,
    author: a.author,
    date: a.date,
    size: "sm",
    onClick: e => {
      e.preventDefault();
      onNavigate('article');
    }
  })))));
}
Object.assign(window, {
  ArticleScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/magazine/ArticleScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/magazine/EditionDetailScreen.jsx
try { (() => {
// Renacimiento UI kit — Edition detail (individual edition + integrated flipbook)
const FLIP_PAGES = (() => {
  const lorem = 'En cada edición reunimos historias, personas e iniciativas que demuestran que las buenas acciones, sostenidas en el tiempo, transforman comunidades enteras. El pensamiento vitalista nos recuerda que renacer no es empezar de cero, sino volver a creer en lo que podemos construir juntos, con paciencia y esperanza compartida.';
  const ph = (id, w = 480) => `https://images.unsplash.com/photo-${id}?w=${w}&q=70&auto=format&fit=crop`;
  return [{
    cover: true,
    num: '',
    img: ph('1490750967868-88aa4486c946', 700)
  }, {
    kicker: 'Editorial',
    title: 'Volver a creer',
    body: lorem,
    num: '2',
    img: ph('1518495973542-4542c06a5843')
  }, {
    kicker: 'Personas que inspiran',
    title: 'La maestra del páramo',
    body: lorem,
    num: '3',
    img: ph('1509062522246-3755977927d7')
  }, {
    kicker: 'Iniciativas',
    title: 'Huertas que alimentan barrios',
    body: lorem,
    num: '4',
    img: ph('1416879595882-3373a0480b5b')
  }, {
    kicker: 'Reportaje',
    title: 'El bosque que volvió',
    body: lorem,
    num: '5',
    img: ph('1500382017468-9049fed747ef')
  }, {
    kicker: 'Opinión',
    title: 'Una economía del cuidado',
    body: lorem,
    num: '6',
    img: ph('1473773508845-188df298d2d1')
  }, {
    kicker: 'Galería',
    title: 'Rostros del cambio',
    body: lorem,
    num: '7',
    img: ph('1506794778202-cad84cf45f1d')
  }, {
    kicker: 'Cierre',
    title: 'Sembrar futuro',
    body: lorem,
    num: '8',
    img: ph('1444703686981-a3abbc4d4fe3')
  }];
})();
function EditionDetailScreen({
  onNavigate
}) {
  const {
    Button
  } = window.RENA;
  const {
    Flipbook
  } = window;
  const ed = window.RENA_DATA.editions[0];
  const prev = window.RENA_DATA.editions[1];
  return /*#__PURE__*/React.createElement("main", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: 'var(--space-7) var(--gutter) 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      fontFamily: 'var(--font-title)',
      fontSize: 12,
      letterSpacing: 'var(--ls-label)',
      textTransform: 'uppercase',
      color: 'var(--ink-400)',
      marginBottom: 'var(--space-5)'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNavigate('Ediciones');
    },
    style: {
      color: 'var(--ink-400)'
    }
  }, "Ediciones"), /*#__PURE__*/React.createElement("span", null, "/"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--ink-700)'
    }
  }, "Edici\xF3n 04")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1.5fr',
      gap: 'var(--space-8)',
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'sticky',
      top: 96
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 'var(--fs-kicker)',
      fontWeight: 700,
      letterSpacing: 'var(--ls-kicker)',
      textTransform: 'uppercase',
      color: 'var(--coral-600)'
    }
  }, "Edici\xF3n ", String(ed.number).padStart(2, '0'), " \xB7 ", ed.date), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 'var(--fs-h2)',
      margin: '12px 0 16px',
      color: 'var(--ink-900)',
      lineHeight: 1.05
    }
  }, ed.title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      lineHeight: 1.6,
      color: 'var(--ink-700)',
      margin: '0 0 24px'
    }
  }, "Una edici\xF3n completa dedicada a la fuerza de lo colectivo: cooperativas que restauran territorios, maestras que reinventan la escuela y comunidades que demuestran que la esperanza, cuando se comparte, se multiplica."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-3)',
      marginBottom: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    icon: /*#__PURE__*/React.createElement("svg", {
      width: "17",
      height: "17",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      style: {
        marginRight: 2
      }
    }, /*#__PURE__*/React.createElement("path", {
      d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"
    }))
  }, "Descargar PDF"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary"
  }, "Compartir")), /*#__PURE__*/React.createElement("dl", {
    style: {
      borderTop: '1px solid var(--color-border)',
      paddingTop: 'var(--space-4)',
      display: 'grid',
      gridTemplateColumns: 'auto 1fr',
      gap: '10px 20px',
      margin: 0,
      fontFamily: 'var(--font-body)',
      fontSize: 14
    }
  }, [['Número', '04'], ['Fecha', 'Junio 2026'], ['Páginas', '48'], ['Idioma', 'Español']].map(([k, v]) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: k
  }, /*#__PURE__*/React.createElement("dt", {
    style: {
      color: 'var(--ink-400)',
      textTransform: 'uppercase',
      fontSize: 11,
      letterSpacing: 'var(--ls-label)',
      fontFamily: 'var(--font-title)'
    }
  }, k), /*#__PURE__*/React.createElement("dd", {
    style: {
      margin: 0,
      color: 'var(--ink-900)'
    }
  }, v))))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 'var(--space-3)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 12,
      letterSpacing: 'var(--ls-kicker)',
      textTransform: 'uppercase',
      color: 'var(--ink-400)'
    }
  }, "Visor \xB7 flipbook"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 12,
      color: 'var(--ink-400)'
    }
  }, "\u2190 \u2192 para pasar p\xE1gina")), /*#__PURE__*/React.createElement(Flipbook, {
    pages: FLIP_PAGES
  }))), /*#__PURE__*/React.createElement("nav", {
    style: {
      marginTop: 'var(--space-9)',
      borderTop: '1.5px solid var(--ink-900)',
      paddingTop: 'var(--space-5)',
      display: 'flex',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNavigate('edition');
    },
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 11,
      letterSpacing: 'var(--ls-kicker)',
      textTransform: 'uppercase',
      color: 'var(--ink-400)'
    }
  }, "\u2190 Edici\xF3n anterior"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 18,
      color: 'var(--ink-900)'
    }
  }, "Edici\xF3n ", String(prev.number).padStart(2, '0'), " \xB7 ", prev.title)), /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNavigate('Ediciones');
    },
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
      textAlign: 'right'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 11,
      letterSpacing: 'var(--ls-kicker)',
      textTransform: 'uppercase',
      color: 'var(--ink-400)'
    }
  }, "Todas las ediciones \u2192"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 18,
      color: 'var(--ink-900)'
    }
  }, "Archivo hist\xF3rico"))));
}
Object.assign(window, {
  EditionDetailScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/magazine/EditionDetailScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/magazine/Flipbook.jsx
try { (() => {
// Renacimiento UI kit — Flipbook viewer (page-turn, spread, zoom, fullscreen, keyboard)
// Recreation for the design system: pages are styled magazine spreads, not a real PDF.

function FlipPage({
  page,
  side
}) {
  // page: { img, kicker, title, body, num, cover }
  const isCover = page.cover;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      height: '100%',
      position: 'relative',
      overflow: 'hidden',
      background: isCover ? 'var(--indigo-700)' : 'var(--paper-0)',
      boxShadow: side === 'left' ? 'inset -14px 0 24px -16px rgba(0,0,0,0.28)' : 'inset 14px 0 24px -16px rgba(0,0,0,0.28)'
    }
  }, page.img && /*#__PURE__*/React.createElement("img", {
    src: page.img,
    alt: "",
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: isCover ? '100%' : '52%',
      objectFit: 'cover'
    }
  }), isCover ? /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(180deg, rgba(33,33,78,0.1), rgba(33,33,78,0.85))',
      padding: '32px 28px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      color: 'var(--paper-1)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: 24,
      letterSpacing: '-0.01em'
    }
  }, "RENACIMIENTO"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 12,
      letterSpacing: 'var(--ls-kicker)',
      textTransform: 'uppercase',
      color: 'var(--yellow-400)',
      marginBottom: 8
    }
  }, "Edici\xF3n 04 \xB7 Junio 2026"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 30,
      lineHeight: 1.05
    }
  }, "La fuerza de lo colectivo"))) : /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      top: '52%',
      padding: '22px 26px',
      display: 'flex',
      flexDirection: 'column'
    }
  }, page.kicker && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 10,
      letterSpacing: 'var(--ls-kicker)',
      textTransform: 'uppercase',
      color: 'var(--coral-600)',
      fontWeight: 700,
      marginBottom: 6
    }
  }, page.kicker), page.title && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 20,
      lineHeight: 1.08,
      color: 'var(--ink-900)',
      marginBottom: 8
    }
  }, page.title), page.body && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 9.5,
      lineHeight: 1.55,
      color: 'var(--ink-700)',
      columnCount: 2,
      columnGap: 16,
      flex: 1,
      overflow: 'hidden'
    }
  }, page.body)), page.num && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 8,
      [side === 'left' ? 'left' : 'right']: 16,
      fontFamily: 'var(--font-body)',
      fontSize: 9,
      color: isCover ? 'rgba(255,255,255,0.6)' : 'var(--ink-400)'
    }
  }, page.num));
}
function Flipbook({
  pages
}) {
  const [spread, setSpread] = React.useState(0); // spread 0 = pages[0..1]
  const [turn, setTurn] = React.useState(null); // {dir, progress}
  const [zoom, setZoom] = React.useState(1);
  const [fs, setFs] = React.useState(false);
  const total = pages.length;
  const maxSpread = Math.ceil(total / 2) - 1;
  const busy = React.useRef(false);
  const go = dir => {
    if (busy.current) return;
    const next = spread + dir;
    if (next < 0 || next > maxSpread) return;
    busy.current = true;
    setTurn({
      dir
    });
    setTimeout(() => {
      setSpread(next);
      setTurn(null);
      busy.current = false;
    }, 680);
  };
  React.useEffect(() => {
    const onKey = e => {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === '+' || e.key === '=') setZoom(z => Math.min(2, z + 0.25));
      if (e.key === '-') setZoom(z => Math.max(1, z - 0.25));
      if (e.key === 'Escape') setFs(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });
  const L = pages[spread * 2];
  const R = pages[spread * 2 + 1];
  // turning leaf content
  let frontPage, backPage;
  if (turn) {
    if (turn.dir === 1) {
      frontPage = R;
      backPage = pages[(spread + 1) * 2];
    } else {
      frontPage = L;
      backPage = pages[(spread - 1) * 2 + 1];
    }
  }
  const PW = 320,
    PH = 420; // page size

  const Ctrl = ({
    onClick,
    children,
    label,
    disabled
  }) => /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    disabled: disabled,
    "aria-label": label,
    title: label,
    style: {
      width: 40,
      height: 40,
      borderRadius: 'var(--radius-pill)',
      border: '1px solid var(--color-border-strong)',
      background: 'var(--paper-0)',
      color: 'var(--ink-700)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.4 : 1,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'background var(--dur-fast)'
    },
    onMouseEnter: e => {
      if (!disabled) e.currentTarget.style.background = 'var(--paper-2)';
    },
    onMouseLeave: e => e.currentTarget.style.background = 'var(--paper-0)'
  }, children);
  const stage = /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 'var(--space-5)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      perspective: 2200,
      transform: `scale(${zoom})`,
      transition: 'transform var(--dur-base) var(--ease-out)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      width: PW * 2,
      height: PH,
      boxShadow: 'var(--shadow-lg)',
      background: 'var(--paper-0)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: PW,
      height: PH
    }
  }, L && /*#__PURE__*/React.createElement(FlipPage, {
    page: L,
    side: "left"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      width: PW,
      height: PH
    }
  }, R && /*#__PURE__*/React.createElement(FlipPage, {
    page: R,
    side: "right"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: PW - 12,
      top: 0,
      width: 24,
      height: '100%',
      background: 'linear-gradient(90deg, rgba(0,0,0,0.12), rgba(0,0,0,0) 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.12))',
      pointerEvents: 'none'
    }
  }), turn && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: turn.dir === 1 ? PW : 0,
      width: PW,
      height: PH,
      transformStyle: 'preserve-3d',
      transformOrigin: turn.dir === 1 ? 'left center' : 'right center',
      animation: `${turn.dir === 1 ? 'flipFwd' : 'flipBack'} 0.68s var(--ease-in-out) forwards`,
      zIndex: 5
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      backfaceVisibility: 'hidden'
    }
  }, frontPage && /*#__PURE__*/React.createElement(FlipPage, {
    page: frontPage,
    side: turn.dir === 1 ? 'right' : 'left'
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      backfaceVisibility: 'hidden',
      transform: 'rotateY(180deg)'
    }
  }, backPage && /*#__PURE__*/React.createElement(FlipPage, {
    page: backPage,
    side: turn.dir === 1 ? 'left' : 'right'
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-3)'
    }
  }, /*#__PURE__*/React.createElement(Ctrl, {
    onClick: () => go(-1),
    disabled: spread === 0,
    label: "P\xE1gina anterior"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2"
  }, /*#__PURE__*/React.createElement("path", {
    d: "m15 18-6-6 6-6"
  }))), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      color: 'var(--ink-500)',
      minWidth: 92,
      textAlign: 'center'
    }
  }, spread === 0 ? 'Portada' : `${spread * 2}–${Math.min(spread * 2 + 1, total - 1)}`, " ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--ink-300)'
    }
  }, "/ ", total)), /*#__PURE__*/React.createElement(Ctrl, {
    onClick: () => go(1),
    disabled: spread === maxSpread,
    label: "P\xE1gina siguiente"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2"
  }, /*#__PURE__*/React.createElement("path", {
    d: "m9 18 6-6-6-6"
  }))), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 1,
      height: 24,
      background: 'var(--color-border)',
      margin: '0 6px'
    }
  }), /*#__PURE__*/React.createElement(Ctrl, {
    onClick: () => setZoom(z => Math.max(1, z - 0.25)),
    disabled: zoom <= 1,
    label: "Alejar"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "11",
    r: "7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m21 21-4.3-4.3M8 11h6"
  }))), /*#__PURE__*/React.createElement(Ctrl, {
    onClick: () => setZoom(z => Math.min(2, z + 0.25)),
    disabled: zoom >= 2,
    label: "Acercar"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "11",
    r: "7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m21 21-4.3-4.3M11 8v6M8 11h6"
  }))), /*#__PURE__*/React.createElement(Ctrl, {
    onClick: () => setFs(true),
    label: "Pantalla completa"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "17",
    height: "17",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"
  })))));
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("style", null, `
        @keyframes flipFwd { from { transform: rotateY(0deg);} to { transform: rotateY(-180deg);} }
        @keyframes flipBack { from { transform: rotateY(0deg);} to { transform: rotateY(180deg);} }
        @media (prefers-reduced-motion: reduce){ [style*="flipFwd"],[style*="flipBack"]{ animation-duration: 0.01s !important;} }
      `), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--paper-2)',
      borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--color-border)',
      padding: 'var(--space-7) var(--space-5)'
    }
  }, stage), fs && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 600,
      background: 'rgba(20,20,40,0.94)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setFs(false),
    "aria-label": "Cerrar",
    style: {
      position: 'absolute',
      top: 24,
      right: 28,
      width: 44,
      height: 44,
      borderRadius: 'var(--radius-pill)',
      border: '1px solid rgba(255,255,255,0.3)',
      background: 'transparent',
      color: '#fff',
      cursor: 'pointer',
      fontSize: 20
    }
  }, "\u2715"), /*#__PURE__*/React.createElement("div", {
    style: {
      transform: 'scale(1.45)'
    }
  }, stage)));
}
Object.assign(window, {
  Flipbook
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/magazine/Flipbook.jsx", error: String((e && e.message) || e) }); }

// ui_kits/magazine/HomeScreen.jsx
try { (() => {
// Renacimiento UI kit — Home (Inicio)
function HomeHero({
  onNavigate
}) {
  const f = window.RENA_DATA.featured;
  const {
    Kicker,
    Button
  } = window.RENA;
  return /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: 'var(--space-8) var(--gutter) var(--space-7)',
      fontSize: "18px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.15fr 1fr',
      gap: 'var(--space-7)',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: '4 / 3',
      overflow: 'hidden',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-md)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: f.image,
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    }
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Kicker, {
    rule: true,
    color: "var(--cat-iniciativas)"
  }, f.kicker, " \xB7 Art\xEDculo destacado"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 'var(--fs-h1)',
      lineHeight: 1.04,
      margin: '14px 0 16px',
      color: 'var(--ink-900)',
      textWrap: 'balance'
    }
  }, f.title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-lead)',
      fontWeight: 300,
      lineHeight: 1.5,
      color: 'var(--ink-700)',
      maxWidth: '46ch',
      margin: '0 0 22px'
    }
  }, f.standfirst), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    onClick: () => onNavigate && onNavigate('article')
  }, "Leer art\xEDculo"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'var(--ink-400)'
    }
  }, f.author, " \xB7 ", f.read, " de lectura")))));
}
function SectionHead({
  kicker,
  title,
  color,
  action,
  onAction
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      borderTop: '1.5px solid var(--ink-900)',
      paddingTop: 'var(--space-4)',
      marginBottom: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 'var(--fs-kicker)',
      fontWeight: 700,
      letterSpacing: 'var(--ls-kicker)',
      textTransform: 'uppercase',
      color: color || 'var(--coral-600)'
    }
  }, kicker), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 'var(--fs-h3)',
      margin: '4px 0 0',
      color: 'var(--ink-900)'
    }
  }, title)), action && /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onAction && onAction();
    },
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 13,
      letterSpacing: 'var(--ls-label)',
      textTransform: 'uppercase',
      color: 'var(--coral-700)',
      whiteSpace: 'nowrap'
    }
  }, action, " \u2192"));
}
function RecentSection({
  onNavigate
}) {
  const {
    ArticleCard
  } = window.RENA;
  const items = window.RENA_DATA.recent;
  return /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: '0 var(--gutter)'
    }
  }, /*#__PURE__*/React.createElement(SectionHead, {
    kicker: "Lo m\xE1s reciente",
    title: "Art\xEDculos recientes",
    action: "Ver todos",
    onAction: () => onNavigate('Artículos')
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 'var(--grid-gap)'
    }
  }, items.map((a, i) => /*#__PURE__*/React.createElement(ArticleCard, {
    key: i,
    category: a.category,
    title: a.title,
    standfirst: a.standfirst,
    image: a.image,
    author: a.author,
    date: a.date,
    size: "sm",
    onClick: e => {
      e.preventDefault();
      onNavigate('article');
    }
  }))));
}
function PeopleSection({
  onNavigate
}) {
  const {
    Avatar
  } = window.RENA;
  const people = window.RENA_DATA.people;
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--paper-2)',
      marginTop: 'var(--space-9)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: 'var(--space-8) var(--gutter)'
    }
  }, /*#__PURE__*/React.createElement(SectionHead, {
    kicker: "Personas que inspiran",
    title: "Rostros del cambio",
    color: "var(--cat-personas)",
    action: "Conocer a todos",
    onAction: () => onNavigate('Personas')
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 'var(--grid-gap)'
    }
  }, people.map((p, i) => /*#__PURE__*/React.createElement("a", {
    key: i,
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNavigate('article');
    },
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
      gap: 14,
      textDecoration: 'none'
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: p.name,
    src: p.image,
    size: 108,
    ring: true
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 19,
      color: 'var(--ink-900)'
    }
  }, p.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      color: 'var(--ink-500)',
      marginTop: 2
    }
  }, p.role)))))));
}
function OpinionInitiatives({
  onNavigate
}) {
  const {
    ArticleCard,
    PullQuote
  } = window.RENA;
  const init = window.RENA_DATA.recent[1];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: 'var(--container)',
      margin: 'var(--space-9) auto 0',
      padding: '0 var(--gutter)',
      display: 'grid',
      gridTemplateColumns: '1.3fr 1fr',
      gap: 'var(--space-8)'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SectionHead, {
    kicker: "Iniciativas",
    title: "Acciones que transforman",
    color: "var(--cat-iniciativas)",
    action: "Ver iniciativas",
    onAction: () => onNavigate('Iniciativas')
  }), /*#__PURE__*/React.createElement(ArticleCard, {
    layout: "horizontal",
    category: "iniciativas",
    title: init.title,
    standfirst: init.standfirst,
    image: init.image,
    author: init.author,
    date: init.date,
    onClick: e => {
      e.preventDefault();
      onNavigate('article');
    }
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SectionHead, {
    kicker: "Opini\xF3n y reflexi\xF3n",
    title: "Pensamiento vitalista",
    color: "var(--cat-opinion)"
  }), /*#__PURE__*/React.createElement(PullQuote, {
    cite: "Editorial Renacimiento"
  }, "Renacer no es empezar de cero; es volver a creer en lo que podemos construir juntos."), /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNavigate('article');
    },
    style: {
      display: 'inline-block',
      marginTop: 'var(--space-5)',
      fontFamily: 'var(--font-title)',
      fontSize: 13,
      letterSpacing: 'var(--ls-label)',
      textTransform: 'uppercase',
      color: 'var(--coral-700)'
    }
  }, "Leer la columna \u2192")));
}
function LastEdition({
  onNavigate
}) {
  const {
    Button,
    Badge
  } = window.RENA;
  const ed = window.RENA_DATA.editions[0];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--indigo-700)',
      color: 'var(--paper-1)',
      marginTop: 'var(--space-9)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: 'var(--space-9) var(--gutter)',
      display: 'grid',
      gridTemplateColumns: '300px 1fr',
      gap: 'var(--space-8)',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: '3 / 4',
      borderRadius: 'var(--radius-sm)',
      overflow: 'hidden',
      boxShadow: 'var(--shadow-cover)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: ed.cover,
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 'var(--fs-kicker)',
      fontWeight: 700,
      letterSpacing: 'var(--ls-kicker)',
      textTransform: 'uppercase',
      color: 'var(--yellow-400)'
    }
  }, "\xDAltima edici\xF3n \xB7 Edici\xF3n ", String(ed.number).padStart(2, '0')), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 'var(--fs-h2)',
      margin: '12px 0 14px',
      color: 'var(--paper-1)'
    }
  }, ed.title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-lead)',
      fontWeight: 300,
      lineHeight: 1.55,
      color: 'rgba(250,247,242,0.82)',
      maxWidth: '50ch',
      margin: '0 0 24px'
    }
  }, ed.date, " \xB7 Una edici\xF3n completa sobre la fuerza de lo colectivo, lista para leer en nuestro visor tipo flipbook o descargar en PDF."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-3)'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    onClick: () => onNavigate('edition')
  }, "Leer la edici\xF3n"), /*#__PURE__*/React.createElement("button", {
    onClick: () => onNavigate('Ediciones'),
    style: {
      border: '1px solid rgba(255,255,255,0.4)',
      background: 'transparent',
      color: 'var(--paper-1)',
      cursor: 'pointer',
      fontFamily: 'var(--font-title)',
      fontSize: 15,
      letterSpacing: 'var(--ls-label)',
      padding: '12px 24px',
      borderRadius: 'var(--radius-md)'
    }
  }, "Ver el archivo hist\xF3rico")))));
}
function Mission() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: 'var(--container-text)',
      margin: 'var(--space-9) auto 0',
      padding: '0 var(--gutter)',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 'var(--fs-kicker)',
      fontWeight: 700,
      letterSpacing: 'var(--ls-kicker)',
      textTransform: 'uppercase',
      color: 'var(--coral-600)'
    }
  }, "Nuestra misi\xF3n"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 'clamp(1.6rem, 1.1rem + 2vw, 2.6rem)',
      lineHeight: 1.18,
      color: 'var(--ink-900)',
      margin: '16px 0 0',
      textWrap: 'balance'
    }
  }, "Visibilizar a quienes generan un impacto positivo y promover una visi\xF3n constructiva de la realidad, con humanidad, credibilidad y esperanza."));
}
function HomeScreen({
  onNavigate
}) {
  return /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement(HomeHero, {
    onNavigate: onNavigate
  }), /*#__PURE__*/React.createElement(RecentSection, {
    onNavigate: onNavigate
  }), /*#__PURE__*/React.createElement(PeopleSection, {
    onNavigate: onNavigate
  }), /*#__PURE__*/React.createElement(OpinionInitiatives, {
    onNavigate: onNavigate
  }), /*#__PURE__*/React.createElement(LastEdition, {
    onNavigate: onNavigate
  }), /*#__PURE__*/React.createElement(Mission, null));
}
Object.assign(window, {
  HomeScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/magazine/HomeScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/magazine/ListingScreen.jsx
try { (() => {
// Renacimiento UI kit — Section listing (Artículos / Personas / Iniciativas)
function ListingScreen({
  section = 'Artículos',
  onNavigate
}) {
  const {
    FilterTabs,
    ArticleCard,
    Avatar,
    Input
  } = window.RENA;
  const all = window.RENA_DATA.recent.concat([{
    category: 'iniciativas',
    title: 'Bancos de tiempo: una economía hecha de horas',
    standfirst: 'Vecinos que intercambian saberes sin que medie el dinero.',
    author: 'M. Ángel',
    date: '24 may 2026',
    image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=700&q=70&auto=format&fit=crop'
  }, {
    category: 'personas',
    title: 'La bibliotecaria que llega en burro',
    standfirst: 'Libros que cruzan montañas para encontrar a sus lectores.',
    author: 'P. Niño',
    date: '20 may 2026',
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=700&q=70&auto=format&fit=crop'
  }, {
    category: 'opinion',
    title: 'El optimismo como método',
    standfirst: 'No es ingenuidad: es una decisión ética sobre cómo mirar el mundo.',
    author: 'Editorial',
    date: '18 may 2026',
    image: false
  }]);
  const [cat, setCat] = React.useState('Todos');
  const [q, setQ] = React.useState('');
  const isPeople = section === 'Personas';
  const people = window.RENA_DATA.people.concat(window.RENA_DATA.people);
  const filtered = all.filter(a => cat === 'Todos' || a.category === cat.toLowerCase());
  return /*#__PURE__*/React.createElement("main", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: 'var(--space-8) var(--gutter) 0'
    }
  }, /*#__PURE__*/React.createElement("header", {
    style: {
      marginBottom: 'var(--space-7)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 'var(--fs-kicker)',
      fontWeight: 700,
      letterSpacing: 'var(--ls-kicker)',
      textTransform: 'uppercase',
      color: 'var(--coral-600)'
    }
  }, isPeople ? 'Personas que inspiran' : section), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 'var(--fs-h1)',
      margin: '12px 0 12px',
      color: 'var(--ink-900)'
    }
  }, isPeople ? 'Rostros del cambio' : section === 'Iniciativas' ? 'Acciones que transforman' : 'Todas las historias'), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-lead)',
      fontWeight: 300,
      color: 'var(--ink-500)',
      maxWidth: '56ch',
      margin: 0
    }
  }, isPeople ? 'Personas que, con sus actos, generan un impacto positivo en sus comunidades.' : 'Periodismo constructivo sobre quienes construyen una sociedad más esperanzadora.')), !isPeople && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      gap: 'var(--space-5)',
      marginBottom: 'var(--space-7)'
    }
  }, /*#__PURE__*/React.createElement(FilterTabs, {
    options: ['Todos', 'Personas', 'Iniciativas', 'Opinion'],
    value: cat,
    onChange: setCat,
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 220,
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement(Input, {
    variant: "underline",
    placeholder: "Buscar\u2026",
    value: q,
    onChange: e => setQ(e.target.value),
    icon: /*#__PURE__*/React.createElement("svg", {
      width: "16",
      height: "16",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "var(--ink-400)",
      strokeWidth: "2"
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "11",
      cy: "11",
      r: "7"
    }), /*#__PURE__*/React.createElement("path", {
      d: "m21 21-4.3-4.3"
    }))
  }))), isPeople ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 'var(--space-8) var(--grid-gap)'
    }
  }, people.map((p, i) => /*#__PURE__*/React.createElement("a", {
    key: i,
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNavigate('article');
    },
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
      gap: 14,
      textDecoration: 'none'
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: p.name,
    src: p.image,
    size: 132,
    ring: true
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 20,
      color: 'var(--ink-900)'
    }
  }, p.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      color: 'var(--ink-500)',
      marginTop: 2
    }
  }, p.role))))) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 'var(--space-8) var(--grid-gap)'
    }
  }, filtered.map((a, i) => /*#__PURE__*/React.createElement(ArticleCard, {
    key: i,
    category: a.category,
    title: a.title,
    standfirst: a.standfirst,
    image: a.image,
    author: a.author,
    date: a.date,
    onClick: e => {
      e.preventDefault();
      onNavigate('article');
    }
  }))));
}
Object.assign(window, {
  ListingScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/magazine/ListingScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/magazine/SiteChrome.jsx
try { (() => {
// Renacimiento UI kit — shared site chrome (header + footer)
const LOGO = '../../assets/logos/renacimiento-logotipo-transparent.png';
const ISO = '../../assets/logos/renacimiento-isotipo-transparent.png';
function SiteHeader({
  active = 'Inicio',
  onNavigate
}) {
  const nav = window.RENA_DATA.nav;
  const [q, setQ] = React.useState('');
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      background: 'rgba(250,247,242,0.88)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid var(--color-border)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: '0 var(--gutter)',
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-6)',
      height: 56,
      borderBottom: '1px solid var(--color-border)'
    }
  }, /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 'var(--space-5)',
      flex: 1
    }
  }, nav.map(n => /*#__PURE__*/React.createElement("a", {
    key: n,
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNavigate && onNavigate(n);
    },
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 15,
      letterSpacing: 'var(--ls-label)',
      textTransform: 'uppercase',
      color: n === active ? 'var(--ink-900)' : 'var(--ink-500)',
      paddingBottom: 2,
      borderBottom: n === active ? '2px solid var(--coral-600)' : '2px solid transparent'
    }
  }, n))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-3)',
      flex: '0 0 auto'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      borderBottom: '1.5px solid var(--color-border-strong)',
      paddingBottom: 4
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "var(--ink-400)",
    strokeWidth: "2"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "11",
    r: "7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m21 21-4.3-4.3"
  })), /*#__PURE__*/React.createElement("input", {
    value: q,
    onChange: e => setQ(e.target.value),
    placeholder: "Buscar",
    style: {
      border: 'none',
      outline: 'none',
      background: 'transparent',
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      width: 84,
      color: 'var(--ink-900)'
    }
  })), /*#__PURE__*/React.createElement("button", {
    style: {
      border: 'none',
      cursor: 'pointer',
      background: 'var(--coral-600)',
      color: '#fff',
      fontFamily: 'var(--font-title)',
      fontSize: 13,
      letterSpacing: 'var(--ls-label)',
      padding: '9px 16px',
      borderRadius: 'var(--radius-sm)'
    }
  }, "Suscribirme")))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      top: 56,
      left: 0,
      right: 0,
      zIndex: 101,
      padding: 'var(--space-4) var(--gutter)',
      display: 'flex',
      justifyContent: 'center',
      background: 'rgba(250,247,242,0.88)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid var(--color-border)'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNavigate && onNavigate('Inicio');
    },
    style: {
      display: 'flex',
      alignItems: 'center'
    },
    "aria-label": "Renacimiento \u2014 inicio"
  }, /*#__PURE__*/React.createElement("img", {
    src: LOGO,
    alt: "Renacimiento \u2014 expresi\xF3n del pensamiento vitalista",
    style: {
      height: 100,
      width: 'auto'
    }
  }))));
}
function SiteFooter({
  onNavigate
}) {
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--indigo-700)',
      color: 'var(--paper-1)',
      marginTop: 'var(--space-10)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: 'var(--space-9) var(--gutter) var(--space-7)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.4fr 1fr 1fr 1.2fr',
      gap: 'var(--space-7)',
      paddingBottom: 'var(--space-7)',
      borderBottom: '1px solid rgba(255,255,255,0.18)'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("img", {
    src: ISO,
    alt: "",
    style: {
      height: 56,
      marginBottom: 'var(--space-4)'
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 15,
      lineHeight: 1.6,
      color: 'rgba(250,247,242,0.8)',
      maxWidth: '34ch',
      margin: 0
    }
  }, "Revista digital dedicada al pensamiento vitalista y a las historias que construyen una sociedad m\xE1s esperanzadora.")), [{
    h: 'Secciones',
    items: ['Artículos', 'Personas', 'Iniciativas', 'Ediciones']
  }, {
    h: 'Revista',
    items: ['Última edición', 'Archivo histórico', 'Nosotros', 'Contacto']
  }].map(col => /*#__PURE__*/React.createElement("div", {
    key: col.h
  }, /*#__PURE__*/React.createElement("h5", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 12,
      letterSpacing: 'var(--ls-kicker)',
      textTransform: 'uppercase',
      color: 'var(--yellow-400)',
      margin: '0 0 16px'
    }
  }, col.h), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      padding: 0,
      margin: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, col.items.map(it => /*#__PURE__*/React.createElement("li", {
    key: it
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNavigate && onNavigate(it);
    },
    style: {
      color: 'rgba(250,247,242,0.85)',
      fontFamily: 'var(--font-body)',
      fontSize: 15
    }
  }, it)))))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h5", {
    style: {
      fontFamily: 'var(--font-title)',
      fontSize: 12,
      letterSpacing: 'var(--ls-kicker)',
      textTransform: 'uppercase',
      color: 'var(--yellow-400)',
      margin: '0 0 16px'
    }
  }, "Bolet\xEDn"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'rgba(250,247,242,0.8)',
      margin: '0 0 14px',
      lineHeight: 1.5
    }
  }, "Recibe cada edici\xF3n en tu correo. Sin ruido, solo lo que inspira."), /*#__PURE__*/React.createElement(window.RENA.NewsletterField, {
    tone: "inverse",
    buttonLabel: "Recibir"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      paddingTop: 'var(--space-5)',
      display: 'flex',
      justifyContent: 'space-between',
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      color: 'rgba(250,247,242,0.6)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 Renacimiento \xB7 Expresi\xF3n del pensamiento vitalista"), /*#__PURE__*/React.createElement("span", null, "Bogot\xE1 \xB7 Colombia"))));
}
Object.assign(window, {
  SiteHeader,
  SiteFooter
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/magazine/SiteChrome.jsx", error: String((e && e.message) || e) }); }

// ui_kits/magazine/data.js
try { (() => {
// Shared sample content for the Renacimiento UI kit (fake editorial data).
window.RENA_DATA = {
  nav: ['Inicio', 'Artículos', 'Personas', 'Iniciativas', 'Ediciones', 'Nosotros', 'Contacto'],
  featured: {
    category: 'iniciativas',
    kicker: 'Iniciativas',
    title: 'Sembrar futuro: la cooperativa que devolvió la vida a un páramo',
    standfirst: 'Veinte familias convirtieron un terreno olvidado en un laboratorio de esperanza colectiva. Esta es la historia de cómo lo lograron.',
    author: 'Carolina Rojas',
    date: '6 de junio, 2026',
    read: '8 min',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1400&q=75&auto=format&fit=crop'
  },
  recent: [{
    category: 'personas',
    title: 'La maestra que reinventó su escuela rural',
    standfirst: 'Un aula olvidada, vuelta laboratorio de esperanza para todo un pueblo.',
    author: 'Laura Mejía',
    date: '4 jun 2026',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=700&q=70&auto=format&fit=crop'
  }, {
    category: 'iniciativas',
    title: 'Una red de huertas urbanas que alimenta barrios enteros',
    standfirst: 'Del balcón a la mesa: agricultura comunitaria en la ciudad.',
    author: 'Andrés Patiño',
    date: '2 jun 2026',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=700&q=70&auto=format&fit=crop'
  }, {
    category: 'opinion',
    title: 'Renacer no es empezar de cero',
    standfirst: 'Una reflexión sobre el pensamiento vitalista y la construcción colectiva.',
    author: 'Editorial',
    date: '1 jun 2026',
    image: false
  }, {
    category: 'personas',
    title: 'El médico que lleva consultas a pie por la montaña',
    standfirst: 'Doce horas de camino para que nadie quede sin atención.',
    author: 'Sofía Bernal',
    date: '28 may 2026',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=700&q=70&auto=format&fit=crop'
  }],
  people: [{
    name: 'María Restrepo',
    role: 'Educadora · Boyacá',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=70&auto=format&fit=crop'
  }, {
    name: 'Joaquín Vélez',
    role: 'Agricultor regenerativo',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=70&auto=format&fit=crop'
  }, {
    name: 'Diana Salcedo',
    role: 'Médica rural',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=70&auto=format&fit=crop'
  }, {
    name: 'Esteban Cardona',
    role: 'Líder comunitario',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=70&auto=format&fit=crop'
  }],
  editions: [{
    number: 4,
    title: 'La fuerza de lo colectivo',
    date: 'Junio 2026',
    cover: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600&q=75&auto=format&fit=crop'
  }, {
    number: 3,
    title: 'Manos que reconstruyen',
    date: 'Mayo 2026',
    cover: 'https://images.unsplash.com/photo-1473773508845-188df298d2d1?w=600&q=75&auto=format&fit=crop'
  }, {
    number: 2,
    title: 'Raíces y futuro',
    date: 'Abril 2026',
    cover: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=600&q=75&auto=format&fit=crop'
  }, {
    number: 1,
    title: 'Renacer',
    date: 'Marzo 2026',
    cover: 'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=600&q=75&auto=format&fit=crop'
  }]
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/magazine/data.js", error: String((e && e.message) || e) }); }

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Kicker = __ds_scope.Kicker;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.ArticleCard = __ds_scope.ArticleCard;

__ds_ns.EditionCover = __ds_scope.EditionCover;

__ds_ns.FilterTabs = __ds_scope.FilterTabs;

__ds_ns.PullQuote = __ds_scope.PullQuote;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.NewsletterField = __ds_scope.NewsletterField;

})();
