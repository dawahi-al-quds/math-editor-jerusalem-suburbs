/* محوَّل إلى صيغة JavaScript قديمة (ES5) ليعمل على محرك وورد ٢٠١٩ القديم
   وعلى كل الإصدارات. لا تُدخل صيغاً حديثة هنا دون إعادة التحويل. */
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _callSpread(a, e, l) { return a.apply(e, l); }
function _toConsumableArray(t) { var m = _iterableToArray(t); return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(r) { for (var t = 1; t < arguments.length; t++) { var o = null != arguments[t] ? arguments[t] : {}; t % 2 ? ownKeys(Object(o), !0).forEach(function (t) { _defineProperty(r, t, o[t]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(o)) : ownKeys(Object(o)).forEach(function (e) { Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(o, e)); }); } return r; }
function _defineProperty(r, t, o) { return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : r[t] = o, r; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
/* النسخة الإنجليزية — Math Writer. لا يعمل شيء من هذا الملف في النسخة العربية سوى زر تبديل اللغة. */
(function (_find) {
  'use strict';

  var lang = 'ar';
  var q = (location.search.match(/[?&]lang=(ar|en)/) || [])[1];
  /* داخل Word/PowerPoint التطبيق بالعربي دائماً، مهما كانت لغة واجهة الوورد
     أو لغة محفوظة من الويب. الإنجليزية للويب فقط عند طلبها صراحة. */
  var inOffice = /[?&](word|dialog)=1(&|$)/.test(location.search);
  try {
    lang = inOffice ? 'ar' : q || localStorage.getItem('lang') || 'ar';
    if (q && !inOffice) localStorage.setItem('lang', q);
  } catch (e) {
    lang = inOffice ? 'ar' : q || 'ar';
  }
  var EN = lang === 'en';
  window.kmLang = lang;
  var sw = document.createElement('button');
  sw.type = 'button';
  sw.id = 'lang-switch';
  sw.className = 'no';
  sw.textContent = EN ? 'العربية' : 'English';
  sw.dataset.ar = sw.textContent;
  sw.style.cssText = 'float:inline-end;min-height:36px;font-size:.95rem;padding:0 14px';
  sw.onclick = function () {
    var to = EN ? 'ar' : 'en';
    try {
      localStorage.setItem('lang', to);
    } catch (e) {}
    /* بلا URL/searchParams: المحرك القديم لا يعرفهما */
    var u = location.href;
    if (/[?&]lang=(ar|en)/.test(u)) u = u.replace(/([?&]lang=)(ar|en)/, '$1' + to);else u += (u.indexOf('?') > -1 ? '&' : '?') + 'lang=' + to;
    location.replace(u);
  };
  if (!inOffice) document.querySelector('h1').before(sw);
  if (!EN) return;

  /* ───────── رموز المعادلة ───────── */
  var TOK = {
    'أ': 'a',
    'ب': 'b',
    'جـ': 'c',
    'د': 'd',
    'هـ': 'h',
    'و': 'w',
    'ز': 'z',
    'ح': 'T',
    'ط': 'N',
    'ي': 'y',
    'ك': 'k',
    'ل': 'l',
    'م': 'm',
    'ن': 'n',
    'س': 'x',
    'ع': 'u',
    'ف': 'f',
    'ص': 'y',
    'ق': 'f',
    'ر': 'r',
    'ش': 'U',
    'ت': 't',
    'ث': 's',
    'خ': 'p',
    'ذ': 'q',
    'ض': 'g',
    'ظ': 'v',
    'غ': 'o',
    'قَ': 'f′',
    'قً': 'f″',
    'ء': 'd',
    'جا': 'sin',
    'جتا': 'cos',
    'ظا': 'tan',
    'قا': 'sec',
    'قتا': 'csc',
    'ظتا': 'cot',
    'جا⁻¹': 'sin⁻¹',
    'جتا⁻¹': 'cos⁻¹',
    'ظا⁻¹': 'tan⁻¹',
    'لو': 'log',
    'لط': 'ln',
    'لن': 'ln',
    'نها': 'lim',
    'نق': 'r',
    'دص': 'dy',
    'دس': 'dx',
    'ص+': 'Z⁺',
    'ص−': 'Z⁻',
    'مم': 'mm',
    'سم': 'cm',
    'دسم': 'dm',
    'كم': 'km',
    'غم': 'g',
    'كغم': 'kg',
    'طن': 't',
    'لتر': 'L',
    'مل': 'mL',
    '،': ',',
    '؛': ';',
    '٪': '%',
    'صفر': '0',
    'المقابل': 'opposite',
    'المجاور': 'adjacent',
    'الوتر': 'hypotenuse'
  };
  var tok = function tok(v) {
    return Object.prototype.hasOwnProperty.call(TOK, v) ? TOK[v] : v;
  };
  var _latin = function latin(a) {
    return a.map(function (n) {
      return n.t === 'x' ? _objectSpread(_objectSpread({}, n), {}, {
        v: tok(n.v)
      }) : n.s ? _objectSpread(_objectSpread({}, n), {}, {
        s: n.s.map(_latin)
      }) : n;
    });
  };
  window.kmLatin = _latin;

  /* ───────── نصوص الواجهة ───────── */
  var D = {};
  "\n\u062E\u0637\u0651\u0627\u0637 \u0627\u0644\u0631\u064A\u0627\u0636\u064A\u0627\u062A=Math Writer|\u0623. \u0639\u0628\u062F \u0639\u0645\u0627\u0631=Abd Ammar|\u062E\u0637\u0651\u0627\u0637 \u0627\u0644\u0631\u064A\u0627\u0636\u064A\u0627\u062A \u2014 \u0623. \u0639\u0628\u062F \u0639\u0645\u0627\u0631=Math Writer \u2014 Abd Ammar|\u062E\u0637\u0651\u0627\u0637 \u0627\u0644\u0631\u064A\u0627\u0636\u064A\u0627\u062A \u2013 \u0623. \u0639\u0628\u062F \u0639\u0645\u0627\u0631=Math Writer \u2014 Abd Ammar\n\u0645\u0639\u0627\u062F\u0644\u0629 \u062C\u062F\u064A\u062F\u0629=New equation|\u0648\u0631\u0642\u0629 \u0627\u0644\u0639\u0645\u0644=Worksheet|\u0623\u062F\u0631\u062C \u0641\u064A \u0648\u0631\u0642\u0629 \u0627\u0644\u0639\u0645\u0644=Add to worksheet|\u062D\u0641\u0638 \u0641\u064A \u0645\u0639\u0627\u062F\u0644\u0627\u062A\u064A=Save to My Equations|\u0645\u0643\u062A\u0628\u062A\u064A=My library|\u0646\u0633\u062E \u0643\u0635\u0648\u0631\u0629=Copy as image|\u0646\u0633\u062E \u0643\u062C\u062F\u0648\u0644 \u0644\u0640 Word=Copy as Word table|\u062A\u0646\u0632\u064A\u0644 PNG=Download PNG|\u0645\u0634\u0627\u0631\u0643\u0629 \u0627\u0644\u0635\u0648\u0631\u0629=Share image\n\u0645\u0644\u0641=File|\u062A\u062D\u0631\u064A\u0631=Edit|\u062A\u0639\u062F\u064A\u0644 \u0627\u0644\u0631\u0633\u0645 \u0639\u0646\u062F \u0627\u0644\u0645\u0624\u0634\u0631=Edit figure at cursor|\u062A\u0631\u0627\u062C\u0639=Undo|\u0625\u0639\u0627\u062F\u0629=Redo|\u0642\u0635=Cut|\u0646\u0633\u062E=Copy|\u0644\u0635\u0642=Paste|\u062A\u062D\u062F\u064A\u062F \u0627\u0644\u0643\u0644=Select all|\u062D\u0630\u0641=Delete|\u0645\u0633\u062D \u0627\u0644\u0643\u0644=Clear all|\u0645\u0633\u062D=Clear|\u062D\u0641\u0638=Save\n\u0627\u0644\u0631\u064A\u0627\u0636\u064A\u0627\u062A=Math|\u0625\u062F\u0631\u0627\u062C=Insert|\u062A\u0646\u0633\u064A\u0642=Format|\u0645\u0633\u0627\u0639\u062F\u0629=Help|\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u0643\u062A\u0627\u0628\u0629=How to type\n\u0627\u0644\u0645\u062C\u0633\u0645\u0627\u062A=Solids|\u062C\u062F\u0648\u0644 \u062A\u0643\u0631\u0627\u0631\u064A \u0630\u0648 \u0641\u0626\u0627\u062A=Grouped frequency table|\u0631\u0627\u0633\u0645 \u0627\u0644\u062F\u0648\u0627\u0644=Function grapher|\u0634\u062C\u0631\u0629 \u0627\u0644\u0639\u0648\u0627\u0645\u0644=Factor tree|\u0642\u0633\u0645\u0629 \u0645\u062A\u0643\u0631\u0631\u0629=Repeated division|\u0627\u0644\u062A\u0648\u0632\u064A\u0639 \u0627\u0644\u0637\u0628\u064A\u0639\u064A=Normal distribution|\u0627\u0644\u0639\u0645\u0648\u062F \u0627\u0644\u0645\u0646\u0635\u0641=Perpendicular bisector|\u062A\u0646\u0635\u064A\u0641 \u0632\u0627\u0648\u064A\u0629=Angle bisector|\u0639\u0645\u0648\u062F \u0645\u0646 \u0646\u0642\u0637\u0629=Perpendicular from a point|\u0645\u062B\u0644\u062B \u0628\u0623\u0636\u0644\u0627\u0639\u0647=Triangle from sides|\u0627\u0644\u0645\u0646\u0642\u0644\u0629=Protractor\n\u0643\u0633\u0631=Fraction|\u062C\u0630\u0631=Root|\u062C\u0630\u0631 \u0646\u0648\u0646\u064A=nth root|\u0623\u0633=Power|\u062F\u0644\u064A\u0644=Subscript|\u0646\u0647\u0627=lim|\u0645\u062C\u0645\u0648\u0639=Sum|\u062A\u0643\u0627\u0645\u0644=Integral|\u0645\u0634\u062A\u0642\u0629=Derivative\n\u0631\u0633\u0645 \u0627\u0644\u0645\u062A\u062C\u0647\u0627\u062A=Vector diagram|\u062F\u0627\u0626\u0631\u0629 \u0627\u0644\u0648\u062D\u062F\u0629=Unit circle|\u0634\u062C\u0631\u0629 \u0627\u0644\u0627\u062D\u062A\u0645\u0627\u0644=Probability tree|\u0646\u0645\u0648\u0630\u062C \u0627\u0644\u0643\u0633\u0631=Fraction model|\u0627\u0644\u0633\u0627\u0639\u0629=Clock|\u0645\u062B\u0644\u062B \u0645\u062E\u062A\u0644\u0641 \u0627\u0644\u0623\u0636\u0644\u0627\u0639=Scalene triangle|\u0645\u062B\u0644\u062B \u0642\u0627\u0626\u0645 \u0627\u0644\u0632\u0627\u0648\u064A\u0629=Right triangle|\u0645\u062B\u0644\u062B \u0645\u062A\u0633\u0627\u0648\u064A \u0627\u0644\u0633\u0627\u0642\u064A\u0646=Isosceles triangle|\u0645\u062B\u0644\u062B \u0645\u062A\u0633\u0627\u0648\u064A \u0627\u0644\u0623\u0636\u0644\u0627\u0639=Equilateral triangle|\u0645\u0631\u0628\u0639=Square|\u0645\u062A\u0648\u0627\u0632\u064A \u0623\u0636\u0644\u0627\u0639=Parallelogram|\u0634\u0628\u0647 \u0645\u0646\u062D\u0631\u0641=Trapezoid|\u0645\u0639\u064A\u0646=Rhombus|\u062E\u0645\u0627\u0633\u064A \u0645\u0646\u062A\u0638\u0645=Regular pentagon|\u0633\u062F\u0627\u0633\u064A \u0645\u0646\u062A\u0638\u0645=Regular hexagon\n\u0644\u0648\u062D\u0629 \u0627\u0644\u0642\u064A\u0645\u0629 \u0627\u0644\u0645\u0643\u0627\u0646\u064A\u0629=Place value chart|\u0634\u0628\u0643\u0629 \u0627\u0644\u0645\u0631\u0628\u0639\u0627\u062A=Square grid|\u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0627\u062A \u0628\u0623\u0634\u0643\u0627\u0644 \u0641\u0646=Venn diagram of sets|\u0627\u0644\u062A\u0642\u0627\u0637\u0639 \u0648\u0627\u0644\u0627\u062A\u062D\u0627\u062F \u0644\u0644\u0641\u062A\u0631\u0627\u062A=Interval operations|\u062E\u0637 \u0623\u0639\u062F\u0627\u062F=Number line|\u0641\u062A\u0631\u0629 \u0639\u0644\u0649 \u0627\u0644\u062E\u0637=Interval on a line|\u0645\u0633\u062A\u0648\u0649 \u0625\u062D\u062F\u0627\u062B\u064A=Coordinate plane|\u0631\u0633\u0645 \u062F\u0627\u0644\u0629=Parabola graph|\u062A\u0645\u062B\u064A\u0644 \u0627\u0644\u0639\u0644\u0627\u0642\u0629=Plot a relation|\u0645\u062E\u0637\u0637 \u0633\u0647\u0645\u064A=Arrow diagram|\u0642\u0633\u0645\u0629 \u0645\u0637\u0648\u0644\u0629=Long division|\u0623\u0634\u0643\u0627\u0644 \u0641\u0646=Venn diagram|\u0645\u062E\u0637\u0637 \u0634\u0631\u064A\u0637\u064A=Bar chart|\u0645\u062B\u0644\u062B=Triangle|\u0645\u0633\u062A\u0637\u064A\u0644=Rectangle|\u062F\u0627\u0626\u0631\u0629=Circle\n\u0645\u0637\u0644\u0642=Abs value|\u0646\u0638\u0627\u0645=System|\u0645\u0635\u0641\u0648\u0641\u0629 \u0662=2\xD72 matrix|\u0645\u0635\u0641\u0648\u0641\u0629 \u0663=3\xD73 matrix|\u0645\u062D\u062F\u062F=Determinant|\u0627\u0642\u062A\u0631\u0627\u0646 \u0645\u062A\u0634\u0639\u0628=Piecewise|\u0633\u0637\u0631 \u062C\u062F\u064A\u062F=New line|\u0633\u0637\u0631 \u062C\u062F\u064A\u062F \u23CE=New line \u23CE\n\u0627\u062A\u062C\u0627\u0647 \u0639\u0631\u0628\u064A=Arabic direction|\u0627\u062A\u062C\u0627\u0647 \u0644\u0627\u062A\u064A\u0646\u064A=Latin direction|\u062A\u0631\u0642\u064A\u0645 \u0661 \u0662=Numbering 1 2|\u062A\u0631\u0642\u064A\u0645 \u0623 \u0628=Arabic letters|\u0628\u062F\u0648\u0646 \u062A\u0631\u0642\u064A\u0645=No numbering|\u0648\u0636\u0639 \u0627\u0644\u0646\u0635=Text mode|\u0645\u0633\u0627\u062D\u0629 \u0623\u0643\u0628\u0631=Larger board\n\u0639\u0631\u064A\u0636=Bold|\u0645\u0627\u0626\u0644=Italic|\u062A\u0633\u0637\u064A\u0631=Underline|\u062A\u0638\u0644\u064A\u0644=Highlight|\u064A\u0645\u064A\u0646=Right|\u0648\u0633\u0637=Center|\u064A\u0633\u0627\u0631=Left|\u062A\u0643\u0628\u064A\u0631=Bigger|\u062A\u0635\u063A\u064A\u0631=Smaller|\u062A\u0631\u0642\u064A\u0645=Numbering|\u0644\u0648\u0646=Color\n\u2702 \u0642\u0635=\u2702 Cut|\uD83D\uDCCB \u0644\u0635\u0642=\uD83D\uDCCB Paste|\uD83D\uDCBE \u062D\u0641\u0638=\uD83D\uDCBE Save|\uD83D\uDDBC \u0635\u0648\u0631\u0629=\uD83D\uDDBC Image|W \u0645\u0639\u0627\u062F\u0644\u0629 \u0648\u0648\u0631\u062F=W Word equation|\u2795 \u0644\u0644\u0648\u0631\u0642\u0629=\u2795 Worksheet|\uD83D\uDDD1 \u0645\u0633\u062D=\uD83D\uDDD1 Clear\n\u0639\u0645\u0644\u064A\u0627\u062A=Operators|\u0639\u0644\u0627\u0642\u0627\u062A=Relations|\u0623\u0633\u0647\u0645=Arrows|\u0645\u0646\u0637\u0642=Logic|\u0645\u062C\u0645\u0648\u0639\u0627\u062A=Sets|\u0627\u0644\u0623\u0639\u062F\u0627\u062F=Numbers|\u0645\u062A\u0641\u0631\u0642\u0627\u062A=Misc|\u064A\u0648\u0646\u0627\u0646\u064A \u0635\u063A\u064A\u0631=Greek lower|\u064A\u0648\u0646\u0627\u0646\u064A \u0643\u0628\u064A\u0631=Greek upper|\u062D\u0631\u0648\u0641=Letters|\u0643\u0633\u0648\u0631 \u0648\u062C\u0630\u0648\u0631=Fractions, roots|\u0623\u0633\u0633 \u0648\u0623\u062F\u0644\u0629=Powers, indices|\u0623\u0642\u0648\u0627\u0633=Brackets|\u0641\u062A\u0631\u0627\u062A=Intervals|\u0645\u0635\u0641\u0648\u0641\u0627\u062A=Matrices|\u0645\u062C\u0627\u0645\u064A\u0639=Big operators|\u062F\u0648\u0627\u0644=Functions|\u0632\u062E\u0627\u0631\u0641=Accents|\u0627\u0644\u0645\u062A\u062C\u0647\u0627\u062A=Vectors|\u0648\u062D\u062F\u0627\u062A=Units|\u0647\u0646\u062F\u0633\u0629=Geometry\n\u2605 \u0627\u0644\u0623\u0643\u062B\u0631 \u0627\u0633\u062A\u062E\u062F\u0627\u0645\u064B\u0627=\u2605 Most used|\u2665 \u0631\u0645\u0648\u0632\u064A \u0627\u0644\u0645\u0641\u0636\u0644\u0629=\u2665 Favorites|\u0646\u0633\u062E \u0635\u0648\u0631\u0629=Copy image|\u0644\u0644\u0648\u0631\u0642\u0629=To sheet|\u0627\u0644\u0642\u0648\u0627\u0644\u0628=Templates|\u0627\u0644\u0631\u0645\u0648\u0632=Symbols|\u0627\u0644\u062D\u0631\u0648\u0641=Letters|\u0627\u0644\u062F\u0648\u0627\u0644=Functions|\u0635\u064A\u063A \u0631\u064A\u0627\u0636\u064A\u0629=Formulas|\u0623\u062F\u0648\u0627\u062A=Tools|\u0627\u0644\u062A\u0641\u0627\u0636\u0644 \u0648\u0627\u0644\u062A\u0643\u0627\u0645\u0644=Calculus|\u0627\u0644\u0645\u062B\u0644\u062B\u0627\u062A=Trigonometry|\u0627\u0644\u0623\u0639\u062F\u0627\u062F \u0627\u0644\u0645\u0631\u0643\u0628\u0629=Complex numbers|\u0645\u062A\u062A\u0627\u0628\u0639\u0627\u062A \u0648\u0645\u062C\u0645\u0648\u0639\u0627\u062A=Sequences, sets|\u0627\u0644\u0648\u062D\u062F\u0627\u062A=Units|\u0627\u0644\u0647\u0646\u062F\u0633\u0629=Geometry|\u0642\u0648\u0627\u0644\u0628 \u0623\u0633\u0626\u0644\u0629=Question types|\u0631\u0633\u0648\u0645 \u0625\u062D\u0635\u0627\u0626\u064A\u0629=Statistics charts|\u0631\u0633\u0648\u0645 \u0648\u0623\u0634\u0643\u0627\u0644=Figures\n\u0627\u0644\u0645\u0645\u064A\u0632=Discriminant|\u0627\u0644\u0628\u0639\u062F=Distance|\u0627\u0644\u0645\u0646\u062A\u0635\u0641=Midpoint|\u0645\u0639\u0627\u062F\u0644\u0629 \u0627\u0644\u0645\u0633\u062A\u0642\u064A\u0645=Line equation|\u0645\u0639\u0627\u062F\u0644\u0629 \u0627\u0644\u062F\u0627\u0626\u0631\u0629=Circle equation|\u0645\u062D\u064A\u0637 \u0627\u0644\u062F\u0627\u0626\u0631\u0629=Circumference|\u0645\u0633\u0627\u062D\u0629 \u0627\u0644\u0645\u062B\u0644\u062B=Triangle area|\u062D\u062C\u0645 \u0627\u0644\u0643\u0631\u0629=Sphere volume|\u062D\u062C\u0645 \u0627\u0644\u0623\u0633\u0637\u0648\u0627\u0646\u0629=Cylinder volume|\u0645\u0631\u0628\u0639 \u0645\u062C\u0645\u0648\u0639=Square of a sum|\u0636\u0631\u0628 \u0627\u0644\u0642\u0648\u0649=Product of powers|\u0644\u0648\u063A\u0627\u0631\u064A\u062A\u0645 \u0627\u0644\u0636\u0631\u0628=Log of a product|\u0642\u0627\u0646\u0648\u0646 \u0627\u0644\u062C\u064A\u0628=Law of sines|\u062C\u064A\u0628 \u0627\u0644\u062A\u0645\u0627\u0645=Law of cosines|\u062D\u062F \u062D\u0633\u0627\u0628\u064A=Arithmetic term|\u0645\u062C\u0645\u0648\u0639 \u062D\u0633\u0627\u0628\u064A=Arithmetic sum|\u062D\u062F \u0647\u0646\u062F\u0633\u064A=Geometric term|\u0645\u062C\u0645\u0648\u0639 \u0647\u0646\u062F\u0633\u064A=Geometric sum|\u062A\u0648\u0627\u0641\u064A\u0642=Combination\n\uD83D\uDDD1 \u0645\u0633\u062D \u0627\u0644\u0643\u0644=\uD83D\uDDD1 Clear all|\u232B \u062D\u0630\u0641=\u232B Delete|\u26F6 \u0645\u0633\u0627\u062D\u0629 \u0623\u0643\u0628\u0631=\u26F6 Larger|\u26F6 \u0645\u0633\u0627\u062D\u0629 \u0623\u0635\u063A\u0631=\u26F6 Smaller|\uD83D\uDCBE \u062D\u0641\u0638 \u0641\u064A \u0645\u0639\u0627\u062F\u0644\u0627\u062A\u064A=\uD83D\uDCBE Save equation|\u0627\u0628\u062F\u0623 \u0627\u0644\u0643\u062A\u0627\u0628\u0629 \u0647\u0646\u0627=Start typing here|\u0627\u0643\u062A\u0628 \u0645\u0646 \u0644\u0648\u062D\u0629 \u0627\u0644\u0645\u0641\u0627\u062A\u064A\u062D \u0623\u0648 \u0627\u062E\u062A\u0631 \u0631\u0645\u0632\u064B\u0627 \u0645\u0646 \u0627\u0644\u0644\u0648\u062D\u0627\u062A=Type on your keyboard or pick a symbol from the panels\n\u25B6 \u064A\u0645\u064A\u0646=\u25C0 Left|\u25C0 \u064A\u0633\u0627\u0631=Right \u25B6|\u0627\u0644\u062E\u0627\u0646\u0629 \u0627\u0644\u0633\u0627\u0628\u0642\u0629=Previous slot|\u0627\u0644\u062E\u0627\u0646\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629=Next slot|\u062E\u0627\u0631\u062C \u0627\u0644\u0642\u0627\u0644\u0628=Exit template|\u0627\u0644\u0645\u0624\u0634\u0631 \u064A\u0645\u064A\u0646=Cursor left|\u0627\u0644\u0645\u0624\u0634\u0631 \u064A\u0633\u0627\u0631=Cursor right|\u0627\u0644\u062D\u062C\u0645=Size|\u2630 \u0627\u0644\u0642\u0627\u0626\u0645\u0629=\u2630 Menu|\u2699 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A=\u2699 Settings\n\u062A\u0644\u0642\u0627\u0626\u064A=Auto|\u0641\u0627\u062A\u062D=Light|\u0644\u064A\u0644\u064A=Night|\u0623\u0633\u0648\u062F=Black|\u0648\u0631\u0642\u064A=Paper|\u0628\u062D\u0631\u064A=Ocean|\u0628\u0646\u0641\u0633\u062C\u064A=Violet|\u0632\u0645\u0631\u062F\u064A=Emerald|\u0643\u062D\u0644\u064A \u0648\u0630\u0647\u0628\u064A=Navy & gold|\u062E\u0644\u0641\u064A\u0629 \u0634\u0641\u0627\u0641\u0629/\u0628\u064A\u0636\u0627\u0621=Transparent/white image|\u0627\u0644\u062D\u0627\u0633\u0628\u0629:=Calculator:|\u2328 \u0644\u0648\u062D\u0629 \u0627\u0644\u0645\u0641\u0627\u062A\u064A\u062D=\u2328 Keypad|\u0627\u0644\u062A\u0627\u0644\u064A=Next|\u0645\u0633\u0627\u0641\u0629=Space|\u0631\u0633\u0648\u0645\u0627\u062A=Figures\n\u0645\u0633\u0627\u062D\u0629 \u062A\u062D\u062A \u0645\u0646\u062D\u0646\u0649=Area under a curve|\u0645\u0633\u0627\u062D\u0629 \u0628\u064A\u0646 \u0645\u0646\u062D\u0646\u064A\u064A\u0646=Area between curves|\u062C\u062F\u0648\u0644 \u062A\u0643\u0631\u0627\u0631\u064A=Tally table|\u0627\u0644\u0645\u062F\u0631\u062C \u0627\u0644\u062A\u0643\u0631\u0627\u0631\u064A=Histogram|\u0627\u0644\u0645\u0636\u0644\u0639 \u0627\u0644\u062A\u0643\u0631\u0627\u0631\u064A=Frequency polygon|\u0627\u0644\u0645\u0646\u062D\u0646\u0649 \u0627\u0644\u062A\u0643\u0631\u0627\u0631\u064A=Frequency curve|\u0627\u0644\u0645\u062A\u062C\u0645\u0639 \u0627\u0644\u0635\u0627\u0639\u062F=Ascending ogive|\u0627\u0644\u0645\u062A\u062C\u0645\u0639 \u0627\u0644\u0647\u0627\u0628\u0637=Descending ogive|\u0627\u0644\u0635\u0627\u0639\u062F \u0648\u0627\u0644\u0647\u0627\u0628\u0637=Both ogives|\u0627\u0644\u0623\u0639\u0645\u062F\u0629 \u0627\u0644\u0645\u0632\u062F\u0648\u062C\u0629=Double bar chart|\u0627\u0644\u062A\u0645\u062B\u064A\u0644 \u0628\u0627\u0644\u062E\u0637\u0648\u0637=Line graph|\u0627\u0644\u062E\u0637\u0648\u0637 \u0627\u0644\u0645\u0632\u062F\u0648\u062C\u0629=Double line graph|\u0627\u0644\u0642\u0637\u0627\u0639\u0627\u062A \u0627\u0644\u062F\u0627\u0626\u0631\u064A\u0629=Pie chart|\u0627\u0644\u0635\u0646\u062F\u0648\u0642 \u0630\u0648 \u0627\u0644\u0639\u0627\u0631\u0636\u062A\u064A\u0646=Box plot|\u0627\u0644\u0633\u0627\u0642 \u0648\u0627\u0644\u0623\u0648\u0631\u0627\u0642=Stem and leaf|\u0627\u0644\u0627\u0646\u062D\u0631\u0627\u0641 \u0627\u0644\u0645\u0639\u064A\u0627\u0631\u064A=Standard deviation\n\u0631\u0645\u0648\u0632 \u0648\u0642\u0648\u0627\u0644\u0628 \u0623\u0643\u062B\u0631=More symbols and templates|\u0642\u0637\u0639\u0629=Segment|\u0645\u062A\u062C\u0647=Vector|\u0627\u0644\u0642\u0627\u0646\u0648\u0646 \u0627\u0644\u0639\u0627\u0645=Quadratic formula|\u0641\u064A\u062B\u0627\u063A\u0648\u0631\u0633=Pythagoras|\u0644\u0648 \u0644\u0644\u0623\u0633\u0627\u0633=Log base|\u0623\u0633 \u0648\u062F\u0644\u064A\u0644=Power & subscript|\u0645\u0633\u0627\u062D\u0629 \u0627\u0644\u062F\u0627\u0626\u0631\u0629=Circle area|\u0641\u0631\u0642 \u0645\u0631\u0628\u0639\u064A\u0646=Difference of squares|\u0627\u0644\u0645\u064A\u0644=Slope|\u0645\u062A\u0637\u0627\u0628\u0642\u0629 \u0645\u062B\u0644\u062B\u064A\u0629=Trig identity\n\u0623\u0631\u0636\u064A\u0629=Floor|\u0633\u0642\u0641=Ceiling|\u0645\u0633\u062A\u0642\u064A\u0645=Line|\u062E\u0637\u0627\u0646=Double bar|\u0642\u0628\u0639\u0629=Hat|\u062A\u0644\u062F\u0629=Tilde|\u0646\u0642\u0637\u0629 \u0641\u0648\u0642=Dot above|\u0646\u0642\u0637\u062A\u0627\u0646=Two dots|\u062E\u0637 \u062A\u062D\u062A=Underline|\u0625\u0637\u0627\u0631=Box|\u0634\u0637\u0628 \u0645\u0627\u0626\u0644=Slash|\u0634\u0637\u0628 \xD7=Cross out|\u0634\u0637\u0628 \u0623\u0641\u0642\u064A=Strikethrough\n\u0641\u062A\u0631\u0629 [ )=Interval [ )|\u0641\u062A\u0631\u0629 ( ]=Interval ( ]|\u0641\u062A\u0631\u0629 ] [=Interval ] [|\u0641\u062A\u0631\u0629 [ [=Interval [ [|\u0641\u062A\u0631\u0629 ] ]=Interval ] ]\n\u0623\u0631\u0642\u0627\u0645=Numbers|\u062A\u0641\u0627\u0636\u0644 \u0648\u062A\u0643\u0627\u0645\u0644=Calculus|\u0631\u0645\u0648\u0632 \u0643\u0627\u0645\u0644\u0629=All symbols|\u064A\u0648\u0646\u0627\u0646\u064A=Greek|\u0644\u0627\u062A\u064A\u0646\u064A=Latin|\u0645\u062C\u0645\u0648\u0639\u0627\u062A \u0639\u0631\u0628\u064A\u0629=Number sets|\u0632\u0648\u0627\u064A\u0627=Angles|\u063A\u064A\u0631 \u0645\u0639\u064A\u0646\u0629=Indeterminate|\u0645\u062A\u062A\u0627\u0628\u0639\u0627\u062A=Sequences|\u0645\u0634\u062A\u0642\u0627\u062A \u0648\u0646\u0647\u0627\u064A\u0627\u062A=Derivatives, limits|\u062A\u0641\u0627\u0636\u0644=Differentiation|\u0645\u062A\u0637\u0627\u0628\u0642\u0627\u062A=Identities|\u0645\u0631\u0643\u0628\u0629=Complex|\u0635\u064A\u063A=Formulas\n\u062D\u062C\u0645 \u0627\u0644\u062E\u0637=Font size|\u0635\u0648\u0631\u0629 \u0644\u0644\u0646\u0633\u062E=Image to copy|\u0623\u0636\u0641 \u0644\u0644\u0648\u0631\u0642\u0629=Add to worksheet|\u0625\u062F\u0631\u0627\u062C \u0641\u064A Word=Insert in Word\n\u0648\u0631\u0642\u0629 \u0639\u0645\u0644 \u0641\u064A \u0627\u0644\u0631\u064A\u0627\u0636\u064A\u0627\u062A=Mathematics Worksheet|\u0627\u0644\u0627\u0633\u0645: ............   \u0627\u0644\u0635\u0641: ........   \u0627\u0644\u062A\u0627\u0631\u064A\u062E: ........=Name: ............   Grade: ........   Date: ........|\u0627\u0646\u062A\u0647\u062A \u0627\u0644\u0623\u0633\u0626\u0644\u0629\u060C \u0645\u0639 \u062A\u0645\u0646\u064A\u0627\u062A\u064A \u0644\u0643\u0645 \u0628\u0627\u0644\u062A\u0648\u0641\u064A\u0642=End of questions. Good luck!\n\u0635\u062D \u0623\u0648 \u062E\u0637\u0623=True or false|\u0623\u0643\u0645\u0644 \u0627\u0644\u0641\u0631\u0627\u063A=Fill in the blank|\u062A\u0648\u0635\u064A\u0644=Matching|\u0627\u062E\u062A\u064A\u0627\u0631 \u0645\u0646 \u0645\u062A\u0639\u062F\u062F=Multiple choice|\u0633\u0624\u0627\u0644=Question|\u0641\u0631\u0639=Part\n\u0636\u0639 \u0625\u0634\u0627\u0631\u0629 \u0635\u062D \u0623\u0648 \u062E\u0637\u0623: ................ (      )=Mark true or false: ................ (      )|\u0623\u0643\u0645\u0644 \u0627\u0644\u0641\u0631\u0627\u063A: ................=Fill in the blank: ................|\u0627\u0643\u062A\u0628 \u0646\u0635 \u0627\u0644\u0633\u0624\u0627\u0644 \u0647\u0646\u0627=Write the question here|\u0623) ................=a) ................\n\u0635\u0650\u0644 \u0628\u064A\u0646 \u0627\u0644\u0639\u0645\u0648\u062F\u064A\u0646:=Match the two columns:|\u0636\u0639 \u062F\u0627\u0626\u0631\u0629 \u062D\u0648\u0644 \u0627\u0644\u0625\u062C\u0627\u0628\u0629 \u0627\u0644\u0635\u062D\u064A\u062D\u0629:=Circle the correct answer:\n\u0635\u062D/\u062E\u0637\u0623 (\u0623)(\u0628)=True/false (A)(B)|\u0635\u062D/\u062E\u0637\u0623 (\u0635)(\u062E)=True/false (T)(F)|\u0635\u062D/\u062E\u0637\u0623 \u2713\u2717=True/false \u2713\u2717|\u0635\u062D/\u062E\u0637\u0623 \u0645\u0639 \u0627\u0644\u062A\u0635\u062D\u064A\u062D=True/false with correction|\u0627\u062E\u062A\u064A\u0627\u0631 \u0645\u0646 \u0664=4-option choice|\u0627\u062E\u062A\u064A\u0627\u0631 \u0645\u0646 \u0663=3-option choice|\u062C\u062F\u0648\u0644 \u062A\u0648\u0635\u064A\u0644=Matching table\n\u0636\u0639 \u062F\u0627\u0626\u0631\u0629 \u062D\u0648\u0644 \u0627\u0644\u0625\u062C\u0627\u0628\u0629:=Circle the answer:|\u0636\u0639 \u062F\u0627\u0626\u0631\u0629 \u062D\u0648\u0644 (\u0635) \u0623\u0648 (\u062E):=Circle (T) or (F):|\u0636\u0639 \u0625\u0634\u0627\u0631\u0629 \u0641\u064A \u0627\u0644\u0645\u0631\u0628\u0639:=Tick a box:|\u0636\u0639 \u062F\u0627\u0626\u0631\u0629 \u0648\u0635\u062D\u062D \u0627\u0644\u062E\u0637\u0623:=Circle and correct the error:|\u0627\u062E\u062A\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629 \u0627\u0644\u0635\u062D\u064A\u062D\u0629:=Choose the correct answer:|\u0635\u0650\u0644 \u0645\u0646 \u0627\u0644\u0639\u0645\u0648\u062F (\u0623) \u0645\u0627 \u064A\u0646\u0627\u0633\u0628\u0647 \u0645\u0646 \u0627\u0644\u0639\u0645\u0648\u062F (\u0628):=Match column (A) with column (B):\n\u0627\u0644\u0639\u0628\u0627\u0631\u0629=Statement|\u0635\u062D=True|\u062E\u0637\u0623=False|(\u0635)=(T)|(\u062E)=(F)|\u062A\u0635\u062D\u064A\u062D \u0627\u0644\u062E\u0637\u0623=Correction|\u0627\u0644\u0633\u0624\u0627\u0644=Question|\u0627\u0644\u0639\u0645\u0648\u062F (\u0623)=Column A|\u0627\u0644\u0639\u0645\u0648\u062F (\u0628)=Column B|\u0627\u0644\u0625\u062C\u0627\u0628\u0629=Answer|\u0627\u0644\u0631\u0645\u0632=Code\n\u0627\u0644\u0646\u0645\u0648\u0630\u062C=Version|\u0646\u0645\u0648\u0630\u062C \u0627\u0644\u0625\u062C\u0627\u0628\u0629=Answer key|\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0625\u062C\u0627\u0628\u0627\u062A=Hide answers|\u0627\u0644\u0646\u0645\u0648\u0630\u062C (\u0623)=Version (A)|\u0627\u0644\u0646\u0645\u0648\u0630\u062C (\u0628)=Version (B)|\u0627\u0644\u0646\u0645\u0648\u0630\u062C (\u062C)=Version (C)|\u0627\u0644\u0646\u0645\u0648\u0630\u062C (\u062F)=Version (D)|\u062D\u0630\u0641 \u0627\u0644\u0633\u0624\u0627\u0644=Delete question|\u0627\u0631\u0641\u0639 \u0627\u0644\u0633\u0624\u0627\u0644=Move up|\u0627\u0644\u0625\u062C\u0627\u0628\u0629: ......=Answer: ......\n\u0645\u0639\u0627\u062F\u0644\u0627\u062A\u064A=My Equations|\u0627\u062D\u0641\u0638 \u0627\u0644\u0645\u0639\u0627\u062F\u0644\u0629=Save equation|\u0644\u0648\u0646 \u0627\u0644\u0635\u0648\u0631\u0629=Image color|\xA9 \u0662\u0660\u0662\u0666 \u0623. \u0639\u0628\u062F \u0639\u0645\u0627\u0631 \u2014 \u062C\u0645\u064A\u0639 \u0627\u0644\u062D\u0642\u0648\u0642 \u0645\u062D\u0641\u0648\u0638\u0629=\xA9 2026 Abd Ammar \u2014 All rights reserved\n\u0627\u0628\u062D\u062B \u0639\u0646 \u0623\u062F\u0627\u0629 (Ctrl+K)=Find a tool (Ctrl+K)|\u0627\u0644\u062E\u0637=Font|\u062A\u0643\u0628\u064A\u0631 \u0627\u0644\u0645\u0639\u0627\u062F\u0644\u0629=Bigger equation|\u062A\u0635\u063A\u064A\u0631 \u0627\u0644\u0645\u0639\u0627\u062F\u0644\u0629=Smaller equation|\u0645\u062D\u0627\u0630\u0627\u0629 \u064A\u0645\u064A\u0646=Align right|\u062A\u0648\u0633\u064A\u0637=Center|\u0645\u062D\u0627\u0630\u0627\u0629 \u064A\u0633\u0627\u0631=Align left|\u0646\u0633\u062E \u0643\u0645\u0639\u0627\u062F\u0644\u0629 Word \u0623\u0635\u0644\u064A\u0629=Copy as native Word equation|\u062D\u062C\u0645 \u0627\u0644\u0645\u0639\u0627\u062F\u0644\u0629 \u0641\u064A Word=Equation size in Word|\u0646\u0633\u062E LaTeX=Copy LaTeX\n\u062C\u0630\u0631 \u062A\u0631\u0628\u064A\u0639\u064A=Square root|\u0642\u0648\u0633\u0627\u0646=Parentheses|\u0627\u0636\u063A\u0637 \u062B\u0645 \u0627\u062E\u062A\u0631 \u0631\u0645\u0632\u064B\u0627 \u0645\u0646 \u0623\u064A \u0644\u0648\u062D\u0629. \u0644\u0644\u062D\u0630\u0641: \u0632\u0631 \u0627\u0644\u0641\u0623\u0631\u0629 \u0627\u0644\u0623\u064A\u0645\u0646 \u0639\u0644\u0649 \u0627\u0644\u0631\u0645\u0632.=Press, then pick any symbol. Right-click a favorite to remove it.|\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u0641\u0636\u0644\u0629=Add to favorites|\u0627\u0644\u0645\u0639\u0627\u062F\u0644\u0629=Equation|\u0627\u0643\u062A\u0628 \u0646\u0635\u064B\u0627 \u062B\u0645 Enter=Type text, then Enter|\u062C\u062F\u0648\u0644: \u0627\u0644\u0635\u0641\u0648\u0641=Table: rows|\u0627\u0644\u0623\u0639\u0645\u062F\u0629=columns|\u0623\u062F\u0631\u062C \u0627\u0644\u062C\u062F\u0648\u0644=Insert table\n\u0621\u0635/\u0621\u0633=dy/dx|\u0645\u0634\u062A\u0642\u0629 \u062B\u0627\u0646\u064A\u0629=Second derivative|\u0645\u0634\u062A\u0642\u0629 \u062B\u0627\u0644\u062B\u0629=Third derivative|\u0394\u0635/\u0394\u0633=\u0394y/\u0394x|\u0642\u064E(\u0633)=f\u2032(x)|\u0642\u064B(\u0633)=f\u2033(x)|\u0642\u064E(\u0623)=f\u2032(a)|\u0646\u0647\u0627 \u0633\u2190\u0623=lim x\u2192a|\u0646\u0647\u0627 \u0633\u2190\u221E=lim x\u2192\u221E|\u0646\u0647\u0627 \u0633\u2190\u0660=lim x\u21920|\u062A\u0639\u0631\u064A\u0641 \u0627\u0644\u0645\u0634\u062A\u0642\u0629=Derivative definition|\u0645\u062A\u0648\u0633\u0637 \u0627\u0644\u062A\u063A\u064A\u0631=Average rate of change|\u0645\u0634\u062A\u0642\u0629 \u0627\u0644\u0642\u0648\u0629=Power rule|\u0645\u0634\u062A\u0642\u0629 \u0627\u0644\u0636\u0631\u0628=Product rule|\u0645\u0634\u062A\u0642\u0629 \u0627\u0644\u0642\u0633\u0645\u0629=Quotient rule|\u0642\u0627\u0639\u062F\u0629 \u0627\u0644\u0633\u0644\u0633\u0644\u0629=Chain rule|\u0645\u0634\u062A\u0642\u0629 \u062C\u0627=Derivative of sin|\u0646\u0647\u0627\u064A\u0629 \u0639\u0646\u062F \u0646\u0642\u0637\u0629=Limit at a point|\u062A\u0643\u0627\u0645\u0644 \u0627\u0644\u0642\u0648\u0629=Integral of a power|\u062A\u0643\u0627\u0645\u0644 \u062C\u0627=Integral of sin|\u062A\u0643\u0627\u0645\u0644 \u0645\u062D\u062F\u0648\u062F=Definite integral|\u0628\u0627\u0644\u062A\u062C\u0632\u0626\u0629=By parts|\u0627\u0644\u0645\u0633\u0627\u062D\u0629=Area|\u062D\u062C\u0645 \u062F\u0648\u0631\u0627\u0646\u064A=Volume of revolution\n\u062C\u0627\u0647\u0640=sin h|\u062C\u062A\u0627\u0647\u0640=cos h|\u0638\u0627\u0647\u0640=tan h|\u062C\u0627(\u0623+\u0628)=sin(a+b)|\u062C\u0627(\u0623\u2212\u0628)=sin(a\u2212b)|\u062C\u062A\u0627(\u0623+\u0628)=cos(a+b)|\u062C\u062A\u0627(\u0623\u2212\u0628)=cos(a\u2212b)|\u0638\u0627(\u0623+\u0628)=tan(a+b)|\u062C\u0627 \u0662\u0623=sin 2a|\u062C\u062A\u0627 \u0662\u0623=cos 2a|\u0638\u0627 \u0662\u0623=tan 2a|\u0646\u0635\u0641 \u0627\u0644\u0632\u0627\u0648\u064A\u0629 \u062C\u0627=Half-angle sin|\u0646\u0635\u0641 \u0627\u0644\u0632\u0627\u0648\u064A\u0629 \u062C\u062A\u0627=Half-angle cos\n\u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u062C\u0628\u0631\u064A\u0629=Algebraic form|\u0627\u0644\u0645\u0631\u0627\u0641\u0642=Conjugate|\u0627\u0644\u0645\u0642\u064A\u0627\u0633=Modulus|\u0627\u0644\u0633\u0639\u0629=Argument|\u0632\xD7\u0645\u0631\u0627\u0641\u0642\u0647=z \xD7 conjugate|\u0645\u0642\u0644\u0648\u0628 \u0632=Reciprocal of z|\u0627\u0644\u0642\u0633\u0645\u0629 \u0628\u0627\u0644\u0645\u0631\u0627\u0641\u0642=Divide by conjugate|\u0627\u0644\u0642\u0637\u0628\u064A\u0629=Polar form|\u0627\u0644\u0623\u0633\u064A\u0629=Exponential form|\u062F\u064A\u0645\u0648\u0627\u0641\u0631=De Moivre|\u0623\u0648\u064A\u0644\u0631=Euler|\u062C\u0630\u0648\u0631 \u0645\u0631\u0643\u0628\u0629=Complex roots|\u0645\u0645\u064A\u0632 \u0633\u0627\u0644\u0628=Negative discriminant|\u0642\u0648\u0649 \u062A=Powers of i\n\u062D\u062F \u0646=nth term|\u0639 \u0646=u(n)|\u0639 \u0646+\u0661=u(n+1)|\u0645\u062C\u0645\u0648\u0639\u0629 \u0628\u0627\u0644\u0635\u0641\u0629=Set-builder|\u062D\u062F\u0648\u062F \u0627\u0644\u0645\u062A\u062A\u0627\u0628\u0639\u0629=Sequence terms|\u0635\u0641\u0631/\u0635\u0641\u0631=0/0\n\u0639\u062F\u062F \u0643\u0633\u0631\u064A=Mixed number|\u0643\u0633\u0631 \u0645\u0631\u0643\u0628=Compound fraction|\u0645\u0639\u0642\u0648\u0641\u0627\u0646=Square brackets|\u062D\u0627\u0635\u0631\u062A\u0627\u0646=Braces|\u0627\u0644\u0642\u064A\u0645\u0629 \u0627\u0644\u0645\u0637\u0644\u0642\u0629=Absolute value|\u0627\u0644\u0645\u0639\u064A\u0627\u0631=Norm|\u0632\u0627\u0648\u064A\u062A\u0627\u0646=Angle brackets|\u0623\u0643\u0628\u0631 \u0635\u062D\u064A\u062D=Floor|\u0646\u0638\u0627\u0645 \u0645\u0646 \u0633\u0637\u0631\u064A\u0646=2-line system|\u0646\u0638\u0627\u0645 \u0645\u0646 \u0663 \u0623\u0633\u0637\u0631=3-line system|\u0645\u063A\u0644\u0642\u0629=Closed|\u0646\u0635\u0641 \u0645\u0641\u062A\u0648\u062D\u0629=Half-open|\u0645\u0641\u062A\u0648\u062D\u0629=Open|\u0639\u0645\u0648\u062F \u0662=2 column|\u0639\u0645\u0648\u062F \u0663=3 column|\u0635\u0641 \u0662=2 row|\u0635\u0641 \u0663=3 row|\u0645\u062D\u062F\u062F \u0662\xD7\u0662=2\xD72 determinant|\u0645\u062D\u062F\u062F \u0663\xD7\u0663=3\xD73 determinant|\u0645\u0635\u0641\u0648\u0641\u0629 \u0628\u0642\u0648\u0633\u064A\u0646=Round-bracket matrix\n\u062C\u062F\u0627\u0621=Product|\u062A\u0643\u0627\u0645\u0644 \u0645\u062D\u062F\u062F=Definite integral|\u062A\u0643\u0627\u0645\u0644 \u0645\u063A\u0644\u0642=Contour integral|\u062A\u0643\u0627\u0645\u0644 \u0645\u0632\u062F\u0648\u062C=Double integral|\u0627\u062A\u062D\u0627\u062F=Union|\u062A\u0642\u0627\u0637\u0639=Intersection|\u0646\u0647\u0627\u064A\u0629=Limit|\u062E\u0637 \u0641\u0648\u0642=Overline|\u0634\u0639\u0627\u0639=Ray|\u0646\u0642\u0637\u0629=Dot\n\u0627\u0644\u0645\u062A\u062C\u0647 \u0623=Vector a|\u0627\u0644\u0645\u062A\u062C\u0647 \u0628=Vector b|\u0627\u0644\u0645\u062A\u062C\u0647 \u0623 \u0628=Vector ab|\u0645\u0639\u064A\u0627\u0631 \u0627\u0644\u0645\u062A\u062C\u0647 \u0623=Norm of a|\u0645\u062A\u062C\u0647 \u0627\u0644\u0648\u062D\u062F\u0629 \u0627\u0644\u0633\u064A\u0646\u064A=Unit vector i|\u0645\u062A\u062C\u0647 \u0627\u0644\u0648\u062D\u062F\u0629 \u0627\u0644\u0635\u0627\u062F\u064A=Unit vector j|\u0645\u062A\u062C\u0647 \u0627\u0644\u0648\u062D\u062F\u0629 \u0627\u0644\u0639\u064A\u0646\u064A=Unit vector k|\u0627\u0644\u0645\u0631\u0643\u0628\u062A\u0627\u0646=Components|\u062B\u0644\u0627\u062B \u0645\u0631\u0643\u0628\u0627\u062A=Three components|\u0645\u062A\u062C\u0647 \u0639\u0645\u0648\u062F\u064A=Column vector|\u0627\u0644\u0636\u0631\u0628 \u0627\u0644\u0642\u064A\u0627\u0633\u064A=Dot product|\u0627\u0644\u0636\u0631\u0628 \u0627\u0644\u0645\u062A\u062C\u0647\u064A=Cross product|\u062A\u0648\u0627\u0632\u064A=Parallel|\u062A\u0639\u0627\u0645\u062F=Perpendicular|\u0642\u0627\u0646\u0648\u0646 \u0627\u0644\u0645\u0639\u064A\u0627\u0631=Norm formula|\u0627\u0644\u0632\u0627\u0648\u064A\u0629 \u0628\u064A\u0646 \u0645\u062A\u062C\u0647\u064A\u0646=Angle between vectors|\u0645\u062A\u062C\u0647 \u0645\u0646 \u0646\u0642\u0637\u062A\u064A\u0646=Vector from two points\n\u0627\u0643\u062A\u0628 \u0627\u0644\u0646\u0635 \u062B\u0645 \u0627\u0646\u0642\u0631 \u0639\u0644\u0649 \u0627\u0644\u0631\u0633\u0645\u060C \u0648\u0627\u0633\u062D\u0628\u0647 \u0644\u062A\u062D\u0631\u064A\u0643\u0647.=Type text, click the figure to place it, then drag to move.|\u0646\u0635 \u0639\u0644\u0649 \u0627\u0644\u0631\u0633\u0645=Text on figure|\u0645\u0642\u062F\u0627\u0631 \u0627\u0644\u062E\u0637\u0648\u0629=Step|\u0646\u0642\u0627\u0637 \u0645\u0638\u0644\u0644\u0629=Marked points|\u0627\u0644\u0645\u0633\u0627\u0641\u0629 \u0628\u064A\u0646 \u0627\u0644\u0639\u0644\u0627\u0645\u0627\u062A=Tick spacing|\u0645\u062A\u0648\u0633\u0637\u0629=Medium|\u0636\u064A\u0642\u0629=Narrow|\u0648\u0627\u0633\u0639\u0629=Wide|\u0639\u0646\u0648\u0627\u0646 \u062A\u062D\u062A \u0627\u0644\u0631\u0633\u0645=Caption|\u0633\u064F\u0645\u0643 \u0627\u0644\u062E\u0637=Line width|\u0645\u062A\u0648\u0633\u0637=Medium|\u0631\u0641\u064A\u0639=Thin|\u0633\u0645\u064A\u0643=Thick|\u0625\u0637\u0627\u0631 \u062D\u0648\u0644 \u0627\u0644\u0631\u0633\u0645=Frame|\u0628\u062F\u0648\u0646=None|\u0638\u0627\u0647\u0631=Shown|\u0627\u0644\u0644\u0648\u0646=Color|\u0623\u0632\u0631\u0642=Blue|\u0623\u062D\u0645\u0631=Red|\u0623\u062E\u0636\u0631=Green|\u0635\u063A\u064A\u0631=Small|\u0643\u0628\u064A\u0631=Large|\u0638\u0627\u0647\u0631\u0629=Shown|\u0645\u062E\u0641\u064A\u0629=Hidden|\u0645\u062E\u0641\u064A=Hidden|\u0627\u0644\u0623\u0639\u062F\u0627\u062F \u0639\u0644\u0649 \u0627\u0644\u0631\u0633\u0645=Numbers on figure\n\u0627\u062A\u062C\u0627\u0647 \u0627\u0644\u062A\u0632\u0627\u064A\u062F=Increasing direction|\u0646\u062D\u0648 \u0627\u0644\u064A\u0645\u064A\u0646=To the right|\u0646\u062D\u0648 \u0627\u0644\u064A\u0633\u0627\u0631=To the left|\u0625\u0644\u063A\u0627\u0621=Cancel|\u0625\u063A\u0644\u0627\u0642 (Esc)=Close (Esc)|\u0625\u063A\u0644\u0627\u0642=Close|\u0646\u0639\u0645=Yes|\u0644\u0627=No|\u062D\u0641\u0638 \u0627\u0644\u062A\u0639\u062F\u064A\u0644=Save changes\n\u0637\u0631\u0641 \u0627\u0644\u0628\u062F\u0627\u064A\u0629=Start endpoint|\u0637\u0631\u0641 \u0627\u0644\u0646\u0647\u0627\u064A\u0629=End endpoint|\u0645\u063A\u0644\u0642=Closed|\u0645\u0641\u062A\u0648\u062D=Open|\u0645\u062F\u0649 \u0627\u0644\u0645\u062D\u0648\u0631\u064A\u0646=Axis range|\u0645\u0646 -\u0665 \u0625\u0644\u0649 \u0665=-5 to 5|\u0645\u0646 -\u0661\u0660 \u0625\u0644\u0649 \u0661\u0660=-10 to 10|\u0627\u0644\u0646\u0642\u0627\u0637=Points|\u0627\u0644\u0623\u0632\u0648\u0627\u062C=Pairs|\u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u0631\u0633\u0645\u0647=Draw as|\u0627\u0644\u0645\u062E\u0637\u0637 \u0627\u0644\u0633\u0647\u0645\u064A=Arrow diagram|\u0627\u0644\u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u0625\u062D\u062F\u0627\u062B\u064A (\u0623\u0639\u062F\u0627\u062F \u0641\u0642\u0637)=Coordinate plane (numbers only)|\u062C\u062F\u0648\u0644 \u0627\u0644\u0642\u064A\u0645=Table of values|\u0627\u0633\u0645\u0627 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u062A\u064A\u0646=Set names|\u0627\u0644\u0645\u062C\u0627\u0644 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)=Domain (optional)|\u0627\u0644\u0645\u062C\u0627\u0644 \u0627\u0644\u0645\u0642\u0627\u0628\u0644 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)=Codomain (optional)|\u0627\u0644\u0639\u062F\u062F=Number\n\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u062A\u0641\u0631\u064A\u0639=Branching|\u0623\u0635\u063A\u0631 \u0639\u0627\u0645\u0644 \u0623\u0648\u0644\u064A \u0623\u0648\u0644\u064B\u0627=Smallest prime first|\u0639\u0627\u0645\u0644\u0627\u0646 \u0645\u062A\u0642\u0627\u0631\u0628\u0627\u0646=Balanced factors|\u0625\u062D\u0627\u0637\u0629 \u0627\u0644\u0639\u0648\u0627\u0645\u0644 \u0627\u0644\u0623\u0648\u0644\u064A\u0629 \u0628\u062F\u0627\u0626\u0631\u0629=Circle the primes|\u0643\u062A\u0627\u0628\u0629 \u0627\u0644\u062A\u062D\u0644\u064A\u0644 \u062A\u062D\u062A \u0627\u0644\u0634\u062C\u0631\u0629=Factorization under tree|\u0628\u0627\u0644\u0623\u0633\u0633=With powers|\u0636\u0631\u0628 \u0627\u0644\u0639\u0648\u0627\u0645\u0644=Product of factors|\u0641\u0631\u0648\u0639 \u0641\u0627\u0631\u063A\u0629 \u0644\u064A\u0643\u0645\u0644\u0647\u0627 \u0627\u0644\u0637\u0627\u0644\u0628=Blank branches for students|\u0627\u0644\u0645\u0633\u0627\u0641\u0629 \u0628\u064A\u0646 \u0627\u0644\u0641\u0631\u0648\u0639=Branch spacing|\u0648\u0627\u0633\u0639=Wide|\u0644\u0644\u0637\u0627\u0644\u0628 (\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u062D\u0644)=Student copy (hide solution)|\u0627\u0644\u0645\u0642\u0633\u0648\u0645=Dividend|\u0627\u0644\u0645\u0642\u0633\u0648\u0645 \u0639\u0644\u064A\u0647=Divisor|\u0627\u0644\u0639\u0646\u0627\u0635\u0631=Elements|\u0627\u0644\u0642\u064A\u0645=Values\n\u062A\u0633\u0645\u064A\u0627\u062A \u0627\u0644\u0641\u0626\u0627\u062A (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)=Category labels (optional)|\u0627\u0633\u0645 \u0627\u0644\u0645\u062D\u0648\u0631 \u0627\u0644\u0623\u0641\u0642\u064A=Horizontal axis title|\u0627\u0633\u0645 \u0627\u0644\u0645\u062D\u0648\u0631 \u0627\u0644\u0631\u0623\u0633\u064A=Vertical axis title|\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0642\u064A\u0645 \u0641\u0648\u0642 \u0627\u0644\u0623\u0639\u0645\u062F\u0629=Hide bar values|\u0646\u0648\u0639 \u0627\u0644\u0645\u062B\u0644\u062B=Triangle type|\u0645\u062A\u0633\u0627\u0648\u064A \u0627\u0644\u0633\u0627\u0642\u064A\u0646=Isosceles|\u0642\u0627\u0626\u0645 \u0627\u0644\u0632\u0627\u0648\u064A\u0629=Right|\u0645\u062E\u062A\u0644\u0641 \u0627\u0644\u0623\u0636\u0644\u0627\u0639=Scalene|\u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u0631\u0624\u0648\u0633=Vertex names|\u0637\u0648\u0644 \u0627\u0644\u0642\u0627\u0639\u062F\u0629=Base length|\u0637\u0648\u0644 \u0627\u0644\u0636\u0644\u0639 \u0627\u0644\u0623\u064A\u0645\u0646=Right side length|\u0637\u0648\u0644 \u0627\u0644\u0636\u0644\u0639 \u0627\u0644\u0623\u064A\u0633\u0631=Left side length|\u0627\u0644\u0634\u0643\u0644=Shape|\u0627\u0644\u0637\u0648\u0644=Length|\u0627\u0644\u0639\u0631\u0636=Width|\u0631\u0633\u0645 \u0627\u0644\u0642\u0637\u0631\u064A\u0646=Draw diagonals|\u0627\u0633\u0645 \u0627\u0644\u0645\u0631\u0643\u0632=Center name|\u062A\u0633\u0645\u064A\u0629 \u0627\u0644\u0642\u0637\u0639\u0629=Segment label|\u0631\u0633\u0645 \u0642\u0637\u0631 \u0643\u0627\u0645\u0644=Full diameter\n\u0627\u0644\u0648\u0633\u0637=Mean|\u0642\u064A\u0627\u0633 \u0627\u0644\u0632\u0627\u0648\u064A\u0629=Angle measure|\u0627\u0644\u0642\u0627\u0639\u062F\u0629=Base|\u0627\u0644\u0636\u0644\u0639 \u0627\u0644\u0623\u064A\u0645\u0646=Right side|\u0627\u0644\u0636\u0644\u0639 \u0627\u0644\u0623\u064A\u0633\u0631=Left side|\u062C\u0640 \u0661=Side 1|\u062C\u0640 \u0662=Side 2|\u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u0642\u0637\u0627\u0639\u0627\u062A (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)=Sector names (optional)|\u0627\u0644\u0639\u062F\u062F (\u0627\u062A\u0631\u0643\u0647 \u0641\u0627\u0631\u063A\u064B\u0627 \u0644\u064A\u0643\u062A\u0628\u0647 \u0627\u0644\u0637\u0627\u0644\u0628)=Number (empty for students)|\u0623\u0643\u0628\u0631 \u062D\u0644\u0642\u0629=Largest period|\u0627\u0644\u0645\u0644\u0627\u064A\u064A\u0646=Millions|\u0627\u0644\u0622\u0644\u0627\u0641=Thousands|\u0627\u0644\u0645\u0644\u064A\u0627\u0631\u0627\u062A=Billions|\u0627\u0644\u062A\u0631\u064A\u0644\u064A\u0648\u0646\u0627\u062A=Trillions|\u0627\u0644\u0645\u0646\u0627\u0632\u0644 \u0627\u0644\u0639\u0634\u0631\u064A\u0629=Decimal places|\u0639\u062F\u062F \u0635\u0641\u0648\u0641 \u0627\u0644\u0623\u0631\u0642\u0627\u0645=Number of rows|\u0639\u062F\u062F \u0627\u0644\u0623\u0639\u0645\u062F\u0629=Columns|\u0639\u062F\u062F \u0627\u0644\u0635\u0641\u0648\u0641=Rows|\u0623\u0639\u0645\u062F\u0629 \u0645\u0638\u0644\u0644\u0629=Shaded columns|\u0635\u0641\u0648\u0641 \u0645\u0638\u0644\u0644\u0629=Shaded rows|\u0645\u0631\u0628\u0639\u0627\u062A \u0645\u0638\u0644\u0644\u0629 \u0628\u0627\u0644\u062A\u062A\u0627\u0628\u0639=Shaded squares in order\n\u0639\u062F\u062F \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0627\u062A=Number of sets|\u0645\u062C\u0645\u0648\u0639\u062A\u0627\u0646=Two|\u062B\u0644\u0627\u062B=Three|\u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0627\u062A=Set names|\u0639\u0646\u0627\u0635\u0631 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0627\u0644\u0623\u0648\u0644\u0649=First set|\u0639\u0646\u0627\u0635\u0631 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0627\u0644\u062B\u0627\u0646\u064A\u0629=Second set|\u0639\u0646\u0627\u0635\u0631 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0627\u0644\u062B\u0627\u0644\u062B\u0629=Third set|\u0639\u0646\u0627\u0635\u0631 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0627\u0644\u0634\u0627\u0645\u0644\u0629=Universal set elements|\u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0627\u0644\u0634\u0627\u0645\u0644\u0629=Universal set|\u0627\u0633\u0645 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0627\u0644\u0634\u0627\u0645\u0644\u0629=Universal set name|\u0627\u0644\u062A\u0638\u0644\u064A\u0644=Shading|\u0627\u0644\u062A\u0642\u0627\u0637\u0639=Intersection|\u0627\u0644\u0627\u062A\u062D\u0627\u062F=Union|\u0627\u0644\u0623\u0648\u0644\u0649 \u2212 \u0627\u0644\u062B\u0627\u0646\u064A\u0629=First \u2212 second|\u0645\u062A\u0645\u0645\u0629 \u0627\u0644\u0623\u0648\u0644\u0649=Complement of first\n\u0623: \u0645\u0646 (\u0641\u0627\u0631\u063A = \u2212\u221E)=A: from (empty = \u2212\u221E)|\u0623: \u0625\u0644\u0649 (\u0641\u0627\u0631\u063A = \u221E)=A: to (empty = \u221E)|\u0623: \u0637\u0631\u0641 \u0627\u0644\u0628\u062F\u0627\u064A\u0629=A: start|\u0623: \u0637\u0631\u0641 \u0627\u0644\u0646\u0647\u0627\u064A\u0629=A: end|\u0628: \u0645\u0646=B: from|\u0628: \u0625\u0644\u0649=B: to|\u0628: \u0637\u0631\u0641 \u0627\u0644\u0628\u062F\u0627\u064A\u0629=B: start|\u0628: \u0637\u0631\u0641 \u0627\u0644\u0646\u0647\u0627\u064A\u0629=B: end|\u0627\u0644\u0645\u0637\u0644\u0648\u0628=Show|\u0627\u0644\u062A\u0642\u0627\u0637\u0639 \u0648\u0627\u0644\u0627\u062A\u062D\u0627\u062F=Intersection and union|\u0627\u0644\u062A\u0642\u0627\u0637\u0639 \u0641\u0642\u0637=Intersection only|\u0627\u0644\u0627\u062A\u062D\u0627\u062F \u0641\u0642\u0637=Union only|\u0627\u0644\u0641\u062A\u0631\u062A\u0627\u0646 \u0641\u0642\u0637=Intervals only|\u0643\u062A\u0627\u0628\u0629 \u0627\u0644\u0646\u062A\u0627\u0626\u062C=Write results|\u0644\u0627 (\u0644\u064A\u0643\u062A\u0628\u0647\u0627 \u0627\u0644\u0637\u0627\u0644\u0628)=No (for students)\n\u0627\u0644\u062F\u0627\u0644\u0629 \u0627\u0644\u0623\u0648\u0644\u0649 (\u0645\u062B\u0644: \u0633^\u0662 \u2212 \u0664)=Function 1 (e.g. x^2 \u2212 4)|\u0627\u0644\u062F\u0627\u0644\u0629 \u0627\u0644\u062B\u0627\u0646\u064A\u0629 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)=Function 2 (optional)|\u0627\u0644\u062F\u0627\u0644\u0629 \u0627\u0644\u062B\u0627\u0644\u062B\u0629 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)=Function 3 (optional)|\u0633 \u0645\u0646=x from|\u0633 \u0625\u0644\u0649=x to|\u0635 \u0645\u0646=y from|\u0635 \u0625\u0644\u0649=y to|\u062E\u0637\u0648\u0629 \u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0645\u062D\u0648\u0631\u064A\u0646 (\u0641\u0627\u0631\u063A = \u062A\u0644\u0642\u0627\u0626\u064A)=Axis step (empty = auto)|\u062C\u062F\u0648\u0644 \u0627\u0644\u0642\u064A\u0645 \u0644\u0644\u062F\u0627\u0644\u0629 \u0627\u0644\u0623\u0648\u0644\u0649=Value table for function 1|\u0645\u0639 \u0627\u0644\u0631\u0633\u0645=With graph|\u0639\u062F\u062F \u0627\u0644\u0641\u0626\u0627\u062A=Number of classes|\u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u0641\u0626\u0629 \u0627\u0644\u0623\u0648\u0644\u0649=First class start|\u0637\u0648\u0644 \u0627\u0644\u0641\u0626\u0629=Class width|\u0627\u0644\u062A\u0643\u0631\u0627\u0631\u0627\u062A (\u0628\u064A\u0646\u0647\u0627 \u0645\u0633\u0627\u0641\u0627\u062A)=Frequencies (space separated)|\u0627\u0644\u0631\u0633\u0645 \u0645\u0639 \u0627\u0644\u062C\u062F\u0648\u0644=Chart with table|\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0642\u064A\u0645 \u0644\u064A\u0643\u0645\u0644\u0647\u0627 \u0627\u0644\u0637\u0627\u0644\u0628=Hide values for students\n\u0627\u0644\u0645\u062C\u0633\u0645=Solid|\u0645\u062A\u0648\u0627\u0632\u064A \u0645\u0633\u062A\u0637\u064A\u0644\u0627\u062A=Cuboid|\u0645\u0643\u0639\u0628=Cube|\u0623\u0633\u0637\u0648\u0627\u0646\u0629=Cylinder|\u0645\u062E\u0631\u0648\u0637=Cone|\u0647\u0631\u0645 \u0631\u0628\u0627\u0639\u064A=Square pyramid|\u0645\u0646\u0634\u0648\u0631 \u062B\u0644\u0627\u062B\u064A=Triangular prism|\u0643\u0631\u0629=Sphere|\u0627\u0644\u0628\u0639\u062F \u0627\u0644\u0623\u0648\u0644 (\u0627\u0644\u0637\u0648\u0644 / \u0646\u0635\u0641 \u0627\u0644\u0642\u0637\u0631 / \u0627\u0644\u0642\u0627\u0639\u062F\u0629)=Dimension 1 (length / radius / base)|\u0627\u0644\u0628\u0639\u062F \u0627\u0644\u062B\u0627\u0646\u064A (\u0627\u0644\u0639\u0631\u0636 / \u0627\u0644\u0627\u0631\u062A\u0641\u0627\u0639)=Dimension 2 (width / height)|\u0627\u0644\u0628\u0639\u062F \u0627\u0644\u062B\u0627\u0644\u062B (\u0627\u0644\u0627\u0631\u062A\u0641\u0627\u0639 / \u0627\u0644\u0631\u0627\u0633\u0645)=Dimension 3 (height / slant)\n\u0623\u0637\u0648\u0627\u0644 \u0627\u0644\u0623\u0636\u0644\u0627\u0639 \u0628\u0627\u0644\u062A\u0631\u062A\u064A\u0628 (\u0628\u064A\u0646\u0647\u0627 \u0641\u0627\u0635\u0644\u0629)=Side lengths in order (comma separated)|\u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u0632\u0627\u0648\u064A\u0629 \u0627\u0644\u0642\u0627\u0626\u0645\u0629=Right-angle mark|\u0639\u0644\u0627\u0645\u0627\u062A \u062A\u0633\u0627\u0648\u064A \u0627\u0644\u0623\u0636\u0644\u0627\u0639=Equal-side marks|\u0631\u0633\u0645 \u0627\u0644\u0623\u0642\u0637\u0627\u0631=Draw diagonals|\u062C\u0645\u0639 \u0645\u062A\u062C\u0647\u064A\u0646=Add two vectors|\u0637\u0631\u062D \u0645\u062A\u062C\u0647\u064A\u0646=Subtract vectors|\u0636\u0631\u0628 \u0645\u062A\u062C\u0647 \u0628\u0639\u062F\u062F=Scalar multiple|\u0645\u062A\u062C\u0647 \u0648\u0627\u062D\u062F=One vector|\u0645\u062A\u062C\u0647\u0627\u0646 \u0641\u0642\u0637=Two vectors only|\u0627\u0644\u0645\u062A\u062C\u0647 \u0627\u0644\u0623\u0648\u0644: \u0627\u0644\u0645\u0631\u0643\u0628\u0629 \u0627\u0644\u0633\u064A\u0646\u064A\u0629=Vector 1: x|\u0627\u0644\u0645\u062A\u062C\u0647 \u0627\u0644\u0623\u0648\u0644: \u0627\u0644\u0645\u0631\u0643\u0628\u0629 \u0627\u0644\u0635\u0627\u062F\u064A\u0629=Vector 1: y|\u0627\u0644\u0645\u062A\u062C\u0647 \u0627\u0644\u062B\u0627\u0646\u064A: \u0627\u0644\u0633\u064A\u0646\u064A\u0629=Vector 2: x|\u0627\u0644\u0645\u062A\u062C\u0647 \u0627\u0644\u062B\u0627\u0646\u064A: \u0627\u0644\u0635\u0627\u062F\u064A\u0629=Vector 2: y|\u0627\u0644\u0639\u062F\u062F (\u0644\u0644\u0636\u0631\u0628)=Scalar|\u0627\u0633\u0645\u0627 \u0627\u0644\u0645\u062A\u062C\u0647\u064A\u0646=Vector names\n\u0627\u0644\u062F\u0642\u064A\u0642\u0629=Minutes|\u0628\u062F\u0648\u0646 \u0639\u0642\u0627\u0631\u0628 \u0644\u064A\u0631\u0633\u0645\u0647\u0627 \u0627\u0644\u0637\u0627\u0644\u0628=No hands (students draw)|\u0627\u0644\u0628\u0633\u0637=Numerator|\u0627\u0644\u0645\u0642\u0627\u0645=Denominator|\u0634\u0631\u064A\u0637=Bar|\u0628\u062F\u0648\u0646 \u062A\u0638\u0644\u064A\u0644 \u0644\u064A\u0638\u0644\u0644 \u0627\u0644\u0637\u0627\u0644\u0628=No shading (students shade)|\u0642\u064A\u0627\u0633 \u0627\u0644\u0632\u0627\u0648\u064A\u0629 \u0628\u0627\u0644\u062F\u0631\u062C\u0627\u062A=Angle in degrees|\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u062D\u0644 \u0644\u064A\u0643\u0645\u0644\u0647 \u0627\u0644\u0637\u0627\u0644\u0628=Hide solution for students|\u0627\u0644\u0646\u0648\u0627\u062A\u062C (\u0628\u064A\u0646\u0647\u0627 \u0645\u0633\u0627\u0641\u0627\u062A\u060C \u062D\u062A\u0649 \u0663)=Outcomes (space separated, up to 3)|\u0627\u062D\u062A\u0645\u0627\u0644 \u0643\u0644 \u0646\u0627\u062A\u062C \u0628\u0627\u0644\u062A\u0631\u062A\u064A\u0628=Probability of each outcome|\u0639\u062F\u062F \u0627\u0644\u0645\u0631\u0627\u062D\u0644=Stages|\u0645\u0631\u062D\u0644\u062A\u0627\u0646=Two|\u0645\u0631\u062D\u0644\u0629 \u0648\u0627\u062D\u062F\u0629=One\n\u0623\u064F\u062F\u0631\u062C\u062A \u0627\u0644\u0645\u0639\u0627\u062F\u0644\u0629 \u0641\u064A \u0648\u0631\u0642\u0629 \u0627\u0644\u0639\u0645\u0644.=Equation added to the worksheet.|\u062D\u064F\u0641\u0638\u062A \u0641\u064A \u0645\u0639\u0627\u062F\u0644\u0627\u062A\u064A.=Saved to My Equations.|\u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629 \u0647\u0646\u0627. \u0627\u0636\u063A\u0637 \u0645\u0637\u0648\u0644\u064B\u0627 \u0639\u0644\u0649 \u0627\u0644\u0635\u0648\u0631\u0629 \u0623\u0633\u0641\u0644 \u0627\u0644\u0635\u0641\u062D\u0629.=Sharing is not available here. Long-press the image below.|\u0644\u0645 \u064A\u0643\u062A\u0645\u0644 \u0627\u0644\u062A\u0646\u0632\u064A\u0644. \u062D\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649.=Download did not finish. Try again.|\u0623\u0636\u0641 \u0623\u0633\u0626\u0644\u0629 \u0625\u0644\u0649 \u0648\u0631\u0642\u0629 \u0627\u0644\u0639\u0645\u0644 \u0623\u0648\u0644\u064B\u0627.=Add questions to the worksheet first.|\u0646\u064F\u0633\u062E \u0627\u0644\u062C\u062F\u0648\u0644. \u0623\u0644\u0635\u0642\u0647 \u0641\u064A Word.=Table copied. Paste it into Word.|\u062D\u062F\u062F \u0627\u0644\u062C\u062F\u0648\u0644 \u0623\u0633\u0641\u0644 \u0627\u0644\u0635\u0641\u062D\u0629 \u0648\u0627\u0646\u0633\u062E\u0647.=Select the table below and copy it.|\u0646\u064F\u0633\u062E\u062A \u0627\u0644\u0635\u0648\u0631\u0629. \u0623\u0644\u0635\u0642\u0647\u0627 \u0641\u064A Word.=Image copied. Paste it into Word.|\u0627\u0636\u063A\u0637 \u0645\u0637\u0648\u0644\u064B\u0627 \u0639\u0644\u0649 \u0627\u0644\u0635\u0648\u0631\u0629 \u062B\u0645 \u0627\u062E\u062A\u0631 \u0646\u0633\u062E.=Long-press the image, then choose Copy.\n\u0646\u064F\u0633\u062E \u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u062E\u0627\u0646\u0629.=Slot copied.|\u0642\u064F\u0635 \u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u062E\u0627\u0646\u0629.=Slot cut.|\u062D\u064F\u062F\u062F\u062A \u0627\u0644\u0645\u0639\u0627\u062F\u0644\u0629 \u0643\u0627\u0645\u0644\u0629. \u0627\u062E\u062A\u0631 \u0646\u0633\u062E \u0623\u0648 \u0642\u0635.=Whole equation selected. Choose Copy or Cut.|\u0627\u0643\u062A\u0628 \u0645\u0646 \u0644\u0648\u062D\u0629 \u0627\u0644\u0645\u0641\u0627\u062A\u064A\u062D. / \u0643\u0633\u0631\u060C ^ \u0623\u0633\u060C _ \u062F\u0644\u064A\u0644\u060C \u0627\u0644\u0623\u0633\u0647\u0645 \u0644\u0644\u062A\u0646\u0642\u0644\u060C Ctrl+Z \u062A\u0631\u0627\u062C\u0639.=Type on the keyboard: / fraction, ^ power, _ subscript, arrows to move, Ctrl+Z to undo.|\u0636\u0639 \u0627\u0644\u0645\u0624\u0634\u0631 \u0628\u0639\u062F \u0627\u0644\u0631\u0633\u0645 \u0645\u0628\u0627\u0634\u0631\u0629 \u062B\u0645 \u0627\u062E\u062A\u0631 \u0627\u0644\u062A\u0639\u062F\u064A\u0644.=Put the cursor right after the figure, then choose edit.|\u0627\u0644\u0635\u0648\u0631\u0629 \u0628\u062E\u0644\u0641\u064A\u0629 \u0634\u0641\u0627\u0641\u0629.=Images will be transparent.|\u0627\u0644\u0635\u0648\u0631\u0629 \u0628\u062E\u0644\u0641\u064A\u0629 \u0628\u064A\u0636\u0627\u0621.=Images will have a white background.|\u0623\u064F\u0636\u064A\u0641 \u0625\u0644\u0649 \u0631\u0645\u0648\u0632\u064A \u0627\u0644\u0645\u0641\u0636\u0644\u0629.=Added to favorites.|\u0627\u062E\u062A\u0631 \u0627\u0644\u0622\u0646 \u0631\u0645\u0632\u064B\u0627 \u0645\u0646 \u0625\u062D\u062F\u0649 \u0627\u0644\u0644\u0648\u062D\u0627\u062A \u0644\u0625\u0636\u0627\u0641\u062A\u0647.=Now pick a symbol from any panel.\n\u0627\u0643\u062A\u0628 \u0645\u0639\u0627\u062F\u0644\u0629 \u0623\u0648\u0644\u064B\u0627.=Write an equation first.|\u062D\u062F\u062F \u0627\u0644\u0646\u0635 \u0623\u0633\u0641\u0644 \u0627\u0644\u0635\u0641\u062D\u0629 \u0648\u0627\u0646\u0633\u062E\u0647.=Select the text below and copy it.|\u0646\u064F\u0633\u062E\u062A \u0627\u0644\u0645\u0639\u0627\u062F\u0644\u0629. \u0627\u0644\u0635\u0642\u0647\u0627 \u0641\u064A Word \u0628\u0640 Ctrl+V.=Equation copied. Paste into Word with Ctrl+V.|\u0646\u064F\u0633\u062E \u0646\u0635 LaTeX.=LaTeX copied.|\u0627\u0644\u0631\u0633\u0648\u0645 \u062A\u064F\u0646\u0633\u062E \u0635\u0648\u0631\u0629\u064B \u0644\u0627 \u0645\u0639\u0627\u062F\u0644\u0629\u064B.=Figures are copied as images, not equations.|\u0623\u064F\u062F\u0631\u062C\u062A \u0641\u064A \u0648\u0631\u0642\u0629 \u0627\u0644\u0639\u0645\u0644.=Added to the worksheet.|\u0623\u064F\u062F\u0631\u062C\u062A \u0645\u0639\u0627\u062F\u0644\u0629 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u062A\u0639\u062F\u064A\u0644 \u0641\u064A Word.=Editable equation inserted in Word.|\u0623\u064F\u062F\u0631\u062C\u062A \u0627\u0644\u0645\u0639\u0627\u062F\u0644\u0629 \u0641\u064A \u0645\u0633\u062A\u0646\u062F Word.=Equation inserted in the Word document.|\u062A\u0639\u0630\u0651\u0631 \u0627\u0644\u0625\u062F\u0631\u0627\u062C \u0641\u064A Word \u2014 \u0627\u0633\u062A\u062E\u062F\u0645 \xAB\u0635\u0648\u0631\u0629 \u0644\u0644\u0646\u0633\u062E\xBB \u062B\u0645 \u0627\u0644\u0635\u0642.=Could not insert. Use \u201CImage to copy\u201D, then paste.|\u0623\u064F\u0636\u064A\u0641 \u0627\u0644\u0633\u0624\u0627\u0644 \u0625\u0644\u0649 \u0648\u0631\u0642\u0629 \u0627\u0644\u0639\u0645\u0644 \u0623\u0633\u0641\u0644 \u0627\u0644\u0635\u0641\u062D\u0629.=Question added to the worksheet below.\n".trim().split(/[\n|](?=[^=|\n]*=)/).forEach(function (p) {
    var i = p.indexOf('=');
    D[p.slice(0, i).trim()] = p.slice(i + 1).trim();
  });
  /* مفاتيح إضافية */
  Object.assign(D, {
    'ص⁺': 'Z⁺',
    'أ▲': 'A▲',
    'أ▼': 'A▼',
    'دص/دس': 'dy/dx',
    'قوس': 'Arc',
    'ج': 'C',
    'مم²': 'mm²',
    'سم²': 'cm²',
    'م²': 'm²',
    'كم²': 'km²',
    'مم³': 'mm³',
    'سم³': 'cm³',
    'م³': 'm³',
    'شطب': 'Cross',
    'معيار': 'Norm',
    'من': 'from',
    'إلى': 'to',
    'ضيق': 'Narrow'
  });
  /* مفاتيح تحتوي على = أو | */
  D['أ: من (فارغ = −∞)'] = 'A: from (empty = −∞)';
  D['أ: إلى (فارغ = ∞)'] = 'A: to (empty = ∞)';
  D['خطوة أرقام المحورين (فارغ = تلقائي)'] = 'Axis step (empty = auto)';
  /* ترجمات المكتبة والخطوط وسطر الإعداد */
  Object.assign(D, {
 "إعداد وتطوير: أ. عبد عمار": "Prepared and developed by: A. Abd Ammar",
 "© ٢٠٢٦ أ. عبد عمار — جميع الحقوق محفوظة · إصدار ٧٧": "© 2026 A. Abd Ammar — All rights reserved · Version 77",
 "خط وديع المقري": "Wadie Al-Maqri font",
 "خط المزيري (مات تايب)": "Al-Muzairi font (MathType)",
 "خط مطر (أحمد شكري)": "Matar font (Ahmed Shukri)",
 "خط زياد فلمبان": "Ziad Flemban font",
 "خط رموز الرياضيات العربية": "Arabic Math Symbols font",
 "+ حمّل خطًا رياضيًا من جهازي": "+ Load a math font from your device",
 "أميري": "Amiri",
 "شهرزاد": "Scheherazade",
 "نوتو نسخ": "Noto Naskh",
 "لطيف": "Lateef",
 "هرمطان": "Harmattan",
 "مركزي": "Markazi",
 "ميرزا": "Mirza",
 "عارف رقعة": "Aref Ruqaa",
 "ثابت ديكوتايب": "DecoType Thabit",
 "نوتو كوفي": "Noto Kufi",
 "ريم كوفي": "Reem Kufi",
 "القاهرة": "Cairo",
 "تجوال": "Tajawal",
 "W نسخ معادلة وورد": "W Copy Word equation",
 "حروف مزخرفة": "Decorated letters",
 "شكل الكتابة:": "Letter style:",
 "رقعة": "Ruqaa",
 "حديث": "Modern",
 "لوغاريتم للأساس": "Log to a base",
 "مكتبة خطّاط": "Math Writer Library",
 "قوالب من المنهاج الفلسطيني، اضغط أي قالب لينزل على السبورة قابلًا للتعديل.": "Templates from the Palestinian curriculum. Tap any template to place it on the board, ready to edit.",
 "الكل": "All",
 "الصف ١": "Grade 1",
 "الصف ٢": "Grade 2",
 "الصف ٣": "Grade 3",
 "الصف ٤": "Grade 4",
 "الصف ٥": "Grade 5",
 "الصف ٦": "Grade 6",
 "الصف ٧": "Grade 7",
 "الصف ٨": "Grade 8",
 "الصف ٩": "Grade 9",
 "الصف ١٠": "Grade 10",
 "الصف ١١": "Grade 11",
 "الصف ١٢": "Grade 12",
 "قوالب المعادلات والقوانين": "Equation and formula templates",
 "الجمع": "Addition",
 "الطرح": "Subtraction",
 "أكبر من": "Greater than",
 "أصغر من": "Less than",
 "العدد التالي": "Next number",
 "العدد السابق": "Previous number",
 "العدد الزوجي": "Even number",
 "العدد الفردي": "Odd number",
 "الآحاد والعشرات": "Ones and tens",
 "الضعف": "Double",
 "النصف": "Half",
 "ترتيب تصاعدي": "Ascending order",
 "القيمة المنزلية": "Place value",
 "الجمع مع الحمل": "Addition with regrouping",
 "الطرح مع الاستلاف": "Subtraction with borrowing",
 "الضرب جمع متكرر": "Multiplication as repeated addition",
 "القسمة توزيع": "Division as sharing",
 "النصف والربع": "Half and quarter",
 "محيط الشكل": "Perimeter of a shape",
 "المساحة بعد المربعات": "Area by counting squares",
 "النقود": "Money",
 "المقارنة": "Comparison",
 "النمط العددي": "Number pattern",
 "جدول الضرب": "Multiplication table",
 "القسمة عكس الضرب": "Division as inverse of multiplication",
 "كسور متكافئة": "Equivalent fractions",
 "جمع كسور بمقام واحد": "Adding like fractions",
 "محيط المستطيل": "Rectangle perimeter",
 "مساحة المستطيل": "Rectangle area",
 "الزاوية القائمة": "Right angle",
 "خط التماثل": "Line of symmetry",
 "وحدات الطول": "Units of length",
 "وحدات الكتلة": "Units of mass",
 "وحدات السعة": "Units of capacity",
 "التقريب": "Rounding",
 "عوامل العدد": "Factors of a number",
 "مضاعفات العدد": "Multiples of a number",
 "العدد الأولي": "Prime number",
 "القاسم المشترك الأكبر": "Greatest common divisor",
 "المضاعف المشترك الأصغر": "Least common multiple",
 "الكسر العشري": "Decimal fraction",
 "مساحة متوازي الأضلاع": "Parallelogram area",
 "حجم المكعب": "Cube volume",
 "مجموع زوايا المثلث": "Triangle angle sum",
 "الإحداثيات": "Coordinates",
 "الاحتمال البسيط": "Simple probability",
 "معدل الوحدة": "Unit rate",
 "قيمة كسر من عدد": "Fraction of a number",
 "مساحة المربع": "Square area",
 "محيط المربع": "Square perimeter",
 "حجم متوازي المستطيلات": "Cuboid volume",
 "مساحة شبه المنحرف": "Trapezoid area",
 "مساحة المعين": "Rhombus area",
 "السرعة": "Speed",
 "المسافة": "Distance",
 "مقياس الرسم": "Map scale",
 "النسبة": "Ratio",
 "التناسب": "Proportion",
 "الوسيط": "Median",
 "المنوال": "Mode",
 "مجموع زوايا الرباعي": "Quadrilateral angle sum",
 "حجم المنشور الثلاثي": "Triangular prism volume",
 "النسبة المئوية": "Percentage",
 "الوسط الحسابي": "Arithmetic mean",
 "العدد النسبي": "Rational number",
 "الفائدة البسيطة": "Simple interest",
 "الخصم": "Discount",
 "مساحة سطح المكعب": "Cube surface area",
 "مساحة سطح متوازي المستطيلات": "Cuboid surface area",
 "حجم المنشور": "Prism volume",
 "معادلة من خطوة واحدة": "One-step equation",
 "جمع الأعداد الصحيحة": "Adding integers",
 "المدى الإحصائي": "Range",
 "التناسب الطردي": "Direct proportion",
 "التناسب العكسي": "Inverse proportion",
 "مربع فرق": "Square of a difference",
 "قسمة القوى": "Dividing powers",
 "القوة الصفرية": "Zero exponent",
 "القوة السالبة": "Negative exponent",
 "الجذر التربيعي": "Square root",
 "تحليل عامل مشترك": "Common factor",
 "مساحة سطح الأسطوانة": "Cylinder surface area",
 "حجم الهرم": "Pyramid volume",
 "مساحة سطح الكرة": "Sphere surface area",
 "ظل الزاوية": "Tangent of an angle",
 "احتمال حدثين مستقلين": "Independent events",
 "قطرا متوازي الأضلاع": "Parallelogram diagonals",
 "ميل المستقيم": "Slope of a line",
 "حجم المخروط": "Cone volume",
 "الاحتمال": "Probability",
 "تحليل ثلاثي الحدود": "Factoring trinomials",
 "فرق مكعبين": "Difference of cubes",
 "مجموع مكعبين": "Sum of cubes",
 "التشابه": "Similarity",
 "طول القوس": "Arc length",
 "مساحة القطاع": "Sector area",
 "توازي مستقيمين": "Parallel lines",
 "تعامد مستقيمين": "Perpendicular lines",
 "الاقتران الخطي": "Linear function",
 "الاحتمال الشرطي": "Conditional probability",
 "البعد بين نقطتين": "Distance between two points",
 "نقطة المنتصف": "Midpoint",
 "جا الزاوية": "Sine of an angle",
 "جتا الزاوية": "Cosine of an angle",
 "رأس القطع المكافئ": "Parabola vertex",
 "محور التماثل": "Axis of symmetry",
 "زاوية الارتفاع": "Angle of elevation",
 "المماس والدائرة": "Tangent to a circle",
 "الزاوية المحيطية": "Inscribed angle",
 "الانحراف المتوسط": "Mean deviation",
 "قوانين الأسس": "Exponent laws",
 "المتباينة": "Inequality",
 "حل معادلتين خطيتين": "System of two linear equations",
 "الصف ١٠ — هندسة الدائرة": "Grade 10 — Circle geometry",
 "الصف ١٠ — الاقترانات المثلثية": "Grade 10 — Trigonometric functions",
 "قانون جيب التمام": "Law of cosines",
 "الحد الحسابي": "Arithmetic sequence term",
 "الصف ١٠ — الاقترانات ورسومها": "Grade 10 — Functions and graphs",
 "الحد الهندسي": "Geometric sequence term",
 "نفي العبارة": "Negation",
 "الصف ١٠ — المنطق والعبارات المكافئة": "Grade 10 — Logic and equivalent statements",
 "العطف": "Conjunction",
 "الفصل": "Disjunction",
 "الاستلزام وعكس النقيض": "Implication and contrapositive",
 "تركيب الاقترانات": "Composite functions",
 "الاقتران العكسي": "Inverse function",
 "الاقتران الزوجي": "Even function",
 "الاقتران الفردي": "Odd function",
 "مساحة القطاع الدائري": "Circular sector area",
 "المماس ونصف القطر": "Tangent and radius",
 "الزاوية المحيطية والمركزية": "Inscribed and central angles",
 "متطابقة ظل الزاوية": "Tangent identity",
 "دورة جا وجتا": "Period of sine and cosine",
 "مساحة مثلث بضلعين وزاوية": "Triangle area from two sides and an angle",
 "معادلة مثلثية": "Trigonometric equation",
 "جمع المصفوفات": "Matrix addition",
 "الصف ١٠ — المصفوفات": "Grade 10 — Matrices",
 "ضرب مصفوفة بعدد": "Scalar multiple of a matrix",
 "محدد مصفوفة ٢×٢": "2×2 determinant",
 "معكوس مصفوفة ٢×٢": "2×2 inverse",
 "مبدأ العد الأساسي": "Fundamental counting principle",
 "الصف ١٠ — طرق العد ونظرية ذات الحدين": "Grade 10 — Counting and the binomial theorem",
 "التباديل": "Permutations",
 "التوافيق": "Combinations",
 "الحد العام في ذات الحدين": "General binomial term",
 "مجموع متتالية حسابية": "Arithmetic series sum",
 "الاقتران الأسي": "Exponential function",
 "متطابقة فيثاغورس المثلثية": "Pythagorean identity",
 "لوغاريتم القسمة": "Logarithm of a quotient",
 "لوغاريتم القوة": "Logarithm of a power",
 "تغيير أساس اللوغاريتم": "Change of base",
 "مجموع متتالية هندسية لا نهائية": "Infinite geometric series",
 "متطابقة ضعف الزاوية جا": "Double angle (sine)",
 "متطابقة ضعف الزاوية جتا": "Double angle (cosine)",
 "معادلة الدائرة العامة": "General circle equation",
 "القطع المكافئ": "Parabola",
 "الدرجة المعيارية": "Standard score",
 "مقياس المتجه في الفضاء": "Vector magnitude in space",
 "النهاية": "Limit",
 "التكامل المحدود": "Definite integral",
 "مقياس المتجه": "Vector magnitude",
 "محدد مصفوفة": "Matrix determinant",
 "مشتقة جتا": "Derivative of cosine",
 "مشتقة الاقتران الأسي": "Derivative of an exponential",
 "مشتقة اللوغاريتم": "Derivative of a logarithm",
 "مشتقة حاصل ضرب": "Product rule",
 "مشتقة خارج قسمة": "Quotient rule",
 "التكامل بالتجزئة": "Integration by parts",
 "المساحة تحت منحنى": "Area under a curve",
 "حجم جسم دوراني": "Volume of revolution",
 "مقياس العدد المركب": "Modulus of a complex number",
 "الضرب الاتجاهي": "Cross product",
 "قوالب الأسئلة والامتحان": "Question and exam templates",
 "ينزل على السبورة للتعديل": "Placed on the board for editing",
 "ضع دائرة": "Circle the answer",
 "سؤال مقالي": "Essay question",
 "ترويسة امتحان": "Exam header",
 "أ الرياضية": "Math a",
 "ابحث عن قانون أو قالب": "Search for a formula or template",
 "ابحث في المكتبة": "Search the library"
});
  D['الاسم: ............   الصف: ........   التاريخ: \u200f........'] = 'Name: ............   Grade: ........   Date: ........';
  D['عرض القوالب والقوانين'] = 'Show templates and formulas';
  D['▼ إخفاء السبورة'] = '▼ Hide board';
  D['▲ إظهار السبورة'] = '▲ Show board';
  D['⌨️ كيبورد'] = '⌨️ Keyboard';
  D['في Word: ١٢ نقطة'] = 'In Word: 12 pt';
  D['في Word: ١٤ نقطة'] = 'In Word: 14 pt';
  D['في Word: ١٦ نقطة'] = 'In Word: 16 pt';
  D['في Word: ١٨ نقطة'] = 'In Word: 18 pt';
  D['في Word: ٢٠ نقطة'] = 'In Word: 20 pt';
  D['في Word: ٢٤ نقطة'] = 'In Word: 24 pt';
  D['في Word: ٢٨ نقطة'] = 'In Word: 28 pt';
  D['في Word: ٣٦ نقطة'] = 'In Word: 36 pt';
  var AR = /[\u0621-\u064A\u0660-\u0669\u066A\u066B\u06F0-\u06F9\u060C\u061B]/;
  var digits = function digits(s) {
    return s.replace(/[٠-٩]/g, function (d) {
      return d.charCodeAt(0) - 1632;
    }).replace(/٫/g, '.').replace(/٪/g, '%');
  };
  function tr(s) {
    if (!AR.test(s)) return s;
    var lead = s.match(/^\s*/)[0],
      tail = s.match(/\s*$/)[0],
      t = s.trim();
    if (D[t] !== undefined) return lead + D[t] + tail;
    var m;
    if (m = t.match(/^في Word: (.+) نقطة$/)) return 'In Word: ' + digits(m[1]) + ' pt';
    if (m = t.match(/^الخط: (.+)$/)) return 'Font: ' + m[1];
    if (t.includes('\n')) return t.split('\n').map(tr).join('\n');
    return s.split(/(\s+)/).map(function (w) {
      return Object.prototype.hasOwnProperty.call(TOK, w) ? TOK[w] : digits(w.replace(/[\u0621-\u0655]+/g, tok).replace(/،/g, ',').replace(/؛/g, ';'));
    }).join('');
  }
  window.kmTr = tr;

  /* ترجمة عناصر الصفحة، مع ترك ما يكتبه المستخدم كما هو */
  var skip = '.seg,script,style,textarea,[contenteditable],#kp-root,#kp-print,#lang-switch';
  function text(n) {
    var p = n.parentElement;
    if (!p || p.closest(skip)) return;
    var v = tr(n.nodeValue);
    if (v !== n.nodeValue) n.nodeValue = v;
  }
  function walk(root) {
    if (root.nodeType === 3) return text(root);
    if (root.nodeType !== 1 || root.closest(skip)) return;
    [root].concat(_toConsumableArray(root.querySelectorAll('*'))).forEach(function (e) {
      if (e.closest(skip)) return;
      if (e.tagName === 'BUTTON' && AR.test(e.textContent)) e.dataset.ar = e.textContent;
    });
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    var list = [];
    var n;
    while (n = w.nextNode()) list.push(n);
    list.forEach(text);
    [root].concat(_toConsumableArray(root.querySelectorAll('[placeholder],[title],[aria-label]'))).forEach(function (e) {
      return ['placeholder', 'title', 'aria-label'].forEach(function (a) {
        var v = e.getAttribute(a);
        if (v && tr(v) !== v) e.setAttribute(a, tr(v));
      });
    });
  }

  /* ───────── الاتجاه والمعادلة ───────── */
  window.kmEN = true;
  document.documentElement.lang = 'en';
  document.documentElement.dir = 'ltr';
  document.title = 'Math Writer — Abd Ammar';
  document.head.insertAdjacentHTML('beforeend', '<style>#board,#work #board{direction:ltr}dialog[open],#pop{direction:ltr!important}#bar button,#bar details>div button{text-align:left!important}#bar details div{right:auto!important;left:0}.keys{grid-template-columns:repeat(6,minmax(0,1fr))}.keys button{overflow-wrap:anywhere;font-size:.95rem;padding:0 2px}@media(min-width:900px){.keys{grid-template-columns:repeat(12,minmax(0,1fr))}}</style>');
  ltr = true;
  /* digits متغيّر عام في التطبيق (أرقام العرض): اجعله غربيًا */
  window.digits = '0123456789';
  var conv0 = conv;
  conv = function conv(v) {
    return conv0(v).replace(/٫/g, '.');
  };
  var ins0 = ins,
    put0 = put,
    load0 = load;
  ins = function ins(n) {
    return ins0(_latin([n])[0]);
  };
  put = function put() {
    for (var _len = arguments.length, ns = new Array(_len), _key = 0; _key < _len; _key++) {
      ns[_key] = arguments[_key];
    }
    return _callSpread(put0, void 0, _toConsumableArray(_latin(ns)));
  };
  load = function load(a) {
    return load0(_latin(a));
  };
  /* لا تخرج القائمة المنسدلة عن حافة الشاشة */
  document.querySelectorAll('#bar details').forEach(function (d) {
    return d.addEventListener('toggle', function () {
      var m = d.querySelector('div');
      if (!d.open || !m) return;
      m.style.transform = '';
      var r = m.getBoundingClientRect(),
        dx = Math.min(0, innerWidth - 8 - r.right);
      if (dx) m.style.transform = 'translateX(' + dx + 'px)';
    });
  });
  /* نصوص الرسوم المرسومة على اللوحات */
  var fill = CanvasRenderingContext2D.prototype.fillText,
    meas = CanvasRenderingContext2D.prototype.measureText;
  CanvasRenderingContext2D.prototype.fillText = function (s) {
    this.direction = 'ltr';
    for (var _len2 = arguments.length, a = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
      a[_key2 - 1] = arguments[_key2];
    }
    return _callSpread(fill.call, fill, [this, tr(String(s))].concat(a));
  };
  CanvasRenderingContext2D.prototype.measureText = function (s) {
    return meas.call(this, tr(String(s)));
  };
  document.querySelectorAll('.prow .seg button').forEach(function (b) {
    if (b.textContent === '123') b.setAttribute('aria-pressed', true);else if (b.textContent === '١٢٣') b.setAttribute('aria-pressed', false);
  });
  /* رموز اللوحات */
  (window.kmPalettes || []).forEach(function (p) {
    return p[2].forEach(function (it) {
      if (it.s !== undefined) it.s = tok(it.s);
      if (it.n) it.n = _latin([it.n])[0];
      if (it.q) it.q = _latin(it.q);
    });
  });

  /* أسئلة ورقة العمل الجديدة تُضاف بالإنجليزية */
  document.getElementById('qs').addEventListener('click', function (e) {
    if (!e.target.closest('button')) return;
    var it = items[items.length - 1];
    if (!it) return;
    it.q = tr(it.q);
    if (it.tb) {
      it.tb.h = it.tb.h.map(tr);
      it.tb.v = it.tb.v.map(tr);
    }
    save();
    sheet();
  });
  document.getElementById('add').addEventListener('click', function () {
    var it = items[items.length - 1];
    if (it) {
      it.q = tr(it.q);
      save();
      sheet();
    }
  });

  /* قيم الحقول الافتراضية في نوافذ الرسوم */
  var dialog0 = dialog;
  dialog = function dialog(name, k, old) {
    dialog0(name, k, old);
    if (!old) {
      var d = document.querySelector('dialog[open]');
      d.querySelectorAll('input[data-i]').forEach(function (el) {
        return el.value = tr(el.value);
      });
      if (d.oninput) d.oninput();
    }
  };

  /* عناوين الورقة الافتراضية */
  document.querySelectorAll('h2#title,main>p[contenteditable]').forEach(function (e) {
    var t = e.textContent.trim();
    if (D[t]) e.textContent = D[t];
  });
  new MutationObserver(function (list) {
    return list.forEach(function (m) {
      if (m.type === 'characterData') return text(m.target);
      m.addedNodes.forEach(function (n) {
        walk(n);
      });
      var b = m.target.closest && m.target.closest('button');
      if (b && AR.test(b.textContent)) {
        b.dataset.ar = b.textContent;
        walk(b);
      }
    });
  }).observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true
  });
  walk(document.body);
  /* إعادة بناء ما رُسم قبل تبديل اللغة */
  (_find = _toConsumableArray(document.querySelectorAll('#rt button')).find(function (b) {
    return b.dataset.ar === 'صيغ رياضية';
  })) === null || _find === void 0 || _find.click();
  document.querySelectorAll('.prow .pk').forEach(function (b) {
    if (!b.querySelector('canvas')) b.textContent = tr(b.textContent);
  });
  document.querySelectorAll('.cat b').forEach(function (b) {
    var x = {
      'س': 'x',
      'س²': 'x²',
      'جا': 'sin',
      'سم²': 'cm²',
      'أ⃗': 'a⃗',
      'ص⁺': 'Z⁺'
    }[b.textContent];
    if (x) b.textContent = x;
  });
  sheet();
  shelf();
  draw();
})();
