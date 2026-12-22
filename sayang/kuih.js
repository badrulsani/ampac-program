/* Enam watak kuih, dilukis sebagai SVG. kuih(i) memulangkan teks SVG. */
function kuih(i, w) {
  var I = "#3A1A1F";
  function muka(x, y, k) {
    k = k || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' +
      '<ellipse cx="-13" cy="5" rx="4.5" ry="3" fill="#F2788A" opacity=".65"/><ellipse cx="13" cy="5" rx="4.5" ry="3" fill="#F2788A" opacity=".65"/>' +
      '<circle cx="-7" cy="0" r="2.6" fill="' + I + '"/><circle cx="7" cy="0" r="2.6" fill="' + I + '"/><circle cx="-6" cy="-1" r=".9" fill="#fff"/><circle cx="8" cy="-1" r=".9" fill="#fff"/>' +
      '<path d="M-4 4q4 5 8 0" fill="none" stroke="' + I + '" stroke-width="2" stroke-linecap="round"/></g>';
  }
  var b = '<ellipse cx="70" cy="106" rx="50" ry="6" fill="#000" opacity=".12"/>', s = "", n;
  if (i === 0) { // onde-onde
    var bola = function (x, y, r) {
      var k = "";
      for (n = 0; n < 16; n++) { var t = n * 2.4, q = r * Math.sqrt((n + .5) / 16) * .92; if (n > 4 || r < 24) k += '<path d="M' + (x + q * Math.cos(t) - 2.5).toFixed(1) + ' ' + (y + q * Math.sin(t)).toFixed(1) + 'l5 ' + (n % 2 ? 2 : -2) + '" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>'; }
      return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#6DB04A"/><path d="M' + (x - r) + ' ' + y + 'a' + r + ' ' + r + ' 0 0 0 ' + 2 * r + ' 0q-' + r + ' ' + r * .9 + ' -' + 2 * r + ' 0" fill="#4F8F33"/>' + k;
    };
    s = bola(36, 84, 20) + bola(105, 85, 19) + bola(70, 62, 34) + '<circle cx="70" cy="64" r="19" fill="#6DB04A"/>' + muka(70, 62, 1.1);
  } else if (i === 1) { // kuih lapis
    var w1 = ["#E2476B", "#FFF3F1", "#F39BAE", "#FFF3F1", "#E2476B", "#FFF3F1", "#F39BAE"];
    s = '<path d="M24 36l18-14h78l-18 14z" fill="#F0607F"/><path d="M102 36l18-14v66l-18 16z" fill="#B93654"/>';
    for (n = 0; n < 7; n++) s += '<rect x="24" y="' + (36 + n * 9.7).toFixed(1) + '" width="78" height="9.9" fill="' + w1[n] + '"/>';
    s += '<rect x="38" y="54" width="50" height="27" rx="13" fill="#FFF3F1"/>' + muka(63, 65, 1.1);
  } else if (i === 2) { // seri muka
    s = '<path d="M20 44l20-16h84l-20 16z" fill="#8CCB5E"/><path d="M104 44l20-16v26l-20 16z" fill="#4E8F34"/><path d="M104 70l20-16v32l-20 18z" fill="#D9D2C2"/>' +
      '<rect x="20" y="44" width="84" height="27" fill="#6DB648"/><rect x="20" y="70" width="84" height="34" fill="#FBF7EC"/>';
    for (n = 0; n < 14; n++) s += '<ellipse cx="' + (26 + (n * 23) % 74) + '" cy="' + (77 + (n * 11) % 23) + '" rx="3.4" ry="1.7" transform="rotate(' + n * 37 + ' ' + (26 + (n * 23) % 74) + ' ' + (77 + (n * 11) % 23) + ')" fill="#E9E1CC"/>';
    s += muka(62, 57, 1.1);
  } else if (i === 3) { // karipap
    s = '<path d="M12 92C14 48 40 26 70 26s56 22 58 66q-58 16-116 0z" fill="#E9A544"/><path d="M12 92q58 16 116 0-2-10-5-19-52 22-106 0-4 9-5 19z" fill="#CC7F27"/>';
    for (n = 0; n < 11; n++) { var u = Math.PI * (1 - n / 10), x = 70 + 57 * Math.cos(u), y = 88 - 61 * Math.sin(u); s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="8.5" fill="#F3BC62" stroke="#C97C24" stroke-width="2"/>'; }
    s += '<path d="M22 90C26 56 46 38 70 38s44 18 48 52q-48 12-96 0z" fill="#EFAF50"/>' + muka(70, 68, 1.25);
  } else if (i === 4) { // kuih koci
    s = '<path d="M70 14L18 100q52 10 104 0z" fill="#3E8E4B"/><path d="M70 14l52 86q-20 4-40 5z" fill="#2C6E39"/><path d="M70 14L48 104q-16-1-30-4z" fill="#56A85F"/>' +
      '<path d="M62 30l-26 66M70 30v72M78 30l24 68" stroke="#24592F" stroke-width="1.4" opacity=".45" fill="none"/>' +
      '<path d="M46 60q24 12 49 0l4 8q-28 13-57 0z" fill="#E9CF8D"/><circle cx="70" cy="68" r="6" fill="#D8B765"/><rect x="47" y="76" width="46" height="24" rx="12" fill="#8CCB84"/>' + muka(70, 86, 1.05);
  } else { // pulut panggang
    s = '<g transform="rotate(-8 70 66)"><rect x="12" y="44" width="116" height="46" rx="10" fill="#4C9A50"/><rect x="12" y="72" width="116" height="18" rx="9" fill="#357A3C"/>' +
      '<rect x="34" y="40" width="72" height="54" rx="8" fill="#6DB35F"/><path d="M42 41l-4 52M98 41l4 52" stroke="#3B2A18" stroke-width="5" opacity=".55" stroke-linecap="round"/>' +
      '<path d="M20 46v42M120 46v42" stroke="#C79A4B" stroke-width="3" stroke-linecap="round"/><ellipse cx="128" cy="67" rx="6" ry="17" fill="#FBF3DC"/><circle cx="129" cy="67" r="5" fill="#D9822B"/>' + muka(70, 66, 1.25) + '</g>' +
      '<path d="M50 24c-6-7 5-9 0-16M70 20c-6-7 5-9 0-16M90 24c-6-7 5-9 0-16" stroke="#C9CCD3" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 114" width="' + (w || 140) + '" height="' + Math.round((w || 140) * 114 / 140) + '" aria-hidden="true">' + b + s + '</svg>';
}
