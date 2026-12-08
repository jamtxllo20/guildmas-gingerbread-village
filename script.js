/* The six silhouettes share an icing vocabulary, but each has its own roofline. */
(() => {
  "use strict";

  const butter = "#fff0d1";
  const berry = "#c74c53";
  const mint = "#7ab99e";
  const jam = "#993c43";
  const honey = "#f3ba68";
  const paper = "#fff8e8";

  const path = (d, fill = "none", stroke = "none", width = 1, attrs = "") =>
    `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${attrs}/>`;
  const oval = (x, y, rx, ry, fill, attrs = "") =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${attrs}/>`;
  const icing = (d, width = 2.2) => path(d, "none", butter, width);
  const biscuit = (d, fill) => path(d, fill, "#61382e", 2.5);

  function pane(d, mullion = "") {
    return `${path(d, "#a2633e", "none", 1, 'class="house-window"')}
      ${path(`${d} ${mullion}`, "none", butter, 2, 'class="window-frame"')}`;
  }

  function arched(x, y, w = 17, h = 23) {
    return pane(`M${x} ${y + h}v${8 - h}a${w / 2} 8 0 0 1 ${w} 0v${h - 8}Z`,
      `M${x + w / 2} ${y + 2}v${h - 3}m${-w / 2} -${h - 10}h${w}`);
  }

  function square(x, y, w = 18, h = 18) {
    return pane(`M${x + 2} ${y}h${w - 4}q2 0 2 2v${h - 4}q0 2-2 2h${4 - w}q-2 0-2-2v${4 - h}q0-2 2-2Z`,
      `M${x + w / 2} ${y}v${h}m${-w / 2} -${h / 2}h${w}`);
  }

  function door(x, bottom, color, width = 25, height = 34) {
    const y = bottom - height;
    const d = `M${x} ${bottom}v${12 - height}q0-12 ${width / 2}-12t${width / 2} 12v${height - 12}z`;
    return `${path(d, color, butter, 2.3)}
      ${path(`M${x + 5} ${bottom - 3}v${13 - height}m${width - 10} 0v${height - 13}`, "none", "#6e3c38", 1, 'opacity=".5"')}
      ${oval(x + width - 6, y + height * .57, 1.6, 1.6, honey)}
      ${path(`M${x - 3} ${bottom + 1}h${width + 6}`, "none", "#683f32", 3)}`;
  }

  function peppermint(x, y, size = 9) {
    const swirl = path("M0 0C2.3-2 2-4.8.4-7.9 3.5-7.8 5.2-5.9 5.6-5.5 6.3-2.7 3.5.4 0 0z", berry);
    return `<g transform="translate(${x} ${y}) scale(${size / 8})">
      ${oval(0, 0, 8, 8, paper)}
      ${[0, 72, 144, 216, 288].map(angle => `<g transform="rotate(${angle})">${swirl}</g>`).join("")}
      ${oval(0, 0, 8, 8, "none", `stroke="${butter}" stroke-width="1"`)}
    </g>`;
  }

  function candyCane(x, y, scale = 1, flip = 1) {
    const shape = "M0 26V6c0-7 10-7 10 0v2";
    return `<g transform="translate(${x} ${y}) scale(${scale * flip} ${scale})">
      ${path(shape, "none", "#824843", 6.8)}
      ${icing(shape, 4.8)}
      ${path(shape, "none", berry, 4.8, 'stroke-dasharray="2.7 5" stroke-linecap="butt"')}
    </g>`;
  }

  function gumdrops(entries) {
    return entries.map(([x, y, color, size = 1]) =>
      `<g transform="translate(${x} ${y}) scale(${size})">
        ${path("M-5 2c0-5 2-8 5-8s5 3 5 8q0 2-5 2t-5-2z", color, "#76433b", 1)}
        ${path("M-2-2h.1m3-1h.1m0 4h.1m-3 1h.1", "none", paper, 1, 'opacity=".7"')}
      </g>`).join("");
  }

  function stringLights(d, entries) {
    return path(d, "none", "#4c5142", 1.15) + entries.map(([x, y], i) =>
      `${path(`M${x} ${y - 2}v2`, "none", "#444b3d", 1.6)}
       ${oval(x, y + 1.7, 2.25, 2.65, [honey, berry, mint, "#f6d394"][i % 4],
         `class="roof-bulb" style="--bulb-delay:-${(i * .29).toFixed(2)}s;--bulb-glow:${[honey, berry, mint, "#f6d394"][i % 4]}"`)}
       ${oval(x - .55, y + .8, .65, .65, "#fff9e5", 'opacity=".74"')}`).join("");
  }

  function crumbs(d) {
    return path(d, "none", "#f6cc91", 1.65, 'opacity=".58"');
  }

  function chimney(x, y, h = 29, width = 17) {
    return `<g transform="translate(${x} ${y})">
      ${biscuit(`M0 2h${width}v${h}H0z`, "#a35d44")}
      ${path(`M1 10h${width - 2}m${2 - width} 7h${width - 2}M${width * .38} 4v6m4 0v7m-3 0v7`, "none", "#774534", 1)}
      ${path(`M-2 1q1-3 4-3h${width - 4}q4 0 6 3v4q-4 2-8 0-5 4-8 0-4 2-6 0z`, butter)}
    </g>`;
  }

  const scenes = [
    // Storybook A-frame, peppermint peak and sugar-plum doorstep.
    () => `${chimney(108, 44)}
      ${biscuit("M34 104 84 53l50 51v56H34z", "#bd7a4d")}
      ${path("M35 114 84 67l49 47v9L84 84l-49 40z", "#914e3b")}
      ${biscuit("M18 107 77 45q7-7 14 0l59 62-11 8-55-54-55 54z", "#9b5541")}
      ${icing("M20 108 78 47q6-5 12 0l58 61", 6)}
      ${icing("M29 113q6 2 8-7 8 3 11-9 7 5 11-10m50 0q4 15 11 10 3 12 11 9 2 9 8 7", 2.4)}
      ${peppermint(84, 90, 9)}
      ${arched(44, 119, 18, 20)}${arched(107, 119, 18, 20)}
      ${door(72, 157, jam, 24, 33)}
      ${icing("M36 149q7-5 15 0t15 0m36 0q7-5 15 0t15 0")}
      ${crumbs("M40 114h.1m10-4h.1m25 3h.1m19 1h.1m7-8h.1m28 10h.1m-91 25h.1m91 2h.1")}
      ${stringLights("M31 109q30-5 53-27 24 23 53 27", [[35,108],[46,105],[58,100],[69,93],[99,94],[110,101],[122,106],[133,108]])}
      ${candyCane(27, 134, .94)}${candyCane(141, 134, .94, -1)}
      ${gumdrops([[40,158,mint],[49,159,berry,.75],[119,159,honey,.75],[129,158,berry]])}`,

    // Tall chocolate clock tower, tiered turrets and mint door.
    () => `${biscuit("M34 111h27V86h46v25h29v49H34z", "#a96849")}
      ${biscuit("M59 54h51v106H59z", "#c18356")}
      ${biscuit("M29 111 48 88l14 14v15H29zm76-9 14-14 20 23v6h-34z", "#875140")}
      ${icing("M29 111 48 88l14 14m43 0 14-14 20 23", 5)}
      ${biscuit("M48 59q14-12 30-43l7-13 8 15q14 28 30 41-20 8-38 7-18 1-37-7Z", "#914e41")}
      ${icing("M49 59Q69 36 85 6q16 32 37 53", 5.4)}
      ${icing("M60 62q6 9 12 3 6 10 13 2 8 8 14-2 6 6 11-3", 2.6)}
      ${oval(85, 83, 13.5, 13.5, butter)}${oval(85, 83, 10.9, 10.9, "#7e9f87")}
      ${path("M85 75v8l5 3m-5-13v.1m0 18.8v.1m-9.5-9h.1m18.8 0h.1", "none", "#384c3c", 1.9)}
      ${square(75, 104, 20, 14)}${arched(39, 124, 15, 19)}${arched(116, 124, 15, 19)}
      ${door(72, 158, "#588870", 26, 32)}
      ${icing("M60 120h49m-49 2v34m49-34v34m-72-7h18m59 0h18")}
      ${crumbs("M66 75h.1m1 23h.1m34-22h.1m2 21h.1m-37 28h.1m36 16h.1")}
      ${stringLights("M51 61q33 13 68 0", [[54,62],[66,66],[78,68],[90,68],[102,67],[115,63]])}
      ${candyCane(30, 138, .78)}${candyCane(143, 138, .78, -1)}
      ${gumdrops([[42,158,honey],[50,159,mint,.8],[123,158,berry],[132,159,mint,.75]])}`,

    // Low bakery with a broad scalloped awning and warm picture windows.
    () => `${chimney(115, 67, 36, 20)}
      ${biscuit("M24 111h120v48H24z", "#ca8e58")}
      ${biscuit("M15 112 33 81q4-7 12-7h80q7 0 11 7l17 31z", "#a25b43")}
      ${icing("M16 110 35 81q3-6 10-6h79q8 0 12 7l16 28", 5.7)}
      ${icing("M42 88q6 7 12 0 7 7 13 0 7 7 13 0 7 7 13 0 7 7 13 0 7 7 13 0M34 100q7 7 14 0 7 7 14 0 7 7 14 0 7 7 14 0 7 7 14 0 7 7 14 0 7 7 14 0")}
      ${door(73, 158, "#99684a", 22, 29)}
      ${square(33, 128, 30, 19)}${square(105, 128, 30, 19)}
      ${path("M23 115h122l5 10q-6 8-12 0-6 8-12 0-6 8-12 0-6 8-12 0-6 8-12 0-6 8-12 0-6 8-12 0-6 8-12 0-6 8-12 0-6 8-12 0-6 8-12 0z", butter, "#8c4c43", 1.2)}
      ${path("M28 116h12l-2 9q-6 7-12 0zm24 0h12l-2 9q-6 7-12 0zm24 0h12l-2 9q-6 7-12 0zm24 0h12l-2 9q-6 7-12 0zm24 0h12l-2 9q-6 7-12 0z", berry)}
      ${icing("M30 151h36m37 0h35")}
      ${stringLights("M29 109q57 9 111 0", [[32,109],[46,111],[60,112],[74,113],[88,113],[102,112],[116,111],[133,110]])}
      ${candyCane(19, 137, .85)}${candyCane(149, 137, .85, -1)}
      ${gumdrops([[34,158,mint],[49,157,honey,.7],[58,159,berry,.7],[113,158,mint,.7],[122,157,honey,.8],[135,159,berry]])}`,

    // Crooked double-gable lodge, evergreen shutters and a sugar star.
    () => `${chimney(40, 55, 37)}
      ${biscuit("M23 112 57 70l29 39 26-58 34 42v67H23z", "#b8774f")}
      ${path("M87 111 112 66l34 37v16l-34-37-25 49z", "#99543f")}
      ${biscuit("M14 111 52 64q4-5 10 0l31 39-8 10-30-36-31 41z", "#754b3c")}
      ${biscuit("M77 100 106 46q5-7 11-1l40 45-9 10-35-38-26 46z", "#89533e")}
      ${icing("M15 110 53 64q4-5 8 0l24 29M78 99l30-53q4-5 8 0l40 45", 5.3)}
      ${icing("M25 115q5 4 9-7 6 3 9-7m51 1q6 3 9-8m26-15q2 12 9 10 3 9 9 8", 2.5)}
      ${pane("M112 78l9 9-9 9-9-9z", "M112 79v16m-8-8h16")}
      ${path("M47 117h7v23h-7zm20 0h7v23h-7zm54-2h6v24h-6zm15 0h6v24h-6z", "#58816a")}
      ${arched(51, 115, 19, 24)}${arched(125, 114, 13, 24)}
      ${door(86, 158, "#624d3c", 25, 32)}
      ${path("m55 82 2 7 7 2-7 2-2 7-2-7-7-2 7-2z", butter)}
      ${icing("M30 147q12-5 25 0t24 0m36 2q11-5 23 0")}
      ${crumbs("M35 120h.1m3 13h.1m38-15h.1m7 4h.1m20-14h.1m14 34h.1m-81 10h.1")}
      ${stringLights("M26 114q14-3 29-14 10 9 22 12m14-9q12-2 23-9 16 7 29 8", [[30,113],[40,110],[50,104],[61,105],[73,111],[94,103],[104,99],[122,98],[133,101],[142,102]])}
      ${candyCane(19, 135, .96)}${candyCane(152, 136, .9, -1)}
      ${gumdrops([[33,158,mint],[43,159,berry,.85],[121,158,honey,.7],[133,159,berry],[142,158,mint,.72]])}`,

    // Rounded confectionery, peppermint sign and stacked icing tiers.
    () => `${chimney(113, 52, 40)}
      ${biscuit("M27 109h114v51H27Z", "#ba764b")}
      ${biscuit("M20 105q8-27 30-36 5-26 33-27 24-1 34 25 30 6 33 38l-8 10H28z", "#a6604a")}
      ${path("M27 103q9-24 27-31 7-24 29-24 22 0 29 24 27 7 32 31z", "#bb7251")}
      ${icing("M21 104q9-25 30-35 6-26 32-26 25 0 34 25 27 8 32 37", 5.9)}
      ${icing("M48 73q5 10 11 4 6 9 12 1 7 8 13 0 6 8 13 0 7 8 12-2 6 7 12-4M29 103q8 9 15 1 7 10 15 1 8 10 16 1 8 10 16 0 8 9 16-1 7 9 15-1 8 7 17-1", 2.5)}
      ${peppermint(84, 63, 13)}
      ${square(36, 121, 21, 20)}${square(111, 121, 21, 20)}
      ${door(70, 158, jam, 28, 37)}
      ${icing("M31 149q8 7 16 0 8 7 16 0m43 0q8 7 16 0 8 7 16 0")}
      ${icing("M63 116q20-10 42 0", 2)}
      ${crumbs("M42 92h.1m7 4h.1m12-9h.1m21 9h.1m10-7h.1m16 6h.1m15-4h.1")}
      ${stringLights("M33 104q51 12 103 0", [[35,105],[48,107],[60,109],[72,110],[84,111],[96,110],[108,109],[120,107],[133,105]])}
      ${candyCane(21, 134, .96)}${candyCane(148, 134, .96, -1)}
      ${gumdrops([[37,158,berry],[48,159,honey,.86],[59,158,mint],[111,158,berry],[122,159,mint,.84],[134,158,honey]])}`,

    // Deep cranberry chalet with dormer, side lean-to and tiny wreath.
    () => `${chimney(42, 45, 34, 18)}
      ${biscuit("M29 104h98v23h25v33H29z", "#a45f43")}
      ${biscuit("M110 122l25-23 23 26-9 8-17-18-16 16z", "#784b40")}
      ${icing("M110 122l24-22 23 25", 4.2)}
      ${biscuit("M14 105 40 63h77l28 42q-16 12-32 5H27z", "#8e4840")}
      ${icing("M15 105 40 63h77l28 42", 5.8)}
      ${icing("M23 106q6 9 13 2 7 9 13 2 7 8 14 0 7 8 14 0 6 8 13 0 7 8 14 0 7 8 14 0 7 6 15-3", 2.4)}
      ${path("M50 74H43M37 84h14m-21 11h19m57-20h11m-8 10h15m-16 11h21", "none", "#c38462", 2)}
      ${biscuit("M56 101V72l23-21 24 21v29Z", "#bd8052")}
      ${icing("M53 73 78 49q1-2 3 0l25 24M56 101h47", 4.1)}
      ${arched(70, 72, 19, 20)}
      ${square(41, 121, 19, 18)}${square(102, 121, 17, 18)}
      ${arched(133, 132, 12, 15)}
      ${door(69, 158, "#865548", 24, 29)}
      ${oval(81, 138, 5.7, 5.9, "none", 'stroke="#7cb590" stroke-width="2.6" stroke-dasharray="2 1"')}
      ${path("m81 142-4 4m4-4 4 4", "none", berry, 2)}
      ${icing("M34 149h24m44 0h21m5 5h19")}
      ${crumbs("M34 128h.1m4 13h.1m23-3h.1m36-17h.1m24 2h.1m24 25h.1")}
      ${stringLights("M24 107q54 14 109 0", [[27,108],[40,111],[53,114],[66,115],[79,116],[92,115],[105,114],[118,112],[129,108]])}
      ${candyCane(21, 134, .94)}${candyCane(154, 139, .75, -1)}
      ${gumdrops([[36,158,honey],[46,159,mint,.74],[105,158,berry],[118,159,mint,.8],[140,159,honey,.7]])}`
  ];

  window.renderGingerbreadHouse = (variant) => {
    const index = Number.isInteger(variant) ? ((variant % scenes.length) + scenes.length) % scenes.length : 0;
    return `<svg class="gingerbread-house" viewBox="0 0 168 171" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
      ${oval(84, 162, 75, 6.8, "#476c61", 'opacity=".35"')}
      ${path("M9 161q10-5 23-4 9-4 20 0 23-4 37 0 22-4 36 0 12-1 24 2l9 3q-14 5-34 2-20 3-40 0-28 3-47 0-17 2-28-3z", "#c4ded1", "none", 1, 'class="house-snow"')}
      ${scenes[index]()}
      ${path("M11 165h11m7 1h8m78 0h12m13-1h11", "none", paper, 1, 'opacity=".58"')}
    </svg>`;
  };
})();

(() => {
  'use strict';

  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const motionToggle = document.getElementById('motion-toggle');
  const snowLayer = document.getElementById('snow-layer');

  if (themeToggle) {
    themeToggle.setAttribute('aria-pressed', String(root.dataset.theme === 'day'));
    themeToggle.addEventListener('click', () => {
      const day = root.dataset.theme !== 'day';
      root.dataset.theme = day ? 'day' : 'night';
      themeToggle.setAttribute('aria-pressed', String(day));
    });
  }

  if (motionToggle) {
    motionToggle.setAttribute('aria-pressed', String(root.dataset.motion === 'paused'));
    motionToggle.addEventListener('click', () => {
      const paused = root.dataset.motion !== 'paused';
      if (paused) {
        root.dataset.motion = 'paused';
      } else {
        delete root.dataset.motion;
      }
      motionToggle.setAttribute('aria-pressed', String(paused));
    });
  }

  if (!snowLayer) return;

  const flakes = document.createDocumentFragment();
  for (let index = 0; index < 42; index++) {
    const flake = document.createElement('span');
    const duration = 9 + Math.random() * 11;
    const sway = Math.random() * 30 - 15;
    const drift = sway + Math.random() * 20 - 10;
    flake.className = 'village-snowflake';
    // Interleave positions so the smaller mobile subset still spans the scene.
    flake.style.setProperty('--snow-x', `${(index * 61.8034) % 100}%`);
    flake.style.setProperty('--snow-size', `${(1.5 + Math.random() * 3.5).toFixed(2)}px`);
    flake.style.setProperty('--snow-opacity', (0.32 + Math.random() * 0.5).toFixed(2));
    flake.style.setProperty('--snow-sway', `${sway.toFixed(2)}px`);
    flake.style.setProperty('--snow-drift', `${drift.toFixed(2)}px`);
    flake.style.setProperty('--snow-duration', `${duration.toFixed(2)}s`);
    flake.style.setProperty('--snow-delay', `${(-Math.random() * duration).toFixed(2)}s`);
    flakes.append(flake);
  }
  snowLayer.append(flakes);
})();

(() => {
  "use strict";

  const row = document.getElementById("house-row");
  const card = document.getElementById("house-card");
  const heading = document.getElementById("house-name");
  const description = document.getElementById("house-description");
  const close = document.getElementById("close-card");
  const add = document.getElementById("add-house");
  const status = document.getElementById("village-status");
  const lane = document.getElementById("droid-lane");

  const neighbors = [
    ["Peppermint Post", "The postmaster seals each Guildmas letter with a dab of peppermint icing. The last delivery leaves just as the stars come out."],
    ["Molasses Mill", "The baker grinds toasted spice by the window. On snowy nights the whole lane smells of cinnamon."],
    ["Marshmallow Nook", "The chairs and the cushions are marshmallow. Guests are kindly asked to eat only the cushions."],
    ["Gumdrop Gable", "No two gumdrops on this roof are the same. The little green one over the door is considered lucky."],
    ["Cocoa Corner", "There is always another mug on the stove, and a tin of sugared orange peel for anyone who stays to chat."],
    ["Starlight Chalet", "A brass telescope points through the attic window. Someone has left a sketch of tonight's sky on the doorstep."]
  ];
  const newcomers = [
    ["Toffee Workshop", "A tiny tinkerer is fitting skates to the village delivery sled. The offcuts are delicious."],
    ["Spearmint Studio", "A painter mixes mint icing into a dozen shades of green. No one minds when the brushes get licked clean."],
    ["Clove Cottage", "Paper snowflakes hang in the windows. The smallest one was cut with a pair of sewing scissors."],
    ["Shortbread Stop", "Travelers come in to warm their mittens and leave with a shortbread star in each pocket."],
    ["Sugarplum Station", "Two neighbors meet here to swap recipes and wind the little clock above the door."],
    ["Frosted Fig House", "The fig jam on the windowsill is for the birds. The jar inside is for neighbors."]
  ];

  let selected = null;
  let added = 0;
  let available = [];

  card.setAttribute("role", "dialog");
  card.setAttribute("aria-labelledby", heading.id);
  card.setAttribute("aria-describedby", description.id);
  card.tabIndex = -1;

  function setExpanded(button, expanded) {
    button.classList.toggle("is-lit", expanded);
    button.setAttribute("aria-expanded", String(expanded));
    if (expanded) {
      button.setAttribute("aria-current", "true");
    } else {
      button.removeAttribute("aria-current");
    }
  }

  function hideHouse(restoreFocus) {
    if (!selected) return;
    const previous = selected;
    selected = null;
    setExpanded(previous, false);
    card.hidden = true;
    if (restoreFocus) previous.focus();
  }

  function showHouse(button, name, story) {
    if (selected === button) {
      hideHouse(true);
      return;
    }
    if (selected) setExpanded(selected, false);
    selected = button;
    heading.textContent = name;
    description.textContent = story;
    setExpanded(button, true);
    card.hidden = false;
    card.focus();
  }

  function appendHouse(name, story, variant) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "house-button";
    button.setAttribute("aria-label", name);
    button.setAttribute("aria-controls", card.id);
    button.setAttribute("aria-expanded", "false");

    const artwork = window.renderGingerbreadHouse(variant);
    if (typeof artwork === "string") {
      button.innerHTML = artwork;
    } else {
      button.append(artwork);
    }
    button.querySelectorAll("svg").forEach((svg) => {
      svg.setAttribute("aria-hidden", "true");
      svg.setAttribute("focusable", "false");
    });

    button.addEventListener("click", () => showHouse(button, name, story));
    row.append(button);
  }

  neighbors.forEach(([name, story], variant) => appendHouse(name, story, variant));

  add.addEventListener("click", () => {
    if (available.length === 0) available = newcomers.map((_, index) => index);
    const choice = Math.floor(Math.random() * available.length);
    const [variant] = available.splice(choice, 1);
    const [baseName, story] = newcomers[variant];
    const round = Math.floor(added / newcomers.length) + 1;
    const name = round === 1 ? baseName : `${baseName} ${round}`;
    appendHouse(name, story, variant);
    added += 1;
    status.textContent = `${name} joined the village.`;
  });

  close.addEventListener("click", () => hideHouse(true));
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || event.defaultPrevented || !selected) return;
    event.preventDefault();
    hideHouse(card.contains(document.activeElement) || document.activeElement === document.body);
  });

  lane.setAttribute("aria-hidden", "true");
  lane.innerHTML = `
    <div class="village-droid-track">
      <div class="village-droid-traveler">
        <svg class="village-droid-art" viewBox="0 0 64 72" aria-hidden="true" focusable="false">
          <ellipse cx="32" cy="66" rx="21" ry="3.5" fill="#34554f" fill-opacity=".28"/>
          <g fill="none" stroke="#263832" stroke-width="5.8" stroke-linecap="round">
            <path class="village-droid-foot village-droid-foot--far" d="M23 54l-1 10h7"/>
            <path class="village-droid-foot village-droid-foot--near" d="M39 54l1 10h7"/>
          </g>
          <g class="village-droid-body" stroke="#263832" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
            <path d="M19 44q-6 1-7 9m32-8q6 1 8 8" fill="none"/>
            <path d="M22 39q10-3 21 1l2 14q-11 8-25 1z" fill="#e7a96d"/>
            <path d="M25 48h4m6 0h4" stroke="#ffe8b7"/>
            <path d="M32 19l1-10" fill="none"/>
            <circle cx="33" cy="7" r="3.5" fill="#fbcb78"/>
            <path d="M19 30h-5v6h5m27-8h5v6h-5" fill="#e7a96d"/>
            <path d="M23 18q9-3 20-1 4 1 5 5l1 13q0 5-5 6-11 3-23 1-4-1-4-5l-1-12q0-5 7-7z" fill="#f3d798"/>
            <path d="M24 23q10-2 16-1 4 1 4 4l1 8q0 3-3 3-10 3-19 1-2 0-2-3l-1-8q0-3 4-4z" fill="#a8ddc9" stroke-width="1.5"/>
            <path d="M26 29v1m13-2v1m-9 3q3 3 6-1" fill="none" stroke-width="1.8"/>
            <path d="M18 40q15 3 28-1l1 5q-13 5-28 1zm6 6-5 10-5-3 5-8z" fill="#c65653" stroke-width="1.5"/>
            <path d="M23 42l3 3m7-2 2 2m7-4 1 2" stroke="#f7e4c2" stroke-width="1.4"/>
          </g>
        </svg>
      </div>
    </div>`;
})();
