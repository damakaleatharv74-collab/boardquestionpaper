// Add real, publicly accessible PDF URLs to this array to publish papers.
// Example: { board:"Maharashtra SSC", class:"10", subject:"Science 1", year:"2025", language:"English", url:"https://your-site.com/papers/science1-2025.pdf" }
const papers = [];

const subjectsByBoard = {
  "Maharashtra SSC": ["English", "Marathi", "Hindi", "Mathematics 1", "Mathematics 2", "Science 1", "Science 2", "History & Political Science", "Geography"],
  "Maharashtra HSC": ["English", "Physics", "Chemistry", "Biology", "Mathematics", "Economics", "Accountancy"],
  "CBSE": ["English", "Mathematics", "Science", "Social Science", "Physics", "Chemistry", "Biology"],
  "Other State Board": ["English", "Mathematics", "Science", "Social Science"]
};
const $ = id => document.getElementById(id);
const controls = ["board","class","subject","year","search"];
const translations = {
 en:{papersNav:"Question Papers",aboutNav:"About",eyebrow:"YOUR EXAM PREPARATION HUB",heroTitle:'Prepare smarter.<br><span>Score with confidence.</span>',heroText:"Find previous year question papers and study resources for major school boards, all in one place.",explore:"Explore papers",boards:"Boards",classes:"Classes",languages:"Languages",downloads:"Downloads",library:"THE PAPER LIBRARY",findTitle:"Find your question paper",findText:"Choose your board, class, subject and year.",boardLabel:"Board",classLabel:"Class",subjectLabel:"Subject",yearLabel:"Year",searchLabel:"Search",reset:"Reset",verifiedNote:"Only listed PDFs appear here.",emptyTitle:"Your paper library is ready",emptyText:"Question papers will appear here when PDF links are added to the website catalogue.",noticeTitle:"A better way to prepare",noticeText:"Use previous year papers to understand exam patterns and practise. Always check your board's official syllabus and announcements."},
 hi:{papersNav:"प्रश्न पत्र",aboutNav:"जानकारी",eyebrow:"आपकी परीक्षा तैयारी का केंद्र",heroTitle:'समझदारी से तैयारी करें।<br><span>आत्मविश्वास से अंक पाएं।</span>',heroText:"कई स्कूल बोर्ड के पिछले वर्षों के प्रश्न पत्र और अध्ययन सामग्री एक ही जगह खोजें।",explore:"पेपर देखें",boards:"बोर्ड",classes:"कक्षाएँ",languages:"भाषाएँ",downloads:"डाउनलोड",library:"प्रश्न पत्र संग्रह",findTitle:"अपना प्रश्न पत्र खोजें",findText:"अपना बोर्ड, कक्षा, विषय और वर्ष चुनें।",boardLabel:"बोर्ड",classLabel:"कक्षा",subjectLabel:"विषय",yearLabel:"वर्ष",searchLabel:"खोजें",reset:"रीसेट",verifiedNote:"यहाँ केवल जोड़े गए PDF दिखेंगे।",emptyTitle:"आपकी पेपर लाइब्रेरी तैयार है",emptyText:"वेबसाइट सूची में PDF लिंक जोड़ने पर प्रश्न पत्र यहाँ दिखाई देंगे।",noticeTitle:"बेहतर तैयारी का तरीका",noticeText:"परीक्षा का पैटर्न समझने और अभ्यास के लिए पिछले वर्षों के पेपर हल करें। आधिकारिक पाठ्यक्रम और घोषणाएँ भी देखें।"},
 mr:{papersNav:"प्रश्नपत्रिका",aboutNav:"माहिती",eyebrow:"तुमचे परीक्षा तयारी केंद्र",heroTitle:'अधिक चांगली तयारी करा.<br><span>आत्मविश्वासाने गुण मिळवा.</span>',heroText:"विविध शालेय मंडळांच्या मागील वर्षांच्या प्रश्नपत्रिका आणि अभ्यास साहित्य एकाच ठिकाणी शोधा.",explore:"प्रश्नपत्रिका पहा",boards:"मंडळे",classes:"इयत्ता",languages:"भाषा",downloads:"डाउनलोड",library:"प्रश्नपत्रिका संग्रह",findTitle:"तुमची प्रश्नपत्रिका शोधा",findText:"मंडळ, इयत्ता, विषय आणि वर्ष निवडा.",boardLabel:"मंडळ",classLabel:"इयत्ता",subjectLabel:"विषय",yearLabel:"वर्ष",searchLabel:"शोधा",reset:"रीसेट",verifiedNote:"येथे फक्त जोडलेल्या PDF दिसतील.",emptyTitle:"तुमची प्रश्नपत्रिका लायब्ररी तयार आहे",emptyText:"वेबसाइटच्या यादीत PDF लिंक जोडल्यानंतर प्रश्नपत्रिका येथे दिसतील.",noticeTitle:"अधिक चांगल्या तयारीसाठी",noticeText:"परीक्षेचा नमुना समजून घेण्यासाठी आणि सरावासाठी मागील वर्षांच्या प्रश्नपत्रिका सोडवा. अधिकृत अभ्यासक्रम आणि सूचना तपासा."}
};
function fillSubjects(){
 const board=$("board").value, subject=$("subject"), current=subject.value;
 const options=board?(subjectsByBoard[board]||[]):[...new Set(Object.values(subjectsByBoard).flat())].sort();
 subject.innerHTML='<option value="">All subjects</option>'+options.map(s=>`<option>${s}</option>`).join('');
 if(options.includes(current)) subject.value=current;
}
function render(){
 const board=$("board").value, cls=$("class").value, subject=$("subject").value, year=$("year").value, q=$("search").value.trim().toLowerCase();
 const found=papers.filter(p=>(!board||p.board===board)&&(!cls||String(p.class)===cls)&&(!subject||p.subject===subject)&&(!year||String(p.year)===year)&&(!q||[p.board,p.subject,p.year,p.language,p.class].join(" ").toLowerCase().includes(q)));
 $("resultCount").textContent=`${found.length} ${found.length===1?"paper":"papers"}`;
 $("paperGrid").innerHTML=found.map(p=>`<article class="paper-card"><div class="card-top"><div class="pdf-icon">PDF</div><span class="tag">${p.year}</span></div><h3>${escapeHTML(p.subject)}</h3><div class="paper-meta">${escapeHTML(p.board)} · Class ${escapeHTML(p.class)}<br>Language: ${escapeHTML(p.language||"Not specified")}</div><a class="download" href="${safeURL(p.url)}" target="_blank" rel="noopener">Download PDF ↗</a></article>`).join("");
 $("emptyState").style.display=found.length?"none":"block";
}
function escapeHTML(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function safeURL(v){try{const u=new URL(v);return ["http:","https:"].includes(u.protocol)?u.href:"#";}catch{return "#";}}
controls.forEach(id=>$(id).addEventListener(id==="search"?"input":"change",()=>{if(id==="board")fillSubjects();render();}));
$("reset").addEventListener("click",()=>{controls.forEach(id=>$(id).value="");fillSubjects();render();});
$("language").addEventListener("change",e=>{const t=translations[e.target.value];document.querySelectorAll("[data-i18n]").forEach(el=>{const v=t[el.dataset.i18n];if(v)el.innerHTML=v;});});
$("currentYear").textContent=new Date().getFullYear();
fillSubjects();render();