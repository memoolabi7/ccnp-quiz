window.PDF_QUIZ_DATA = [
  {
    id:"pdf-1", part:"pdf",
    question:"ما هو عدد القفزات الأقصى (Maximum Hop Count) في بروتوكول IGRP؟",
    options:["15","100","255","224"], correct:"255",
    correctExplanation:"قيمة القفزات القصوى في IGRP هي 255، مقارنة بـ 15 في RIP.",
    conceptExplanation:"عدّ القفزات آلية لمنع الحلقات في بروتوكولات Distance Vector. القيمة الافتراضية في IGRP هي 100 ويمكن زيادتها إلى 255.",
    optionExplanations:[]
  },
  {
    id:"pdf-2", part:"pdf",
    question:"أي من المعادلات التالية تمثل حساب الكلفة في بروتوكول OSPF؟",
    options:["100,000,000 / Bandwidth","Bandwidth + Delay","Bandwidth / 256","Hop Count"], correct:"100,000,000 / Bandwidth",
    correctExplanation:"تحسب تكلفة واجهة OSPF بقسمة النطاق المرجعي على عرض نطاق الواجهة.",
    conceptExplanation:"في التنفيذ الكلاسيكي يكون النطاق المرجعي 100 ميجابت/ثانية، وكلما زاد عرض النطاق قلت الكلفة.",
    optionExplanations:[]
  },
  {
    id:"pdf-3", part:"pdf",
    question:"في بروتوكول IS-IS، ما هي القيمة المترية الافتراضية لأي واجهة (Narrow Metric)؟",
    options:["1","10","64","100"], correct:"10",
    correctExplanation:"القيمة المترية الافتراضية لواجهات IS-IS في النمط الضيق هي 10.",
    conceptExplanation:"النمط القديم لا يميز تلقائياً بين سرعات الواجهات ما لم تعدل الكلفة يدوياً.",
    optionExplanations:[]
  },
  {
    id:"pdf-4", part:"pdf",
    question:"ما هو عنوان Multicast IP الذي يستخدمه RIPv2 لإرسال التحديثات؟",
    options:["224.0.0.5","224.0.0.6","224.0.0.9","224.0.0.10"], correct:"224.0.0.9",
    correctExplanation:"يرسل RIPv2 تحديثاته إلى عنوان multicast 224.0.0.9.",
    conceptExplanation:"تعالج عنوان multicast بروتوكولياً الجيران المعنيون فقط بدلاً من استخدام broadcast.",
    optionExplanations:[]
  },
  {
    id:"pdf-5", part:"pdf",
    question:"في EIGRP، ما هو Hold Time الافتراضي؟",
    options:["10 ثواني","3 أضعاف وقت الترحيب (Hello Interval)","180 ثانية","90 ثانية"], correct:"3 أضعاف وقت الترحيب (Hello Interval)",
    correctExplanation:"يكون Hold Time في EIGRP عادةً ثلاث أضعاف فترة Hello.",
    conceptExplanation:"إذا لم تصل Hello خلال Hold Time يُعتبر الجار متوقفاً ويعاد حساب المسارات.",
    optionExplanations:[]
  },
  {
    id:"pdf-9", part:"pdf",
    question:"ما هو الحقل الذي يحدد الخدمة (مشابه لرقم المنفذ) في عنوان NSAP الخاص بـ IS-IS؟",
    options:["Area ID","System ID","NSEL","AFI"], correct:"NSEL",
    correctExplanation:"NSEL هو NSAP Selector ويحدد الخدمة داخل الجهاز.",
    conceptExplanation:"في NSAP يمثل NSEL الخدمة المقصودة؛ للموجهات IS-IS تكون قيمته عادةً 00.",
    optionExplanations:[]
  },
  {
    id:"pdf-10", part:"pdf",
    question:"في EIGRP، ما هي معادلة حساب المسافة العملية (Feasible Distance)؟",
    options:["Reported Distance + Cost to Neighbor","Reported Distance - Cost to Neighbor","Max(Reported Distance, Cost)","Reported Distance * 256"], correct:"Reported Distance + Cost to Neighbor",
    correctExplanation:"FD تساوي المسافة المبلغ عنها من الجار مضافاً إليها تكلفة وصلتنا معه.",
    conceptExplanation:"يستخدم الموجه FD لاختيار Successor ووضعه في جدول التوجيه.",
    optionExplanations:[]
  },
  {
    id:"pdf-15", part:"pdf",
    question:"ما طول System ID في بروتوكول IS-IS؟",
    options:["4 بايت","6 بايت","8 بايت","32 بت"], correct:"6 بايت",
    correctExplanation:"طول System ID في IS-IS ثابت ويساوي 6 بايت (48 بت).",
    conceptExplanation:"يختلف عن Router ID في OSPF الذي بطول 4 بايت.",
    optionExplanations:[]
  },
  {
    id:"pdf-17", part:"pdf",
    question:"في ACL، الرقم 105 ينتمي إلى أي نوع؟",
    options:["Standard IP ACL","Extended IP ACL","Ethernet ACL","Named ACL"], correct:"Extended IP ACL",
    correctExplanation:"الأرقام 100 إلى 199 تستخدم قوائم IP موسعة، وكذلك النطاق 2000 إلى 2699.",
    conceptExplanation:"القوائم القياسية تستخدم أرقاماً أخرى في نطاقات IOS التقليدية.",
    optionExplanations:[]
  },
  {
    id:"pdf-19", part:"pdf",
    question:"ما الذي يطبق لتحويل IGRP Metric إلى EIGRP Metric؟",
    options:["ضرب بـ 256","قسمة على 256","إضافة 100","ضرب بـ 10"], correct:"ضرب بـ 256",
    correctExplanation:"يضرب EIGRP قياس IGRP المكافئ بـ 256 لتوسيع النطاق الرقمي.",
    conceptExplanation:"يتيح هذا التوسيع دقة أكبر في التمييز بين المسارات.",
    optionExplanations:[]
  },
  {
    id:"pdf-20", part:"pdf",
    question:"كيف يحسب Wildcard Mask لشبكة فرعية 255.255.255.0 (/24)؟",
    options:["0.0.0.255","255.255.255.0","0.0.255.255","0.0.0.0"], correct:"0.0.0.255",
    correctExplanation:"يطرح قناع الشبكة من 255.255.255.255 ليعطي 0.0.0.255.",
    conceptExplanation:"الأصفار في wildcard تتطلب تطابقاً والواحد يتيح التجاهل.",
    optionExplanations:[]
  },
  {
    id:"pdf-24", part:"pdf",
    question:"أي أمر يستخدم لتطبيق قائمة ACL على واجهة الموجه؟",
    options:["access-group","access-list","access-class","apply-acl"], correct:"access-group",
    correctExplanation:"يربط أمر ip access-group قائمة ACL بواجهة واتجاه in أو out.",
    conceptExplanation:"access-list ينشئ القائمة، بينما access-class يربطها بخطوط VTY.",
    optionExplanations:[]
  },
  {
    id:"pdf-27", part:"pdf",
    question:"ما الأمر المستخدم لتعريف Router ID في OSPF يدوياً؟",
    options:["router-id <ip>","ip address <ip>","network <ip>","isis net <id>"], correct:"router-id <ip>",
    correctExplanation:"يطبق أمر router-id داخل إعدادات router ospf لتثبيت هوية الموجه.",
    conceptExplanation:"إذا لم يضبط يدوياً، يختار الموجه أعلى loopback ثم أعلى عنوان واجهة.",
    optionExplanations:[]
  },
  {
    id:"pdf-28", part:"pdf",
    question:"أي نوع من ACL يمكن تسميته (Named ACL)؟",
    options:["Standard فقط","Extended فقط","كلاهما Standard وExtended","لا يمكن تسمية القوائم"], correct:"كلاهما Standard وExtended",
    conceptExplanation:"يمكن تعريف قوائم Standard وExtended بالأسماء بدل الأرقام.",
    correctExplanation:"يمكن تسمية كلا نوعي ACL القياسية والموسعة.",
    optionExplanations:[]
  },
  {
    id:"pdf-30", part:"pdf",
    question:"ما الكلمة المفتاحية في ACL التي تعادل عنواناً بمقنع wildcard 255.255.255.255؟",
    options:["host","all","any","everyone"], correct:"any",
    correctExplanation:"الكلمة any اختصار لأي عنوان مصدر أو وجهة.",
    conceptExplanation:"في الصياغة التقليدية تعادل عنوان 0.0.0.0 مع wildcard 255.255.255.255.",
    optionExplanations:[]
  },
  {
    id:"pdf-32", part:"pdf",
    question:"كيف يحسب Wildcard Mask لمطابقة مضيف واحد محدد؟",
    options:["255.255.255.255","0.0.0.0","0.0.0.255","255.0.0.0"], correct:"0.0.0.0",
    correctExplanation:"Wildcard 0.0.0.0 يلزم تطابق كل البتات، أي مضيفاً واحداً محدداً.",
    conceptExplanation:"يمكن استخدام الكلمة host اختصاراً لعنوان مضيف وقناع 0.0.0.0.",
    optionExplanations:[]
  },
  {
    id:"pdf-35", part:"pdf",
    question:"ماذا يفعل الأمر: access-list 10 deny host 192.168.1.5؟",
    options:["يمنع شبكة 192.168.1.0 كاملة","يمنع الجهاز 192.168.1.5 فقط","يسمح للجهاز 192.168.1.5","يمنع أي جهاز ماعدا 192.168.1.5"], correct:"يمنع الجهاز 192.168.1.5 فقط",
    correctExplanation:"الكلمة host تعني wildcard 0.0.0.0 والتزام تطابق عنوان 192.168.1.5 فقط.",
    conceptExplanation:"قائمة standard تفحص عنوان المصدر فقط.",
    optionExplanations:[]
  },
  {
    id:"pdf-36", part:"pdf",
    question:"ما الأمر لتفعيل EIGRP على موجه؟",
    options:["router eigrp <AS-Number>","router ospf <Process-ID>","router rip","ip router isis"], correct:"router eigrp <AS-Number>",
    correctExplanation:"للدخول إلى إعدادات EIGRP يستخدم router eigrp متبوعاً برقم AS.",
    conceptExplanation:"يجب تطابق رقم AS بين الجيران لتكوين المجاورة.",
    optionExplanations:[]
  },
  {
    id:"pdf-37", part:"pdf",
    question:"ماذا يعني مصطلح NET في IS-IS؟",
    options:["Network Entity Title","Network Ethernet Type","New EIGRP Table","None of the above"], correct:"Network Entity Title",
    correctExplanation:"NET هو Network Entity Title ويعرف الجهاز في IS-IS.",
    conceptExplanation:"يتكون NET من Area ID وSystem ID وNSEL، وعادة يكون NSEL=00.",
    optionExplanations:[]
  },
  {
    id:"pdf-39", part:"pdf",
    question:"ماذا يحدث إذا كانت K-values غير متطابقة بين جاري EIGRP؟",
    options:["يعمل البروتوكول ببطء","لا تتشكل الجوار (Adjacency fails)","تجاهل K-values","يتم استخدام القيم الافتراضية"], correct:"لا تتشكل الجوار (Adjacency fails)",
    correctExplanation:"تطابق K-values شرط أساسي لتكوين مجاورة EIGRP.",
    conceptExplanation:"اختلاف معاملات الحساب يجعل الموجهين يستخدمان مقياسات غير متوافقة.",
    optionExplanations:[]
  },
  {
    id:"pdf-40", part:"pdf",
    question:"ما الأمر لعرض جدول جيران OSPF؟",
    options:["show ip ospf neighbors","show ip route","show ip ospf database","show ip protocols"], correct:"show ip ospf neighbors",
    correctExplanation:"يعرض الأمر الجيران وحالاتهم وعناوينهم والواجهات المتصلة بهم.",
    conceptExplanation:"هو أمر تشخيصي أساسي للتحقق من علاقات مجاورة OSPF.",
    optionExplanations:[]
  },
  {
    id:"pdf-42", part:"pdf",
    question:"ما هو ترتيب معالجة قواعد ACL؟",
    options:["عشوائي","من الأسفل للأعلى","من الأعلى للأسفل (Top-down)","الأكثر تحديداً تلقائياً"], correct:"من الأعلى للأسفل (Top-down)",
    correctExplanation:"يفحص الموجه ACL من السطر الأول ثم يتوقف عند أول تطابق.",
    conceptExplanation:"لذلك توضع القواعد المحددة قبل العامة.",
    optionExplanations:[]
  },
  {
    id:"pdf-44", part:"pdf",
    question:"ما الأمر لإزالة ACL رقم 10 من الموجه؟",
    options:["delete access-list 10","no access-list 10","remove access-list 10","clear access-list 10"], correct:"no access-list 10",
    correctExplanation:"في IOS يستخدم no access-list 10 لإزالة القائمة.",
    conceptExplanation:"حذف قائمة مطبقة قد يغير سلوك الواجهة بحسب إعدادات الجهاز.",
    optionExplanations:[]
  },
  {
    id:"pdf-49", part:"pdf",
    question:"ما الأمر للتحقق من واجهات EIGRP؟",
    options:["show ip eigrp interfaces","show ip interfaces brief","show ip route","show running-config"], correct:"show ip eigrp interfaces",
    correctExplanation:"يعرض هذا الأمر واجهات EIGRP وعدد الجيران والمؤقتات.",
    conceptExplanation:"أمر متخصص مفيد لتشخيص مشاركة الواجهات في EIGRP.",
    optionExplanations:[]
  },
  {
    id:"pdf-50", part:"pdf",
    question:"في ACL، المنفذ رقم 80 يستخدم لأي خدمة؟",
    options:["FTP","Telnet","HTTP","DNS"], correct:"HTTP",
    correctExplanation:"المنفذ 80 هو منفذ HTTP غير المشفر.",
    conceptExplanation:"معرفة أرقام المنافذ ضرورية لكتابة ACL موسعة.",
    optionExplanations:[]
  },
  {
    id:"pdf-53", part:"pdf",
    question:"ما الأمر لتفعيل التلخيص التلقائي في RIPv2؟",
    options:["auto-summary","no auto-summary","summary-address","ip summary-address"], correct:"auto-summary",
    correctExplanation:"الأمر auto-summary يفعل التلخيص التلقائي عند الحدود الفئوية.",
    conceptExplanation:"في الشبكات الحديثة يعطل غالباً بأمر no auto-summary.",
    optionExplanations:[]
  },
  {
    id:"pdf-54", part:"pdf",
    question:"ماذا تعني رسالة EIGRP: \"Neighbors not on common subnet\"؟",
    options:["عناوين واجهات الجارين ليست في نفس الشبكة الفرعية","أرقام AS غير متطابقة","قيم K-values غير متطابقة","كلمة السر خاطئة"], correct:"عناوين واجهات الجارين ليست في نفس الشبكة الفرعية",
    correctExplanation:"تظهر هذه الرسالة عند عدم وجود عناوين الجوار ضمن النطاق أو القناع المشترك.",
    conceptExplanation:"سببها غالباً خطأ إعداد عنوان IP أو mask.",
    optionExplanations:[]
  },
  {
    id:"pdf-55", part:"pdf",
    question:"ما نوع المصادقة التي يوفرها OSPF؟",
    options:["Clear text & MD5","SHA-256 only","No authentication","WPA2"], correct:"Clear text & MD5",
    correctExplanation:"يدعم OSPF مصادقة بلا كلمة، ونص واضح، وMD5.",
    conceptExplanation:"منع الجيران غير المصرح لهم يحمي تحديثات التوجيه.",
    optionExplanations:[]
  },
  {
    id:"pdf-57", part:"pdf",
    question:"أي أمر ينشئ Extended ACL مرقمة؟",
    options:["access-list 10 permit ...","access-list 101 permit ip ...","ip access-list extended MyACL","access-class 100 ..."], correct:"access-list 101 permit ip ...",
    correctExplanation:"قائمة IP موسعة مرقمة تستخدم access-list برقم من النطاق الموسع وتحدد البروتوكول.",
    conceptExplanation:"القوائم القياسية لا تحدد البروتوكول والطريق بالطريقة نفسها.",
    optionExplanations:[]
  },
  {
    id:"pdf-58", part:"pdf",
    question:"ما هي OSPF interface priority الافتراضية؟",
    options:["0","1","10","100"], correct:"1",
    correctExplanation:"القيمة الافتراضية لأولويات واجهة OSPF هي 1.",
    conceptExplanation:"القيم الأعلى تفوز في انتخاب DR/BDR والقيمة 0 تمنع الواجهة من الانتخاب.",
    optionExplanations:[]
  },
  {
    id:"pdf-60", part:"pdf",
    question:"أي أمر يستخدم لحفظ إعدادات Cisco؟",
    options:["save config","copy running-config startup-config","write memory","الخيارات B و C"], correct:"الخيارات B و C",
    correctExplanation:"كل من copy running-config startup-config و write memory يحفظان الإعدادات.",
    conceptExplanation:"الحفظ ضروري لضمان بقاء الإعدادات بعد إعادة التشغيل.",
    optionExplanations:[]
  }
];
