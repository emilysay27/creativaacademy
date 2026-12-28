// ─── CREATIVA ACADEMY — SEASONAL DECORATIONS ─────────────────────────────────
// The website dresses itself for the season, every year, with no one having
// to change anything:
//   Dec 1 – Dec 27   Christmas        (garland, lights, ornaments, nativity)
//   Dec 28 – Jan 31  Winter wonderland (snowflakes, icy blues, snowy pines)
//   February         Valentine's       (hearts, blush and rose)
//   March – May      Spring            (blossoms, tulips, soft greens)
//   June – November  no decorations
//
// On every page: a banner under the green top bar, a decoration strip under
// the menu, seasonal dividers, a footer greeting and gentle falling snow,
// hearts or petals. Homepage: shapes hanging over the main photo, seasonal
// event cards and an illustration above the month's highlights (also on the
// calendar page).
//
// BANNER: shows the next school event from EVENTS (from 10 days before until
// the day itself); otherwise the season's own message. Add new events to
// EVENTS each month. To turn everything off, set enabled to false.
// People whose device asks for less motion get no animation and nothing falling.
// ─────────────────────────────────────────────────────────────────────────────
(function () {
  var enabled = true;

  var EVENTS = [
    { from: '2026-12-28', to: '2027-01-03', text: '✨ Happy New Year from all of us at Creativa! Winter break: school is closed through Friday,\u00a0Jan.\u00a01', link: 'See the January calendar', href: '/calendar/' },
    { date: '2027-01-06', text: '🚂 New Year\'s Train · Wednesday, Jan.\u00a06 · Come wearing a nice outfit' },
    { date: '2027-01-08', text: '🦁 Safari Scavenger Hunt · Friday,\u00a0Jan.\u00a08 · Wear your safari outfit' },
    { date: '2027-01-13', text: '📖 Storytelling with Susan the Librarian · Wednesday, Jan.\u00a013' },
    { date: '2027-01-14', text: '💯 100 Days of School · Thursday, Jan.\u00a014 · Dress up as a 100-year-old!' },
    { date: '2027-01-15', text: '🍎 No school for VPK · Friday,\u00a0Jan.\u00a015 · Teacher Planning Day' },
    { date: '2027-01-18', text: '🕊️ School is closed Monday, Jan.\u00a018 for Martin Luther King Jr. Day' },
    { date: '2027-01-20', text: '🧘 Yoga Class · Wednesday, Jan.\u00a020 · Friday shirt & comfy bottoms' },
    { date: '2027-01-27', text: '🎵 Music Class · Wednesday, Jan.\u00a027' },
    { date: '2027-01-29', text: '📚 Book Character Parade · Friday,\u00a0Jan.\u00a029 · Dress as your favorite book character!' }
  ];

  var now = new Date();
  var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  var mo = now.getMonth() + 1, md = mo * 100 + now.getDate();
  var key = (md >= 1201 && md <= 1227) ? 'christmas'
          : (md >= 1228 || md <= 131) ? 'winter'
          : mo === 2 ? 'valentine'
          : (mo >= 3 && mo <= 5) ? 'spring' : null;
  if (!enabled || !key) return;
  var GARLAND = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='24' viewBox='0 0 80 24'%3E%3Cline x1='-0.5' y1='11' x2='2.9' y2='6.0' stroke='%235C6B44' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='-0.8' y1='11' x2='2.3' y2='16.7' stroke='%236F7F52' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='3.6' y1='11' x2='9.7' y2='6.9' stroke='%236F7F52' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='2.6' y1='11' x2='6.2' y2='14.5' stroke='%235C6B44' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='6.9' y1='11' x2='10.0' y2='4.8' stroke='%236F7F52' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='6.6' y1='11' x2='10.4' y2='15.5' stroke='%236F7F52' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='8.2' y1='11' x2='13.6' y2='4.6' stroke='%235C6B44' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='8.4' y1='11' x2='13.2' y2='14.4' stroke='%236F7F52' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='11.0' y1='11' x2='15.2' y2='4.5' stroke='%236F7F52' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='12.7' y1='11' x2='17.7' y2='16.1' stroke='%236F7F52' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='14.9' y1='11' x2='18.5' y2='6.5' stroke='%234E5E3A' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='14.2' y1='11' x2='19.0' y2='19.0' stroke='%233F4F33' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='18.4' y1='11' x2='22.0' y2='4.6' stroke='%234E5E3A' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='17.8' y1='11' x2='21.6' y2='17.2' stroke='%236F7F52' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='20.4' y1='11' x2='25.1' y2='5.1' stroke='%235C6B44' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='21.8' y1='11' x2='25.2' y2='14.3' stroke='%235C6B44' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='23.6' y1='11' x2='28.9' y2='3.7' stroke='%234E5E3A' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='23.7' y1='11' x2='27.4' y2='16.3' stroke='%234E5E3A' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='26.7' y1='11' x2='30.0' y2='3.2' stroke='%236F7F52' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='27.5' y1='11' x2='34.3' y2='14.1' stroke='%236F7F52' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='29.6' y1='11' x2='33.3' y2='4.7' stroke='%234E5E3A' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='29.6' y1='11' x2='33.4' y2='16.2' stroke='%235C6B44' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='32.5' y1='11' x2='37.9' y2='7.2' stroke='%234E5E3A' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='32.7' y1='11' x2='37.5' y2='15.8' stroke='%236F7F52' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='37.0' y1='11' x2='42.3' y2='5.8' stroke='%235C6B44' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='35.8' y1='11' x2='39.7' y2='14.3' stroke='%234E5E3A' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='39.5' y1='11' x2='44.9' y2='3.1' stroke='%234E5E3A' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='39.1' y1='11' x2='44.4' y2='15.6' stroke='%234E5E3A' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='41.2' y1='11' x2='46.4' y2='4.1' stroke='%233F4F33' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='42.3' y1='11' x2='46.1' y2='15.0' stroke='%233F4F33' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='44.8' y1='11' x2='48.0' y2='5.9' stroke='%235C6B44' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='45.3' y1='11' x2='50.0' y2='15.1' stroke='%235C6B44' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='47.1' y1='11' x2='51.1' y2='6.8' stroke='%235C6B44' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='48.5' y1='11' x2='53.2' y2='15.3' stroke='%236F7F52' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='50.1' y1='11' x2='56.8' y2='5.2' stroke='%233F4F33' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='51.9' y1='11' x2='57.5' y2='18.4' stroke='%234E5E3A' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='54.0' y1='11' x2='57.4' y2='6.9' stroke='%235C6B44' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='53.7' y1='11' x2='59.3' y2='18.0' stroke='%236F7F52' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='57.6' y1='11' x2='62.7' y2='4.7' stroke='%236F7F52' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='56.7' y1='11' x2='61.2' y2='16.5' stroke='%236F7F52' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='60.9' y1='11' x2='66.6' y2='7.8' stroke='%235C6B44' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='60.5' y1='11' x2='64.6' y2='18.3' stroke='%235C6B44' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='63.4' y1='11' x2='68.2' y2='5.6' stroke='%233F4F33' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='63.9' y1='11' x2='67.7' y2='14.0' stroke='%235C6B44' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='65.0' y1='11' x2='71.5' y2='7.4' stroke='%233F4F33' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='66.8' y1='11' x2='72.0' y2='18.4' stroke='%235C6B44' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='68.3' y1='11' x2='73.8' y2='3.9' stroke='%233F4F33' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='69.8' y1='11' x2='74.6' y2='14.4' stroke='%234E5E3A' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='72.0' y1='11' x2='78.4' y2='5.0' stroke='%235C6B44' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='71.1' y1='11' x2='74.4' y2='18.4' stroke='%234E5E3A' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='74.6' y1='11' x2='79.0' y2='7.6' stroke='%233F4F33' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='74.8' y1='11' x2='80.9' y2='15.6' stroke='%235C6B44' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='78.5' y1='11' x2='84.9' y2='6.0' stroke='%234E5E3A' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='77.2' y1='11' x2='82.7' y2='18.4' stroke='%233F4F33' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='80.8' y1='11' x2='86.7' y2='5.8' stroke='%235C6B44' stroke-width='1.3' stroke-linecap='round'/%3E%3Cline x1='81.3' y1='11' x2='88.0' y2='16.4' stroke='%234E5E3A' stroke-width='1.3' stroke-linecap='round'/%3E%3Ccircle cx='22' cy='12' r='2.3' fill='%23A63D32'/%3E%3Ccircle cx='25' cy='13.5' r='2.3' fill='%23A63D32'/%3E%3Ccircle cx='21' cy='15' r='2.3' fill='%23A63D32'/%3E%3Ccircle cx='62' cy='12' r='2.3' fill='%23A63D32'/%3E%3Ccircle cx='65' cy='13.5' r='2.3' fill='%23A63D32'/%3E%3Ccircle cx='61' cy='15' r='2.3' fill='%23A63D32'/%3E%3Ccircle cx='42' cy='9' r='1.4' fill='%23D4A93A'/%3E%3C/svg%3E\")";
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ── Shapes ────────────────────────────────────────────────────────────────
  function svg(s, body) { return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" aria-hidden="true">' + body + '</svg>'; }
  var ICON = {
    snowflake: function (c, s) { return svg(s, '<g stroke="' + c + '" stroke-width="1.6" stroke-linecap="round" fill="none"><path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7"/><path d="M9.5 3.6 12 6l2.5-2.4M9.5 20.4 12 18l2.5 2.4M4.2 10.4l3.3-.9-.9-3.3M19.8 13.6l-3.3.9.9 3.3M4.2 13.6l3.3.9-.9 3.3M19.8 10.4l-3.3-.9.9-3.3"/></g>'); },
    heart: function (c, s) { return svg(s, '<path d="M12 21s-7.2-4.5-9.4-8.8C1 8.9 3 5.3 6.6 5.3c2 0 3.5 1.2 4.4 2.7h2c.9-1.5 2.4-2.7 4.4-2.7 3.6 0 5.6 3.6 4 6.9C19.2 16.5 12 21 12 21z" fill="' + c + '"/><path d="M7 8.6c-1 .3-1.7 1.2-1.8 2.3" stroke="#fff" stroke-width="1.3" stroke-linecap="round" fill="none" opacity=".6"/>'); },
    flower: function (c, s) { return svg(s, '<g fill="' + c + '"><circle cx="12" cy="6.6" r="4.1"/><circle cx="17.1" cy="10.4" r="4.1"/><circle cx="15.2" cy="16.4" r="4.1"/><circle cx="8.8" cy="16.4" r="4.1"/><circle cx="6.9" cy="10.4" r="4.1"/></g><circle cx="12" cy="12" r="3" fill="#E8C55A"/>'); },
    bauble: function (c, s) { return svg(s, '<circle cx="12" cy="13.6" r="9" fill="' + c + '"/><circle cx="8.8" cy="10.6" r="2.2" fill="#fff" opacity=".55"/><rect x="9.5" y="2" width="5" height="3.6" rx="1" fill="#C9A547"/>'); }
  };

  // ── Illustrations ─────────────────────────────────────────────────────────
  function art(label, body) { return '<svg class="sea-art" viewBox="0 0 240 130" width="240" height="130" role="img" aria-label="' + label + '">' + body + '</svg>'; }
  function tree(x, b, h, w) {
    return '<path d="M' + x + ' ' + (b - h) + ' L' + (x + w) + ' ' + (b - h * 0.45) + ' L' + (x + w * 0.55) + ' ' + (b - h * 0.45) + ' L' + (x + w * 1.25) + ' ' + b + ' L' + (x - w * 1.25) + ' ' + b + ' L' + (x - w * 0.55) + ' ' + (b - h * 0.45) + ' L' + (x - w) + ' ' + (b - h * 0.45) + 'Z" fill="#5C6B44"/>' +
      '<path d="M' + x + ' ' + (b - h) + ' L' + (x + w * 0.5) + ' ' + (b - h * 0.72) + ' Q' + x + ' ' + (b - h * 0.64) + ' ' + (x - w * 0.5) + ' ' + (b - h * 0.72) + 'Z" fill="#EEF3F7"/>' +
      '<path d="M' + (x - w * 0.55) + ' ' + (b - h * 0.45) + ' Q' + x + ' ' + (b - h * 0.36) + ' ' + (x + w * 0.55) + ' ' + (b - h * 0.45) + '" stroke="#EEF3F7" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<rect x="' + (x - 3) + '" y="' + b + '" width="6" height="7" fill="#7A6A4F"/>';
  }
  function tulip(x, top, c) {
    return '<path d="M' + x + ' ' + (top + 14) + ' V118" stroke="#5C6B44" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M' + x + ' 104 C' + (x - 16) + ' 98 ' + (x - 18) + ' 86 ' + (x - 14) + ' 78 C' + (x - 8) + ' 88 ' + (x - 4) + ' 96 ' + x + ' 104Z" fill="#7C8B5E"/>' +
      '<path d="M' + x + ' 110 C' + (x + 16) + ' 104 ' + (x + 18) + ' 92 ' + (x + 14) + ' 84 C' + (x + 8) + ' 94 ' + (x + 4) + ' 102 ' + x + ' 110Z" fill="#6F7F52"/>' +
      '<path d="M' + (x - 11) + ' ' + top + ' L' + (x - 5) + ' ' + (top + 7) + ' L' + x + ' ' + (top - 2) + ' L' + (x + 5) + ' ' + (top + 7) + ' L' + (x + 11) + ' ' + top + ' C' + (x + 12) + ' ' + (top + 14) + ' ' + (x + 7) + ' ' + (top + 19) + ' ' + x + ' ' + (top + 19) + ' C' + (x - 7) + ' ' + (top + 19) + ' ' + (x - 12) + ' ' + (top + 14) + ' ' + (x - 11) + ' ' + top + 'Z" fill="' + c + '"/>';
  }
  var ART = {
    christmas: '<svg class="sea-art" viewBox="0 0 240 130" width="240" height="130" role="img" aria-label="Nativity scene">' +
    '<g stroke="#C9A547" stroke-width="1.4" stroke-linecap="round" opacity=".8"><line x1="120" y1="2" x2="120" y2="8"/><line x1="104" y1="14" x2="110" y2="14"/><line x1="130" y1="14" x2="136" y2="14"/><line x1="109" y1="4" x2="113" y2="8"/><line x1="131" y1="4" x2="127" y2="8"/></g>' +
    '<path d="M120 5 L123 12 L130 14 L123 16 L120 24 L117 16 L110 14 L117 12Z" fill="#C9A547"/>' +
    '<g stroke="#5C6B44" stroke-linecap="round" fill="none"><path d="M46 62 L120 30 L194 62" stroke-width="5"/><path d="M60 56 V118 M180 56 V118" stroke-width="4"/><path d="M30 119 H210" stroke-width="2.5"/>' +
    '<path d="M172 52 V118 M172 52 c0-7 9-7 9 0" stroke-width="2.4"/></g>' +
    '<g fill="#5C6B44" stroke="#F7F4EC" stroke-width="2" stroke-linejoin="round">' +
    '<path d="M96 88 C88 92 84 106 82 118 H106 C105 106 103 94 96 88Z"/>' +
    '<path d="M89 80 C86 70 94 64 100 68 C104 72 104 80 101 86 C99 92 104 100 106 108 C98 104 92 96 89 80Z"/>' +
    '<circle cx="98" cy="76" r="5.2"/>' +
    '<path d="M150 74 C140 80 138 100 137 118 H164 C163 100 161 80 150 74Z"/>' +
    '<circle cx="150" cy="65" r="6"/><path d="M143 64 C143 55 157 55 157 64 L158 72 L142 72Z"/>' +
    '<path d="M158 84 L170 80" stroke="#5C6B44" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M108 104 H134 L129 115 H113Z"/></g>' +
    '<path d="M112 115 L108 120 M130 115 L134 120" stroke="#5C6B44" stroke-width="2.5" stroke-linecap="round"/>' +
    '<ellipse cx="121" cy="101" rx="10" ry="4.2" fill="#F1E6C8" stroke="#5C6B44" stroke-width="1.2"/><circle cx="112" cy="99.5" r="3.6" fill="#F1E6C8" stroke="#5C6B44" stroke-width="1.2"/>' +
    '<circle cx="112" cy="99.5" r="6.8" fill="none" stroke="#C9A547" stroke-width="1.2"/></svg>',
    winter: art('Snowy pine trees under the moon',
      '<circle cx="186" cy="26" r="13" fill="#B8D6EC"/><circle cx="192" cy="21" r="12" fill="#F7F4EC"/>' +
      '<g fill="#C9A547"><circle cx="58" cy="18" r="1.6"/><circle cx="150" cy="12" r="1.3"/><circle cx="210" cy="52" r="1.2"/><circle cx="34" cy="44" r="1.2"/></g>' +
      '<g fill="#A7CBE6"><circle cx="90" cy="20" r="2"/><circle cx="122" cy="34" r="1.6"/><circle cx="70" cy="52" r="1.4"/><circle cx="168" cy="58" r="1.8"/><circle cx="44" cy="76" r="1.5"/><circle cx="204" cy="86" r="1.6"/></g>' +
      tree(120, 104, 74, 22) + tree(82, 108, 52, 16) + tree(158, 108, 58, 17) +
      '<path d="M22 118 C60 104 92 110 120 112 C150 114 182 104 218 118Z" fill="#EAF3FA" stroke="#B8D6EC" stroke-width="1.5"/>'),
    valentine: art('Two hearts',
      '<path d="M40 70 C70 40 170 40 200 70" stroke="#C9A547" stroke-width="1.4" fill="none" stroke-dasharray="2 5" stroke-linecap="round"/>' +
      '<g transform="translate(78 26) scale(3.4)">' + '<path d="M12 21s-7.2-4.5-9.4-8.8C1 8.9 3 5.3 6.6 5.3c2 0 3.5 1.2 4.4 2.7h2c.9-1.5 2.4-2.7 4.4-2.7 3.6 0 5.6 3.6 4 6.9C19.2 16.5 12 21 12 21z" fill="#EBA3B5"/>' + '</g>' +
      '<g transform="translate(128 46) scale(2.4)">' + '<path d="M12 21s-7.2-4.5-9.4-8.8C1 8.9 3 5.3 6.6 5.3c2 0 3.5 1.2 4.4 2.7h2c.9-1.5 2.4-2.7 4.4-2.7 3.6 0 5.6 3.6 4 6.9C19.2 16.5 12 21 12 21z" fill="#F8D3DC" stroke="#F7F4EC" stroke-width=".8"/>' + '</g>' +
      '<g fill="#C9A547"><path d="M60 30 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z"/><path d="M190 24 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5z"/><path d="M196 96 l1.2 3 3 1.2 -3 1.2 -1.2 3 -1.2 -3 -3 -1.2 3 -1.2z"/></g>'),
    spring: art('Tulips in bloom',
      '<circle cx="196" cy="28" r="12" fill="#F2D98B"/>' +
      '<g fill="#E59AB0" opacity=".8"><circle cx="54" cy="30" r="2.2"/><circle cx="160" cy="22" r="1.8"/><circle cx="34" cy="62" r="1.6"/></g>' +
      tulip(84, 66, '#E59AB0') + tulip(120, 48, '#D9677F') + tulip(156, 62, '#E8C55A') +
      '<path d="M30 119 H210" stroke="#7C8B5E" stroke-width="2.5" stroke-linecap="round"/>')
  };

  // ── Seasons ───────────────────────────────────────────────────────────────
  var SEASONS = {
    christmas: {
      banner: { bg: '#3F4F33', fg: '#F3EBD3', link: '#C9A547', text: '🎄 Merry Christmas from all of us at Creativa!', linkText: 'See the calendar', href: '/calendar/' },
      strip: 'garland', bulbs: ['#C0392B', '#C9A547', '#4E7A3A', '#F1E6C8'],
      fall: { glyphs: ['❄'], colors: ['#A9BCCB'] },
      divider: '<svg viewBox="0 0 40 22" width="34" height="19" aria-hidden="true">' +
    '<path d="M20 12C15 5 7 4 2 8c4 1 4 4 2 6 5-2 10 0 16-2z" fill="#5C6B44"/>' +
    '<path d="M20 12c5-7 13-8 18-4-4 1-4 4-2 6-5-2-10 0-16-2z" fill="#6F7F52"/>' +
    '<circle cx="17.5" cy="11.5" r="2.6" fill="#A63D32"/><circle cx="22.5" cy="11.5" r="2.6" fill="#A63D32"/>' +
    '<circle cx="20" cy="7.8" r="2.6" fill="#B84A3E"/></svg>',
      hang: [[70, 'bauble', '#A63D32', 30], [120, 'bauble', '#C9A547', 24], [45, 'bauble', '#5C6B44', 26], [95, 'bauble', '#A63D32', 20]],
      cards: ['#A63D32', '#C9A547', '#5C6B44'], hl: '#3F4F33', hlAccent: '#C9A547',
      foot: 'Merry Christmas & Happy New Year from the Creativa family', footColor: '#A63D32'
    },
    winter: {
      banner: { bg: '#DCEAF5', fg: '#3B4430', link: '#3F6C8F', text: '❄️ Wishing you a cozy winter from all of us at Creativa', linkText: 'See this month\'s calendar', href: '/calendar/' },
      strip: { icon: 'snowflake', colors: ['#8FBCDD', '#B8D6EC', '#C9A547', '#A7CBE6'], size: 22 },
      fall: { glyphs: ['❄', '❅', '•'], colors: ['#9CC3E0', '#BFD9EC', '#A7CBE6'] },
      divider: ICON.snowflake('#7FB0D6', 18),
      hang: [[70, 'snowflake', '#8FBCDD', 30], [120, 'snowflake', '#C9A547', 22], [45, 'snowflake', '#B8D6EC', 26], [95, 'snowflake', '#A7CBE6', 20]],
      cards: ['#9CC3E0', '#C9A547', '#C6DDEE'], hl: '#DCEAF5', hlAccent: '#3F6C8F', hlText: '#3B4430',
      foot: 'Wishing you a cozy winter from the Creativa family', footColor: '#4D7FA6'
    },
    valentine: {
      banner: { bg: '#F8DDE4', fg: '#3B4430', link: '#A8445A', text: '💕 Happy Valentine\'s month from all of us at Creativa!', linkText: 'See this month\'s calendar', href: '/calendar/' },
      strip: { icon: 'heart', colors: ['#EBA3B5', '#F5C9D4', '#C9A547', '#E48CA3'], size: 20 },
      fall: { glyphs: ['♥', '❤'], colors: ['#F2B8C6', '#EBA3B5', '#F8D3DC'] },
      divider: ICON.heart('#E48CA3', 16),
      hang: [[70, 'heart', '#EBA3B5', 30], [120, 'heart', '#F5C9D4', 24], [45, 'heart', '#C9A547', 22], [95, 'heart', '#E48CA3', 20]],
      cards: ['#EBA3B5', '#C9A547', '#F5C9D4'], hl: '#F8DDE4', hlAccent: '#A8445A', hlText: '#3B4430',
      foot: 'With love from the Creativa family', footColor: '#C2566E'
    },
    spring: {
      banner: { bg: '#E9EFE0', fg: '#3B4430', link: '#5C6B44', text: '🌷 Happy spring from Creativa! Now enrolling for 2027–2028', linkText: 'Schedule a tour', href: '/tour/' },
      strip: { icon: 'flower', colors: ['#E59AB0', '#F2D98B', '#D9677F', '#C9D6A8'], size: 20 },
      fall: { glyphs: ['✿', '❀', '•'], colors: ['#E59AB0', '#F3C7CF', '#E8C55A'] },
      divider: ICON.flower('#E59AB0', 18),
      hang: [[70, 'flower', '#E59AB0', 30], [120, 'flower', '#E8C55A', 24], [45, 'flower', '#D9677F', 24], [95, 'flower', '#C9D6A8', 20]],
      cards: ['#E59AB0', '#E8C55A', '#7C8B5E'], hl: '#5C6B44', hlAccent: '#F2D98B',
      foot: 'Happy spring from the Creativa family', footColor: '#7C8B5E'
    }
  };
  var S = SEASONS[key];

  function iso(dt) { return dt.getFullYear() + '-' + ('0' + (dt.getMonth() + 1)).slice(-2) + '-' + ('0' + dt.getDate()).slice(-2); }
  function parse(t) { var p = t.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function pickBanner() {
    var t = iso(today), i, e;
    for (i = 0; i < EVENTS.length; i++) { e = EVENTS[i]; if (e.from && t >= e.from && t <= e.to) return e; }
    for (i = 0; i < EVENTS.length; i++) {
      e = EVENTS[i]; if (!e.date) continue;
      var days = Math.round((parse(e.date) - today) / 864e5);
      if (days >= 0 && days <= 10) return { text: e.text, link: 'See the calendar', href: '/calendar/' };
    }
    return { text: S.banner.text, link: S.banner.linkText, href: S.banner.href };
  }

  // ── Styles ────────────────────────────────────────────────────────────────
  var b = S.banner;
  var css =
    '.sea-banner{background:' + b.bg + ';color:' + b.fg + ';text-align:center;font-size:13px;letter-spacing:.05em;padding:8px 16px;border-bottom:1px solid rgba(201,165,71,.4)}' +
    '.sea-banner a{color:' + b.link + ';border-bottom:1px solid currentColor;margin-left:8px;white-space:nowrap}' +
    '.sea-strip{position:absolute;left:0;right:0;bottom:-38px;height:44px;overflow:hidden;pointer-events:none;z-index:1}' +
    '.sea-strip.garland{background:' + GARLAND + ' repeat-x 0 0/128px 38px}' +
    '.sea-strip.wire::before{content:"";position:absolute;left:0;right:0;top:3px;height:1px;background:rgba(59,68,48,.28)}' +
    '.sea-strip .bulb{position:absolute;top:15px;width:9px;height:13px;border-radius:50%/40% 40% 60% 60%}' +
    '.sea-strip .bulb::before{content:"";position:absolute;top:-2px;left:2px;width:3px;height:3px;background:#5d6352;border-radius:1px}' +
    '.sea-strip .item{position:absolute;top:3px;display:flex;flex-direction:column;align-items:center}' +
    '.sea-strip .item::before{content:"";width:1px;height:8px;background:rgba(59,68,48,.28)}' +
    'header:has(nav.open) .sea-strip{display:none}' +
    '@keyframes seaTwinkle{0%,100%{opacity:1;filter:brightness(1.12)}50%{opacity:.45;filter:brightness(.85)}}' +
    '@keyframes seaSway{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}' +
    '.divider span.sea-div{display:inline-flex;font-size:0}' +
    '.sea-hangers{position:absolute;top:0;right:7%;display:flex;gap:26px;pointer-events:none;z-index:2}' +
    '.sea-hang{display:flex;flex-direction:column;align-items:center;transform-origin:top center}' +
    '.sea-hang::before{content:"";width:2px;height:var(--h);background:rgba(201,165,71,.85)}' +
    '.sea-hang svg{display:block;margin-top:-2px;filter:drop-shadow(0 5px 8px rgba(0,0,0,.25))}' +
    '@keyframes seaSwing{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}' +
    '.month-events .event-card{border-top:3px solid ' + S.cards[0] + '}' +
    '.month-events .event-card:nth-child(3n+2){border-top-color:' + S.cards[1] + '}' +
    '.month-events .event-card:nth-child(3n){border-top-color:' + S.cards[2] + '}' +
    '.month-events .event-card.highlight{background:' + S.hl + ';border-top-color:' + S.hlAccent + '}' +
    '.month-events .event-card.highlight .event-date{color:' + S.hlAccent + '}' +
    (S.hlText ? '.month-events .event-card.highlight,.month-events .event-card.highlight .event-body h4{color:' + S.hlText + '}.month-events .event-card.highlight .event-body p{color:rgba(59,68,48,.78)}' : '') +
    '.sea-foot{font-family:"Playfair Display",serif;font-style:italic;color:' + S.footColor + ';font-size:17px;margin-top:10px}' +
    '.sea-art{display:block;margin:0 auto 14px;max-width:62vw;height:auto}' +
    '.sea-fall{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:40}' +
    '.sea-fall i{position:absolute;top:-24px;font-style:normal;line-height:1;user-select:none;animation:seaFall linear infinite}' +
    '@keyframes seaFall{0%{transform:translate3d(0,-24px,0) rotate(0)}100%{transform:translate3d(var(--drift),105vh,0) rotate(200deg)}}' +
    '@media(max-width:700px){.sea-hangers{gap:18px;right:5%}.sea-banner{font-size:12px}}';
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  function start() {
    // 1. Banner under the green top bar
    var top = document.querySelector('.topbar');
    if (top) {
      var msg = pickBanner();
      var bn = document.createElement('div');
      bn.className = 'sea-banner';
      bn.textContent = msg.text;
      if (msg.link) {
        var a = document.createElement('a');
        a.href = msg.href || '/calendar/';
        a.textContent = msg.link + ' →';
        bn.appendChild(a);
      }
      top.parentNode.insertBefore(bn, top.nextSibling);
    }

    // 2. Decoration strip under the menu
    var header = document.querySelector('header');
    if (header) {
      var g = document.createElement('div');
      g.setAttribute('aria-hidden', 'true');
      var width = Math.max(window.innerWidth, 1400), i, el;
      if (S.strip === 'garland') {
        g.className = 'sea-strip garland';
        for (i = 0; i < Math.ceil(width / 48); i++) {
          el = document.createElement('span');
          el.className = 'bulb';
          var c = S.bulbs[i % S.bulbs.length];
          el.style.left = (i * 48 + 18) + 'px';
          el.style.background = c;
          el.style.boxShadow = '0 0 7px ' + c;
          if (!reduce) el.style.animation = 'seaTwinkle ' + (1.6 + (i % 5) * 0.35) + 's ease-in-out ' + ((i * 0.37) % 2) + 's infinite';
          g.appendChild(el);
        }
      } else {
        g.className = 'sea-strip wire';
        for (i = 0; i < Math.ceil(width / 58); i++) {
          el = document.createElement('span');
          el.className = 'item';
          el.style.left = (i * 58 + 20) + 'px';
          el.innerHTML = ICON[S.strip.icon](S.strip.colors[i % S.strip.colors.length], S.strip.size - (i % 3 === 1 ? 5 : 0));
          if (!reduce) el.style.animation = 'seaTwinkle ' + (2.2 + (i % 4) * 0.4) + 's ease-in-out ' + ((i * 0.41) % 2) + 's infinite';
          g.appendChild(el);
        }
      }
      header.appendChild(g);
    }

    // 3. Seasonal dividers instead of ❦
    document.querySelectorAll('.divider span').forEach(function (sp) {
      if (sp.textContent.trim() === '❦') { sp.classList.add('sea-div'); sp.innerHTML = S.divider; }
    });

    // 4. Shapes hanging over the homepage photo
    var hero = document.querySelector('.hero-img');
    if (hero) {
      var o = document.createElement('div');
      o.className = 'sea-hangers';
      o.setAttribute('aria-hidden', 'true');
      S.hang.forEach(function (h, k) {
        var e = document.createElement('div');
        e.className = 'sea-hang';
        e.style.setProperty('--h', h[0] + 'px');
        e.innerHTML = ICON[h[1]](h[2], h[3]);
        if (!reduce) e.style.animation = 'seaSwing ' + (3.2 + k * 0.6) + 's ease-in-out ' + (-k * 0.9) + 's infinite';
        o.appendChild(e);
      });
      hero.appendChild(o);
    }

    // 5. Footer greeting
    var tag = document.querySelector('footer .tag');
    if (tag) {
      var f = document.createElement('div');
      f.className = 'sea-foot';
      f.textContent = S.foot;
      tag.parentNode.insertBefore(f, tag.nextSibling);
    }

    // 6. Illustration above the month's highlights and on the calendar page
    [document.querySelector('.month-events .eyebrow'), location.pathname.indexOf('/calendar') === 0 ? document.querySelector('.page-hero .eyebrow') : null]
      .forEach(function (el) { if (el) el.insertAdjacentHTML('beforebegin', ART[key]); });

    // 7. Gentle falling snow, hearts or petals
    if (reduce) return;
    var fall = document.createElement('div');
    fall.className = 'sea-fall';
    fall.setAttribute('aria-hidden', 'true');
    var count = window.innerWidth < 700 ? 12 : (key === 'valentine' ? 18 : 24);
    for (var j = 0; j < count; j++) {
      var fl = document.createElement('i');
      fl.textContent = S.fall.glyphs[j % S.fall.glyphs.length];
      fl.style.color = S.fall.colors[j % S.fall.colors.length];
      fl.style.left = (Math.random() * 100) + 'vw';
      fl.style.fontSize = (9 + Math.random() * 11) + 'px';
      fl.style.opacity = (0.35 + Math.random() * 0.4).toFixed(2);
      fl.style.setProperty('--drift', (Math.random() * 120 - 60).toFixed(0) + 'px');
      fl.style.animationDuration = (11 + Math.random() * 12).toFixed(1) + 's';
      fl.style.animationDelay = (-Math.random() * 20).toFixed(1) + 's';
      fall.appendChild(fl);
    }
    document.body.appendChild(fall);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
