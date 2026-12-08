# ilangav.github.io

Source of my portfolio website: **[ilangav.github.io](https://ilangav.github.io)**.

Plain HTML, CSS and a little JavaScript, no build step, published with GitHub Pages from the `main` branch.

The design is adapted from [Simplefolio](https://github.com/cobiwave/simplefolio) by Jacobo Martínez (MIT License). See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for the licence text and the other credits.

```
index.html               Hero, about, projects, skills and contact
projects/*.html          One page per project: brief, contribution, results, skills
fr/                      French version (same structure; FR/EN switch in the top bar)
assets/style.css         Styles (Simplefolio design rewritten as plain CSS)
assets/main.js           Scroll-reveal and tilt animations (off when "reduce motion" is set)
assets/img/              Diagrams and screenshots (*-fr.svg: French labels)
assets/*.pdf             CV
THIRD_PARTY_NOTICES.md   Licences and credits
```

To preview it locally:

```sh
python -m http.server 8000
```

then open http://localhost:8000.
