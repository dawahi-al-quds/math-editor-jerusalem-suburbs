/* النسخة الإنجليزية — Math Writer. لا يعمل شيء من هذا الملف في النسخة العربية سوى زر تبديل اللغة. */
(function(){
'use strict';
let lang='ar';
const q=(location.search.match(/[?&]lang=(ar|en)/)||[])[1];
try{lang=q||localStorage.getItem('lang')||'ar';if(q)localStorage.setItem('lang',q)}catch(e){lang=q||'ar'}
const EN=lang==='en';
window.kmLang=lang;

const sw=document.createElement('button');sw.type='button';sw.id='lang-switch';sw.className='no';
sw.textContent=EN?'العربية':'English';sw.dataset.ar=sw.textContent;
sw.style.cssText='float:inline-end;min-height:36px;font-size:.95rem;padding:0 14px';
sw.onclick=()=>{const to=EN?'ar':'en';try{localStorage.setItem('lang',to)}catch(e){}
  const u=new URL(location.href);if(u.searchParams.has('lang'))u.searchParams.set('lang',to);
  if(u.href===location.href)location.reload();else location.replace(u.href)};
document.querySelector('h1').before(sw);
if(!EN)return;

/* ───────── رموز المعادلة ───────── */
const TOK={'أ':'a','ب':'b','جـ':'c','د':'d','هـ':'h','و':'w','ز':'z','ح':'T','ط':'N','ي':'y','ك':'k','ل':'l','م':'m','ن':'n','س':'x','ع':'u','ف':'f','ص':'y','ق':'f','ر':'r','ش':'U','ت':'t','ث':'s','خ':'p','ذ':'q','ض':'g','ظ':'v','غ':'o',
'قَ':'f′','قً':'f″','ء':'d','جا':'sin','جتا':'cos','ظا':'tan','قا':'sec','قتا':'csc','ظتا':'cot','جا⁻¹':'sin⁻¹','جتا⁻¹':'cos⁻¹','ظا⁻¹':'tan⁻¹','لو':'log','لط':'ln','لن':'ln','نها':'lim','نق':'r','دص':'dy','دس':'dx','ص+':'Z⁺','ص−':'Z⁻',
'مم':'mm','سم':'cm','دسم':'dm','كم':'km','غم':'g','كغم':'kg','طن':'t','لتر':'L','مل':'mL','،':',','؛':';','٪':'%',
'صفر':'0','المقابل':'opposite','المجاور':'adjacent','الوتر':'hypotenuse'};
const tok=v=>Object.prototype.hasOwnProperty.call(TOK,v)?TOK[v]:v;
const latin=a=>a.map(n=>n.t==='x'?{...n,v:tok(n.v)}:n.s?{...n,s:n.s.map(latin)}:n);
window.kmLatin=latin;

/* ───────── نصوص الواجهة ───────── */
const D={};
`
خطّاط الرياضيات=Math Writer|إعداد وتطوير: أ. عبد عمار=Prepared and developed by Abd Ammar|أ. عبد عمار=Abd Ammar|خطّاط الرياضيات — أ. عبد عمار=Math Writer — Abd Ammar|خطّاط الرياضيات – أ. عبد عمار=Math Writer — Abd Ammar
معادلة جديدة=New equation|ورقة العمل=Worksheet|أدرج في ورقة العمل=Add to worksheet|حفظ في معادلاتي=Save to My Equations|مكتبتي=My library|نسخ كصورة=Copy as image|نسخ كجدول لـ Word=Copy as Word table|تنزيل PNG=Download PNG|مشاركة الصورة=Share image
ملف=File|تحرير=Edit|تعديل الرسم عند المؤشر=Edit figure at cursor|تراجع=Undo|إعادة=Redo|قص=Cut|نسخ=Copy|لصق=Paste|تحديد الكل=Select all|حذف=Delete|مسح الكل=Clear all|مسح=Clear|حفظ=Save
الرياضيات=Math|إدراج=Insert|تنسيق=Format|مساعدة=Help|طريقة الكتابة=How to type
المجسمات=Solids|جدول تكراري ذو فئات=Grouped frequency table|راسم الدوال=Function grapher|شجرة العوامل=Factor tree|قسمة متكررة=Repeated division|التوزيع الطبيعي=Normal distribution|العمود المنصف=Perpendicular bisector|تنصيف زاوية=Angle bisector|عمود من نقطة=Perpendicular from a point|مثلث بأضلاعه=Triangle from sides|المنقلة=Protractor
كسر=Fraction|جذر=Root|جذر نوني=nth root|أس=Power|دليل=Subscript|نها=lim|مجموع=Sum|تكامل=Integral|مشتقة=Derivative
رسم المتجهات=Vector diagram|دائرة الوحدة=Unit circle|شجرة الاحتمال=Probability tree|نموذج الكسر=Fraction model|الساعة=Clock|مثلث مختلف الأضلاع=Scalene triangle|مثلث قائم الزاوية=Right triangle|مثلث متساوي الساقين=Isosceles triangle|مثلث متساوي الأضلاع=Equilateral triangle|مربع=Square|متوازي أضلاع=Parallelogram|شبه منحرف=Trapezoid|معين=Rhombus|خماسي منتظم=Regular pentagon|سداسي منتظم=Regular hexagon
لوحة القيمة المكانية=Place value chart|شبكة المربعات=Square grid|المجموعات بأشكال فن=Venn diagram of sets|التقاطع والاتحاد للفترات=Interval operations|خط أعداد=Number line|فترة على الخط=Interval on a line|مستوى إحداثي=Coordinate plane|رسم دالة=Parabola graph|تمثيل العلاقة=Plot a relation|مخطط سهمي=Arrow diagram|قسمة مطولة=Long division|أشكال فن=Venn diagram|مخطط شريطي=Bar chart|مثلث=Triangle|مستطيل=Rectangle|دائرة=Circle
مطلق=Abs value|نظام=System|مصفوفة ٢=2×2 matrix|مصفوفة ٣=3×3 matrix|محدد=Determinant|اقتران متشعب=Piecewise|سطر جديد=New line|سطر جديد ⏎=New line ⏎
اتجاه عربي=Arabic direction|اتجاه لاتيني=Latin direction|ترقيم ١ ٢=Numbering 1 2|ترقيم أ ب=Arabic letters|بدون ترقيم=No numbering|وضع النص=Text mode|مساحة أكبر=Larger board
عريض=Bold|مائل=Italic|تسطير=Underline|تظليل=Highlight|يمين=Right|وسط=Center|يسار=Left|تكبير=Bigger|تصغير=Smaller|ترقيم=Numbering|لون=Color
✂ قص=✂ Cut|📋 لصق=📋 Paste|💾 حفظ=💾 Save|🖼 صورة=🖼 Image|W معادلة وورد=W Word equation|➕ للورقة=➕ Worksheet|🗑 مسح=🗑 Clear
عمليات=Operators|علاقات=Relations|أسهم=Arrows|منطق=Logic|مجموعات=Sets|الأعداد=Numbers|متفرقات=Misc|يوناني صغير=Greek lower|يوناني كبير=Greek upper|حروف=Letters|كسور وجذور=Fractions, roots|أسس وأدلة=Powers, indices|أقواس=Brackets|فترات=Intervals|مصفوفات=Matrices|مجاميع=Big operators|دوال=Functions|زخارف=Accents|المتجهات=Vectors|وحدات=Units|هندسة=Geometry
★ الأكثر استخدامًا=★ Most used|♥ رموزي المفضلة=♥ Favorites|نسخ صورة=Copy image|للورقة=To sheet|القوالب=Templates|الرموز=Symbols|الحروف=Letters|الدوال=Functions|صيغ رياضية=Formulas|أدوات=Tools|التفاضل والتكامل=Calculus|المثلثات=Trigonometry|الأعداد المركبة=Complex numbers|متتابعات ومجموعات=Sequences, sets|الوحدات=Units|الهندسة=Geometry|قوالب أسئلة=Question types|رسوم إحصائية=Statistics charts|رسوم وأشكال=Figures
المميز=Discriminant|البعد=Distance|المنتصف=Midpoint|معادلة المستقيم=Line equation|معادلة الدائرة=Circle equation|محيط الدائرة=Circumference|مساحة المثلث=Triangle area|حجم الكرة=Sphere volume|حجم الأسطوانة=Cylinder volume|مربع مجموع=Square of a sum|ضرب القوى=Product of powers|لوغاريتم الضرب=Log of a product|قانون الجيب=Law of sines|جيب التمام=Law of cosines|حد حسابي=Arithmetic term|مجموع حسابي=Arithmetic sum|حد هندسي=Geometric term|مجموع هندسي=Geometric sum|توافيق=Combination
🗑 مسح الكل=🗑 Clear all|⌫ حذف=⌫ Delete|⛶ مساحة أكبر=⛶ Larger|⛶ مساحة أصغر=⛶ Smaller|💾 حفظ في معادلاتي=💾 Save equation|ابدأ الكتابة هنا=Start typing here|اكتب من لوحة المفاتيح أو اختر رمزًا من اللوحات=Type on your keyboard or pick a symbol from the panels
▶ يمين=◀ Left|◀ يسار=Right ▶|الخانة السابقة=Previous slot|الخانة التالية=Next slot|خارج القالب=Exit template|المؤشر يمين=Cursor left|المؤشر يسار=Cursor right|الحجم=Size|☰ القائمة=☰ Menu|⚙ الإعدادات=⚙ Settings
تلقائي=Auto|فاتح=Light|ليلي=Night|أسود=Black|ورقي=Paper|بحري=Ocean|بنفسجي=Violet|زمردي=Emerald|كحلي وذهبي=Navy & gold|خلفية شفافة/بيضاء=Transparent/white image|الحاسبة:=Calculator:|⌨ لوحة المفاتيح=⌨ Keypad|التالي=Next|مسافة=Space|رسومات=Figures
مساحة تحت منحنى=Area under a curve|مساحة بين منحنيين=Area between curves|جدول تكراري=Tally table|المدرج التكراري=Histogram|المضلع التكراري=Frequency polygon|المنحنى التكراري=Frequency curve|المتجمع الصاعد=Ascending ogive|المتجمع الهابط=Descending ogive|الصاعد والهابط=Both ogives|الأعمدة المزدوجة=Double bar chart|التمثيل بالخطوط=Line graph|الخطوط المزدوجة=Double line graph|القطاعات الدائرية=Pie chart|الصندوق ذو العارضتين=Box plot|الساق والأوراق=Stem and leaf|الانحراف المعياري=Standard deviation
رموز وقوالب أكثر=More symbols and templates|قطعة=Segment|متجه=Vector|القانون العام=Quadratic formula|فيثاغورس=Pythagoras|لو للأساس=Log base|أس ودليل=Power & subscript|مساحة الدائرة=Circle area|فرق مربعين=Difference of squares|الميل=Slope|متطابقة مثلثية=Trig identity
أرضية=Floor|سقف=Ceiling|مستقيم=Line|خطان=Double bar|قبعة=Hat|تلدة=Tilde|نقطة فوق=Dot above|نقطتان=Two dots|خط تحت=Underline|إطار=Box|شطب مائل=Slash|شطب ×=Cross out|شطب أفقي=Strikethrough
فترة [ )=Interval [ )|فترة ( ]=Interval ( ]|فترة ] [=Interval ] [|فترة [ [=Interval [ [|فترة ] ]=Interval ] ]
أرقام=Numbers|تفاضل وتكامل=Calculus|رموز كاملة=All symbols|يوناني=Greek|لاتيني=Latin|مجموعات عربية=Number sets|زوايا=Angles|غير معينة=Indeterminate|متتابعات=Sequences|مشتقات ونهايات=Derivatives, limits|تفاضل=Differentiation|متطابقات=Identities|مركبة=Complex|صيغ=Formulas
حجم الخط=Font size|صورة للنسخ=Image to copy|أضف للورقة=Add to worksheet|إدراج في Word=Insert in Word
ورقة تدريب رياضيات=Mathematics Practice Sheet|اسم الطالب: ................   الشعبة: ........   اليوم: ........=Student name: ................   Class: ........   Day: ........|بالتوفيق والنجاح يا أبطال الرياضيات=Good luck, math champions!
صح أو خطأ=True or false|أكمل الفراغ=Fill in the blank|توصيل=Matching|اختيار من متعدد=Multiple choice|سؤال=Question|فرع=Part
ضع إشارة صح أو خطأ: ................ (      )=Mark true or false: ................ (      )|أكمل الفراغ: ................=Fill in the blank: ................|اكتب نص السؤال هنا=Write the question here|أ) ................=a) ................
صِل بين العمودين:=Match the two columns:|ضع دائرة حول الإجابة الصحيحة:=Circle the correct answer:
صح/خطأ (أ)(ب)=True/false (A)(B)|صح/خطأ (ص)(خ)=True/false (T)(F)|صح/خطأ ✓✗=True/false ✓✗|صح/خطأ مع التصحيح=True/false with correction|اختيار من ٤=4-option choice|اختيار من ٣=3-option choice|جدول توصيل=Matching table
ضع دائرة حول الإجابة:=Circle the answer:|ضع دائرة حول (ص) أو (خ):=Circle (T) or (F):|ضع إشارة في المربع:=Tick a box:|ضع دائرة وصحح الخطأ:=Circle and correct the error:|اختر الإجابة الصحيحة:=Choose the correct answer:|صِل من العمود (أ) ما يناسبه من العمود (ب):=Match column (A) with column (B):
العبارة=Statement|صح=True|خطأ=False|(ص)=(T)|(خ)=(F)|تصحيح الخطأ=Correction|السؤال=Question|العمود (أ)=Column A|العمود (ب)=Column B|الإجابة=Answer|الرمز=Code
النموذج=Version|نموذج الإجابة=Answer key|إخفاء الإجابات=Hide answers|النموذج (أ)=Version (A)|النموذج (ب)=Version (B)|النموذج (ج)=Version (C)|النموذج (د)=Version (D)|حذف السؤال=Delete question|ارفع السؤال=Move up|الإجابة: ......=Answer: ......
معادلاتي=My Equations|احفظ المعادلة=Save equation|لون الصورة=Image color|© ٢٠٢٦ أ. عبد عمار — جميع الحقوق محفوظة=© 2026 Abd Ammar — All rights reserved
ابحث عن أداة (Ctrl+K)=Find a tool (Ctrl+K)|الخط=Font|تكبير المعادلة=Bigger equation|تصغير المعادلة=Smaller equation|محاذاة يمين=Align right|توسيط=Center|محاذاة يسار=Align left|نسخ كمعادلة Word أصلية=Copy as native Word equation|حجم المعادلة في Word=Equation size in Word|نسخ LaTeX=Copy LaTeX
جذر تربيعي=Square root|قوسان=Parentheses|اضغط ثم اختر رمزًا من أي لوحة. للحذف: زر الفأرة الأيمن على الرمز.=Press, then pick any symbol. Right-click a favorite to remove it.|إضافة إلى المفضلة=Add to favorites|المعادلة=Equation|اكتب نصًا ثم Enter=Type text, then Enter|جدول: الصفوف=Table: rows|الأعمدة=columns|أدرج الجدول=Insert table
ءص/ءس=dy/dx|مشتقة ثانية=Second derivative|مشتقة ثالثة=Third derivative|Δص/Δس=Δy/Δx|قَ(س)=f′(x)|قً(س)=f″(x)|قَ(أ)=f′(a)|نها س←أ=lim x→a|نها س←∞=lim x→∞|نها س←٠=lim x→0|تعريف المشتقة=Derivative definition|متوسط التغير=Average rate of change|مشتقة القوة=Power rule|مشتقة الضرب=Product rule|مشتقة القسمة=Quotient rule|قاعدة السلسلة=Chain rule|مشتقة جا=Derivative of sin|نهاية عند نقطة=Limit at a point|تكامل القوة=Integral of a power|تكامل جا=Integral of sin|تكامل محدود=Definite integral|بالتجزئة=By parts|المساحة=Area|حجم دوراني=Volume of revolution
جاهـ=sin h|جتاهـ=cos h|ظاهـ=tan h|جا(أ+ب)=sin(a+b)|جا(أ−ب)=sin(a−b)|جتا(أ+ب)=cos(a+b)|جتا(أ−ب)=cos(a−b)|ظا(أ+ب)=tan(a+b)|جا ٢أ=sin 2a|جتا ٢أ=cos 2a|ظا ٢أ=tan 2a|نصف الزاوية جا=Half-angle sin|نصف الزاوية جتا=Half-angle cos
الصورة الجبرية=Algebraic form|المرافق=Conjugate|المقياس=Modulus|السعة=Argument|ز×مرافقه=z × conjugate|مقلوب ز=Reciprocal of z|القسمة بالمرافق=Divide by conjugate|القطبية=Polar form|الأسية=Exponential form|ديموافر=De Moivre|أويلر=Euler|جذور مركبة=Complex roots|مميز سالب=Negative discriminant|قوى ت=Powers of i
حد ن=nth term|ع ن=u(n)|ع ن+١=u(n+1)|مجموعة بالصفة=Set-builder|حدود المتتابعة=Sequence terms|صفر/صفر=0/0
عدد كسري=Mixed number|كسر مركب=Compound fraction|معقوفان=Square brackets|حاصرتان=Braces|القيمة المطلقة=Absolute value|المعيار=Norm|زاويتان=Angle brackets|أكبر صحيح=Floor|نظام من سطرين=2-line system|نظام من ٣ أسطر=3-line system|مغلقة=Closed|نصف مفتوحة=Half-open|مفتوحة=Open|عمود ٢=2 column|عمود ٣=3 column|صف ٢=2 row|صف ٣=3 row|محدد ٢×٢=2×2 determinant|محدد ٣×٣=3×3 determinant|مصفوفة بقوسين=Round-bracket matrix
جداء=Product|تكامل محدد=Definite integral|تكامل مغلق=Contour integral|تكامل مزدوج=Double integral|اتحاد=Union|تقاطع=Intersection|نهاية=Limit|خط فوق=Overline|شعاع=Ray|نقطة=Dot
المتجه أ=Vector a|المتجه ب=Vector b|المتجه أ ب=Vector ab|معيار المتجه أ=Norm of a|متجه الوحدة السيني=Unit vector i|متجه الوحدة الصادي=Unit vector j|متجه الوحدة العيني=Unit vector k|المركبتان=Components|ثلاث مركبات=Three components|متجه عمودي=Column vector|الضرب القياسي=Dot product|الضرب المتجهي=Cross product|توازي=Parallel|تعامد=Perpendicular|قانون المعيار=Norm formula|الزاوية بين متجهين=Angle between vectors|متجه من نقطتين=Vector from two points
اكتب النص ثم انقر على الرسم، واسحبه لتحريكه.=Type text, click the figure to place it, then drag to move.|نص على الرسم=Text on figure|مقدار الخطوة=Step|نقاط مظللة=Marked points|المسافة بين العلامات=Tick spacing|متوسطة=Medium|ضيقة=Narrow|واسعة=Wide|عنوان تحت الرسم=Caption|سُمك الخط=Line width|متوسط=Medium|رفيع=Thin|سميك=Thick|إطار حول الرسم=Frame|بدون=None|ظاهر=Shown|اللون=Color|أزرق=Blue|أحمر=Red|أخضر=Green|صغير=Small|كبير=Large|ظاهرة=Shown|مخفية=Hidden|مخفي=Hidden|الأعداد على الرسم=Numbers on figure
اتجاه التزايد=Increasing direction|نحو اليمين=To the right|نحو اليسار=To the left|إلغاء=Cancel|إغلاق (Esc)=Close (Esc)|إغلاق=Close|نعم=Yes|لا=No|حفظ التعديل=Save changes
طرف البداية=Start endpoint|طرف النهاية=End endpoint|مغلق=Closed|مفتوح=Open|مدى المحورين=Axis range|من -٥ إلى ٥=-5 to 5|من -١٠ إلى ١٠=-10 to 10|النقاط=Points|الأزواج=Pairs|المطلوب رسمه=Draw as|المخطط السهمي=Arrow diagram|المستوى الإحداثي (أعداد فقط)=Coordinate plane (numbers only)|جدول القيم=Table of values|اسما المجموعتين=Set names|المجال (اختياري)=Domain (optional)|المجال المقابل (اختياري)=Codomain (optional)|العدد=Number
طريقة التفريع=Branching|أصغر عامل أولي أولًا=Smallest prime first|عاملان متقاربان=Balanced factors|إحاطة العوامل الأولية بدائرة=Circle the primes|كتابة التحليل تحت الشجرة=Factorization under tree|بالأسس=With powers|ضرب العوامل=Product of factors|فروع فارغة ليكملها الطالب=Blank branches for students|المسافة بين الفروع=Branch spacing|واسع=Wide|للطالب (إخفاء الحل)=Student copy (hide solution)|المقسوم=Dividend|المقسوم عليه=Divisor|العناصر=Elements|القيم=Values
تسميات الفئات (اختياري)=Category labels (optional)|اسم المحور الأفقي=Horizontal axis title|اسم المحور الرأسي=Vertical axis title|إخفاء القيم فوق الأعمدة=Hide bar values|نوع المثلث=Triangle type|متساوي الساقين=Isosceles|قائم الزاوية=Right|مختلف الأضلاع=Scalene|أسماء الرؤوس=Vertex names|طول القاعدة=Base length|طول الضلع الأيمن=Right side length|طول الضلع الأيسر=Left side length|الشكل=Shape|الطول=Length|العرض=Width|رسم القطرين=Draw diagonals|اسم المركز=Center name|تسمية القطعة=Segment label|رسم قطر كامل=Full diameter
الوسط=Mean|قياس الزاوية=Angle measure|القاعدة=Base|الضلع الأيمن=Right side|الضلع الأيسر=Left side|جـ ١=Side 1|جـ ٢=Side 2|أسماء القطاعات (اختياري)=Sector names (optional)|العدد (اتركه فارغًا ليكتبه الطالب)=Number (empty for students)|أكبر حلقة=Largest period|الملايين=Millions|الآلاف=Thousands|المليارات=Billions|التريليونات=Trillions|المنازل العشرية=Decimal places|عدد صفوف الأرقام=Number of rows|عدد الأعمدة=Columns|عدد الصفوف=Rows|أعمدة مظللة=Shaded columns|صفوف مظللة=Shaded rows|مربعات مظللة بالتتابع=Shaded squares in order
عدد المجموعات=Number of sets|مجموعتان=Two|ثلاث=Three|أسماء المجموعات=Set names|عناصر المجموعة الأولى=First set|عناصر المجموعة الثانية=Second set|عناصر المجموعة الثالثة=Third set|عناصر المجموعة الشاملة=Universal set elements|المجموعة الشاملة=Universal set|اسم المجموعة الشاملة=Universal set name|التظليل=Shading|التقاطع=Intersection|الاتحاد=Union|الأولى − الثانية=First − second|متممة الأولى=Complement of first
أ: من (فارغ = −∞)=A: from (empty = −∞)|أ: إلى (فارغ = ∞)=A: to (empty = ∞)|أ: طرف البداية=A: start|أ: طرف النهاية=A: end|ب: من=B: from|ب: إلى=B: to|ب: طرف البداية=B: start|ب: طرف النهاية=B: end|المطلوب=Show|التقاطع والاتحاد=Intersection and union|التقاطع فقط=Intersection only|الاتحاد فقط=Union only|الفترتان فقط=Intervals only|كتابة النتائج=Write results|لا (ليكتبها الطالب)=No (for students)
الدالة الأولى (مثل: س^٢ − ٤)=Function 1 (e.g. x^2 − 4)|الدالة الثانية (اختياري)=Function 2 (optional)|الدالة الثالثة (اختياري)=Function 3 (optional)|س من=x from|س إلى=x to|ص من=y from|ص إلى=y to|خطوة أرقام المحورين (فارغ = تلقائي)=Axis step (empty = auto)|جدول القيم للدالة الأولى=Value table for function 1|مع الرسم=With graph|عدد الفئات=Number of classes|بداية الفئة الأولى=First class start|طول الفئة=Class width|التكرارات (بينها مسافات)=Frequencies (space separated)|الرسم مع الجدول=Chart with table|إخفاء القيم ليكملها الطالب=Hide values for students
المجسم=Solid|متوازي مستطيلات=Cuboid|مكعب=Cube|أسطوانة=Cylinder|مخروط=Cone|هرم رباعي=Square pyramid|منشور ثلاثي=Triangular prism|كرة=Sphere|البعد الأول (الطول / نصف القطر / القاعدة)=Dimension 1 (length / radius / base)|البعد الثاني (العرض / الارتفاع)=Dimension 2 (width / height)|البعد الثالث (الارتفاع / الراسم)=Dimension 3 (height / slant)
أطوال الأضلاع بالترتيب (بينها فاصلة)=Side lengths in order (comma separated)|علامة الزاوية القائمة=Right-angle mark|علامات تساوي الأضلاع=Equal-side marks|رسم الأقطار=Draw diagonals|جمع متجهين=Add two vectors|طرح متجهين=Subtract vectors|ضرب متجه بعدد=Scalar multiple|متجه واحد=One vector|متجهان فقط=Two vectors only|المتجه الأول: المركبة السينية=Vector 1: x|المتجه الأول: المركبة الصادية=Vector 1: y|المتجه الثاني: السينية=Vector 2: x|المتجه الثاني: الصادية=Vector 2: y|العدد (للضرب)=Scalar|اسما المتجهين=Vector names
الدقيقة=Minutes|بدون عقارب ليرسمها الطالب=No hands (students draw)|البسط=Numerator|المقام=Denominator|شريط=Bar|بدون تظليل ليظلل الطالب=No shading (students shade)|قياس الزاوية بالدرجات=Angle in degrees|إخفاء الحل ليكمله الطالب=Hide solution for students|النواتج (بينها مسافات، حتى ٣)=Outcomes (space separated, up to 3)|احتمال كل ناتج بالترتيب=Probability of each outcome|عدد المراحل=Stages|مرحلتان=Two|مرحلة واحدة=One
أُدرجت المعادلة في ورقة العمل.=Equation added to the worksheet.|حُفظت في معادلاتي.=Saved to My Equations.|المشاركة غير متاحة هنا. اضغط مطولًا على الصورة أسفل الصفحة.=Sharing is not available here. Long-press the image below.|لم يكتمل التنزيل. حاول مرة أخرى.=Download did not finish. Try again.|أضف أسئلة إلى ورقة العمل أولًا.=Add questions to the worksheet first.|نُسخ الجدول. ألصقه في Word.=Table copied. Paste it into Word.|حدد الجدول أسفل الصفحة وانسخه.=Select the table below and copy it.|نُسخت الصورة. ألصقها في Word.=Image copied. Paste it into Word.|اضغط مطولًا على الصورة ثم اختر نسخ.=Long-press the image, then choose Copy.
نُسخ محتوى الخانة.=Slot copied.|قُص محتوى الخانة.=Slot cut.|حُددت المعادلة كاملة. اختر نسخ أو قص.=Whole equation selected. Choose Copy or Cut.|اكتب من لوحة المفاتيح. / كسر، ^ أس، _ دليل، الأسهم للتنقل، Ctrl+Z تراجع.=Type on the keyboard: / fraction, ^ power, _ subscript, arrows to move, Ctrl+Z to undo.|ضع المؤشر بعد الرسم مباشرة ثم اختر التعديل.=Put the cursor right after the figure, then choose edit.|الصورة بخلفية شفافة.=Images will be transparent.|الصورة بخلفية بيضاء.=Images will have a white background.|أُضيف إلى رموزي المفضلة.=Added to favorites.|اختر الآن رمزًا من إحدى اللوحات لإضافته.=Now pick a symbol from any panel.
اكتب معادلة أولًا.=Write an equation first.|حدد النص أسفل الصفحة وانسخه.=Select the text below and copy it.|نُسخت المعادلة. الصقها في Word بـ Ctrl+V.=Equation copied. Paste into Word with Ctrl+V.|نُسخ نص LaTeX.=LaTeX copied.|الرسوم تُنسخ صورةً لا معادلةً.=Figures are copied as images, not equations.|أُدرجت في ورقة العمل.=Added to the worksheet.|أُدرجت معادلة قابلة للتعديل في Word.=Editable equation inserted in Word.|أُدرجت المعادلة في مستند Word.=Equation inserted in the Word document.|تعذّر الإدراج في Word — استخدم «صورة للنسخ» ثم الصق.=Could not insert. Use “Image to copy”, then paste.|أُضيف السؤال إلى ورقة العمل أسفل الصفحة.=Question added to the worksheet below.
`.trim().split(/[\n|](?=[^=|\n]*=)/).forEach(p=>{const i=p.indexOf('=');D[p.slice(0,i).trim()]=p.slice(i+1).trim()});
/* مفاتيح إضافية */
Object.assign(D,{'ص⁺':'Z⁺','أ▲':'A▲','أ▼':'A▼','دص/دس':'dy/dx','قوس':'Arc','ج':'C','مم²':'mm²','سم²':'cm²','م²':'m²','كم²':'km²','مم³':'mm³','سم³':'cm³','م³':'m³','شطب':'Cross','معيار':'Norm','من':'from','إلى':'to','ضيق':'Narrow'});
/* مفاتيح تحتوي على = أو | */
D['أ: من (فارغ = −∞)']='A: from (empty = −∞)';D['أ: إلى (فارغ = ∞)']='A: to (empty = ∞)';D['خطوة أرقام المحورين (فارغ = تلقائي)']='Axis step (empty = auto)';

const AR=/[\u0621-\u064A\u0660-\u0669\u066A\u066B\u06F0-\u06F9\u060C\u061B]/;
const digits=s=>s.replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632).replace(/٫/g,'.').replace(/٪/g,'%');
function tr(s){
  if(!AR.test(s))return s;
  const lead=s.match(/^\s*/)[0],tail=s.match(/\s*$/)[0],t=s.trim();
  if(D[t]!==undefined)return lead+D[t]+tail;
  let m;
  if(m=t.match(/^في Word: (.+) نقطة$/))return 'In Word: '+digits(m[1])+' pt';
  if(m=t.match(/^الخط: (.+)$/))return 'Font: '+m[1];
  if(t.includes('\n'))return t.split('\n').map(tr).join('\n');
  return s.split(/(\s+)/).map(w=>Object.prototype.hasOwnProperty.call(TOK,w)?TOK[w]:digits(w.replace(/[\u0621-\u0655]+/g,tok).replace(/،/g,',').replace(/؛/g,';'))).join('');
}
window.kmTr=tr;

/* ترجمة عناصر الصفحة، مع ترك ما يكتبه المستخدم كما هو */
const skip='.seg,script,style,textarea,[contenteditable],#kp-root,#kp-print,#lang-switch';
function text(n){const p=n.parentElement;if(!p||p.closest(skip))return;const v=tr(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v}
function walk(root){
  if(root.nodeType===3)return text(root);
  if(root.nodeType!==1||root.closest(skip))return;
  [root,...root.querySelectorAll('*')].forEach(e=>{
    if(e.closest(skip))return;
    if(e.tagName==='BUTTON'&&AR.test(e.textContent))e.dataset.ar=e.textContent;
  });
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const list=[];let n;while((n=w.nextNode()))list.push(n);list.forEach(text);
  [root,...root.querySelectorAll('[placeholder],[title],[aria-label]')].forEach(e=>['placeholder','title','aria-label'].forEach(a=>{const v=e.getAttribute(a);if(v&&tr(v)!==v)e.setAttribute(a,tr(v))}));
}

/* ───────── الاتجاه والمعادلة ───────── */
window.kmEN=true;
document.documentElement.lang='en';document.documentElement.dir='ltr';document.title='Math Writer — Abd Ammar';
document.head.insertAdjacentHTML('beforeend','<style>#board,#work #board{direction:ltr}dialog[open],#pop{direction:ltr!important}#bar button,#bar details>div button{text-align:left!important}#bar details div{right:auto!important;left:0}.keys{grid-template-columns:repeat(6,minmax(0,1fr))}.keys button{overflow-wrap:anywhere;font-size:.95rem;padding:0 2px}@media(min-width:900px){.keys{grid-template-columns:repeat(12,minmax(0,1fr))}}</style>');
ltr=true;
/* digits متغيّر عام في التطبيق (أرقام العرض): اجعله غربيًا */
window.digits='0123456789';
const conv0=conv;conv=v=>conv0(v).replace(/٫/g,'.');
const ins0=ins,put0=put,load0=load;
ins=n=>ins0(latin([n])[0]);
put=(...ns)=>put0(...latin(ns));
load=a=>load0(latin(a));
/* لا تخرج القائمة المنسدلة عن حافة الشاشة */
document.querySelectorAll('#bar details').forEach(d=>d.addEventListener('toggle',()=>{const m=d.querySelector('div');if(!d.open||!m)return;m.style.transform='';const r=m.getBoundingClientRect(),dx=Math.min(0,innerWidth-8-r.right);if(dx)m.style.transform='translateX('+dx+'px)'}));
/* نصوص الرسوم المرسومة على اللوحات */
const fill=CanvasRenderingContext2D.prototype.fillText,meas=CanvasRenderingContext2D.prototype.measureText;
CanvasRenderingContext2D.prototype.fillText=function(s,...a){this.direction='ltr';return fill.call(this,tr(String(s)),...a)};
CanvasRenderingContext2D.prototype.measureText=function(s){return meas.call(this,tr(String(s)))};
document.querySelectorAll('.prow .seg button').forEach(b=>{if(b.textContent==='123')b.setAttribute('aria-pressed',true);else if(b.textContent==='١٢٣')b.setAttribute('aria-pressed',false)});
/* رموز اللوحات */
(window.kmPalettes||[]).forEach(p=>p[2].forEach(it=>{if(it.s!==undefined)it.s=tok(it.s);if(it.n)it.n=latin([it.n])[0];if(it.q)it.q=latin(it.q)}));

/* أسئلة ورقة العمل الجديدة تُضاف بالإنجليزية */
document.getElementById('qs').addEventListener('click',e=>{
  if(!e.target.closest('button'))return;const it=items[items.length-1];if(!it)return;
  it.q=tr(it.q);if(it.tb){it.tb.h=it.tb.h.map(tr);it.tb.v=it.tb.v.map(tr)}save();sheet()});

document.getElementById('add').addEventListener('click',()=>{const it=items[items.length-1];if(it){it.q=tr(it.q);save();sheet()}});

/* قيم الحقول الافتراضية في نوافذ الرسوم */
const dialog0=dialog;
dialog=function(name,k,old){dialog0(name,k,old);
  if(!old){const d=document.querySelector('dialog[open]');d.querySelectorAll('input[data-i]').forEach(el=>el.value=tr(el.value));if(d.oninput)d.oninput()}};

/* عناوين الورقة الافتراضية */
document.querySelectorAll('h2#title,main>p[contenteditable]').forEach(e=>{const t=e.textContent.trim();if(D[t])e.textContent=D[t]});

new MutationObserver(list=>list.forEach(m=>{
  if(m.type==='characterData')return text(m.target);
  m.addedNodes.forEach(n=>{walk(n)});
  const b=m.target.closest&&m.target.closest('button');if(b&&AR.test(b.textContent)){b.dataset.ar=b.textContent;walk(b)}
})).observe(document.body,{childList:true,subtree:true,characterData:true});
walk(document.body);
/* إعادة بناء ما رُسم قبل تبديل اللغة */
[...document.querySelectorAll('#rt button')].find(b=>b.dataset.ar==='صيغ رياضية')?.click();
document.querySelectorAll('.prow .pk').forEach(b=>{if(!b.querySelector('canvas'))b.textContent=tr(b.textContent)});
document.querySelectorAll('.cat b').forEach(b=>{const x={'س':'x','س²':'x²','جا':'sin','سم²':'cm²','أ⃗':'a⃗','ص⁺':'Z⁺'}[b.textContent];if(x)b.textContent=x});
sheet();shelf();draw();
})();
