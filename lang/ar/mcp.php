<?php
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

/**
 * Arabic strings for MCP activity.
 *
 * @package   mod_mcp
 * @copyright 2026 Eduardo Kraus {@link https://eduardokraus.com}
 * @license   http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

defined('MOODLE_INTERNAL') || die;

$string['activitytype'] = 'نوع النشاط (اختياري)';
$string['addinstance'] = 'إضافة تجربة تفاعلية';
$string['attempt'] = 'محاولة';
$string['attemptfinished'] = 'تم إرسال محاولتك.';
$string['attemptinprogress'] = 'محاولتك قيد التنفيذ.';
$string['beginattempt'] = 'بدء التقييم';
$string['completioninteractive'] = 'عندما يطلب المستند التفاعلي إكمال النشاط';
$string['completionnotallowed'] = 'لا تسمح قواعد الإكمال الحالية بإنهاء هذا النشاط من خلال المستند.';
$string['connectionanother'] = 'هل تحتاج إلى ربط تطبيق ChatGPT أو Claude آخر أو إعادة تفويض حسابك؟ اتبع التعليمات التالية:';
$string['connectionnew'] = 'إعداد الاتصال بالذكاء الاصطناعي';
$string['connectionrequired'] = 'لم تربط حسابك في Moodle بعد بـ ChatGPT أو Claude. اربط إحدى الخدمتين بموقع Moodle هذا، وامنح الإذن باستخدام حسابك، ثم عد لاستخدام التعليمات أدناه.';
$string['content'] = 'مستند HTML (بما في ذلك CSS وJavaScript)';
$string['content_help'] = 'استخدم مستند HTML كاملاً يحتوي على أنماط ونصوص برمجية مضمنة. تُنفذ النصوص داخل إطار iframe معزول.';
$string['copyprompt'] = 'نسخ التعليمات';
$string['copypromptfailed'] = 'تعذر النسخ تلقائيًا. حدد التعليمات وانسخها يدويًا.';
$string['copypromptfloat'] = 'تم نسخ المحتوى';
$string['copypromptsucceeded'] = 'تم نسخ التعليمات!';
$string['descriptionchanged'] = 'تم تغيير وصف النشاط. أعد تحميله قبل تحديثه.';
$string['duplicatequestion'] = 'يجب أن يكون لكل سؤال في التقييم معرّف فريد.';
$string['editcontent'] = 'تحرير محتوى النشاط';
$string['empty_data'] = 'لا يجوز أن يكون محتوى HTML فارغًا.';
$string['finishattempt'] = 'إرسال الإجابات والإنهاء';
$string['gallerylinkbutton'] = 'عرض المزيد من الأمثلة';
$string['gallerypause'] = 'إيقاف التبديل التلقائي مؤقتًا';
$string['galleryplay'] = 'استئناف التبديل التلقائي';
$string['grade'] = 'الدرجة القصوى';
$string['gradescalenotsupported'] = 'تدعم التجارب التفاعلية التقييم بالنقاط أو دون درجة، ولا تدعم سلالم التقدير.';
$string['informationhelp'] = 'للاختبار، استخدم selection وcount وshuffle وquestions مع id وtext وoptions وanswer وpoints. تقبل الأنواع الأخرى JSON عامًا. اترك الحقل فارغًا عند عدم استخدامه.';
$string['informationjson'] = 'معلومات JSON (اختياري)';
$string['informationtitle'] = 'نوع النشاط والمعلومات';
$string['invalidinitialcompletion'] = 'يدعم الإكمال الأولي التعطيل أو الإكمال اليدوي أو الإكمال التلقائي بالمشاهدة فقط عندما يكون إكمال المقرر مفعّلًا.';
$string['invalidquestionconfiguration'] = 'إعدادات اختيار أسئلة JSON غير صالحة.';
$string['invalidquestioncount'] = 'حدد عددًا صالحًا من الأسئلة لا يتجاوز عدد الأسئلة المختلفة المتاحة.';
$string['manageactivity'] = 'إدارة تجربة تفاعلية';
$string['manageactivitybutton'] = 'فتح المدير للاستخدام مع ChatGPT';
$string['manageactivityhelp'] = 'استخدم هذا الخيار لإنشاء التجربة أو تعديلها في ChatGPT دون ربط ChatGPT بـ Moodle. انسخ التعليمات المُنشأة من المدير والصقها في محادثتك مع ChatGPT.';
$string['materialtemplatescourse'] = 'قوالب المقرر';
$string['materialtemplatescreate'] = 'إنشاء قالب';
$string['materialtemplatescreatehelp'] = 'انسخ التعليمات الخاصة بالنطاق المطلوب إلى ChatGPT أو Claude. بعد حفظ القالب، أعد تحميل هذه النافذة وصفحة النشاط لمشاهدة النمط المحدّث.';
$string['materialtemplatesempty'] = 'لا يوجد قالب مسجل لهذا النطاق.';
$string['materialtemplateshelp'] = 'القوالب اختيارية. تكون الأولوية لقالب المقرر على قالب النظام. يدعم الإعداد الحالي قالبًا واحدًا لكل نطاق.';
$string['materialtemplatesinvalid'] = 'إعداد هذا القالب غير صالح ويمكن لمستخدم مخوّل استبداله.';
$string['materialtemplatesmanage'] = 'إدارة القوالب';
$string['materialtemplatesmanual'] = 'التعديل أو الإدخال يدويًا';
$string['materialtemplatesnewwindow'] = 'يفتح في نافذة جديدة';
$string['materialtemplatesreadonly'] = 'يمكن لمسؤول النظام فقط تغيير هذا القالب.';
$string['materialtemplatesreplace'] = 'يوجد قالب بالفعل لهذا النطاق. لا يستبدله القالب الجديد إلا بعد موافقتك الصريحة.';
$string['materialtemplatessite'] = 'قوالب النظام';
$string['materialthemehelp'] = 'اختر تصميمًا مرئيًا قابلًا لإعادة الاستخدام للتجارب التفاعلية. وهو مستقل عن سمة واجهة Moodle. تكون الأولوية لتصميم المقرر على التصميم الافتراضي للموقع. وتظل ألوان العلامة مستمدة من متغيرات CSS لسمة Moodle النشطة.';
$string['materialthemeinvalid'] = 'التصميم المرئي المحفوظ للمادة غير صالح. أعد إعداد تصميم المقرر أو التصميم الافتراضي للموقع قبل إنشاء المحتوى.';
$string['materialthemename'] = 'اسم التصميم المرئي';
$string['materialthemerequired'] = 'لم يُضبط تصميم مرئي قابل لإعادة الاستخدام لهذا المقرر. قبل إنشاء أو حفظ مواد جديدة، سجّل تصميمًا للمقرر أو للموقع عبر mcp_configure_material_theme ‏(ChatGPT/Claude) أو صفحة إعداد التصميم في Moodle. لا تخترع تصميمًا افتراضيًا.';
$string['materialthemesaved'] = 'تم حفظ التصميم المرئي للمادة.';
$string['materialthemescope_site_link'] = 'إعداد التصميم الافتراضي للموقع';
$string['materialthemescopecourse'] = 'سيُستخدم هذا التصميم لجميع المواد الجديدة في هذا المقرر. وإذا لم يُضبط تصميم للمقرر، فسيُستخدم التصميم الافتراضي للموقع.';
$string['materialthemescopesite'] = 'هذا هو التصميم المرئي الافتراضي لكل التجارب التفاعلية الجديدة في Moodle ما لم يكن للمقرر تصميم خاص.';
$string['materialthemestyle'] = 'إرشادات النمط المرئي (التخطيط والخطوط والبطاقات والتباعد والصور)';
$string['materialthemetitle'] = 'التصميم المرئي للمواد التعليمية';
$string['mcp:addinstance'] = 'إضافة تجارب تفاعلية';
$string['mcp:manage'] = 'تحرير التجارب التفاعلية';
$string['mcp:submit'] = 'إرسال إجابات تقييم التجربة التفاعلية';
$string['mcp:view'] = 'عرض التجارب التفاعلية';
$string['missingcontent'] = 'إنشاء النشاط';
$string['missingcontenthelp'] = 'أنشئ محتوى هذا النشاط باستخدام ChatGPT أو Claude. يصبح المحتوى متاحًا بعد حفظه وفق إعدادات الرؤية في Moodle.';
$string['modulename'] = 'تجربة تفاعلية';
$string['modulename_help'] = 'أنشئ تجارب تفاعلية باستخدام HTML وCSS وJavaScript من خلال ChatGPT أو Claude.';
$string['modulenameplural'] = 'تجارب تفاعلية';
$string['pluginadministration'] = 'إدارة التجارب التفاعلية';
$string['pluginname'] = 'تجربة تفاعلية';
$string['preview'] = 'معاينة المحتوى';
$string['privacy:metadata:mcp_attempts'] = 'يخزن المستخدم وحالة كل محاولة تقييم واستخدام الأسئلة الأصلية.';
$string['privacy:metadata:mcp_attempts:userid'] = 'المستخدم الذي أرسل المحاولة.';
$string['privacy:metadata:mcp_revisions'] = 'يخزن مؤلف كل مراجعة HTML.';
$string['privacy:metadata:mcp_revisions:createdby'] = 'المستخدم الذي أنشأ هذه المراجعة.';
$string['privacy:metadata:mcp_state'] = 'يخزن بيانات استئناف التقدم لكل مستخدم وعلامة الإكمال المخصصة.';
$string['privacy:metadata:mcp_state:statejson'] = 'بيانات التقدم التي أدخلها الطالب في المستند التفاعلي.';
$string['privacy:metadata:mcp_state:userdatajson'] = 'إجابات المتعلمين وبيانات المستخدم الأخرى في النشاط.';
$string['privacy:metadata:mcp_state:userid'] = 'المستخدم الذي تعود إليه بيانات التقدم المحفوظة.';
$string['privacy:metadata:mcp_tracking'] = 'يخزن أحداث التفاعل المحدودة المرسلة من المستند.';
$string['privacy:metadata:mcp_tracking:datajson'] = 'بيانات نتائج الأحداث الناتجة عن تفاعل الطالب.';
$string['privacy:metadata:mcp_tracking:userid'] = 'المستخدم الذي تفاعل مع النشاط.';
$string['progressconflict'] = 'تم تحديث التقدم في نافذة أخرى. أعد تحميله قبل الحفظ.';
$string['promptcolours'] = 'قاعدة إلزامية للهوية البصرية للسمة {$a->theme}: المتغيرات {$a->variables} هي المصادر الوحيدة لألوان العلامة. لا تخترع لوحة أخرى ولا تستخدم ألوان hex أو rgb()/rgba() أو hsl()/hsla() أو أسماء ألوان ثابتة للأقسام الرئيسية أو التدرجات ونقاطها أو الأزرار والروابط والحدود والرموز والبطاقات وحالات hover/focus والعناصر الزائفة. جميع ألوان العلامة يجب أن تستخدم var({$a->primary}, #0d6efd) و var({$a->complementary}, var({$a->primary}, #0d6efd)), أو رموز محلية مشتقة من هذه المتغيرات. مثال صالح: .hero { background: linear-gradient(123deg, var({$a->primary}, #0d6efd), var({$a->complementary}, var({$a->primary}, #0d6efd))); }. استخدم color-mix() مع هذه المتغيرات للألوان الوسيطة والشفافية. استخدم متغيرات قنوات -rgb المطابقة المذكورة أعلاه لألوان العلامة الشفافة، مثل rgba(var(--bs-primary-rgb), .12)؛ لا تثبّت قيم قنوات RGB ولا تخترع لوحة ألوان مختلفة. يُسمح بالألوان الثابتة فقط كقيمة احتياطية داخل var() أو للألوان المحايدة وحالات الوصول الدلالية، وليس بدلاً من ألوان العلامة. افحص جميع قواعد CSS واستعلامات الوسائط والعناصر الزائفة قبل التسليم واستبدل أي لون مخترع. ينقل mod_mcp قيم السمة الحالية إلى iframe المعزول في Moodle؛ وتظل القيم الاحتياطية ضرورية للمعاينات المستقلة والتطبيق.';
$string['promptdarkmode'] = 'يجب أن يدعم CSS الوضعين الفاتح والداكن: اجعل الأنماط الفاتحة افتراضية، واستخدم @media (prefers-color-scheme: dark) وادعم [data-bs-theme="dark"] و[data-bs-theme="light"] عند توفرهما. يعمل HTML في iframe معزول ويجب أن يعرّف أنماطه الخاصة دون الاعتماد على أنماط صفحة Moodle. احرص على تباين واضح بين الخلفيات والنصوص والحدود وعناصر التحكم.';
$string['promptdescriptioncase'] = 'أنشئ دراسة حالة يتخذ فيها المتعلم قرارات ويستكشف نتائجها ويتلقى تفسيرًا لاختياراته. سيسأل ChatGPT أو Claude المعلم: «ما السيناريو والسياق الواقعي؟»، «من الجمهور وما الهدف التعليمي؟»، «كم قرارًا يجب أن تتضمنه التجربة؟»، «هل يستطيع الطلاب العودة ومراجعة الاختيارات؟» و«هل لديك مستندات أو أمثلة مرجعية؟». يجب أن تتفرع المسارات باتساق وتعرض العواقب والتعليقات المفيدة من دون طرق مسدودة.';
$string['promptdescriptioncustom'] = 'أنشئ النشاط التعليمي الذي تتخيله من دون التقيد بالأنواع الأخرى. سيسأل ChatGPT أو Claude أولاً: «ما نوع النشاط الذي تريد إنشاءه؟» ثم، حسب إجابتك: «كيف ينبغي أن يعمل؟»، «ما المحتوى والجمهور والهدف التعليمي؟»، «ما التفاعلات التي تود تضمينها؟» و«هل لديك مستندات أو صور أو مراجع؟». ينتظر إجاباتك والمواد التي تقدمها قبل توليد المحتوى، ويمكنك طلب خصائص إضافية بحرية.';
$string['promptdescriptioninteractive'] = 'أنشئ اختبارًا تفاعليًا بأسئلة بترتيب ثابت أو عشوائي يصححها Moodle. قبل البدء يسأل ChatGPT أو Claude: «ما الموضوع والجمهور والهدف التعليمي؟»، «كم سؤالًا تريد؟»، «هل نخلط الأسئلة؟»، «كم سؤالًا نختار عشوائيًا في كل محاولة؟» و«هل لديك ملفات أو مواد مرجعية؟». تبقى مفاتيح الإجابات في JSON على الخادم ولا تُدرج في HTML المعروض للطالب، ويجري التصحيح على الخادم.';
$string['promptdescriptionpage'] = 'أنشئ صفحة محتوى تعليمية فيها شروحات وأمثلة ورسوم بصرية، من دون درجات أو أسئلة تقييم. يسأل ChatGPT أو Claude: «هل تفضل درسًا توضيحيًا أو شرحًا خطوة بخطوة أو ملخصًا أو دراسة حالة أو تنسيقًا آخر؟»، «ما الموضوع والجمهور والهدف التعليمي؟»، «هل لديك تعليمات محددة؟» و«هل لديك ملفات PDF أو صور أو مراجع؟». ستتبع الصفحة إجاباتك وتستخدم المواد المقدمة بدلاً من اختراع مصادر.';
$string['promptdescriptionsimulation'] = 'أنشئ محاكاة تفاعلية يغيّر فيها المتعلم القيم ويراقب النتائج أو الرسوم البيانية أو المخططات. يسأل ChatGPT أو Claude: «ما الظاهرة أو العملية المطلوب محاكاتها؟»، «من الجمهور؟»، «ما المعلمات التي يمكن للمتعلم تغييرها؟»، «ما الوحدات والمعادلات والحدود الآمنة؟» و«ما النتائج المطلوب عرضها؟». إذا لم تتوافر قواعد موثوقة، فسيطلب المصادر والافتراضات قبل إنشاء النموذج حتى لا يقدم نتائج غير مدعومة.';
$string['promptdescriptionsurvey'] = 'أنشئ استبيان رضا يعرض سؤالاً في كل مرة ويحفظ الإجابات من دون درجات. يسأل ChatGPT أو Claude: «ما الهدف من الاستبيان؟»، «من سيجيب؟»، «كم سؤالاً تريد؟»، «ما المقاييس أو أنواع الإجابات؟»، «أي إجابات إلزامية؟» و«هل تحتاج إلى تقارير أو إخفاء الهوية؟». لا يمكن ضمان التقارير المجمعة أو إخفاء الهوية من دون دعم إضافي من الخادم، ويجب توضيح هذه القيود للمعلم.';
$string['promptdescriptiontimeline'] = 'أنشئ خطًا زمنيًا يمكن استكشافه لأحداث مرتبة بالتاريخ، مع تفاصيل يمكن للمتعلمين فتحها. يسأل ChatGPT أو Claude: «ما الموضوع والفترة الزمنية؟»، «ما الأحداث الرئيسية؟»، «من الجمهور؟»، «هل تفضل بطاقات الأحداث أم التفاصيل القابلة للتوسيع أم عوامل التصفية؟» و«هل لديك مصادر أو مواد مرجعية؟». يجب التحقق من التواريخ والحقائق وعدم اختراع أحداث أو مراجع غير موجودة.';
$string['promptfreedom'] = '<strong>هذه مجرد اقتراحات:</strong> لا تحتاج إلى الاكتفاء بها. اطلب من الذكاء الاصطناعي إضافة أي ميزات أو تفاعلات أو أفكار أخرى تريدها. الحد الوحيد هو خيالك.';
$string['promptimagealt'] = 'مثال مرئي على {$a}.';
$string['promptselectcase'] = 'دراسة حالة قائمة على القرارات';
$string['promptselectcustom'] = 'أختار بنفسي';
$string['promptselectinteractive'] = 'تفاعلي (اختبار، تمارين...)';
$string['promptselectpage'] = 'محتوى (صفحة)';
$string['promptselectsimulation'] = 'محاكاة تفاعلية';
$string['promptselectsurvey'] = 'استبيان رضا';
$string['promptselecttimeline'] = 'خط زمني';
$string['promptselecttitle'] = 'ماذا تريد إنشاءه؟';
$string['questionconfig'] = 'اختيار أسئلة JSON';
$string['questionnotconfigured'] = 'لم تُربط بهذا النشاط أي أسئلة خاضعة للتقييم.';
$string['questions'] = 'التقييم';
$string['questionselection'] = 'اختيار الأسئلة';
$string['questionsperattempt'] = 'الأسئلة لكل محاولة (الوضع العشوائي)';
$string['response'] = 'الإجابة';
$string['revisionconflict'] = 'عدّل مؤلف آخر هذا النشاط. أعد تحميله قبل الحفظ.';
$string['saveanswers'] = 'حفظ الإجابات';
$string['saveinformation'] = 'حفظ المعلومات';
$string['securecontent'] = 'تعمل الشيفرة المخصصة دون الوصول إلى جلسة Moodle.';
$string['selectionall'] = 'استخدام جميع أسئلة JSON';
$string['selectionrandom'] = 'سحب مجموعة فرعية دون إرجاع';
$string['shufflequestions'] = 'خلط ترتيب الأسئلة المعروضة';
$string['studentview'] = 'عرض الطالب';
$string['submissionsclosed'] = 'انتهت هذه المحاولة بالفعل.';
$string['trackinglimit'] = 'تم بلوغ الحد الأقصى لأحداث التفاعل في هذا النشاط.';
$string['yourgrade'] = 'درجتك: {$a}';
