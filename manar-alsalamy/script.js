(async()=>{
const DATA={};
try{await Promise.all(['experience','education','projects','certificates','internships','volunteer'].map(async n=>{const r=await fetch(`data/${n}.json`);if(!r.ok)throw new Error(n);DATA[n]=await r.json()}))}
catch(e){document.querySelector('main').innerHTML='<p>Could not load the data files. Open the site through GitHub Pages or a local server.</p>';return}
let VIS={pages:[],items:[]},DRAFT=false;
try{const r=await fetch('data/visibility.json?'+Date.now());if(r.ok)VIS=await r.json()}catch(e){}
try{const d=localStorage.getItem('vis-draft');if(d){VIS=JSON.parse(d);DRAFT=true}}catch(e){}
VIS.pages=VIS.pages||[];VIS.items=VIS.items||[];
const HID_P=new Set(VIS.pages),HID_I=new Set(VIS.items),ALLJ=[];
const MAP={experience:'experience',volunteer:'experience',internships:'training',education:'education',projects:'projects',certificates:'certificates'};
for(const k in MAP){ALLJ.push(...DATA[k].map(r=>[MAP[k]+'/'+r.id,r.title||r.t||r.id]));DATA[k]=DATA[k].filter(r=>!HID_I.has(MAP[k]+'/'+r.id))}

const $=i=>document.getElementById(i+'-c');
const U=a=>'<ul>'+a.map(x=>'<li>'+x+'</li>').join('')+'</ul>';
const job=(t,o,w,b,id)=>`<div class="job"${id?` data-id="${id}"`:''}><div class="when">${w}</div><div><h3>${t}</h3><div class="org">${o}</div>${U(b)}</div></div>`;
$('internships').innerHTML=DATA.internships.map(r=>[r.title,r.org,r.period,r.points,r.id]).map(x=>job(...x)).join('');
$('volunteer').innerHTML=DATA.volunteer.map(r=>[r.title,r.org,r.period,r.points,r.id]).map(x=>job(...x)).join('');
$('education').innerHTML=DATA.education.map(r=>[r.title,r.org,r.period,r.points,r.id]).map(x=>job(...x)).join('');
const pj=(t,tag,intro,b,main,links,id)=>`<article data-id="${id}"${main?' class="main"':''}><h3>${t}</h3><div class="tag">${tag}</div>${intro?'<p>'+intro+'</p>':''}${b&&b.length?U(b):''}${links?'<p class="plinks">'+links.map(l=>`<a href="${l[1]}" rel="noopener" target="_blank">${l[0]}</a>`).join('')+'</p>':''}</article>`;
const L=(a,b)=>`<b>${a}:</b> ${b}`;
$('projects').innerHTML='<div class="proj">'+DATA.projects.map(p=>pj(p.title,p.tag,p.intro,p.points,p.main,p.links,p.id)).join('')+'</div>';
const grid=a=>'<div class="skills">'+a.map(x=>`<div><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')+'</div>';
$('skills').innerHTML='<h3 class="sub">Technical skills</h3>'+grid([["Programming","C++, Java, Python, SQL, Assembly, VHDL, HTML, CSS."],["AI/ML","Supervised/Unsupervised Learning, TensorFlow, NLP, MLOps, Model Deployment (Flask, Docker), Drift Monitoring."],["Networking","I2C, UART, SPI; troubleshooting hardware/software communication."],["Cybersecurity","Ethical Hacking (basics), Penetration Testing fundamentals."],["Automation & Robotics","PLC Programming, Arduino, Sensor Integration."],["Design & Tools","Canva, Figma, Microsoft Office Suite, Microsoft Project, Blender, Notion."],["Industrial Data & IT","Cross-file reconciliation of 8K–32K row datasets, instrument-tag verification, AI-assisted workflows, Help Desk & user-account exposure, SAP S/4HANA, Power Platform."],["OS & Platforms","Linux (Ubuntu - Kali), Windows, SAP S/4HANA, Microsoft Power Platform."]])+'<h3 class="sub">Soft skills</h3>'+grid([["Communication","Delivered technical presentations and team briefs to diverse audiences."],["Interpersonal","Collaborated across multidisciplinary teams in academic, corporate, and volunteer settings."],["Leadership","Directed volunteer teams, mentored peers, and coordinated project tasks."],["Time Management","Balanced academic workload, internships, and volunteer leadership simultaneously."],["Problem-Solving","Applied analytical reasoning to troubleshoot embedded system prototypes."],["Adaptability","Learned and applied new technologies quickly in both academic and corporate contexts."],["Work Ethic","Maintained reliability, professional standards, and attention to detail in all roles."]]);
const T=(t,c,team)=>`<li><b>${t}</b><br>${c}${team?'<br><small>Team: '+team+'</small>':''}</li>`;
$('presentations').innerHTML='<ul class="cols">'+[
T("Sustainable Smart Transformation Strategy for the Future Resources & Energy","Initiative with CPECC Rumaila, Mini Master of Business Administration (Mini MBA) – Business Administration & Management, Cambridge Training College Britain (May–Sep 2025), supervised by Professor Omar & From Scratch Training Center."),
T("Cambridge Analytica Scandal & Professional Ethics","University of Basrah, Professional Ethics Course, Dr. Ali Haddad.","Manar Mohammed, Safa Ali, Maryam Ayad"),
T("The Future of Healthcare and Augmented Reality Smart Contact Lenses","Presented by Manar Mohammed – 15 February 2025, Dr. Hassanin."),
T("Attendance Management System – Software Design","Dr. Ali Nabil","Manar Mohammed, Safa Ali, Maryam Ayad, Yousef Karim, Duha Fouad"),
T("Introduction to Multi-threading","Presented by Manar Mohammed – Dr. Mousab Operating Systems (OS)."),
T("Introduction to Information Gathering in Cyber Security","Presented by Manar Mohammed – Cyber Security Course, University of Basrah | Trainer: Dr. Wafaa Abdulridha (15 hours, Feb 2024)."),
T("Introduction to Shadow Website","Presented by Manar Mohammed – Cyber Security Course, University of Basrah | Trainer: Dr. Wafaa Abdulridha (15 hours, Feb 2024)."),
T("Internship Experience at Basra Gas Company","Presented by Manar Mohammed – Mr. Harith, Basra Gas Company."),
T("BGC Information Management SharePoint & E-Records Labeling","Presented by Manar Mohammed – Mr. Harith, Basra Gas Company."),
T("Search Algorithm in Python","Presented by Manar Mohammed – Algorithms – Dr. Musab."),
T("The Unsung Heroes of AI: Tools, You Didn't Know You Needed","Presented by Manar Mohammed – Prof. Omar, Scratch Training Center, Cambridge Training College Britain."),
T("Smart Contact Lenses","Presented by Manar Mohammed – Embedded Systems, Dr. Hassanin"),
T("Quantum Computing: A Topic Transforming the Future of Technology","Prepared by Manar Mohammed – Information Theory.","Manar Mohammed, Maryam Ayad, Safa Ali, Duha Nazem, Abbas Youssef, Youssef Kareem"),
T("Short Presentation About My Hobbies","Mr. Kadhim Waheeb – Basra Gas Company. Presented by Manar Mohammed."),
T("Remote Patient Monitoring System","Supervised by M.Sc. Hanady S. Ahmed.","Manar Mohammed, Safa Ali"),
T("D/A Converter – PLC lab","Dr. Wassan","Manar Mohammed, Maryam Ayad, Safa Ali")].join('')+'</ul>';
const ce=[
["Academic & online courses",["Python Course for Beginners – GDG Al-Iraqia | Trainer: Mohammed Ali, 20 hours (Mar 2024)","Fundamentals of AI – Google Developer Student Clubs | Instructor: Ahmad Al-Qaraghuli, 10 hours (Apr 2022)","Cyber Security Course – University of Basrah | Trainer: Dr. Wafaa Abdulridha, 15 hours (Feb 2024)","Project Management with AI – Creativity House | Instructor: Eng. Marwa Al-Saadi, 6 hours (Sep 2024)","From Personal Branding to Oil Industry Interviews – Ayman Sajjad Training Program | Trainer: Ayman Sajjad, 3 hours (Mar 2025)","Video Editing & Ads (Adobe Premiere Pro) – Avicenna E-Learning | Instructor: Eng. Sara Al-Dulaimi, 10 hours (Aug 2024)","SEO Basics, Stress Management, Computer Maintenance, SOLIDWORKS Basics – Self-study Courses (2023–2024)","Spanish Basics Course | Profa.Lola"]],
["Short-term programs",["PowerPoint & Artificial Intelligence Training Program – Social Development Committee | Instructor: Dr. Layth Al-Jubouri, 6 hours (2024)","Leadership Development: Empowering Teams for Success – Naseej Academy | Trainer: Eng. Firas Al-Zubaidi, 10 hours (2023)","Strategies for Active Learning – Technical & Vocational Training Corporation | 15 hours (2023)","Computer Maintenance Virtual Program – Ministry of Youth & Sports | 3 days (2022)","Microsoft Excel Course – IAC, Canada | IAC Certified Trainer, 10 hours, Score: 80/100 (Mar 2022)","Word Techniques Certification – IAC, Canada | IAC Certified Trainer, 8 hours (Sep 2021)","Facing Stress & Life Crises Program – International Training & Development Academy | Dr. Ibrahim Al-Khafaji, 3 days (2023)","PLC (Programmable Logic Controller) Training – Ministry of Youth & Sports | Eng. Ahmed Al-Mashhadani, 8 hours (2022)","The Way of the Future & Technology Program – Wahaj Initiative | Eng. Noor Al-Hasnawi, 5 hours (2023)"]],
["Workshops",["Writing & Designing a Professional Resume/CV – Taskforce Cosines | Eng. Rasha Kareem, 4 hours (2024)","Soft Robotics Workshop – University of Basrah | Dr. Ahmed Al-Fatlawi, 3 hours (Jul 2021)","Scientific Research Sources & References Workshop – Ministry of Youth & Sports | Dr. Ali Al-Bahadli, 3 hours (2022)","Introduction to SEO Workshop – Support Program for Iraqi Youth | Ahmed Alwan, 2 hours (2023)","Educational Communication Systems & Decision-Making – Al-Kareem Electronic Platform | Dr. Sabah Al-Taie, 2 hours (2023)","Design Principles of the UASB Reactor – International Friendship Center | Dr. Suhad Al-Hasnawi, 2 hours (2023)","Wireless Network Workshop – Arab Trainers Union | Eng. Nabil Al-Dulaimi, 3 hours (Mar 2022)","Fundamentals of AI Session – TeamX Tec / GDSC | Dr. Zainab Al-Shammari, 3 hours (2023)","Workshop of Engineering – AppGit Company | Eng. Mustafa Al-Tamimi, 3 hours (2023)","Secrets of University Excellence – ROSHN Academic Center | Dr. Israa Mohammed, 2 hours (2023)","International Scientific Virtual Symposium – International Friendship Center | Multinational Experts, 1 day (2023)","Insights into Future Education Workshop – Tlogia College, UK | Prof. Christopher James, 2 hours (2023)","From Project Initiation to Achieving Goals – Tlogia College, UK | Prof. David Sloan, 2 hours (2023)","4th International Symposium “Thesis and Path” – DiaEdu Conferences & Research Center | 3 hours (2024)","Canva Design Milestones (5 & 10 Projects) – Canva Team | Canva Community, 4 hours (2024)","Permian Basin Knowledge Forum 2025 – PioPetro Foundation, University of Houston, Texas Tech University, and Midland College | M. Soliman, Hossein Emadi, Ahmed Algarhy","Permian Tech Talk – Halliburton Drill Bit Team, supported by the PioPetro Foundation | Seth Anderie, Emilio Calao, Ahmed Algarhy","AI Made Easy: Build a Summarize & Send Project with Gemma 3.0 – Google Developer Groups - GDG Coast Lebanon | Speaker: Mohammed Bullay"]],
["Workshop certificates",["Path of Future and Technology Workshop (participation) – Wahaj Program for Development and Training, 2021","Word Techniques Course (attendance) – International Accreditation Center (IAC), 2 hours, 9 September 2021","Coping with Stress and Life Crises Workshop (participation) – International Academy for Training and Development / Iraq, 23–27 September 2021","Organizing Sources and References in Scientific Research Workshop (participation) – Ministry of Youth and Sport – Directorate General of Scientific Welfare, 27 September 2021","Fundamentals of Artificial Intelligence Session (attendance) – TeamX / Google Developer Student Clubs – University of Information Technology and Communications, 24 April 2022","Insights in Future Education Workshop (attendance) – Tlogia College (UK), 25 September 2021","The Role of Successful Planning Course (attendance) – Jazan University, College of Applied Medical Sciences, 27 September 2021","SOLID WORKS Program Basics Workshop (participation) – Ministry of Youth and Sport – Directorate General of Scientific Welfare, 21 September 2021","Introduction to SEO Workshop (participation) – Iraqi Youth Support Program, 25 September 2021","Design Principles for Upflow Anaerobic Sludge Blanket Reactor Lecture (attendance) – Knowledge Enrichment Academy (KEA), 29 September 2021","Programmable Logic Control (PLC) Workshop (participation) – Basra Directorate of Youth and Sports – Scientific Care Forum, 8 April 2022","Educational Communication Systems and their Role in Decision Making Workshop (participation) – Al-Kareem Electronic Platform, 2 hours, 21 September 2021","Writing and Designing a Professional Resume and CV Workshop (participation) – ICT Taskforce Initiative & COSINES, 24 February 2023","AI Made Easy: Build a Summarize & Send Project with Gemma 3.0 Workshop (attendance) – Google Developer Group, April 04, 2025","Workshop Of Engineering + (appreciation) – AppGit Company, 31 May 2022"]],
["Conferences & webinars",["Permian Tech Talk (attendance) – Halliburton / PioPetro Foundation, 5 November 2025","Permian Basin Knowledge Forum, Online Conference (attendance) – PioPetro Foundation, 8–9 October 2025","Requirements for Accrediting E-learning Practices and Educational Content Webinar (participation) – Naseej Academy, 1.5 hours, 29 September 2021","Virtual International Scientific Symposium on the Occasion of the International Day of Peace (attendance) – Knowledge Enrichment Academy (KEA) / International Friendship Organization, 22 September 2021","Fourth International Symposium of the International Scientific Program 'Atroha and Masar' (attendance) – Diae Conferences & Research Center, 2 hours, 29 September 2021","Secrets of University Excellence Evening (attendance) – Al-Awali Neighborhood Center, Neighborhood Centers Association in Makkah Region, 22 Safar 1443 AH"]],
["Achievements & speaking honor",["Creating 5 Designs in Canva – The Canva Team","Creating 10 Designs in Canva – The Canva Team","Panel Discussion: Women's Work in the Private Sector (appreciation) – Injah Platform, 15 September 2026"]],
["Training programs & professional certificates",["ENFIELD AI Summer School 2025 (participation) – ENFIELD, August 1, 2025","The Future of AI and Employment 2025, HubLive Program (recognition) – Hublive / Tafa3ul Hub","6-Month Self-Paced Professional Development Program (completion) – She Codes Too & DataCamp, Dec 2025","Forward – McKinsey.org, Jun 23, 2026","Mini MBA in Business Administration – Cambridge Training College Britain, Grade: Excellent, 15/6/2025 – 3/9/2025","Women in Tech Mentorship Program (completion) – Zain Iraq","Gemini Certified Educator – Google for Education, 20/12/2025","Gemini Certified Faculty – Google for Education, 20/12/2025","Gemini Certified Student (University) – Google for Education, 17/12/2025"]],
["Course certificates",["Computer Maintenance Course (participation) – Ministry of Youth and Sport – Directorate General of Scientific Welfare, 7–9 September 2021","PowerPoint and Artificial Intelligence Training Program (trainee) – Bidaa Social Development Committee (Al-Sana and Al-Majd Global Forum), 2 hours, 20/02/1443 AH","Active Learning Strategies Training Course (attendance) – Tamkeen Alhadaf for Training, 15 hours, 20–22/02/1443 AH","Python Course For Beginners (appreciation) – GDG Aliraqia, 18 Aug - 25 Aug 2025","Introduction to SQL (accomplishment) – DataCamp, 2 hours, Jul 14, 2025","Intermediate SQL (accomplishment) – DataCamp, 4 hours, Jul 23, 2025","Microsoft Office Excel Course (attendance) – International Accreditation Center (IAC), 10 hours, 24 March 2022","Cyber Security (completion) – University of Basrah – Avicenna E-Learning Center, 24 Feb 2024","Video Editing and Ads using Adobe Premiere Pro Course (passing) – Avicenna E-Learning Center / University of Basrah, 2 weeks, 18 August 2024","Introduction to Project Management Professional with Artificial Intelligence Webinar (participation) – Creativity House Training Center, 06/09/2024","CCST IT Support Training Course (completion) – SkillFuel Training Center, 15-Jan-2026","Spanish Basics Course (completion) – Hola Spanish, 4/10/2025","Industrial Instrumentation & Communication Training Course (achievement) – PE Academy (Pivot Elevate Ltd), 36 hours, 15-10-2026"]]];
$('certificates').innerHTML=ce.map((g,i)=>`<details${i<1?' open':''}><summary>${g[0]} <span>(${g[1].length})</span></summary>${U(g[1])}</details>`).join('');
$('languages').innerHTML='<div class="facts"><div><h3>Languages</h3><p>Arabic: Native<br>English: Professional working proficiency (Duolingo score 130)<br>Spanish: Elementary proficiency, A2 (Duolingo score 20)</p></div><div><h3>Causes</h3><p>Arts and Culture · Economic Empowerment · Education · Health · Science and Technology</p></div><div><h3>Hobbies & Interests</h3><p>Physical: Weightlifting, Pilates, yoga, martial arts<br>Artistic: Cello, graphic design<br>Technical: Programming, 3D modeling, video editing<br>Scientific: Research and continuous learning</p></div></div>';

$('about').innerHTML="<h3 style=\"font-size:22px\">Computer Engineer · Industrial Data &amp; Digital Systems</h3><p>Computer Engineer (B.Sc., University of Basrah, 2025) working as an Electrical, Instrumentation &amp; Telecom Engineer at the Ratawi Gas Processing Plant. I reconcile large engineering datasets, review multidisciplinary documentation and build the digital workflows around them.</p><h3 style=\"font-size:19px;margin:16px 0 4px\">Industrial data and quality</h3><p>Cross-file reconciliation of 8K–32K row datasets, instrument-tag verification across P&amp;IDs, Instrument Lists and I/O Lists, duplicate and inconsistency detection, and platform-level checks on the Daman Digital Platform.</p><h3 style=\"font-size:19px;margin:16px 0 4px\">IT and technical foundation</h3><p>IT Help Desk and IMIT trainee at Basrah Gas Company, CCST IT Support trained, with Windows, Linux and networking fundamentals, plus C++, Java, Python, SQL, Excel, MATLAB, Arduino and PLC.</p><h3 style=\"font-size:19px;margin:16px 0 4px\">Direction and community</h3><p>Growing as a Data &amp; AI Engineer with an interest in business and application analysis. Founder of Rifqa Company, and a speaker at Zain Women in Tech, Dar Al-Namarq AI workshops and GDSC TechFusion. Off duty: cello, weightlifting, Pilates and yoga.</p><div class=\"chips\"><span>Data reconciliation</span><span>Data quality</span><span>Help Desk &amp; IMIT</span><span>Embedded &amp; IoT</span><span>AI-assisted workflows</span><span>SQL · Python · Power Platform</span></div>";
$('experience').innerHTML=DATA.experience.map(r=>[r.title,r.org,r.period,r.points,r.id]).map(x=>job(...x)).join('');
$('founder').innerHTML=job("Founder","Rifqa Company","May 2024 – Present<br>Company owner",[]);
const root=document.documentElement,V=[['home','Home'],['competencies','Competencies'],['experience','Experience'],['training','Training'],['education','Education'],['projects','Projects'],['skills','Skills'],['certificates','Certificates'],['credentials','Talks'],['recommendations','Recommendations'],['founder','Founder'],['contact','Contact']],RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const V0=V.map(v=>v.slice());V.splice(0,V.length,...V.filter(v=>v[0]==='home'||!HID_P.has(v[0])));
const nav=document.getElementById('nav');nav.innerHTML=V.map(v=>`<a href="#${v[0]}" data-n="${v[0]}">${v[1]}</a>`).join('');
const cd={competencies:'Core competencies and professional expertise',recommendations:'8 LinkedIn recommendations',experience:'Ratawi GPP, CPECC, Nas Al-Iraq',founder:'Rifqa Company, company owner since May 2024',training:'BGC, Zain, ENFIELD, McKinsey',education:'B.Sc. Computer Engineering + Mini MBA',projects:'HeartLink, Tigris, robotic arm, SQL, electronics',skills:'Data, IT, AI, embedded and industrial',certificates:'Credential links and thumbnails',credentials:'Talks and presentations',contact:'Email, LinkedIn, references'};
document.getElementById('cards').innerHTML=V.slice(1).map((v,i)=>`<a class="card" href="#${v[0]}"><b>0${i+1}</b><h3>${v[1]}</h3><p>${cd[v[0]]}</p><em>→</em></a>`).join('');

/* ===== CERTIFICATES DATA =====
 Per certificate: img = thumbnail (embedded image), cred = credential URL,
 links = [{l:"YouTube",u:"https://..."},{l:"GitHub",u:"https://..."}] (label optional). Leave empty if none. */
const CERTS=DATA.certificates;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const lab=u=>/youtu/i.test(u)?'YouTube':/github/i.test(u)?'GitHub':/linkedin/i.test(u)?'LinkedIn':'Link';
let cc='All',cq='';const cats=['All',...[...new Set(["Workshops","Workshop certificates","Conferences & webinars","Achievements & speaking honor","Training programs & professional certificates","Course certificates",...CERTS.map(c=>c.cat)])].filter(k=>CERTS.some(c=>c.cat===k))];
function renderC(){const L=CERTS.filter(c=>(cc==='All'||c.cat===cc)&&(c.t+' '+c.m+' '+(Array.isArray(c.d)?JSON.stringify(c.d):c.d||'')).toLowerCase().includes(cq));
document.getElementById('cn').textContent=L.length+' of '+CERTS.length+' certificates';
document.getElementById('cf').innerHTML=cats.map(k=>`<button type="button" data-k="${esc(k)}" aria-pressed="${k===cc}">${esc(k)} <small>${k==='All'?CERTS.length:CERTS.filter(c=>c.cat===k).length}</small></button>`).join('');
document.getElementById('certificates-c').innerHTML=L.length?L.map((c,i)=>`<article class="cert" data-id="${c.id}" style="--d:${Math.min(i,12)*45}ms"><div class="th${c.img?' has':''}">${c.img?`<img src="${c.img}" alt="${esc(c.t)}" loading="lazy">`:`<span><b>${esc(c.t.split(/[\s(]/)[0].slice(0,14))}</b>certificate image</span>`}</div><div class="cb"><em>${esc(c.cat)}</em><h3>${esc(c.t)}</h3>${c.m?`<p>${esc(c.m)}</p>`:''}${c.d?`<details class="arx cdesc"><summary>Details</summary>${Array.isArray(c.d)?c.d.map(s=>`<h4>${esc(s.h)}</h4>${s.p?`<p>${esc(s.p)}</p>`:''}${s.l?`<ul>${s.l.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}`).join(''):`<p>${esc(c.d)}</p>`}</details>`:''}<div class="cl">${c.cred?`<a class="cr" href="${esc(c.cred)}" target="_blank" rel="noopener">Credential ↗</a>`:''}${c.links.map(k=>`<a href="${esc(k.u)}" target="_blank" rel="noopener">${esc(k.l||lab(k.u))} ↗</a>`).join('')}</div></div></article>`).join(''):'<p class="mut">No certificates match.</p>'}
document.getElementById('cf').addEventListener('click',e=>{const b=e.target.closest('button');if(b){cc=b.dataset.k;renderC()}});
document.getElementById('cs').addEventListener('input',e=>{cq=e.target.value.trim().toLowerCase();renderC()});
const lb=document.getElementById('lb');document.getElementById('certificates-c').addEventListener('click',e=>{if(e.target.tagName==='IMG'){lb.classList.remove('g');lb.querySelector('img').src=e.target.src;lb.hidden=false}});
const FIELD=[
{t:"Ratawi site: utility units and containers",s:"assets/images/img-058.webp"},
{t:"Site briefing with the team",s:"assets/images/img-059.webp"},
{t:"Checking a control panel installation",s:"assets/images/img-060.webp"},
{t:"Team discussion in the field",s:"assets/images/img-061.webp"},
{t:"On site with CPECC",s:"assets/images/img-062.webp"},
{t:"Cable tray and cabinet routing check",s:"assets/images/img-063.webp"},
{t:"Field walk-down at Ratawi",s:"assets/images/img-064.webp"},
{t:"Reviewing a CCTV & ACS layout drawing",s:"assets/images/img-065.webp"},
{t:"Installing a field enclosure on a pole",s:"assets/images/img-066.webp"},
];
let LI=FIELD,ix=0;const sh=i=>{ix=(i+LI.length)%LI.length;const im=lb.querySelector('img');im.src=LI[ix].s;im.alt=LI[ix].t;lb.querySelector('figcaption').textContent=LI[ix].t+' ('+(ix+1)+'/'+LI.length+')'};
document.querySelector('#experience-c .job>div:last-child').insertAdjacentHTML('afterbegin','<div class="ph">'+FIELD.map((f,i)=>`<button type="button" data-i="${i}" aria-label="${esc(f.t)}"><img src="${f.s}" alt="${esc(f.t)}" loading="lazy"></button>`).join('')+'</div><p class="ph-l">On site at Ratawi · tap a photo to enlarge</p>');
document.getElementById('experience-c').addEventListener('click',e=>{const b=e.target.closest('.ph button');if(b){LI=FIELD;lb.classList.add('g');sh(+b.dataset.i);lb.hidden=false}});
lb.querySelector('.p').addEventListener('click',e=>{e.stopPropagation();sh(ix-1)});lb.querySelector('.n').addEventListener('click',e=>{e.stopPropagation();sh(ix+1)});
addEventListener('keydown',e=>{if(!lb.hidden&&lb.classList.contains('g')){if(e.key==='ArrowLeft')sh(ix-1);if(e.key==='ArrowRight')sh(ix+1)}});
lb.addEventListener('click',()=>lb.hidden=true);addEventListener('keydown',e=>{if(e.key==='Escape')lb.hidden=true});renderC();
/* Mini MBA: modules, certificate thumbnail, links */
(()=>{const MBA=[["Leadership & Management","Building effective leadership styles and managing teams."],["Marketing Strategy","Understanding markets, branding and customer behavior."],["Human Resources Management","Recruitment, motivation and employee engagement."],["Finance & Accounting","Analyzing financial data and making informed business decisions."],["Sales & Negotiation","Persuasive communication and sales techniques."],["Presentation Skills","Delivering impactful, professional presentations."]];
const c=CERTS.find(x=>x.id==="c83"),jb=[...document.querySelectorAll('#education-c .job')].find(j=>/Mini MBA/.test(j.textContent));if(!c||!jb)return;
jb.querySelector(':scope>div:last-child').insertAdjacentHTML('afterbegin',`<div class="ph mba-c"><button type="button" aria-label="Enlarge Mini MBA certificate"><img src="${c.img}" alt="Mini MBA certificate, Cambridge Training College Britain" loading="lazy"></button></div><p class="ph-l">Certificate · tap to enlarge</p><div class="cl"><a class="cr" href="${esc(c.cred)}" target="_blank" rel="noopener">Verify certificate ↗</a>${c.links.map(k=>`<a href="${esc(k.u)}" target="_blank" rel="noopener">${esc(k.l)} ↗</a>`).join('')}</div>`);
jb.querySelector('.mba-c button').addEventListener('click',()=>{lb.classList.remove('g');lb.querySelector('img').src=c.img;lb.hidden=false})})();
/* University of Basrah: description, skills, videos */
(()=>{const jb=[...document.querySelectorAll('#education-c .job')].find(j=>/University of Basrah/.test(j.textContent)&&/Bachelor/.test(j.textContent));if(!jb)return;
const ids=["CT0bgPf0y7c","Y9JOOATFxDo","-jtRXjXKjrY","Jn2fnms0N-Q","Nze8tSu0LHc","L_BbMuLVwx4","I_QNgP8fdSI","rpU65Xib98w"];
const SK=["Data Entry","Telecom","AutoCAD","Online Data Entry","Digital Security","Neural Networks","Help Desk Support","Telecommunications","Operating Systems","Computer Maintenance","Networks","Adobe Illustrator","Data Control","Windows","Computer Systems Maintenance","Information Security","Adobe Premiere Pro","Telecommunications Engineering"];
jb.querySelector(':scope>div:last-child').insertAdjacentHTML('beforeend',`<div class="ub"><p>As a Computer Engineering student at the University of Basrah, I built a solid background over four years. In the first year, I studied Digital Systems, Programming, Electrical Circuits and Physics, with lab work and practical training in AutoCAD and communication skills. In the second year I explored Logic Design, Signals and Systems, Data Structures, Computer Organization and Probability, supported by advanced lab sessions. In the third year I focused on Operating Systems, Computer Architecture, DSP and Electronics, with hands-on MATLAB and Engineering Economics. In the final year I specialized in Embedded Systems, Networks, Information Theory and Software Design, strengthened by labs in control systems, microprocessors and network technologies.</p><p>This journey developed both my theoretical understanding and my ability to solve real-world engineering problems.</p><div class="chips" aria-label="Skills">${SK.map(s=>`<span>${esc(s)}</span>`).join('')}</div><p class="ph-l">Presentations and videos from my studies</p><div class="cl">${ids.map((d,i)=>`<a href="https://www.youtube.com/watch?v=${d}" target="_blank" rel="noopener">Video ${i+1} ↗</a>`).join('')}</div></div>`)})();
const CK={m:'Math & Stats',e:'Electronics & Circuits',p:'Programming & Software',s:'Systems & Networks',c:'Control & Embedded',g:'General & Science'};
const CUR=[['Foundations',[['Semester 1',['🔢|e|Digital Systems','➗|m|Mathematics I','⚡|e|Electrical Circuits','💻|p|Programming (C++)','🧪|g|Chemistry','🔬|e|Electrical Lab','⌨️|p|Programming Lab','🔤|g|English Language']],['Semester 2',['⚛️|g|Physics','🔤|g|English Language','🔌|e|Digital Circuits','🌳|p|Data Structures Lab','🧠|e|Logic Lab','🌲|p|Data Structures','➗|m|Mathematics II','📐|g|Computer Drawing (AutoCAD)','🔋|e|Digital Circuits (advanced)']]]],
['Core Engineering',[['Semester 1',['➗|m|Mathematics III','📡|s|Signals and Systems','🧠|e|Logic Design','💡|e|Physics of Devices','🌲|p|Data Structures','⚖️|g|Human Rights','🔬|g|Physics Lab','🧪|e|Logic Design Lab']],['Semester 2',['🔌|e|Digital Electronics','🖥️|s|Computer Organization','∫|m|Differential Equations','🎲|m|Probability & Statistics','📏|e|Measurement Tools','🧩|p|Algorithms Lab','🛠️|s|Computer Organization Lab','🧩|p|Algorithms']]]],
['Systems & Signals',[['Semester 1',['🏛️|s|Computer Architecture','🐧|s|Operating Systems','🌊|e|Digital Signal Processing','🔋|e|Electronics','📈|p|MATLAB Lab','🔬|e|Electronics Lab','🧮|m|Linear Algebra','💹|g|Engineering Economics','🛠️|s|Systems Lab']],['Semester 2',['🔲|c|Microprocessor Lab','🧰|s|Computer Maintenance Lab','📶|s|Digital Communications','🎯|m|Random Systems','🐧|p|OS Programming Lab','🤖|p|Intelligent Systems','🌊|e|DSP Lab','🔲|c|Microprocessors']]]],
['Specialization',[['Semester 1',['🌐|s|Networks','📊|m|Information Theory','🤝|g|Professional Ethics','🎛️|c|Control Systems Lab','🧱|p|Software Lab','🎚️|c|Control Systems','📝|p|Software Design']],['Semester 2',['⏱️|c|Discrete Control','🧵|s|Parallel Processing','🗂️|g|Project Management','🛰️|s|Network Technologies','🔧|c|Embedded Systems Lab','📡|s|Networks Lab','⚙️|c|Embedded Systems']]]]];
let cy=0,ck='';
function renderCur(){const Y=CUR[cy],cn={};Y[1].forEach(s=>s[1].forEach(c=>{const k=c.split('|')[1];cn[k]=(cn[k]||0)+1}));const tot=Object.values(cn).reduce((a,b)=>a+b,0),mx=Math.max(...Object.values(cn));let n=0;
document.getElementById('cur').innerHTML=`<div class="ct" role="group" aria-label="Study year">${CUR.map((y,i)=>`<button type="button" data-y="${i}" aria-pressed="${i===cy}">Year ${i+1}<small>${y[0]}</small></button>`).join('')}</div>
<div class="lg">${Object.keys(CK).map(k=>`<button type="button" class="c-${k}" data-k="${k}" aria-pressed="${k===ck}">${CK[k]}</button>`).join('')}</div>
<div class="sm">${Y[1].map((s,si)=>`<div class="sp" style="--d:${si*90}ms"><h3>${s[0]}<small>${s[1].length} courses</small></h3><div class="tg">${s[1].map(c=>{const[ic,k,nm]=c.split('|');return`<div class="tl c-${k}${ck&&ck!==k?' dim':''}" style="--d:${(n++)*35}ms"><i>${ic}</i>${nm}</div>`}).join('')}</div></div>`).join('')}</div>
<div class="mx"><p>Year ${cy+1} · ${tot} courses. Tap a category to spotlight it.</p>${Object.keys(CK).filter(k=>cn[k]).map(k=>`<div class="mr c-${k}"><span>${CK[k]}</span><div><b style="width:${cn[k]/mx*100}%"></b></div><span>${cn[k]}</span></div>`).join('')}</div>`}
document.getElementById('cur').addEventListener('click',e=>{const y=e.target.closest('[data-y]'),k=e.target.closest('[data-k]');if(y){cy=+y.dataset.y;ck='';renderCur()}else if(k){ck=ck===k.dataset.k?'':k.dataset.k;const sc=scrollY;renderCur();scrollTo(0,sc)}});renderCur();
const PRES=[
{t:'Sustainable Smart Transformation Strategy for the Future Resources & Energy',c:'Final project presentation, Mini MBA, Cambridge Training College Britain (May–Sep 2025) · Initiative with CPECC Rumaila',s:['Supervisor','Professor Omar & From Scratch Training Center'],w:null},
{t:'Cambridge Analytica Scandal & Professional Ethics',c:'Professional Ethics course, University of Basrah',s:['Supervisor','Dr. Ali Haddad'],w:['Manar Mohammed','Safa Ali','Maryam Ayad']},
{t:'The Future of Healthcare and Augmented Reality Smart Contact Lenses',c:'15 February 2025',s:['Supervisor','Dr. Hassanin'],w:'solo'},
{t:'Attendance Management System',c:'Software Design course',s:['Supervisor','Dr. Ali Nabil'],w:['Manar Mohammed','Safa Ali','Maryam Ayad','Yousef Karim','Duha Fouad']},
{t:'Introduction to Multi-threading',c:'Operating Systems course',s:['Supervisor','Dr. Mousab'],w:'solo'},
{t:'Introduction to Information Gathering in Cyber Security',c:'Cyber Security course, University of Basrah (15 hours, Feb 2024)',s:['Trainer','Dr. Wafaa Abdulridha'],w:'solo'},
{t:'Introduction to Shadow Website',c:'Cyber Security course, University of Basrah (15 hours, Feb 2024)',s:['Trainer','Dr. Wafaa Abdulridha'],w:'solo'},
{t:'Internship Experience at Basra Gas Company',c:'Basrah Gas Company',s:['Hosted by','Mr. Harith, BGC'],w:'solo'},
{t:'BGC Information Management: SharePoint & E-Records Labeling',c:'Basrah Gas Company',s:['Hosted by','Mr. Harith, BGC'],w:'solo'},
{t:'Search Algorithm in Python',c:'Algorithms course',s:['Supervisor','Dr. Musab'],w:'solo'},
{t:"The Unsung Heroes of AI: Tools You Didn't Know You Needed",c:'Scratch Training Center, Cambridge Training College Britain',s:['Supervisor','Prof. Omar'],w:'solo'},
{t:'Smart Contact Lenses',c:'Embedded Systems course',s:['Supervisor','Dr. Hassanin'],w:'solo'},
{t:'Quantum Computing: A Topic Transforming the Future of Technology',c:'Information Theory course',s:null,w:['Manar Mohammed','Maryam Ayad','Safa Ali','Duha Nazem','Abbas Youssef','Youssef Kareem'],n:'Prepared by Manar Mohammed'},
{t:'Short Presentation About My Hobbies',c:'Basrah Gas Company',s:['Hosted by','Mr. Kadhim Waheeb, BGC'],w:'solo'},
{t:'Remote Patient Monitoring System',c:'HeartLink project',s:['Supervisor','M.Sc. Hanady S. Ahmed'],w:['Manar Mohammed','Safa Ali']},
{t:'D/A Converter',c:'PLC lab',s:['Supervisor','Dr. Wassan'],w:['Manar Mohammed','Maryam Ayad','Safa Ali']},
{t:"Panel Discussion: Women's Work in the Private Sector",c:'Injah Platform · 15 September 2026 · programme for women in the oil and gas sector',s:null,w:'spk'}];
let pf='All';
function renderP(){const L=PRES.filter(x=>pf==='All'||(pf==='Solo'&&x.w==='solo')||(pf==='Team'&&Array.isArray(x.w))||(pf==='Speaker'&&x.w==='spk'));
document.getElementById('presentations-c').innerHTML=`<div class="pf2">${['All','Solo','Team','Speaker'].map(k=>`<button type="button" data-k="${k}" aria-pressed="${k===pf}">${k}</button>`).join('')}</div><div class="pg">${L.map((x,i)=>`<div class="pr" style="--d:${Math.min(i,10)*45}ms"><span class="rb ${x.w==='solo'?'so':x.w==='spk'?'sp':Array.isArray(x.w)?'tm2':'q'}">${x.w==='solo'?'Solo · Manar':x.w==='spk'?'Speaker · Manar':Array.isArray(x.w)?'Team of '+x.w.length:'Presenter: to confirm'}</span><h3>${esc(x.t)}</h3><p>${esc(x.c)}</p>${x.s?`<p><b>${x.s[0]}:</b> ${esc(x.s[1])}</p>`:''}${x.n?`<p>${esc(x.n)}</p>`:''}${Array.isArray(x.w)?`<div class="mm">${x.w.map(m=>`<span${m==='Manar Mohammed'?' class="me"':''}>${esc(m)}</span>`).join('')}</div>`:''}</div>`).join('')}</div>`}
document.getElementById('presentations-c').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b){pf=b.dataset.k;renderP()}});renderP();
const dc=[...document.querySelectorAll('#education-c .job')].find(j=>/SheCodesToo/.test(j.textContent)).lastElementChild,DCC=CERTS.filter(c=>/^(Data Analyst|Introduction to SQL|Intermediate SQL)/.test(c.t)&&c.img),six=CERTS.find(c=>/^Data Analyst/.test(c.t));
dc.insertAdjacentHTML('afterbegin',`<div class="ph">${DCC.map((c,i)=>`<button type="button" data-d="${i}" aria-label="${esc(c.t)}"><img src="${c.img}" alt="${esc(c.t)}"></button>`).join('')}</div><p class="ph-l">Certificates · tap to enlarge</p>`);
dc.insertAdjacentHTML('beforeend',`<div class="cl" style="margin-top:14px">${six.links.map(k=>`<a href="${esc(k.u)}" target="_blank" rel="noopener">${esc(k.l)} ↗</a>`).join('')}</div>`);
dc.addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(b){LI=DCC.map(c=>({s:c.img,t:c.t}));lb.classList.add('g');sh(+b.dataset.d);lb.hidden=false}});
const MK=[{s:"assets/images/img-067.webp",t:"McKinsey Forward: Take a Step Forward"},{s:"assets/images/img-068.webp",t:"#TakeAStepForward"}];
const mk=[...document.querySelectorAll('#internships-c .job')].find(j=>/McKinsey Forward/.test(j.textContent)).lastElementChild;
mk.insertAdjacentHTML('afterbegin','<div class="ph w">'+MK.map((f,i)=>`<button type="button" data-m="${i}" aria-label="${esc(f.t)}"><img src="${f.s}" alt="${esc(f.t)}"></button>`).join('')+'</div><p class="ph-l">McKinsey Forward · tap to enlarge</p>');
mk.addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(b){LI=MK;lb.classList.add('g');sh(+b.dataset.m);lb.hidden=false}});
const MB=[['🧭','m','Leadership & Management','Developing leadership styles and managing teams effectively.'],['📣','e','Marketing Strategy','Understanding markets, branding and customer behavior.'],['🤝','p','Human Resources','Recruitment, motivation and employee engagement.'],['📊','s','Finance & Accounting','Analyzing financial data and making informed decisions.'],['💬','c','Sales & Negotiation','Mastering persuasive communication and sales techniques.'],['🎤','g','Presentation Skills','Delivering professional and impactful presentations.']];
[...document.querySelectorAll('#education-c .job')].find(j=>/Mini Master/.test(j.textContent)).lastElementChild.insertAdjacentHTML('beforeend',`<div class="mb"><div class="mbr"></div><div class="mbl"><span>Technical</span><span>Managerial</span></div><div class="mg">${MB.map((m,i)=>`<button type="button" class="mt c-${m[1]}" aria-expanded="false" style="--d:${i*.3}s"><i>${m[0]}</i><b>${m[2]}</b><span>${m[3]}</span></button>`).join('')}</div></div>`);
document.querySelector('.mg').addEventListener('click',e=>{const b=e.target.closest('.mt');if(b)b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true')});
const SUM={experience:['Now an Electrical, Instrumentation & Telecom Engineer at Ratawi GPP (TotalEnergies / CPECC), after data and IT roles at Nas Al-Iraq and MoonWhale. Jump to a role:','.job h3'],
training:['Internship and training highlights: BGC 2024 (perfect 30/30), Zain Women in Tech, ENFIELD AI Summer School and McKinsey Forward. Jump to one:','.job h3'],
education:['B.Sc. Computer Engineering, University of Basrah (2021–2025), a Mini MBA from Cambridge Training College and the SheCodesToo × DataCamp scholarship. Explore the courses semester by semester.','.job h3',[['Curriculum journey','#cur']]],
projects:['Eight projects: the HeartLink IoT health monitor, the Tigris IT project at BGC, AI prompt engineering, SQL data analysis, robotics and electronics builds.','article h3'],
skills:['Programming, AI/ML, industrial data and IT platforms, plus soft skills. Languages: Arabic, English and Spanish (A2).','.skills h3'],
certificates:['Filter by category, search by name, and tap a thumbnail to enlarge it.',null],
credentials:[PRES.length+' talks and presentations, each showing who supervised it and whether I presented solo or with a team.',null],
contact:['Email, LinkedIn, GitHub or Instagram. References are listed below.',null]};
Object.entries(SUM).forEach(([k,[t,sel,ex]])=>{const v=document.querySelector('.view[data-v='+k+']');const els=sel?[...v.querySelectorAll(sel)].map(x=>[x.textContent.length>34?x.textContent.slice(0,32)+'…':x.textContent,x.closest('.job,article,.skills>div')||x]):[];(ex||[]).forEach(e=>els.push([e[0],v.querySelector(e[1])]));
v.querySelector('h2').insertAdjacentHTML('afterend',`<div class="sum"><p>${t}</p>${els.length?`<div class="jc">${els.map((e,i)=>`<button type="button" data-i="${i}">${esc(e[0])}</button>`).join('')}</div>`:''}</div>`);
const s=v.querySelector('.sum');s.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const t=els[+b.dataset.i][1];t.scrollIntoView({behavior:RM?'auto':'smooth',block:'center'});t.classList.remove('pulse');void t.offsetWidth;t.classList.add('pulse')})});
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.06});
const SEL='.job,.proj article,.skills>div,.facts>div,.cols li,details,.refs>div,.card,.stats>div,.lp';
function go(){let h=location.hash.slice(1).split('/')[0];if(h!=='links'&&!(h==='admin'&&document.querySelector('[data-v=admin]'))&&!V.some(v=>v[0]===h))h='home';
document.querySelectorAll('.view').forEach(v=>v.classList.toggle('on',v.dataset.v===h));
nav.querySelectorAll('a').forEach(a=>{const on=a.dataset.n===h;a.classList.toggle('on',on);if(on)a.scrollIntoView({inline:'center',block:'nearest'})});
scrollTo(0,0);const v=document.querySelector('.view.on');
v.querySelectorAll(SEL).forEach((el,i)=>{el.classList.add('rv');el.classList.remove('in');el.style.setProperty('--d',(i%6)*70+'ms');RM?el.classList.add('in'):io.observe(el)});
if(h==='home'&&!RM)cnt()}
function cnt(){document.querySelectorAll('.stats b[data-n]').forEach(e=>{const n=+e.dataset.n,t0=performance.now();(function s(t){const p=Math.min(1,(t-t0)/1500);e.textContent=Math.round(n*(1-Math.pow(1-p,3))).toLocaleString('en-US')+(e.dataset.s||'');if(p<1)requestAnimationFrame(s)})(t0)})}
addEventListener('hashchange',go);go();
addEventListener('scroll',()=>{document.getElementById('pg').style.width=(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)*100)+'%'},{passive:true});
const btn=document.getElementById('theme');try{const t=localStorage.getItem('theme');if(t)root.dataset.theme=t}catch(e){}
btn.onclick=()=>{const d=root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;root.dataset.theme=d?'light':'dark';try{localStorage.setItem('theme',root.dataset.theme)}catch(e){}col()};
let rgb='79,134,238';function col(){rgb=getComputedStyle(root).getPropertyValue('--net').trim()}col();
const W=['reliable decisions','clean, reconciled datasets','digital systems that work','industrial insight'],ty=document.getElementById('ty');
if(RM)ty.textContent=W[0];else{let w=0,c=0,dl=false;(function t(){const s=W[w];c+=dl?-1:1;ty.textContent=s.slice(0,c);let ms=dl?35:75;if(!dl&&c===s.length){dl=true;ms=1600}else if(dl&&c===0){dl=false;w=(w+1)%W.length;ms=350}setTimeout(t,ms)})()}
if(!RM){const g=document.getElementById('glow');addEventListener('pointermove',e=>{g.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;const c=e.target.closest&&e.target.closest('.job,.skills>div,.facts>div,.cols li,.card,.refs>div,.cert,.stats>div');if(c){const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;c.style.setProperty('--mx',x+'px');c.style.setProperty('--my',y+'px');if(!c.classList.contains('job')){c.style.transform=`perspective(800px) rotateX(${((y/r.height)-.5)*-7}deg) rotateY(${((x/r.width)-.5)*7}deg) translateY(-3px)`}}});
document.addEventListener('pointerout',e=>{const c=e.target.closest&&e.target.closest('.card,.skills>div,.facts>div,.cert,.stats>div');if(c)c.style.transform=''});
const cv=document.getElementById('net'),x=cv.getContext('2d');let P=[],mx=-999,my=-999,Wd,H;
function rs(){Wd=cv.width=innerWidth;H=cv.height=innerHeight;P=Array.from({length:Math.min(55,Wd/24|0)},()=>({x:Math.random()*Wd,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}))}rs();addEventListener('resize',rs);addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY});
(function f(){x.clearRect(0,0,Wd,H);P.forEach((p,i)=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>Wd)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;x.fillStyle=`rgba(${rgb},.55)`;x.beginPath();x.arc(p.x,p.y,2,0,6.3);x.fill();for(let j=i+1;j<P.length;j++){const q=P[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<130){x.strokeStyle=`rgba(${rgb},${.22*(1-d/130)})`;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}const dm=Math.hypot(p.x-mx,p.y-my);if(dm<170){x.strokeStyle=`rgba(238,134,180,${.5*(1-dm/170)})`;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(mx,my);x.stroke()}});requestAnimationFrame(f)})()}
/* Embedded YouTube cards in Education (click to play inside the site) */
(()=>{const idOf=u=>(u.match(/(?:v=|youtu\.be\/)([\w-]{11})/)||[])[1];let n=0;
document.querySelectorAll('#education-c .cl').forEach(cl=>{const vs=[...cl.querySelectorAll('a')].filter(a=>idOf(a.href));if(!vs.length)return;
const g=document.createElement('div');g.className='vg';
g.innerHTML=vs.map((a,i)=>{const id=idOf(a.href);return`<button type="button" class="vc" data-v="${id}" aria-label="Play video ${i+1}"><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="Video ${i+1} thumbnail" loading="lazy"><i>▶</i><span>Video ${i+1}</span></button>`}).join('');
vs.forEach(a=>{a.dataset.yt=1});cl.before(g);
const rest=[...cl.querySelectorAll('a')].filter(a=>!a.dataset.yt);vs.forEach(a=>a.remove());if(!rest.length)cl.remove()});
document.getElementById('education-c').addEventListener('click',e=>{const b=e.target.closest('.vc:not(.on)');if(!b)return;b.classList.add('on');b.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.v}?autoplay=1&rel=0" title="Video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`})})();
/* Recommendations + Namariq photos */
(()=>{const D={"R": [["Haider Al-Kurwi", "B.Sc. in Electrical Engineering, Tikrit University · First place of the 2025 batch", "July 20, 2025 · Haider was Manar's client", "I had the pleasure of working with Ms. Manar Al-Salamy, and it was truly an excellent experience. She is professional, respectful, and communicates in a smooth and courteous manner. I was one of her clients, and I always felt comfortable and confident in her support and service.\n\nManar was very cooperative and dedicated to providing the best possible assistance. Based on my experience, I can confidently say that she is trustworthy and brings real value to any role she takes on. I highly recommend working with her and wish her continued success in her career.", "تشرفت بالتعامل مع الآنسة منار السلامي، وكانت تجربة مميزة بالفعل. تعاملها راقٍ واحترافي، وتتمتع بأسلوب تواصل سلس ومحترم. كنت زبونًا لديها وشعرت بالراحة والثقة في كل خطوة، حيث كانت متعاونة جدًا وحرصت على تقديم أفضل ما يمكن.\n\nمن خلال تجربتي معها، أؤكد أنها شخصية جديرة بالثقة وتستحق كل التقدير، وأنها تضيف قيمة حقيقية لأي عمل تشارك فيه. أنصح بالتعاون معها بشدة، وأتمنى لها كل التوفيق في مسيرتها المهنية."], ["Maryam Al-Zaidy", "Computer Engineer · Oil & Gas Industry · QA/QC E&I · Instrumentation & Control Systems", "July 19, 2025 · Studied together", "I am pleased to recommend Manar Mohammed, with whom I studied at university and completed an internship at Basra Gas Company. She is hardworking, quick to learn, and an excellent team player. I am confident that Manar will be a valuable asset to any organization.", null], ["Rusul Zafer Sharif", "Computer Information System Graduate", "July 19, 2025 · Worked together on the same team", "I had the pleasure of working with Manar Al-Salamy as a fellow volunteer at both PAOC and Dar Al-Namarq. Manar is a dedicated and enthusiastic team player who consistently brings positive energy to the work environment. She is reliable, proactive, and always willing to support the team to achieve its goals.\n\nI highly recommend Manar for any opportunity where professionalism, commitment, and a strong sense of community are valued.", null], ["Sama Al-Rikabi", "Logistics Administrator at Border Transportation", "July 19, 2025 · Studied together", "Having studied alongside Manar Al-Salamy at the University of Basra as fellow computer engineers, I saw firsthand just how dedicated and smart she is. Manar consistently tackles challenges with a clear head and a strong work ethic. She's a great problem-solver and someone you can always count on to put in the effort. Any team would be lucky to have her.", null], ["Sakina Al-Mousawi", "SLB Data & Infrastructure Intern · IT Support · Document Control & Data Management", "July 19, 2025 · Studied together", "I had the pleasure of studying with Manar during our time at the University of Basrah, in the Computer Engineering department. From the very beginning, she stood out for her dedication, intelligence, and ability to grasp complex technical concepts quickly and confidently.\n\nWhat impressed me the most about Manar is her continuous drive to grow. She pursued internships in reputable places, which clearly reflects her ambition and strong work ethic. I also had the chance to work with her closely during our internship in the Women in Tech program by Zain, where she demonstrated not only technical skills but also excellent teamwork, communication, and leadership.\n\nManar is someone who brings both competence and a positive attitude to any environment. I'm confident she'll be an asset to any organization she joins.", null], ["Abbas Al-Najjar", "Information Technology Support Engineer, Al-Thaqalyn Cancer Hospital", "July 19, 2025 · Managed Manar directly", "I highly recommend Manar as an outstanding member of our IT&Data committee at PAOCE. She is always committed, proactive, and consistently brings valuable ideas that elevate the quality of our teamwork. Her presence makes a real difference and helps us achieve our goals more effectively. I strongly suggest working with her on any project or task.", null], ["Hayder Jasim", "Computer Engineer · Call Center Agent · IT Support", "July 19, 2025 · Managed Manar directly", "Manar was my classmate at university, and after graduation, we worked together on several volunteer projects.\nShe is passionate, ambitious, and full of creative ideas. Whenever she takes on a task, she gives it her full energy to ensure it's completed perfectly.\nHer presence in any team brings motivation and a fresh sense of energy—she truly revitalizes the group.\nManar is deeply interested in personal development and the world of technology. She's always eager to learn about the latest in AI and automation.\nShe is overflowing with passion and creativity, and has a natural sense of leadership that allows her to guide any team toward success.", "منار زميلتي في الكلية، حيث درسنا معًا، وتعاونّا بعد التخرج في أعمال تطوعية مختلفة.\nهي شخصية شغوفة وطموحة، مليئة بالأفكار الإبداعية، وتبذل أقصى طاقتها لإتمام أي مهمة توكل إليها بأعلى جودة ممكنة.\nوجودها في أي فريق يضيف طاقة إيجابية، ويخلق بيئة عمل حيوية ومحفّزة.\nلديها اهتمام كبير بالتطور التكنولوجي، وفضول دائم لمعرفة آخر مستجدات الذكاء الاصطناعي والأتمتة.\nمنار تمتلك شغفًا عميقًا، وإبداعًا فطريًا، ولديها مهارات قيادية واضحة تؤهلها لقيادة أي فريق نحو النجاح."], ["Mohammed Ziad", "Computer Engineer · IT Support · Technical Support · AI, Machine Learning, Cybersecurity", "July 19, 2025 · Managed Manar directly", "Manar is very hardworking and always wants to learn more, I studied with Manar at university, and we worked together on many projects. She is a good team worker and very positive.", null]], "I": ["assets/images/img-069.webp", "assets/images/img-070.webp", "assets/images/img-071.webp"], "T": ["United Namariq certificate of achievement", "Manar at the United Namariq programme", "Presenting at the United Namariq programme"]};
document.getElementById('rn').textContent=D.R.length+' recommendations received on LinkedIn.';
document.getElementById('recommendations-c').innerHTML=D.R.map(r=>`<article class="rc"><h3>${esc(r[0])}</h3><div class="rh">${esc(r[1])}</div><div class="rw">${esc(r[2])}</div><p>${esc(r[3])}</p>${r[4]?`<details><summary>العربية</summary><p class="ar" dir="rtl">${esc(r[4])}</p></details>`:''}</article>`).join('');
const jb=[...document.querySelectorAll('#volunteer-c .job')].find(j=>/United Namariq/.test(j.textContent));if(!jb)return;
jb.querySelector(':scope>div:last-child').insertAdjacentHTML('afterbegin',`<div class="ng">${D.I.map((s,i)=>`<button type="button" data-n="${i}" aria-label="${esc(D.T[i])}"><img src="${s}" alt="${esc(D.T[i])}"></button>`).join('')}</div>`);
jb.querySelector('.ng').addEventListener('click',e=>{const b=e.target.closest('button');if(b){LI=D.I.map((s,i)=>({s,t:D.T[i]}));lb.classList.add('g');sh(+b.dataset.n);lb.hidden=false}})})();

;

(function(){
const BS='.chips span,.tag,.plinks a,.eye,.lens>*';
const PAL=['#6fb1ff','#f58cb8','#b9a7ff','#e0b15a'];
const EM=[[/safety|fire|HSE|complian/i,'🛡️'],[/review|analy|compar|audit|validat|inconsisten/i,'🔍'],[/field|inspect|instrument|verif/i,'🛠️'],[/power|electri/i,'⚡'],[/report|document|archiv|record|certificate/i,'📄'],[/team|collaborat|coordinat|facilitat|multidisc|mentor/i,'🤝'],[/payroll|salar|contribution|financ|account|budget|penalt/i,'💰'],[/\bAI\b|prompt|LLM|generative/,'🤖'],[/data|SQL|Excel|database|dashboard/i,'📊'],[/learn|train|course|gained|workshop|knowledge/i,'📚'],[/achiev|recogni|score|perfect|retention|increas|improv|boost/i,'🏆'],[/design|built|develop|creat|implement|assembl|engineer/i,'🧩']];
const emo=t=>{for(const x of EM)if(x[0].test(t))return x[1];return '✦'};
document.querySelectorAll('.job>div>ul,.proj article>ul').forEach(ul=>{const lis=[...ul.children].filter(x=>x.tagName==='LI');if(!lis.length)return;const g=document.createElement('div');g.className='mg s';lis.forEach((li,i)=>{const d=document.createElement('div');d.className='bl'+((li.textContent.length>260||li.querySelector('ul'))?' wide':'');d.style.cssText='--c:'+PAL[i%4]+';--d:'+i*45+'ms';d.innerHTML='<i>'+emo(li.textContent)+'</i><div class="bt">'+li.innerHTML+'</div>';g.appendChild(d)});ul.replaceWith(g)});
const io2=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){io2.unobserve(x.target);ty2(x.target)}}),{threshold:.4});
function ty2(h){const s=h.dataset.t,tx=h.firstChild,cr=h.lastChild;let c=0;(function f(){tx.textContent=s.slice(0,++c);if(c<s.length)setTimeout(f,36);else setTimeout(()=>cr.remove(),1100)})()}
function fx(){const v=document.querySelector('.view.on');if(!v)return;
v.querySelectorAll('h2').forEach(h=>{const s=h.dataset.t||(h.dataset.t=h.textContent.trim());h.setAttribute('aria-label',s);h.innerHTML='<span class="tx" aria-hidden="true"></span><i class="cr" aria-hidden="true"></i>';if(RM){h.firstChild.textContent=s;h.lastChild.remove()}else io2.observe(h)});
v.querySelectorAll(BS).forEach(el=>{const k=[...el.parentNode.children].indexOf(el);el.classList.add('rv');el.classList.remove('in');el.style.setProperty('--d',Math.min(k*55,600)+'ms');RM?el.classList.add('in'):io.observe(el)})}
addEventListener('hashchange',fx);fx();
})();

;

(function(){document.querySelectorAll('.job ul,.proj article ul,details ul,.ub ul').forEach(function(u){
var L=[].filter.call(u.children,function(x){return x.tagName==='LI'});
if(L.length<5||L.length!==u.children.length)return;
if(L.some(function(x){return x.querySelector('ul')||x.textContent.length>50}))return;
u.classList.add('colz');if(L.length>=9)u.classList.add('c3')})})();

;

(function(){document.querySelectorAll('#education-c .job').forEach(function(j){var g=j.querySelector('.vg'),m=j.querySelector('.mb');if(g&&m)m.before(g)})})();

;

(function(){
var A=function(el,t){if(!el||el.querySelector(':scope>details.arx'))return;el.insertAdjacentHTML('beforeend','<details class="arx"><summary>العربية</summary><p class="ar" dir="rtl">'+t+'</p></details>')};
var M=function(sel,map,host){document.querySelectorAll(sel).forEach(function(h){var x=h.textContent.trim();for(var k in map){if(x.indexOf(k)===0){A(host?host(h):h.parentNode,map[k]);break}}})};
M('.stats>div small',{"rows in":"٣٢٬٠٠٠ صف في أكبر مجموعات البيانات الهندسية التي أقوم بمطابقتها","for selected":"٩٠ دقيقة لإنجاز مهام محددة على مجموعات بيانات كبيرة بسير عمل مدعوم بالذكاء الاصطناعي","perfect score":"درجة كاملة (30/30) في تدريب شركة غاز البصرة","grade in":"تقدير ممتاز في الماجستير المصغّر لإدارة الأعمال (Mini MBA) من كلية كامبريدج للتدريب (بريطانيا)","employees":"التحقق من رواتب أكثر من 300 موظف شهرياً في عملي بالموارد البشرية في CPECC","document inconsistencies":"اكتشاف وتصحيح أكثر من 100 حالة عدم اتساق في مستندات الرواتب وسجلات الموارد البشرية","Duolingo":"درجة 130 في اختبار دولينغو للغة الإنجليزية (إتقان مهني للعمل)"});
M('.job>div:last-child>h3',{
"Electrical, Instrumentation":"مهندسة كهرباء وأجهزة قياس واتصالات في مصنع معالجة الغاز في الرطاوي (TotalEnergies / CPECC) منذ سبتمبر 2025. أطابق مجموعات بيانات كهربائية وأجهزة قياس من 8,000 إلى 32,000 صف، وأتحقق من وسوم الأجهزة مقابل مخططات P&ID وقوائم الأجهزة وقوائم المدخلات والمخرجات، وأراجع الرسومات الهندسية متعددة التخصصات، وأدعم التحقق الميداني ومراقبة الأحمال الكهربائية، وأراجع أنظمة الحريق والغاز. قُبلت عبر برنامج خريجي جامعة البصرة بصفتي الفتاة الوحيدة من كلية الهندسة بين 18 خريجاً، وأعمل في الموقع ميدانياً في بيئة صعبة وحرارة البصرة، وأنا من قلة قليلة من النساء في العراق في عمل ميداني بحت، وكنت لمدة سنة المرأة العراقية الوحيدة في مشروع GPP.",
"HR Administrative":"مساعدة إدارية في الموارد البشرية في CPECC: تحققت من رواتب أكثر من 300 موظف شهرياً وأدرت دورة رواتب سبتمبر بشكل مستقل، ونظمت نحو 200 ملف تأشيرات وتصاريح وجوازات وصححت أكثر من 100 حالة عدم اتساق، وبسّطت سير العمل بخفض تقديري 30% في زمن المعالجة.",
"Data Processor":"معالِجة بيانات في فريق الدعم التقني بشركة ناس العراق القابضة (مايو – سبتمبر 2025): عملت على منصة ضمان الرقمي للضمان الاجتماعي، وفحصت جودة البيانات واكتشفت السجلات المكررة وغير المتطابقة، وأبلغت عن أخطاء المنصة، وتحققت من الهويات وحسبت الاشتراكات وأهلية التقاعد، وبنيت نظاماً على Notion لتنظيم الإجراءات وتسهيل تأهيل الموظفين الجدد. كنت المرأة الوحيدة في فريق من خمسة معالجي بيانات.",
"Prompt Engineer":"مهندسة أوامر (Prompt Engineer) عن بُعد في MoonWhale (مايو – يونيو 2025): كتابة وتحرير وتحسين أوامر الذكاء الاصطناعي لمكتبة Promptaat، ورفعها وتنظيمها على الموقع، ومراجعة الأوامر الحالية.",
"Earlier roles":"أدوار سابقة: مدربة رياضية في Panther Gym (مارس 2022 – أغسطس 2023) بخطط لياقة فردية وزيادة 25% في الاحتفاظ بالأعضاء، ومحاسبة ومشرفة في مدرسة النشأ الجديد (يوليو 2021 – فبراير 2022) لإدارة الميزانية وأنظمة المحاسبة.",
"Volunteer Coordinator":"منسقة متطوعة ومتدربة في شركة نمارق المتحدة بالتعاون مع جامعة البصرة (تدريب من 7 يونيو إلى 1 سبتمبر 2025، 40 ساعة): تدريب في المهارات الشخصية والذكاء الاصطناعي والمولدات وأجهزة القياس، وتنسيق التواصل بين المتدربين والكادر والشركة، وتصميم الشهادات الرسمية لجميع المتطوعين، مع تقدير من قسم التدريب والتطوير.",
"Data Specialist":"أخصائية بيانات في لجنة تقنية المعلومات وإدارة البيانات بالأكاديمية العملية للمهندسين الكيميائيين (PAOCE)، سبتمبر 2024 – مايو 2025، عمل تطوعي.",
"Basrah Gas Company":"برنامج التدريب في شركة غاز البصرة (يوليو – أغسطس 2024): دعم فريق الدعم الفني وإدارة تقنية المعلومات في نقل أجهزة الموظفين من الدخول بالبطاقة إلى بصمة الوجه والإصبع، وحصلت على درجة كاملة 30/30.",
"Women in Tech":"برنامج Women in Tech من زين العراق لتطوير مهارات النساء في المجال التقني.",
"DataCamp":"مسار مهني لمهندس تعلّم الآلة على منصة DataCamp.",
"ENFIELD":"المدرسة الصيفية الدولية للذكاء الاصطناعي ENFIELD 2025 (NTNU وBME)، أغسطس 2025، 45 ساعة على مدى خمسة أيام مكثفة، وكنت المشاركة الأكثر نشاطاً. غطّت الذكاء الاصطناعي التكيفي والأخضر والمتمحور حول الإنسان والموثوق والصناعي والفضائي والطاقة والرعاية الصحية والعاطفي، وأخلاقيات الذكاء الاصطناعي الحساس للنوع الاجتماعي، وفحص السمع غير المباشر.",
"McKinsey":"برنامج McKinsey Forward لمدة 10 أسابيع: حل المشكلات المنظم، والتفكير النقدي والتحليلي، والتواصل الفعّال.",
"Data & AI Engineering":"منحة SheCodesToo × DataCamp في هندسة البيانات والذكاء الاصطناعي (يونيو 2025 – يناير 2026) مع شهادات في SQL وتحليل البيانات.",
"Mini Master":"الماجستير المصغّر في إدارة الأعمال من كلية كامبريدج للتدريب (بريطانيا) بتقدير ممتاز: ست وحدات في الإدارة والتسويق والموارد البشرية والمالية والمبيعات ومهارات العرض، ومشروع بحثي لخطة تحول رقمي لشركة CPECC.",
"Bachelor":"بكالوريوس هندسة الحاسوب من جامعة البصرة (أغسطس 2021 – مايو 2025): أربع سنوات في الأنظمة الرقمية والبرمجة والأنظمة المدمجة والشبكات وهندسة البرمجيات، مع مختبرات عملية.",
"Founder":"مؤسسة شركة رفقة ومالكتها منذ مايو 2024."});
M('.proj article>h3',{
"HeartLink":"مشروع التخرج: نظام مراقبة المرضى عن بُعد (RPMS) – جامعة البصرة، سبتمبر 2024 – مايو 2025.",
"Keypad":"ذراع روبوتية يتم التحكم بها بلوحة مفاتيح – مختبر الأنظمة المدمجة، أبريل 2025.",
"Tigris":"مشروع دجلة في شركة غاز البصرة (أغسطس – سبتمبر 2024)، محطة مهمة في مسيرتي المهنية.",
"AI Prompt":"عملت مهندسة أوامر في MoonWhale على منصة Promptaat (مارس – يونيو 2025).",
"Introduction to Notebook":"مشروع مقدمة في دفاتر البيانات – DataCamp، يوليو 2025.",
"Analyzing":"تحليل الصحة النفسية للطلاب باستخدام SQL وPostgreSQL وتنظيف البيانات وتحليلها وتصويرها – DataCamp، يوليو 2025.",
"4×4×4":"مكعب LED بحجم 4×4×4 – مشروع شخصي، جامعة البصرة، يناير 2024.",
"Transistor":"دائرة منطقية لبوابة NOR بالترانزستورات – مختبر الإلكترونيات الرقمية، ديسمبر 2023."});
M('.skills>div>h3',{
"Programming":"C++ وJava وPython وSQL والتجميع وVHDL وHTML وCSS.",
"AI/ML":"التعلم الخاضع وغير الخاضع للإشراف، TensorFlow، معالجة اللغة الطبيعية، MLOps، نشر النماذج (Flask وDocker)، ومراقبة الانحراف.",
"Networking":"I2C وUART وSPI، واستكشاف أخطاء الاتصال بين العتاد والبرمجيات.",
"Cybersecurity":"أساسيات الاختراق الأخلاقي ومبادئ اختبار الاختراق.",
"Automation":"برمجة PLC وArduino وتكامل المستشعرات.",
"Design":"Canva وFigma وحزمة Microsoft Office وMicrosoft Project وBlender وNotion.",
"Industrial Data":"مطابقة ملفات بيانات من 8 إلى 32 ألف صف، والتحقق من وسوم الأجهزة، وسير عمل بمساعدة الذكاء الاصطناعي، وخبرة في الدعم الفني وحسابات المستخدمين، وSAP S/4HANA وPower Platform.",
"OS &":"Linux (Ubuntu وKali) وWindows وSAP S/4HANA وMicrosoft Power Platform.",
"Communication":"قدّمت عروضاً تقنية وإيجازات للفرق أمام جمهور متنوع.",
"Interpersonal":"تعاونت مع فرق متعددة التخصصات في بيئات أكاديمية وشركات وعمل تطوعي.",
"Leadership":"قدت فرقاً تطوعية وأرشدت الزملاء ونسقت مهام المشاريع.",
"Time Management":"وازنت بين الدراسة والتدريب والقيادة التطوعية في آن واحد.",
"Problem-Solving":"طبّقت التفكير التحليلي لاستكشاف أخطاء نماذج الأنظمة المدمجة.",
"Adaptability":"أتعلم التقنيات الجديدة وأطبقها بسرعة في السياقين الأكاديمي والمهني.",
"Work Ethic":"أحافظ على الموثوقية والمعايير المهنية والدقة في كل الأدوار."});
M('.facts>div>h3',{
"Languages":"العربية: اللغة الأم. الإنجليزية: إتقان مهني للعمل (دولينغو 130). الإسبانية: مستوى مبتدئ A2 (دولينغو 20).",
"Causes":"الفنون والثقافة، التمكين الاقتصادي، التعليم، الصحة، العلوم والتقنية.",
"Hobbies":"رياضية: رفع الأثقال والبيلاتس واليوغا والفنون القتالية. فنية: التشيلو والتصميم الجرافيكي. تقنية: البرمجة والنمذجة ثلاثية الأبعاد وتحرير الفيديو. علمية: البحث والتعلّم المستمر."});
var ab=document.getElementById('about-c');if(ab)A(ab,"مهندسة حاسوب (بكالوريوس جامعة البصرة 2025) أعمل في مصنع معالجة الغاز في الرطاوي، حيث أطابق مجموعات بيانات كهربائية وأجهزة قياس كبيرة، وأتحقق من وسوم الأجهزة مقابل مخططات P&ID وقوائم الأجهزة والمدخلات والمخرجات، وأراجع المستندات الهندسية. وقبل ذلك عملت على جودة البيانات في منصة ضمان الرقمية، وتدربت في الدعم الفني بشركة غاز البصرة، وعملت مهندسة أوامر في MoonWhale، وتطوعت في تقنية المعلومات وإدارة البيانات. أطمح لأكون مهندسة بيانات وذكاء اصطناعي وأرشد غيري بصفتي مؤسسة شركة رفقة، وقد تحدثت في Zain Women in Tech وورش الذكاء الاصطناعي في دار نمارق وGDSC TechFusion. خارج العمل: التشيلو ورفع الأثقال والبيلاتس واليوغا.");
var ro=document.querySelector('.view[data-v=home] .role');if(ro)A(ro,"مهندسة كهرباء وأجهزة قياس واتصالات في مصنع معالجة الغاز في الرطاوي (TotalEnergies / CPECC)، بخلفية في هندسة الحاسوب والبيانات والأنظمة الرقمية والذكاء الاصطناعي.");
var ld=document.querySelector('.view[data-v=contact] .lead');if(ld)A(ld,"منفتحة على وظائف تحليل الأعمال والتطبيقات، وتقنية المعلومات في بيئة العمل، والبيانات الصناعية والحقول النفطية الرقمية.");
var RA={"Maryam":"يسرّني أن أوصي بمنار محمد، التي درست معها في الجامعة وأكملنا معاً تدريباً في شركة غاز البصرة. هي مجتهدة وسريعة التعلّم ولاعبة فريق ممتازة، وأنا واثقة أن منار ستكون إضافة قيّمة لأي مؤسسة.",
"Rusul":"سعدت بالعمل مع منار السلامي كزميلة متطوعة في PAOC ودار نمارق. منار عضوة فريق مخلصة ومتحمسة وتبثّ طاقة إيجابية في بيئة العمل، وهي موثوقة ومبادِرة ومستعدة دائماً لدعم الفريق لتحقيق أهدافه.\n\nأوصي بها بشدة لأي فرصة تُقدَّر فيها المهنية والالتزام وروح المجتمع.",
"Sama":"درست إلى جانب منار السلامي في جامعة البصرة كمهندسات حاسوب، ورأيت بنفسي مدى اجتهادها وذكائها. تتعامل مع التحديات بعقل هادئ وأخلاقيات عمل قوية، وهي بارعة في حل المشكلات ويمكن الاعتماد عليها دائماً. أي فريق سيكون محظوظاً بوجودها.",
"Sakina":"سعدت بالدراسة مع منار في جامعة البصرة بقسم هندسة الحاسوب. تميزت منذ البداية بتفانيها وذكائها وقدرتها على استيعاب المفاهيم التقنية المعقدة بسرعة وثقة.\n\nأكثر ما أثّر فيّ هو سعيها المستمر للتطور، فقد التحقت بتدريبات في جهات مرموقة، وهذا يعكس طموحها وأخلاقيات عملها. كما عملت معها عن قرب في تدريب برنامج Women in Tech من زين، حيث أظهرت مهارات تقنية إلى جانب عمل جماعي وتواصل وقيادة ممتازة.\n\nمنار تجمع بين الكفاءة والموقف الإيجابي في أي بيئة، وأنا واثقة أنها ستكون إضافة لأي مؤسسة تنضم إليها.",
"Abbas":"أوصي بمنار بشدة كعضوة متميزة في لجنة تقنية المعلومات والبيانات في PAOCE. هي ملتزمة ومبادِرة وتقدّم أفكاراً قيّمة ترفع جودة عمل الفريق، ووجودها يصنع فرقاً حقيقياً ويساعدنا على تحقيق أهدافنا بفعالية أكبر. أنصح بالعمل معها في أي مشروع أو مهمة.",
"Mohammed":"منار مجتهدة جداً وترغب دائماً في تعلّم المزيد. درست معها في الجامعة وعملنا معاً في مشاريع كثيرة، وهي عضوة فريق جيدة وإيجابية جداً."};
M('#recommendations-c .rc>h3',RA);
})();

;

(function(){const n=document.getElementById('nav');if(!n)return;
const L=document.createElement('button'),R=document.createElement('button');
[L,R].forEach((b,i)=>{b.type='button';b.className='na';b.textContent=i?'›':'‹';b.setAttribute('aria-label',i?'Scroll sections right':'Scroll sections left');b.addEventListener('click',()=>n.scrollBy({left:(i?1:-1)*Math.max(160,n.clientWidth*.6),behavior:'smooth'}))});
n.before(L);n.after(R);
const upd=()=>{const m=n.scrollWidth-n.clientWidth,x=n.scrollLeft;n.style.setProperty('--fl',x>4?'26px':'0px');n.style.setProperty('--fr',x<m-4?'26px':'0px');L.hidden=m<=4||x<=4;R.hidden=m<=4||x>=m-4};
n.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);
n.addEventListener('wheel',e=>{if(n.scrollWidth>n.clientWidth&&Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();n.scrollLeft+=e.deltaY}},{passive:false});
n.addEventListener('dragstart',e=>e.preventDefault());
let down=false,sx=0,sl=0,moved=false;
n.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;down=true;moved=false;sx=e.clientX;sl=n.scrollLeft});
addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-sx;if(Math.abs(dx)>4){moved=true;n.classList.add('drag')}if(moved)n.scrollLeft=sl-dx});
addEventListener('pointerup',()=>{down=false;setTimeout(()=>n.classList.remove('drag'),0)});
n.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false}},true);
addEventListener('hashchange',()=>setTimeout(upd,450));setTimeout(upd,150);upd();
})();

;
/* ===== Share links ===== */
const BASE='https://manar-alsalamy.github.io/';
const slug=s=>s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9\u0621-\u064a]+/g,'-').replace(/^-|-$/g,'').slice(0,60)||'item';
const LINKS=new Map();
function copy(url){const done=()=>toast('Link copied ✓');
  const fb=()=>{const a=document.createElement('textarea');a.value=url;document.body.appendChild(a);a.select();document.execCommand('copy');a.remove();done()};
  navigator.clipboard?navigator.clipboard.writeText(url).then(done,fb):fb()}
const ICON='<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4"/></svg>';
function toast(t){let e=document.querySelector('.toast');if(!e){e=document.createElement('div');e.className='toast';e.setAttribute('role','status');document.body.appendChild(e)}e.textContent=t;e.classList.add('on');clearTimeout(e.t);e.t=setTimeout(()=>e.classList.remove('on'),1800)}
function shareBtn(path,label){const b=document.createElement('button');b.type='button';b.className='sh-btn';b.innerHTML=ICON;b.title='Share';
  b.setAttribute('aria-label','Share: '+label);b.onclick=e=>{e.preventDefault();e.stopPropagation();const url=BASE+'#'+path;
  const cp=()=>copy(url);
  if(navigator.share&&matchMedia('(pointer:coarse)').matches)navigator.share({title:label,url}).catch(err=>{if(err.name!=='AbortError')cp()});else cp()};return b}
const ITEMS='.cgx>div,.job,.proj article,.cert,.skills>div,.facts>div,.cols li,.pr,.rc,.refs>div';
function addShare(){document.querySelectorAll('.view').forEach(v=>{const sec=v.dataset.v;if(sec==='links'||sec==='admin')return;
  if(sec!=='home'){const h=v.querySelector('h2');if(h){if(!h.nextElementSibling?.classList.contains('sh-btn'))h.after(shareBtn(sec,sec));LINKS.set(sec,sec.toUpperCase())}}
  const used=new Set();v.querySelectorAll(ITEMS).forEach(el=>{
    const t=(el.querySelector('h3,b,strong')||el).textContent.trim().slice(0,120);
    let id=el.dataset.id;if(!id){id=slug(t);let n=2;while(used.has(id))id=slug(t)+'-'+n++;el.dataset.id=id}
    used.add(id);const path=sec+'/'+id;LINKS.set(path,t);if(HID_I.has(path))el.classList.add('vis-off');
    if(!el.querySelector(':scope>.sh-btn'))el.appendChild(shareBtn(path,t))})})}
function certView(el){document.getElementById('cv')?.remove();const o=document.createElement('div');o.id='cv';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
  const c=el.cloneNode(true);c.classList.remove('rv','hit');c.querySelectorAll('.rv').forEach(e=>e.classList.remove('rv'));c.removeAttribute('style');c.querySelectorAll('details').forEach(d=>d.open=true);
  const img=c.querySelector('.th img');if(img){const a=document.createElement('a');a.href=img.getAttribute('src');a.target='_blank';img.replaceWith(a);a.appendChild(img)}
  const s=c.querySelector(':scope>.sh-btn');if(s)s.replaceWith(shareBtn('certificates/'+el.dataset.id,el.querySelector('h3').textContent));
  const x=document.createElement('button');x.type='button';x.className='cv-x';x.textContent='✕';x.setAttribute('aria-label','Close');
  const close=()=>{o.remove();history.replaceState(null,'','#certificates')};x.onclick=close;o.onclick=e=>{if(e.target===o)close()};
  o.append(x,c);document.body.appendChild(o)}
function focusItem(){document.getElementById('cv')?.remove();const [sec,id]=decodeURIComponent(location.hash.slice(1)).split('/');if(!id)return;
  const find=()=>document.querySelector(`.view[data-v="${CSS.escape(sec)}"] [data-id="${CSS.escape(id)}"]`);
  let el=find();if(!el&&sec==='certificates'){cc='All';cq='';renderC();addShare();el=find()}
  if(!el)return;if(sec==='certificates')certView(el);const jump=()=>{el.classList.add('in','hit');el.scrollIntoView({block:'center',behavior:'instant'})};
  jump();setTimeout(jump,500);setTimeout(()=>el.classList.remove('hit'),4000)}
function linksPage(){const box=document.getElementById('links-c');box.innerHTML='';LINKS.forEach((t,p)=>{if(HID_I.has(p)||HID_P.has(p.split('/')[0]))return;const r=document.createElement('div');r.className='lr';
  const a=document.createElement('a');a.href='#'+p;a.textContent=t;const s=document.createElement('small');s.textContent=BASE+'#'+p;
  const d=document.createElement('div');d.append(a,s);r.append(d,shareBtn(p,t));box.appendChild(r)})}
addShare();linksPage();
document.querySelector('[data-id=achievements]>h2').after(shareBtn('home/achievements','Key achievements'));LINKS.set('home/achievements','Key achievements');linksPage();
document.querySelector('[data-id=overview]>h2').after(shareBtn('home/overview','Overview'));LINKS.set('home/overview','Overview');linksPage();
new MutationObserver(()=>addShare()).observe(document.querySelector('main'),{childList:true,subtree:true});
addEventListener('hashchange',focusItem);focusItem();

;
/* ===== Control panel (#admin) ===== */
(function(){
const main=document.querySelector('main');
const sec=document.createElement('section');sec.className='view';sec.dataset.v='admin';main.appendChild(sec);
const cur={pages:new Set(VIS.pages),items:new Set(VIS.items)};
const titles=new Map(),groups=new Map();
const add=(p,t)=>{if(titles.has(p))return;titles.set(p,t);const s=p.split('/')[0];if(!groups.has(s))groups.set(s,[]);groups.get(s).push(p)};
ALLJ.forEach(r=>add(r[0],r[1]));
LINKS.forEach((t,p)=>{if(p.includes('/')&&!p.startsWith('links'))add(p,t)});
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const out=()=>JSON.stringify({pages:[...cur.pages].sort(),items:[...cur.items].sort()},null,1);
const save=()=>{try{localStorage.setItem('vis-draft',out())}catch(e){}stat()};
function stat(){const n=cur.pages.size+cur.items.size;document.getElementById('ad-stat').textContent=n?`المخفي حالياً: ${cur.pages.size} صفحة و${cur.items.size} عنصر. التغييرات محفوظة كمسودة بهذا المتصفح.`:'كل شيء ظاهر حالياً.';
  document.getElementById('ad-json').value=out();
  groups.forEach((l,s)=>{const c=document.querySelector(`[data-cnt="${s}"]`);if(c)c.textContent=l.filter(p=>cur.items.has(p)).length?`(مخفي ${l.filter(p=>cur.items.has(p)).length})`:''})}
const sw=(key,on,cb,label)=>{const l=document.createElement('label');l.className='ad-row';l.innerHTML=`<input type="checkbox" ${on?'checked':''}><span class="ad-sw"></span><bdi>${esc(label)}</bdi>`;l.firstChild.onchange=e=>{cb(e.target.checked);save()};return l};
let h=`<h2>لوحة التحكم</h2><div class="ad-box" dir="rtl"><p>هنا تختارين شنو يظهر بالموقع وشنو ينخفي، بدون ما تمسحين شي. اضغطي على المفتاح لإظهار أو إخفاء العنصر. تتحفظ التغييرات تلقائياً كمسودة بهذا المتصفح، ولا يشوفها الزوار إلا بعد ما تنشرين الملف.</p><p id="ad-stat"></p>
<div class="ad-bar"><button class="ad-b" id="ad-prev">معاينة الموقع</button><button class="ad-b" id="ad-copy">نسخ visibility.json</button><button class="ad-b" id="ad-dl">تنزيل visibility.json</button><button class="ad-b ad-g" id="ad-reset">رجوع للنسخة المنشورة</button></div>
<details class="ad-how"><summary>كيف أنشر التغييرات؟</summary><ol><li>اضغطي "تنزيل visibility.json" (أو انسخي النص من الأسفل).</li><li>ارفعيه بالـ repository داخل مجلد <b dir="ltr">data</b> وبنفس الاسم، واستبدلي القديم.</li><li>بعد دقيقتين يتحدث الموقع للجميع. بعدها اضغطي "رجوع للنسخة المنشورة" حتى تشيلين المسودة من متصفحج.</li></ol><textarea id="ad-json" readonly dir="ltr" rows="6"></textarea></details></div>
<h3 class="ad-h" dir="rtl">الصفحات</h3><div class="ad-box" id="ad-pages" dir="rtl"></div><h3 class="ad-h" dir="rtl">محتوى كل صفحة</h3><div id="ad-groups" dir="rtl"></div>`;
sec.innerHTML=h;
const pg=sec.querySelector('#ad-pages');
V0.forEach(v=>{if(v[0]==='home'){const l=document.createElement('label');l.className='ad-row ad-off';l.innerHTML=`<input type="checkbox" checked disabled><span class="ad-sw"></span><bdi>Home (دائماً ظاهرة)</bdi>`;pg.appendChild(l);return}
  pg.appendChild(sw(v[0],!cur.pages.has(v[0]),on=>on?cur.pages.delete(v[0]):cur.pages.add(v[0]),v[1]))});
const gr=sec.querySelector('#ad-groups');
const order=['home',...V0.map(v=>v[0]).filter(x=>x!=='home')];
order.forEach(s=>{const l=groups.get(s);if(!l||!l.length)return;const name=(V0.find(v=>v[0]===s)||[s,s])[1];
  const d=document.createElement('details');d.className='ad-box';d.innerHTML=`<summary>${esc(name)} · ${l.length} <span data-cnt="${s}"></span></summary><div class="ad-tools"><input type="search" placeholder="بحث..." dir="auto"><button class="ad-b ad-s" data-a="show">إظهار الكل</button><button class="ad-b ad-s" data-a="hide">إخفاء الكل</button></div><div class="ad-list"></div>`;
  const box=d.querySelector('.ad-list');const rows=l.map(p=>{const r=sw(p,!cur.items.has(p),on=>on?cur.items.delete(p):cur.items.add(p),titles.get(p));r.dataset.t=titles.get(p).toLowerCase();box.appendChild(r);return [p,r]});
  d.querySelector('input').oninput=e=>{const q=e.target.value.toLowerCase();rows.forEach(([p,r])=>r.style.display=r.dataset.t.includes(q)?'':'none')};
  d.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const hide=b.dataset.a==='hide';rows.forEach(([p,r])=>{if(r.style.display==='none')return;hide?cur.items.add(p):cur.items.delete(p);r.querySelector('input').checked=!hide});save()});
  gr.appendChild(d)});
sec.querySelector('#ad-prev').onclick=()=>{save();location.hash='#home';location.reload()};
sec.querySelector('#ad-copy').onclick=function(){const t=out();const b=this;const ok=()=>toast('تم نسخ الملف');navigator.clipboard?navigator.clipboard.writeText(t).then(ok,()=>{sec.querySelector('.ad-how').open=true;sec.querySelector('#ad-json').select()}):(sec.querySelector('.ad-how').open=true)};
sec.querySelector('#ad-dl').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([out()],{type:'application/json'}));a.download='visibility.json';document.body.appendChild(a);a.click();a.remove();const w=sec.querySelector('.ad-how');w.open=true;toast('إذا ما نزل الملف، انسخي النص من المربع تحت');w.scrollIntoView({block:'center'})};
sec.querySelector('#ad-reset').onclick=()=>{try{localStorage.removeItem('vis-draft')}catch(e){}location.hash='#admin';location.reload()};
stat();go();
if(DRAFT){const p=document.createElement('div');p.className='ad-pill';p.innerHTML='معاينة مسودة غير منشورة · <a href="#admin">لوحة التحكم</a>';document.body.appendChild(p)}
})();

})().catch(e=>console.error("PORTFOLIO",e&&e.stack||e));
