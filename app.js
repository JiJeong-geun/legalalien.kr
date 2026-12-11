(function(){
"use strict";
var CFG=window.LA_CONFIG||{},sb=null;
try{if(CFG.SUPABASE_URL&&CFG.SUPABASE_ANON_KEY&&window.supabase)sb=window.supabase.createClient(CFG.SUPABASE_URL,CFG.SUPABASE_ANON_KEY)}catch(e){sb=null}
var BUCKET="post-photos",LPB="link-previews";
var CATS=["beauty","run","visa","exchange","talk","work","market"],LEGACY={ask:"talk",meet:"talk",other:"talk",housing:"talk",life:"talk",study:"visa"};
var T={
en:{nav:{main:"Home",home:"Community",guide:"Tips",help:"Help",me:"My page"},
heroT:"Hey there 👋",heroS:"Legal Alien is a hangout for foreigners living in Korea. Chat, ask, and swap tips.",
prompt:"What's on your mind?",write:"Write",
tips:[["💸","Min. wage 2026","₩10,320 / hr"],["🆕","From 1 Jan 2027","₩10,700 / hr"],["📝","Part-time work","Get permission first"],["🚨","Police","Call 112","112"],["🚑","Fire & ambulance","Call 119","119"]],
cat:{all:"All",talk:"💬 Free talk",exchange:"🌏 Language exchange",beauty:"👕💄 Fashion·beauty",run:"🏃🏋️ Running·fitness",visa:"🛂 Visa·admin",work:"💼 Jobs·hiring",market:"🛒 Market·giveaways"},
sortNew:"Latest",searchPh:"Search posts",clearQ:"Clear search",noRes:"No posts found. Try other words.",resN:" results",sortTop:"Hot",noQ:"It's quiet here… say hi and start the conversation! 👋",
fT:"🧭 Survival tips for foreigners",fS:"Basics for anyone living in Korea, whatever your visa. Rules change, so double-check with Hi Korea and 1345. Last reviewed December 2026.",sT:"🎓 Survival tips for international students",sS:"Extra tips for students on D-2 and D-4 visas. Rules differ by school, so double-check with your school international office. Last reviewed December 2026.",
f1:"📋 First things to do",f4:"📞 Emergency and helpline numbers",
first:[["Register as a foreign resident","If you will stay more than 90 days, apply for your Alien Registration Card (ARC) at your immigration office within 90 days of arriving."],["Report every move","When you change your address, report it within 14 days at the immigration office or your local district office. Late reports can bring a fine."],["Check your health insurance","Foreigners who stay in Korea for six months or longer must join National Health Insurance (NHIS). Not sure? Ask NHIS on 1577-1000."],["Open a bank account","Bring your passport and ARC, and ask the bank what else they need."]],
nums:[["112","Police. Interpretation is available."],["119","Fire and ambulance."],["1330","Korea Travel Helpline. Interpretation in several languages, including three-way calls with 112 or 119."],["1345","Immigration Contact Center for visa and stay questions."],["1350","Labor consultation for wage and contract problems."],["132","Korea Legal Aid Corporation for legal information and consultation."]],

g1:"🧑‍💼 How to work part-time legally",g2:"💪 Know your rights",g3:"🚩 Watch out for these",g4:"🎒 First weeks checklist",
steps:[["Check your eligibility","Most students on D-2 or D-4 visas cannot work freely. Eligibility depends on your visa type, school year, grades and Korean level."],["Ask your school international office","They confirm you qualify and issue the confirmation form. Ask for the current weekly hour limits for your level."],["Get a written contract","Agree hours, wage and workplace in writing before you start. Keep a copy."],["Apply for permission","Apply online through Hi Korea or visit your immigration office. Processing often takes one to two weeks."],["Start only after approval","Stay within your approved hours and job type. Working without permission can bring fines and affect your visa."]],
rights:["Minimum wage is ₩10,320 per hour in 2026 and ₩10,700 from 1 January 2027.","You should receive a written contract and be paid on time and in full.","Keep records: your contract, work hours, messages with your employer and proof of pay.","Unpaid wages? The labor consultation line 1350 can advise you. Ask for interpretation in your language.","Worried about your visa? Talk to your school international office or call 1345 before deciding what to do."],
flags:["Anyone asks you to pay to get a job or to arrange your permission.","The employer refuses a written contract.","They keep your passport or Alien Registration Card.","Pay is below the minimum wage, or there is an unpaid trial period.","They ask for more hours than your permission allows, or tell you to hide it from your school."],
check:["Save your school international office contact details.","Ask your school international office about the part-time work confirmation form before you start job hunting.","Check with your school that your National Health Insurance enrollment is active. D-2 students are enrolled when their ARC registration is completed.","Keep photos of your passport, ARC and enrollment certificate somewhere safe, and never post them online."],
helpT:"🆘 Need help?",helpS:"Official places to ask, plus a private way to tell us about problems.",phoneT:"Helpful phone numbers",phoneS:"Tap a card to call. If you need an interpreter, say your language first.",phones:[["1345","1345","🛂","Immigration Contact Center","Visa, stay and daily-life help.","20 languages"],["1330","1330","🧭","Korea Travel Helpline","Interpretation, 3-way calls with 112 and 119.","Interpreter"],["1350","1350","💼","Labor consultation","Wage and contract problems.","Work"],["02120","02-120","🏙️","Seoul Dasan Call Center","Seoul life and city services. Press 9 for foreign languages.","Seoul"],["15771366","1577-1366","🌏","Danuri Helpline","Life help and crisis support in many languages.","24 hours"],["0338112000","033-811-2000","🏥","Health insurance (foreign)","NHIS help in English, Chinese, Vietnamese and more.","Weekdays"],["132","132","⚖️","Korea Legal Aid","Free legal information and advice.","Legal"],["16440644","1644-0644","🧰","Foreign Workers Center","Wages and jobs for foreign workers.","Work"],["1331","1331","🤝","Human Rights Commission","Discrimination and rights abuses.","Rights"],["1366","1366","🛡️","Women's Emergency Hotline","Violence support. Foreign languages via 1577-1366.","24 hours"],["1339","1339","🩺","KDCA Call Center","Disease and health info. Foreigners: call 1345.","24 hours"],["112","112","🚨","Police","Report crimes. Interpretation available.","Emergency"],["119","119","🚑","Fire & ambulance","Fire and medical emergencies. Interpreters.","Emergency"]],supT:"Where to ask",
res:[["Hi Korea","Apply for part-time work permission and manage your visa online.","https://www.hikorea.go.kr"],["Study in Korea","Government information for international students.","https://www.studyinkorea.go.kr"],["Seoul Global Center","Free help and information for foreign residents in Seoul.","https://global.seoul.go.kr"],["Your school international office","The first place to ask about permission, hours and forms.",""]],
safeT:"📢 Report a problem",safeS:"Met a broker, unpaid wages or an unsafe workplace? Tell us privately. Only the Legal Alien team can read it. Please don't include passport or ARC numbers.",
rType:"What happened?",rTypes:["Broker or fake job offer","Unpaid or low wages","Unsafe or abusive workplace","Other"],rPlace:"Company or place (optional)",rText:"Details",rSend:"Send report",rDone:"Thank you. Your report was sent privately.",
legal:"We can't give legal advice or act as an official authority. In an emergency call 112 (police) or 119. For wage problems call 1350.",
newQ:"Write a post",warnQ:"Be kind to each other. Don't share passport or ARC numbers, and never pay anyone to get you a job. Posts come from other members and are not legal advice.",
nick:"Nickname (optional)",nickPh:"Anonymous alien",topic:"Topic",title:"Title",body:"Say something…",photos:"Add photos (up to 3)",noticeT:"📢 Notices",noticeMore:"Show all",noticeLess:"Show less",noticePin:"Pinned",noticeClose:"Close",lpLoad:"Loading link preview…",lpRemove:"Remove link preview",post:"Post",cancel:"Cancel",
comments:"Comments",cwrite:"Add a comment…",send:"Send",reply:"Reply",replyTo:"Reply to",del:"Delete",back:"Back",anon:"Anonymous alien",deleted:"This comment was deleted",
justNow:"just now",ago:function(n,u){return n+({m:"m",h:"h",d:"d"})[u]+" ago"},
loading:"Loading…",fail:"Could not load the community right now.",notConf:"The community isn't connected yet. The tips still work.",
delBtn:"Delete account",delTitle:"Delete your account",delWarn:"This permanently deletes your account, nickname, profile photo, and every post, comment, like and photo you added. Comments others wrote on your posts are deleted too. This cannot be undone.",delChk:"I understand this cannot be undone.",delGo:"Delete my account",delCancel:"Cancel",delFail:"Could not delete your account. Please try again, or contact us.",delDone:"Your account has been deleted.",confirmDel:"Delete this?",bigImg:"That photo could not be used. Try a JPG or PNG.",need:"Write something first.",needTitle:"Please add a title.",posted:"Posted 🎉",edit:"Edit",editT:"Edit post",save:"Save",saved:"Saved ✅",edited:"edited",keepPh:"Photos",saveFail:"Something went wrong. Please try again.",
agReqA:"[Required] I agree to the ",agTerms:"Terms of Service",agAnd:" and ",agPriv:"Privacy Policy",agReqB:". (We collect your email to log you in and manage your account, and keep it until you leave.)",agMkt:"[Optional] I agree to receive marketing information such as newsletters, service news and event messages by email. You can still use the Service if you decline, and you can withdraw anytime on the My page tab.",agErr:"Please agree to the required terms first.",mktLabel:"Marketing messages (optional)",mktSub:"Newsletters, service news and event messages by email.",mktSaved:"Saved.",loginT:"Join the conversation",loginS:"Enter your email and we'll send you a login link. No password needed.",email:"Email",sendLink:"Send login link",linkSent:"Check your email for the login link. 📬",loginErr:"Couldn't send the link. Check the email and try again.",
account:"Account",mePage:"My page",vmCard:"Cards",vmTitle:"Titles",vmPhoto:"Photos",vmLabel:"View",seeMore:"See more",popular:"Popular",hotT:"Popular posts",hotS:"Top picks from each category",noCatPosts:"No posts here yet. Be the first to write one!",meLogin:"Log in to see your page.",changePhoto:"Change photo",defaultPhoto:"Use default photo",nickLabel:"Nickname",nickSave:"Change nickname",mktSaveBtn:"Save preferences",myRepT:"My reports & suggestions",myRepEmpty:"You have not sent any reports or suggestions.",repLoad:"Loading…",repFail:"Could not load. Please try again later.",repOpen:"Received",repWhere:"Where: ",nickRandom:"🎲 Random",nickTaken:"That nickname is already taken.",nickBad:"Use 2 to 24 characters. Names that look like staff are not allowed.",nickSaved:"Nickname saved",nickRule:"You can change your nickname once every 2 weeks (14 days).",nickLock:function(d){return "You changed it recently. Next change: "+d},nickWait:function(d){return "Nicknames can be changed once every 2 weeks. Next change: "+d},photoSaved:"Photo updated",myPosts:"My posts",noMine:"You haven't written anything yet.",welcomeNew:function(n){return "Welcome! Your nickname is "+n+" 🎉 You can change it on My page."},loggedAs:"Logged in as",logout:"Log out",login:"Log in",fbBtn:"Report or suggest",fbTitle:"Report or suggest",fbIntro:"Tell the Legal Alien team about a problem or an idea. The team will review it and take action.",fbKinds:["Report","Suggestion"],fbReport:["Spam or ads","Harassment or rude behavior","Scam or unsafe job or deal","Personal information shown","Other"],fbSuggest:["New feature idea","Something is broken or hard to use","Content or categories","Other"],fbTopic:"What is it about?",fbWhere:"Title",fbText:"Details",fbSend:"Send",fbDone:"Thank you! Your message was sent to the team.",popHide:"Don't show today",popClose:"Close",popPrev:"Previous",popNext:"Next",popAria:"Announcement",uniSearch:"Search by university name",uniNone:"No matching university.",uniCnt:"{n} universities",uniNote:"Links open each university's own website in a new tab. Universities are being added as their links are checked.",close:"Close"},
ko:{nav:{main:"홈",home:"커뮤니티",guide:"꿀팁",help:"도움",me:"마이"},
heroT:"안녕하세요! 👋",heroS:"Legal Alien은 한국에서 생활하는 외국인들의 수다방이에요. 편하게 이야기하고, 묻고, 꿀팁을 나눠요.",
prompt:"요즘 어떤 생각 하고 있나요?",write:"글쓰기",
tips:[["💸","2026 최저시급","10,320원 / 시간"],["🆕","2027.1.1부터","10,700원 / 시간"],["📝","아르바이트","허가가 먼저예요"],["🚨","경찰","112","112"],["🚑","소방·구급","119","119"]],
cat:{all:"전체",talk:"💬 자유수다",exchange:"🌏 언어교환",beauty:"👕💄 패션·뷰티",run:"🏃🏋️ 러닝·운동",visa:"🛂 비자·행정",work:"💼 취업·채용",market:"🛒 중고·나눔"},
sortNew:"최신",searchPh:"글 검색",clearQ:"검색어 지우기",noRes:"검색 결과가 없어요. 다른 단어로 찾아보세요.",resN:"개의 결과",sortTop:"인기",noQ:"아직 조용하네요… 먼저 인사하고 대화를 시작해 보세요! 👋",
fT:"🧭 외국인 생존 꿀팁",fS:"비자 종류와 상관없이 한국에서 생활하는 모든 분을 위한 기본 정보예요. 규정은 바뀌니 Hi Korea와 1345에서 꼭 다시 확인하세요. 2026년 12월 기준입니다.",sT:"🎓 유학생 생존 꿀팁",sS:"D-2·D-4 유학생을 위한 추가 정보예요. 학교마다 다르니 우리 학교 국제처에 꼭 다시 확인하세요. 2026년 12월 기준입니다.",
f1:"📋 먼저 해야 할 일",f4:"📞 긴급·상담 전화번호",
first:[["외국인등록하기","90일을 넘게 머물 예정이라면 입국 후 90일 이내에 출입국·외국인관서에서 외국인등록증(ARC)을 신청하세요."],["이사하면 바로 신고하기","거주지를 옮기면 14일 이내에 출입국·외국인관서나 가까운 구청·주민센터에서 체류지 변경 신고를 하세요. 늦으면 과태료가 부과될 수 있습니다."],["건강보험 확인하기","6개월 이상 체류하는 외국인은 국민건강보험에 가입해야 합니다. 궁금하면 국민건강보험공단 1577-1000으로 문의하세요."],["은행 계좌 만들기","여권과 외국인등록증을 가져가고, 그 밖에 필요한 서류는 은행에 먼저 물어보세요."]],
nums:[["112","경찰. 통역을 지원합니다."],["119","소방·구급."],["1330","한국관광 안내전화. 여러 언어로 통역하며 112·119와 3자 통화도 가능합니다."],["1345","출입국·외국인 종합안내센터. 비자·체류 문의."],["1350","고용노동부 상담. 임금·계약 문제."],["132","대한법률구조공단. 법률 정보와 상담."]],

g1:"🧑‍💼 알바, 합법적으로 시작하는 법",g2:"💪 내 권리 알기",g3:"🚩 이런 건 조심하세요",g4:"🎒 입국 첫 몇 주 체크리스트",
steps:[["자격 확인하기","D-2·D-4 비자 학생은 대부분 자유롭게 일할 수 없습니다. 비자 종류, 학년, 성적, 한국어 능력에 따라 자격이 달라집니다."],["우리 학교 국제처에 문의하기","우리 학교 국제처에서 자격을 확인하고 확인서를 발급합니다. 본인 수준에 맞는 주당 근무 가능 시간을 꼭 물어보세요."],["근로계약서 받기","시작하기 전에 근무시간, 시급, 근무지를 서면으로 정하고 사본을 보관하세요."],["시간제취업 허가 신청","Hi Korea에서 온라인으로 신청하거나 출입국·외국인관서를 방문하세요. 보통 1~2주 정도 걸립니다."],["허가 후에 시작하기","허가받은 시간과 업무 범위 안에서만 일하세요. 허가 없이 일하면 벌금이 부과되고 비자에 불이익이 생길 수 있습니다."]],
rights:["최저시급은 2026년 10,320원이며, 2027년 1월 1일부터 10,700원입니다.","근로계약서를 받아야 하며, 임금은 제때 전액 지급되어야 합니다.","계약서, 근무 시간, 사장님과의 메시지, 급여 입금 내역을 기록해 두세요.","임금을 받지 못했다면 고용노동부 상담전화 1350에 문의하세요. 모국어 통역을 요청해 보세요.","비자가 걱정된다면 결정하기 전에 우리 학교 국제처나 1345에 먼저 상담해 보세요."],
flags:["일자리나 허가를 구해주겠다며 돈을 요구하는 경우","사업장이 근로계약서 작성을 거부하는 경우","여권이나 외국인등록증을 맡기라고 하는 경우","최저시급보다 적게 주거나 무급 수습기간을 요구하는 경우","허가된 시간보다 더 일하게 하거나 학교에 숨기라고 하는 경우"],
check:["우리 학교 국제처 연락처를 저장해 두세요.","알바를 구하기 전에 시간제취업 확인서에 대해 우리 학교 국제처에 먼저 물어보세요.","국민건강보험 가입이 되어 있는지 학교에 확인하세요. D-2 유학생은 외국인등록이 완료되면 가입됩니다.","여권, 외국인등록증, 재학증명서 사진은 안전한 곳에 보관하고 온라인에 올리지 마세요."],
helpT:"🆘 도움이 필요하세요?",helpS:"공식적으로 문의할 수 있는 곳과, 문제를 비공개로 알릴 수 있는 방법이에요.",phoneT:"도움이 되는 전화번호",phoneS:"카드를 누르면 전화가 걸려요. 통역이 필요하면 먼저 사용하는 언어를 말해 주세요.",phones:[["1345","1345","🛂","출입국·외국인 종합안내","비자·체류·생활 상담.","20개 언어"],["1330","1330","🧭","한국관광 안내전화","통역, 112·119와 3자 통화.","통역"],["1350","1350","💼","고용노동부 상담","임금·근로계약 문제.","일자리"],["02120","02-120","🏙️","서울 다산콜센터","서울 생활·행정 문의. 외국어는 9번.","서울"],["15771366","1577-1366","🌏","다누리콜센터","생활 정보·위기 상담, 여러 언어.","24시간"],["0338112000","033-811-2000","🏥","건강보험 외국어 상담","영어·중국어·베트남어 등 상담.","평일"],["132","132","⚖️","대한법률구조공단","무료 법률 정보와 상담.","법률"],["16440644","1644-0644","🧰","외국인력상담센터","외국인 근로자 임금·고용 상담.","일자리"],["1331","1331","🤝","국가인권위원회","차별·인권침해 상담.","인권"],["1366","1366","🛡️","여성긴급전화","폭력 피해 상담. 외국어는 1577-1366.","24시간"],["1339","1339","🩺","질병관리청 콜센터","감염병·건강 상담. 외국인은 1345.","24시간"],["112","112","🚨","경찰","범죄·사고 신고. 통역 지원.","긴급"],["119","119","🚑","소방·구급","화재·응급 상황. 통역 지원.","긴급"]],supT:"문의할 곳",
res:[["Hi Korea","시간제취업 허가 신청과 비자 관리를 온라인으로 할 수 있습니다.","https://www.hikorea.go.kr"],["Study in Korea","유학생을 위한 정부 안내 사이트입니다.","https://www.studyinkorea.go.kr"],["서울글로벌센터","서울 거주 외국인을 위한 무료 상담과 정보를 제공합니다.","https://global.seoul.go.kr"],["우리 학교 국제처","허가, 근무시간, 서류는 가장 먼저 여기에 물어보세요.",""]],
safeT:"📢 문제 제보하기",safeS:"브로커, 임금 체불, 위험한 일터를 겪으셨나요? 비공개로 알려주세요. Legal Alien 팀만 볼 수 있어요. 여권·외국인등록증 번호는 적지 마세요.",
rType:"어떤 일이었나요?",rTypes:["브로커 또는 허위 일자리","임금 체불·최저임금 미만","위험하거나 부당한 일터","기타"],rPlace:"업체 또는 장소 (선택)",rText:"자세한 내용",rSend:"제보하기",rDone:"감사합니다. 제보가 비공개로 전달되었습니다.",
legal:"법률 자문이나 공식 기관의 역할은 할 수 없어요. 긴급할 때는 112(경찰), 119로, 임금 문제는 1350으로 연락하세요.",
newQ:"글쓰기",warnQ:"서로 따뜻하게 대해 주세요. 여권·외국인등록증 번호는 공유하지 말고, 일자리를 구해준다며 돈을 요구하는 사람에게 돈을 주지 마세요. 글은 다른 이용자가 남긴 것이며 법률 자문이 아닙니다.",
nick:"닉네임 (선택)",nickPh:"익명의 외계인",topic:"주제",title:"제목",body:"하고 싶은 말을 적어보세요…",photos:"사진 추가 (최대 3장)",noticeT:"📢 공지사항",noticeMore:"전체 보기",noticeLess:"접기",noticePin:"고정된 공지",noticeClose:"닫기",lpLoad:"링크 미리보기를 불러오는 중…",lpRemove:"링크 미리보기 제거",post:"등록",cancel:"취소",
comments:"댓글",cwrite:"댓글을 남겨보세요…",send:"등록",reply:"답글",replyTo:"답글 대상",del:"삭제",back:"뒤로",anon:"익명의 외계인",deleted:"삭제된 댓글입니다",
justNow:"방금",ago:function(n,u){return n+({m:"분",h:"시간",d:"일"})[u]+" 전"},
loading:"불러오는 중…",fail:"지금은 커뮤니티를 불러올 수 없어요.",notConf:"커뮤니티가 아직 연결되지 않았어요. 꿀팁은 계속 볼 수 있어요.",
delBtn:"회원 탈퇴",delTitle:"회원 탈퇴",delWarn:"계정, 닉네임, 프로필 사진과 내가 쓴 모든 글·댓글·좋아요·사진이 영구 삭제됩니다. 내 글에 다른 사람이 남긴 댓글도 함께 삭제돼요. 삭제한 뒤에는 되돌릴 수 없어요.",delChk:"되돌릴 수 없다는 것을 확인했어요.",delGo:"탈퇴하기",delCancel:"취소",delFail:"탈퇴하지 못했어요. 잠시 후 다시 시도하거나 문의해 주세요.",delDone:"탈퇴가 완료됐어요. 이용해 주셔서 감사합니다.",confirmDel:"삭제할까요?",bigImg:"이 사진은 사용할 수 없어요. JPG나 PNG로 시도해 보세요.",need:"내용을 먼저 입력해 주세요.",needTitle:"제목을 입력해 주세요.",posted:"등록했어요 🎉",edit:"수정",editT:"글 수정",save:"저장",saved:"저장했어요 ✅",edited:"수정됨",keepPh:"사진",saveFail:"문제가 생겼어요. 다시 시도해 주세요.",
agReqA:"[필수] ",agTerms:"이용 약관",agAnd:" 및 ",agPriv:"개인정보 처리방침",agReqB:"에 동의합니다. (이메일 수집·이용: 로그인 인증과 계정 관리, 탈퇴 시까지 보관)",agMkt:"[선택] 뉴스레터, 서비스 소식, 이벤트 안내 등 마케팅 정보를 이메일 등 메시지로 받는 데 동의합니다. 동의하지 않아도 서비스를 이용할 수 있고, 마이페이지에서 언제든 철회할 수 있어요.",agErr:"필수 항목에 먼저 동의해 주세요.",mktLabel:"마케팅 정보 수신 (선택)",mktSub:"뉴스레터, 서비스 소식, 이벤트 안내를 이메일로 받아요.",mktSaved:"저장했어요.",loginT:"대화에 참여해 보세요",loginS:"이메일을 입력하면 로그인 링크를 보내드려요. 비밀번호는 필요 없어요.",email:"이메일",sendLink:"로그인 링크 받기",linkSent:"이메일에서 로그인 링크를 확인해 주세요. 📬",loginErr:"링크를 보내지 못했어요. 이메일을 확인하고 다시 시도해 주세요.",
account:"계정",mePage:"마이페이지",vmCard:"카드",vmTitle:"제목만",vmPhoto:"사진+제목",vmLabel:"보기 방식",seeMore:"더 보기",popular:"인기",hotT:"인기 글",hotS:"카테고리별로 반응 좋은 글만 모았어요",noCatPosts:"아직 글이 없어요. 첫 글을 남겨 보세요!",meLogin:"로그인하면 내 페이지를 볼 수 있어요.",changePhoto:"사진 변경",defaultPhoto:"기본 사진으로 되돌리기",nickLabel:"닉네임",nickSave:"닉네임 변경",mktSaveBtn:"수신 설정 저장",myRepT:"내 신고·건의",myRepEmpty:"보낸 신고·건의가 없어요.",repLoad:"불러오는 중…",repFail:"불러오지 못했어요. 잠시 뒤 다시 시도해 주세요.",repOpen:"정상 접수",repWhere:"위치: ",nickRandom:"🎲 랜덤",nickTaken:"이미 사용 중인 닉네임이에요.",nickBad:"2~24자로 입력해 주세요. 운영진으로 보이는 이름은 쓸 수 없어요.",nickSaved:"닉네임을 저장했어요",nickRule:"닉네임은 2주(14일)에 한 번만 바꿀 수 있어요.",nickLock:function(d){return "최근에 바꿨어요. 다음 변경 가능일: "+d},nickWait:function(d){return "닉네임은 2주에 한 번만 바꿀 수 있어요. 다음 변경 가능일: "+d},photoSaved:"사진을 바꿨어요",myPosts:"내가 쓴 글",noMine:"아직 쓴 글이 없어요.",welcomeNew:function(n){return "환영해요! 닉네임은 "+n+" 이에요 🎉 마이페이지에서 바꿀 수 있어요."},loggedAs:"로그인 계정",logout:"로그아웃",login:"로그인",fbBtn:"신고·건의",fbTitle:"신고·건의하기",fbIntro:"불편한 점이나 아이디어를 운영팀에 알려 주세요. 운영팀이 내용을 확인하고 조치해드려요.",fbKinds:["신고","건의"],fbReport:["스팸·광고","욕설·괴롭힘","사기·위험한 일자리·거래","개인정보 노출","기타"],fbSuggest:["기능 제안","오류·불편","콘텐츠·카테고리","기타"],fbTopic:"어떤 내용인가요?",fbWhere:"제목",fbText:"자세한 내용",fbSend:"보내기",fbDone:"감사합니다! 운영팀에 전달했어요.",popHide:"오늘 하루 열지 않기",popClose:"닫기",popPrev:"이전",popNext:"다음",popAria:"공지 팝업",uniSearch:"학교 이름으로 검색",uniNone:"일치하는 학교가 없어요.",uniCnt:"{n}개 대학",uniNote:"링크를 누르면 각 대학 홈페이지가 새 창에서 열려요. 링크를 확인한 대학부터 차례로 추가하고 있어요.",close:"닫기"}};
var I={cam:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',flag:'<path d="M5 21V4M5 4h11l-2.5 4L16 12H5"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',qa:'<path d="M4 5h16v11H9l-5 4z"/>',guide:'<path d="M4 4h11a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M8 8h6M8 12h6"/>',support:'<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5v.5"/>',heart:'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',check:'<path d="M5 12l5 5 9-10"/>',vcard:'<rect x="5" y="3" width="14" height="18" rx="2.500"/><path d="M9 8h6M9 12h6M9 16h3"/>',vlist:'<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',vthumb:'<rect x="3" y="4" width="6" height="6" rx="1.500"/><rect x="3" y="14" width="6" height="6" rx="1.500"/><path d="M13 6h8M13 9h5M13 16h8M13 19h5"/>',down:'<path d="M6 9l6 6 6-6"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7"/>',img:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 9"/>'};
var NAV=[["main","home"],["home","qa"],["help","support"],["me","user"]];
var AV="avatars",EMOJIS=["👽","🛸","🪐","🌙","⭐","🚀","☄️","🌍","🌟","🔭"];
var COLORS=["#6c4cf0","#e8590c","#0b8a6e","#d6336c","#1c7ed6","#9c36b5","#b7791f"];
function svg(n){var s=document.createElementNS("http://www.w3.org/2000/svg","svg");s.setAttribute("viewBox","0 0 24 24");s.setAttribute("fill","none");s.setAttribute("stroke","currentColor");s.setAttribute("stroke-width","2");s.setAttribute("stroke-linecap","round");s.setAttribute("stroke-linejoin","round");s.innerHTML=I[n];return s}
function h(tag,p){var e=document.createElement(tag);if(p){for(var a in p){var v=p[a];if(v==null||v===false)continue;if(a==="class")e.className=v;else if(a==="text")e.textContent=v;else if(a.slice(0,2)==="on")e.addEventListener(a.slice(2),v);else e.setAttribute(a,v===true?"":v)}}
for(var i=2;i<arguments.length;i++){var k=arguments[i];(Array.isArray(k)?k:[k]).forEach(function(c){if(c==null||c===false)return;e.append(c.nodeType?c:document.createTextNode(c))})}return e}
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
var lang=ls("la_lang")==="ko"?"ko":"en";
var sq="",view="main",open=null,fcat="all",sort="new",user=null,uid=null,timedOut=false,pending=false;
var S={posts:[],comments:[],likes:[],ok:false};
var repOpen=false,sortOpen=false,PR={},ensuring=false,SHOW_PHOTO_VIEW=false,VM=SHOW_PHOTO_VIEW?["card","title","photo"]:["card","title"],vm=VM.indexOf(ls("la_vm"))>-1?ls("la_vm"):"card"; /* set SHOW_PHOTO_VIEW to true to bring back the "photos + titles" view */
var LK={},CC={},draft={c:"",r:"",to:null},focusReply=false;
function t(){return T[lang]}
function uuid(){if(window.crypto&&crypto.randomUUID)return crypto.randomUUID();var b=new Uint8Array(16);crypto.getRandomValues(b);b[6]=b[6]&15|64;b[8]=b[8]&63|128;var x=Array.prototype.map.call(b,function(n){return(n+256).toString(16).slice(1)}).join("");return x.slice(0,8)+"-"+x.slice(8,12)+"-"+x.slice(12,16)+"-"+x.slice(16,20)+"-"+x.slice(20)}
function ago(ts){var s=(Date.now()-ts)/1000;if(s<60)return t().justNow;if(s<3600)return t().ago(Math.floor(s/60),"m");if(s<86400)return t().ago(Math.floor(s/3600),"h");return t().ago(Math.floor(s/86400),"d")}
function toast(m){var x=h("div",{class:"toast",role:"status",text:m});document.body.append(x);setTimeout(function(){x.remove()},2800)}
function nickOf(n){return n||t().anon}
function myNick(){return uid&&PR[uid]?PR[uid].nick:""}
function nameOf(id,fb){return (id&&PR[id]&&PR[id].nick)||fb||t().anon}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function needLogin(){if(!sb){toast(t().notConf);return false}if(!uid){loginModal();return false}return true}
function avatar(nick,seed,size){var a=h("span",{class:"av"});a.style.width=a.style.height=size+"px";a.style.fontSize=Math.round(size*.5)+"px";
if(!nick){a.textContent="👽";a.style.background="var(--soft)"}else{a.textContent=Array.from(nick)[0].toUpperCase();var n=0,s=String(nick)+String(seed||"");for(var i=0;i<s.length;i++)n+=s.charCodeAt(i);a.style.background=COLORS[n%COLORS.length]}return a}
function reindex(){LK={};S.likes.forEach(function(l){(LK[l.t]=LK[l.t]||{})[l.u]=1});CC={};S.comments.forEach(function(c){if(!c.deleted)CC[c.postId]=(CC[c.postId]||0)+1})}
function likeN(id){return LK[id]?Object.keys(LK[id]).length:0}
function liked(id){return !!(uid&&LK[id]&&LK[id][uid])}
function toggleLike(id){if(!needLogin())return;
if(liked(id)){delete LK[id][uid];S.likes=S.likes.filter(function(l){return !(l.t===id&&l.u===uid)});sb.from("likes").delete().eq("target_id",id).eq("user_id",uid).then(function(){})}
else{(LK[id]=LK[id]||{})[uid]=1;S.likes.push({t:id,u:uid});sb.from("likes").insert({target_id:id,user_id:uid}).then(function(){})}refresh(true)}
function likeBtn(id){return h("button",{class:"like",type:"button","aria-pressed":String(liked(id)),"aria-label":"Like",onclick:function(e){e.stopPropagation();toggleLike(id)}},svg("heart"),String(likeN(id)))}
function photoUrl(path){return sb.storage.from(BUCKET).getPublicUrl(path).data.publicUrl}
function photoImg(path,big){var u=photoUrl(path),im=h("img",{alt:"",loading:"lazy",src:u});if(big)im.addEventListener("click",function(){lightbox(u)});return im}
var LPIMG=/^[0-9a-f-]{36}\/[0-9a-f-]{36}\.(jpg|png|webp|gif)$/;
function cleanLP(x){if(!x||typeof x!=="object"||typeof x.url!=="string"||x.url.length>500||!/^https?:\/\/[^\s]{4,}$/i.test(x.url))return null;
function tx(v,n){return typeof v==="string"?v.slice(0,n):""}return{url:x.url,title:tx(x.title,120),desc:tx(x.desc,200),site:tx(x.site,60),img:typeof x.img==="string"&&LPIMG.test(x.img)?x.img:null}}
function lpImgUrl(path){return sb.storage.from(LPB).getPublicUrl(path).data.publicUrl}
function findUrl(text){var m=String(text||"").match(/https?:\/\/[^\s<>"'`]+/i);if(!m)return null;var u=m[0].replace(/[.,;:!?)\]}>]+$/,"");return u.length>=8&&u.length<=500?u:null}
function lpCard(lp,full,plain){if(!lp)return null;var host="";try{host=new URL(lp.url).hostname.replace(/^www\./,"")}catch(e){}
var kids=[lp.img?h("img",{alt:"",loading:"lazy",src:lpImgUrl(lp.img)}):null,h("div",{class:"lpt"},lp.title?h("b",{text:lp.title}):null,full&&lp.desc?h("span",{text:lp.desc}):null,h("small",{text:lp.site||host}))];
if(plain)return h("div",{class:"lp"},kids);
return h("a",{class:"lp",href:lp.url,target:"_blank",rel:"noopener noreferrer nofollow ugc",onclick:function(e){e.stopPropagation()},onkeydown:function(e){e.stopPropagation()}},kids)}
function lightbox(src){var o=h("div",{class:"ov lb",onclick:function(){o.remove()}},h("img",{src:src,alt:""}));layer(o)}
function layer(n){document.getElementById("layer").append(n)}
function closeLayer(){var L=document.getElementById("layer"),sh=L.querySelector(".sheet");if(sh&&sh._discard)try{sh._discard()}catch(e){}L.textContent=""}
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeLayer()});
/* ---------- chrome ---------- */
var VIEWS=["main","home","help","me"],ALIAS={qa:"home",support:"help",safety:"help",guide:"help"};
function go(v){sq="";sortOpen=false;view=v;open=null;scrollTo(0,0);try{history.replaceState(null,"","#"+v)}catch(e){}render()}
function writeBtn(cls){return h("button",{class:cls,type:"button",onclick:function(){needLogin()&&composer()}},"✏️ "+t().write)}
function chrome(){document.documentElement.lang=lang;document.getElementById("l-en").setAttribute("aria-checked",String(lang==="en"));document.getElementById("l-ko").setAttribute("aria-checked",String(lang==="ko"));document.getElementById("lbtn").setAttribute("aria-label",lang==="ko"?"언어":"Language");
var d=document.getElementById("dnav"),b=document.getElementById("bnav"),w=document.getElementById("hw"),f=document.getElementById("fab");d.textContent="";b.textContent="";w.textContent="";f.textContent="";
NAV.forEach(function(n){var v=n[0];d.append(h("button",{type:"button","aria-current":String(view===v),onclick:function(){go(v)}},t().nav[v]));b.append(h("button",{type:"button","aria-current":String(view===v),onclick:function(){go(v)}},svg(n[1]),t().nav[v]))});
w.append(writeBtn("btn sm"));if((view==="home"||view==="main")&&!open)f.append(writeBtn("fab"));fitFab();
}
document.getElementById("logo").onclick=function(){go("main")}
function fitFab(){var n=document.getElementById("bnav");if(n&&n.offsetHeight)document.documentElement.style.setProperty("--bn",n.offsetHeight+"px")}
window.addEventListener("resize",fitFab);window.addEventListener("load",fitFab);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitFab);;
function setLang(l){lang=l;ls("la_lang",l);render()}
(function(){var btn=document.getElementById("lbtn"),menu=document.getElementById("lmenu");
function shut(){menu.hidden=true;btn.setAttribute("aria-expanded","false")}
btn.onclick=function(e){e.stopPropagation();var o=menu.hidden;menu.hidden=!o;btn.setAttribute("aria-expanded",String(o));if(o){var c=menu.querySelector("[aria-checked=true]");if(c)c.focus()}};
document.getElementById("l-en").onclick=function(){setLang("en");shut();btn.focus()};
document.getElementById("l-ko").onclick=function(){setLang("ko");shut();btn.focus()};
document.addEventListener("click",function(e){if(!menu.hidden&&!menu.contains(e.target))shut()});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!menu.hidden){shut();btn.focus()}})})();
/* ---------- auth ---------- */
function loginModal(){var q=t(),em=h("input",{class:"in",type:"email",autocomplete:"email",inputmode:"email",placeholder:"you@example.com"}),msg=h("p",{class:"sub"}),go1=h("button",{class:"btn login-go",type:"button"},q.sendLink);
var ag1=h("input",{type:"checkbox",id:"ag1"}),ag2=h("input",{type:"checkbox",id:"ag2"});
function lk(href,tx){return h("a",{href:href,target:"_blank",rel:"noopener noreferrer",text:tx})}
var EMRE=/^\S+@\S+\.\S+$/;function syncGo(){go1.disabled=!(EMRE.test(em.value.trim())&&ag1.checked)}
em.addEventListener("input",syncGo);ag1.addEventListener("change",syncGo);go1.disabled=true;
var agBox=h("div",{class:"agree"},h("label",{class:"row",style:"gap:8px;align-items:flex-start;flex-wrap:nowrap"},ag1,h("span",null,q.agReqA,lk("terms.html",q.agTerms),q.agAnd,lk("privacy.html",q.agPriv),q.agReqB)),h("label",{class:"row",style:"gap:8px;align-items:flex-start;flex-wrap:nowrap"},ag2,h("span",{text:q.agMkt})));
go1.onclick=function(){var v=em.value.trim();if(!/^\S+@\S+\.\S+$/.test(v)){msg.textContent=q.loginErr;return}if(!ag1.checked){msg.textContent=q.agErr;ag1.focus();return}go1.disabled=true;
sb.auth.signInWithOtp({email:v,options:{emailRedirectTo:location.href.split("#")[0],data:{marketing_opt_in:!!ag2.checked,consent_at:new Date().toISOString(),terms_version:"2026-12-10"}}}).then(function(r){msg.textContent=r.error?q.loginErr:q.linkSent;syncGo()})};
var sh=h("div",{class:"sheet",role:"dialog","aria-modal":"true"},h("h2",{class:"h2",text:q.loginT}),h("p",{class:"sub",text:q.loginS}),h("label",{class:"field"},h("span",{text:q.email}),em),agBox,h("div",{class:"row"},go1),msg,h("div",{class:"row",style:"justify-content:flex-end;margin-top:12px"},h("button",{class:"btn ghost sm",type:"button",onclick:closeLayer},q.close)));
var ov=h("div",{class:"ov",onclick:function(e){if(e.target===ov)closeLayer()}},sh);layer(ov);em.focus()}
function setUser(u){user=u;uid=u?u.id:null;if(u)closeLayer();if(!u&&view==="me")view="main";if(u)ensureProfile();chrome();refresh(true)}
/* ---------- views ---------- */
var sayK=null,sayI=0,sayEl=null,sayTm=null,sayCh=[];
function sayPaint(){if(!sayEl)return;sayEl.textContent=sayCh.slice(0,sayI).join("");sayEl.classList.toggle("on",sayI<sayCh.length)}
function sayT(text){var k=view+"|"+lang,ghost=h("span",{style:"visibility:hidden","aria-hidden":"true",text:text}),typed=h("span",{class:"typed","aria-hidden":"true"});
if(sayK!==k){sayK=k;clearInterval(sayTm);clearTimeout(sayTm);sayCh=Array.from(text);sayI=0;
var reduce=false;try{reduce=matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){}
if(reduce)sayI=sayCh.length;else sayTm=setTimeout(function(){sayTm=setInterval(function(){sayI++;sayPaint();if(sayI>=sayCh.length)clearInterval(sayTm)},60)},350)}
sayEl=typed;sayPaint();return h("span",{class:"t"},ghost,typed)}
function sayReset(){sayK=null;clearInterval(sayTm);clearTimeout(sayTm)}
function render(){chrome();var a=document.getElementById("app");a.textContent="";if(view!=="home"&&view!=="main")sayReset();if(view!=="me")myRepStale=true;
if(view==="home"||view==="main")a.append(open?vPost():view==="main"?vHome():vFeed());else if(view==="me")a.append(vMe());else a.append(vHelp());
if((view==="home"||view==="main")&&open&&focusReply){var r=document.getElementById("rbox");if(r)r.focus();focusReply=false}popCheck()}
function typing(){var ae=document.activeElement;return !!(ae&&ae.closest&&ae.closest("#app")&&/^(TEXTAREA|INPUT|SELECT)$/.test(ae.tagName))}
function refresh(force){reindex();if(view!=="home"&&view!=="main"&&view!=="me")return;if(!force&&typing()){pending=true;return}pending=false;var y=scrollY;render();scrollTo(0,y)}
document.addEventListener("focusout",function(){setTimeout(function(){if(pending&&!typing())refresh(true)},150)});
function statusText(empty){if(!sb)return t().notConf;if(timedOut&&!S.ok)return t().fail;if(!S.ok)return t().loading;return empty}
function norm(x){return String(x||"").toLowerCase()}
function matchQ(p){var q=t(),cn=q.cat[p.cat]||q.cat.talk,hay=norm([p.title,p.body,nameOf(p.uid,p.nick),cn].join(" ")),ws=norm(sq).split(/\s+/).filter(Boolean);return ws.every(function(w){return hay.indexOf(w)>-1})}
function searchBar(onSubmit,onInput){var inp=h("input",{class:"in sin",type:"search",enterkeyhint:"search",maxlength:"60",autocomplete:"off",placeholder:t().searchPh,"aria-label":t().searchPh}),clr=h("button",{class:"sclr",type:"button","aria-label":t().clearQ,onclick:function(){inp.value="";sq="";clr.hidden=true;inp.focus();onInput&&onInput()}},svg("x"));inp.value=sq;clr.hidden=!sq;
inp.addEventListener("input",function(){sq=inp.value.trim()?inp.value:"";clr.hidden=!inp.value;onInput&&onInput()});
inp.addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();onSubmit&&onSubmit(inp.value)}});
return h("div",{class:"sbar",role:"search"},h("span",{class:"sic","aria-hidden":"true"},svg("search")),inp,clr)}
function vFeed(){var q=t(),res=h("div",{class:"stack"});
function paint(){var list=S.posts.filter(function(p){return (fcat==="all"||p.cat===fcat)&&(!sq.trim()||matchQ(p))});
list.sort(function(a,b){return sort==="top"?(likeN(b.id)*2+(CC[b.id]||0))-(likeN(a.id)*2+(CC[a.id]||0))||b.ts-a.ts:b.ts-a.ts});
res.textContent="";
if(sq.trim())res.append(h("small",{class:"rcnt",text:list.length+q.resN}));
res.append(list.length?(vm==="card"?h("div",{class:"stack"},list.map(postCard)):h("div",{class:"plist"},list.map(function(p){return postRow(p,vm==="photo")}))):h("div",{class:"card empty",text:sq.trim()?q.noRes:statusText(q.noQ)}))}
paint();
return h("div",{class:"stack"},
searchBar(null,paint),
h("button",{class:"card say",type:"button","aria-label":q.prompt,onclick:function(){needLogin()&&composer()}},avatarU(uid,"",40),sayT(q.prompt)),
h("div",{class:"chips",role:"group"},["all"].concat(CATS).map(function(c){return h("button",{class:"pill",type:"button","aria-pressed":String(fcat===c),onclick:function(){var sl=this.parentNode.scrollLeft;fcat=c;render();var n=document.querySelector(".chips");if(n)n.scrollLeft=sl}},q.cat[c])})),
fcat!=="all"?noticeSec(fcat):null,
h("div",{class:"row vmrow",role:"group","aria-label":q.vmLabel},[["card",q.vmCard,"vcard"],["title",q.vmTitle,"vlist"],["photo",q.vmPhoto,"vthumb"]].filter(function(m){return VM.indexOf(m[0])>-1}).map(function(m){return h("button",{class:"pill vm",type:"button",title:m[1],"aria-label":m[1],"aria-pressed":String(vm===m[0]),onclick:function(){vm=m[0];ls("la_vm",vm);render()}},svg(m[2]))}),h("span",{class:"sortwrap"},h("button",{class:"pill sortbtn",type:"button","aria-haspopup":"listbox","aria-expanded":String(sortOpen),onclick:function(){sortOpen=!sortOpen;render()}},sort==="new"?q.sortNew:q.sortTop,svg("down")),sortOpen?h("div",{class:"smenu",role:"listbox"},[["new",q.sortNew],["top",q.sortTop]].map(function(o){return h("button",{type:"button",role:"option","aria-selected":String(sort===o[0]),onclick:function(){sort=o[0];sortOpen=false;render()}},h("span",{text:o[1]}),sort===o[0]?svg("check"):null)})):null)),
res)}
function postRow(p,thumb){var q=t(),cn=q.cat[p.cat]||q.cat.talk,ttl=p.title||p.body.split("\n")[0].slice(0,80),n=p.photos?p.photos.length:0,
th=thumb?h("div",{class:"pthumb"},n?photoImg(p.photos[0]):h("span",{text:"👽"})):null;
return h("article",{class:"prow",tabindex:"0",role:"button",onclick:function(){openPost(p)},onkeydown:function(e){if(e.key==="Enter")openPost(p)}},th,h("div",{class:"pmain"},h("b",{class:"pt",text:ttl}),h("small",{text:cn.replace(/^\S+\s+/,"")+" · "+nameOf(p.uid,p.nick)+" · "+ago(p.ts)}),h("div",{class:"pcnt","aria-label":"♥ "+likeN(p.id)+", 💬 "+(CC[p.id]||0)},h("span",null,h("i",{text:"♥"}),String(likeN(p.id))),h("span",null,h("i",{text:"💬"}),String(CC[p.id]||0)))))}
/* ---------- notices (written in the admin page) ---------- */
var NT=[],ntOpen=false,NTIMG=/^[0-9a-f-]{36}\.(jpg|png|webp|gif)$/;
function ntImgUrl(path){return sb.storage.from("notice-images").getPublicUrl(path).data.publicUrl}
var NTB=["home","talk","exchange","beauty","run","visa","work","market"];
function ntBoards(b){var l=Array.isArray(b)?b.filter(function(k){return NTB.indexOf(k)>-1}):[];return l.length?l:["home"]}
function cleanNotice(x){if(!x||typeof x.id!=="string"||typeof x.title!=="string"||!x.title.trim())return null;var ts=Date.parse(x.publish_at);
return{id:x.id,title:x.title.slice(0,120),body:typeof x.body==="string"?x.body.slice(0,5000):"",photos:(Array.isArray(x.photos)?x.photos:[]).filter(function(f){return typeof f==="string"&&NTIMG.test(f)}).slice(0,5),pinned:x.pinned===true,lang:x.lang==="en"||x.lang==="ko"?x.lang:"all",boards:ntBoards(x.boards),ts:isNaN(ts)?Date.now():ts}}
function loadNotices(){if(!sb)return;sb.rpc("public_notices").then(function(r){if(r.error||!Array.isArray(r.data))return;NT=r.data.map(cleanNotice).filter(Boolean);
if((view==="main"||view==="home")&&open===null&&!document.getElementById("layer").firstChild)render()},function(){})}
function ntList(board){return NT.filter(function(n){return (n.lang==="all"||n.lang===lang)&&n.boards.indexOf(board||"home")>-1}).sort(function(a,b){return (b.pinned-a.pinned)||b.ts-a.ts})}
function linkText(text){var f=document.createDocumentFragment(),re=/https?:\/\/[^\s<>"'`]+/gi,i=0,m;text=String(text||"");
while((m=re.exec(text))){var u=m[0].replace(/[.,;:!?)\]}>]+$/,""),at=m.index;if(at>i)f.append(text.slice(i,at));
if(u.length>=8){f.append(h("a",{href:u,target:"_blank",rel:"noopener noreferrer nofollow ugc",text:u}));i=at+u.length;re.lastIndex=i}else{f.append(m[0]);i=at+m[0].length}}
if(i<text.length)f.append(text.slice(i));return f}
var NTAUTHOR="Legal Alien Team";
function openNotice(n){var q=t(),back=document.activeElement;
try{if(sb&&!ss("la_ntv_"+n.id)){ss("la_ntv_"+n.id,"1");sb.rpc("notice_view",{p_id:n.id}).then(function(){},function(){})}}catch(e){}
function shut(){closeLayer();if(back&&back.focus)try{back.focus()}catch(e){}}
var x=h("button",{class:"ntclose",type:"button","aria-label":q.noticeClose,onclick:shut},"×");
var sh=h("div",{class:"sheet ntsheet",role:"dialog","aria-modal":"true","aria-label":n.title},x,
h("small",{class:"ntdate"},n.pinned?"📌 ":"",NTAUTHOR),h("h2",{class:"h2",style:"margin:6px 0 12px;padding-right:34px",text:n.title}),
n.body?h("div",{class:"body ntbody"},linkText(n.body)):null,
n.photos.length?h("div",{class:"photos"},n.photos.map(function(f){var u=ntImgUrl(f),im=h("img",{alt:"",loading:"lazy",src:u});im.addEventListener("click",function(){lightbox(u)});return im})):null);
var ov=h("div",{class:"ov",onclick:function(e){if(e.target===ov)shut()}},sh);layer(ov);x.focus()}
function noticeRow(n){var q=t();return h("article",{class:"prow ntrow"+(n.pinned?" pin":""),tabindex:"0",role:"button",onclick:function(){openNotice(n)},onkeydown:function(e){if(e.key==="Enter")openNotice(n)}},
h("div",{class:"pmain"},h("b",{class:"pt"},n.pinned?h("span",{class:"pinic","aria-label":q.noticePin,text:"📌 "}):null,n.title),h("small",{text:NTAUTHOR+(n.photos.length?" · 📷 "+n.photos.length:"")})))}
function noticeSec(board){var q=t(),l=ntList(board);if(!l.length)return null;var show=ntOpen?l:l.slice(0,5);
return h("section",{class:"stack ntsec"+(board==="home"?"":" ntb"),"aria-label":q.noticeT},(board==="home"||l.length>5)?h("div",{class:"row",style:"justify-content:space-between"},board==="home"?h("h2",{class:"h2",style:"margin:0",text:q.noticeT}):h("span"),
l.length>5?h("button",{class:"lnk",type:"button","aria-expanded":String(ntOpen),onclick:function(){ntOpen=!ntOpen;render()}},ntOpen?q.noticeLess:q.noticeMore+" ("+l.length+")"):null):null,
h("div",{class:"plist"},show.map(noticeRow)))}
function vHome(){var q=t(),score=function(p){return likeN(p.id)*2+(CC[p.id]||0)},
top=S.posts.slice().sort(function(a,b){return score(b)-score(a)||b.ts-a.ts}).slice(0,15);
return h("div",{class:"stack"},
h("section",{class:"greet"},h("h1",{text:q.heroT}),h("p",{text:q.heroS})),noticeSec("home"),
h("div",{class:"hot"},h("div",{class:"hotrow"},h("span",{class:"hotic","aria-hidden":"true",text:"🔥"}),h("b",{text:q.hotT}),h("button",{class:"lnk",type:"button",style:"margin-left:auto",onclick:function(){fcat="all";sort="new";go("home")}},q.seeMore+" →"))),
top.length?h("div",{class:"stack"},top.map(postCard)):h("div",{class:"card empty",text:statusText(q.noQ)}))}
var listY=0;
function openPost(p){if(view!=="main")view="home";listY=scrollY;open=p.id;draft={c:"",r:"",to:null};try{history.pushState({post:p.id},"",location.hash||"#"+view)}catch(e){}scrollTo(0,0);render()}
function closePost(){if(history.state&&history.state.post){history.back();return}open=null;render();scrollTo(0,listY)}
function postCard(p){var q=t(),n=p.photos?p.photos.length:0,c=h("article",{class:"card post",tabindex:"0",role:"button",onclick:function(){openPost(p)},onkeydown:function(e){if(e.key==="Enter")openPost(p)}});
[h("div",{class:"ph"},avatarU(p.uid,p.nick,38),h("div",{class:"nm"},h("b",{text:nameOf(p.uid,p.nick)}),h("small",{text:ago(p.ts)+(p.ed?" · "+q.edited:"")})),h("span",{class:"chip",text:q.cat[p.cat]||q.cat.talk})),
p.title?h("h3",{text:p.title}):null,h("p",{class:"tx",text:p.body}),lpCard(p.lp,false),
n?h("div",{class:"pimg"},photoImg(p.photos[0]),n>1?h("i",{text:"+"+(n-1)}):null):null,
h("div",{class:"foot"},likeBtn(p.id),h("span",{class:"ic"},svg("qa"),String(CC[p.id]||0)))].forEach(function(x){if(x)c.append(x)});return c}
function findPost(){return S.posts.filter(function(p){return p.id===open})[0]}
function vPost(){var q=t(),p=findPost();
if(!p)return h("div",{class:"stack"},h("button",{class:"lnk",type:"button",onclick:closePost},"← "+q.back),h("div",{class:"card empty",text:statusText(q.noQ)}));
var mine=uid&&p.uid===uid,cin=h("textarea",{class:"in",maxlength:"1000",placeholder:q.cwrite,"aria-label":q.cwrite}),send=h("button",{class:"btn sm",type:"button"},q.send);
cin.value=draft.c;cin.addEventListener("input",function(){draft.c=cin.value});
send.onclick=function(){addComment(p.id,null,draft.c,null,function(){draft.c=""})};
return h("div",{class:"stack"},h("button",{class:"lnk",type:"button",onclick:closePost},"← "+q.back),
h("article",{class:"card"},h("div",{class:"ph"},avatarU(p.uid,p.nick,42),h("div",{class:"nm"},h("b",{text:nameOf(p.uid,p.nick)}),h("small",{text:ago(p.ts)+(p.ed?" · "+q.edited:"")})),h("span",{class:"chip",text:q.cat[p.cat]||q.cat.talk})),
p.title?h("h1",{class:"ptitle",style:"font-size:21px;margin:12px 0 6px",text:p.title}):null,h("div",{class:"body",style:p.title?"":"margin-top:12px",text:p.body}),lpCard(p.lp,true),
p.photos&&p.photos.length?h("div",{class:"photos"},p.photos.map(function(id){return photoImg(id,true)})):null,
h("div",{class:"foot"},likeBtn(p.id),h("span",{class:"ic"},svg("qa"),String(CC[p.id]||0)),h("span",{style:"flex:1"}),mine?h("button",{class:"lnk",type:"button",onclick:function(){editPost(p)}},q.edit):null,mine?h("button",{class:"lnk del",type:"button",onclick:function(){delPost(p)}},q.del):null)),
h("div",{class:"card"},h("h2",{class:"h2",text:q.comments}),h("div",{class:"cin",style:"margin-top:10px"},avatarU(uid,"",36),cin,send),h("div",{id:"thread"},thread(p.id))))}
function thread(pid){var all=S.comments.filter(function(c){return c.postId===pid}).sort(function(a,b){return a.ts-b.ts}),tops=all.filter(function(c){return !c.parentId}),box=document.createDocumentFragment();
tops.forEach(function(c){var reps=all.filter(function(r){return r.parentId===c.id});if(c.deleted&&!reps.length)return;box.append(cmtItem(c,false));if(reps.length)box.append(h("div",{class:"rep"},reps.map(function(r){return cmtItem(r,true)})))});return box}
function cmtItem(c,isRep){var q=t(),mine=uid&&c.uid===uid,topId=isRep?c.parentId:c.id,wrap=h("div",{class:"cm"});
if(c.deleted){wrap.append(h("div",{class:"sub",text:q.deleted}));return wrap}
var col=h("div",null,h("div",{class:"bub"},h("b",{text:nameOf(c.uid,c.nick)}),h("span",{class:"t",text:ago(c.ts)}),h("div",{class:"body"},c.to?h("span",{class:"to",text:"@"+nameOf(c.toUid,c.to)}):null,c.body)),
h("div",{class:"acts"},likeBtn(c.id),h("button",{class:"lnk",type:"button",onclick:function(){if(!needLogin())return;draft.to={id:topId,nick:isRep?nameOf(c.uid,c.nick):null,uid:isRep?c.uid:null,cid:c.id};draft.r="";focusReply=true;refresh(true)}},q.reply),mine?h("button",{class:"lnk del",type:"button",onclick:function(){delComment(c)}},q.del):null));
if(draft.to&&draft.to.cid===c.id){var rb=h("textarea",{class:"in",id:"rbox",maxlength:"1000",placeholder:q.replyTo+" "+nameOf(c.uid,c.nick)});rb.value=draft.r;rb.addEventListener("input",function(){draft.r=rb.value});
col.append(h("div",{style:"margin-top:8px"},rb,h("div",{class:"row",style:"justify-content:flex-end;margin-top:8px"},h("button",{class:"btn ghost sm",type:"button",onclick:function(){draft.to=null;refresh(true)}},q.cancel),h("button",{class:"btn sm",type:"button",onclick:function(){addComment(c.postId,draft.to.id,draft.r,draft.to.nick,function(){draft.to=null;draft.r=""},draft.to.uid)}},q.send))))}
wrap.append(avatarU(c.uid,c.nick,isRep?28:34),col);return wrap}
function addComment(pid,parent,text,to,done,toUid){if(!needLogin())return;text=(text||"").trim();if(!text)return;
var id=uuid(),nick=myNick(),body=text.slice(0,1000);
S.comments.push({id:id,postId:pid,parentId:parent||null,body:body,nick:nick,uid:uid,ts:Date.now(),to:to||"",toUid:toUid||null,deleted:false});done();refresh(true);
sb.from("comments").insert({id:id,post_id:pid,parent_id:parent||null,body:body,nick:nick,to_nick:to||"",to_uid:toUid||null}).then(function(r){if(r.error){toast(t().saveFail);loadAll()}})}
function delComment(c){if(!confirm(t().confirmDel))return;c.deleted=true;c.body="";refresh(true);sb.from("comments").update({deleted:true,body:""}).eq("id",c.id).then(function(){})}
function delPost(p){if(!confirm(t().confirmDel))return;S.posts=S.posts.filter(function(x){return x.id!==p.id});closePost();
sb.from("posts").delete().eq("id",p.id).then(function(r){if(r.error){toast(t().saveFail);loadAll()}else{if(p.photos&&p.photos.length)sb.storage.from(BUCKET).remove(p.photos);if(p.lp&&p.lp.img)sb.storage.from(LPB).remove([p.lp.img])}})}
function vGuide(){var q=t(),chk={};try{chk=JSON.parse(ls("la_chk")||"{}")}catch(e){}
function dots(a){return h("ul",{class:"dots"},a.map(function(x){return h("li",{text:x})}))}
function stepsOf(a){return h("ol",{class:"steps"},a.map(function(s){return h("li",null,h("b",{text:s[0]}),h("span",{text:s[1]}))}))}
return h("div",{class:"stack"},
h("div",{class:"hsec"},h("h1",{style:"font-size:24px",text:q.sT}),h("p",{class:"sub",text:q.sS})),
h("details",{class:"card"},h("summary",{text:q.g1}),h("div",{class:"dbody"},stepsOf(q.steps))),
h("details",{class:"card"},h("summary",{text:q.g4}),h("div",{class:"dbody"},q.check.map(function(x,i){var c=h("input",{type:"checkbox"});c.checked=!!chk[i];c.addEventListener("change",function(){chk[i]=c.checked;ls("la_chk",JSON.stringify(chk))});return h("label",{class:"chk"},c,h("span",{text:x}))}))),
h("div",{class:"hsec"},h("h1",{style:"font-size:24px",text:q.fT}),h("p",{class:"sub",text:q.fS})),
h("details",{class:"card"},h("summary",{text:q.f1}),h("div",{class:"dbody"},stepsOf(q.first))),
h("details",{class:"card"},h("summary",{text:q.g2}),h("div",{class:"dbody"},dots(q.rights))),
h("details",{class:"card"},h("summary",{text:q.g3}),h("div",{class:"dbody"},dots(q.flags))),
h("details",{class:"card"},h("summary",{text:q.f4}),h("div",{class:"dbody"},h("ul",{class:"dots"},q.nums.map(function(n){return h("li",null,h("b",{text:n[0]+" "}),n[1])})))))}
/*UNI-START*/var UNI=[["가톨릭대학교","The Catholic University of Korea","https://oia.catholic.ac.kr/"],["경북대학교","Kyungpook National University","https://international.knu.ac.kr/"],["경상국립대학교","Gyeongsang National University","https://www.gnu.ac.kr/international/main.do"],["경희대학교","Kyung Hee University","https://oia.khu.ac.kr/"],["고려대학교","Korea University","https://oia.korea.ac.kr/"],["광운대학교","Kwangwoon University","https://oia.kw.ac.kr/"],["부산대학교","Pusan National University","https://international.pusan.ac.kr/"],["삼육대학교","Sahmyook University","https://iie.syu.ac.kr/"],["상명대학교","Sangmyung University","https://oia.smu.ac.kr/"],["서강대학교","Sogang University","https://oia.sogang.ac.kr/"],["서울과학기술대학교","Seoul National University of Science and Technology","http://global.seoultech.ac.kr/"],["서울대학교","Seoul National University","https://oga.snu.ac.kr/"],["서울시립대학교","University of Seoul","https://oia.uos.ac.kr/"],["성균관대학교","Sungkyunkwan University","https://www.skku.edu/skku/about/organ/admin_organ_07.do"],["성균관대학교","Sungkyunkwan University","http://oiss.skku.edu/oiss/","유학생 지원","International Student Support"],["세종대학교","Sejong University","https://oia.sejong.ac.kr/"],["숙명여자대학교","Sookmyung Women's University","http://exchange.sookmyung.ac.kr/"],["숭실대학교","Soongsil University","https://ssu.ac.kr/%ea%b5%90%ec%9c%a1-%c2%b7-%ec%97%b0%ea%b5%ac/%ea%b5%ad%ec%a0%9c%ea%b5%90%eb%a5%98/"],["아주대학교","Ajou University","https://oia.ajou.ac.kr/"],["안양대학교","Anyang University","https://www.anyang.ac.kr/main/academic/international-exchange.do"],["연세대학교","Yonsei University","https://oia.yonsei.ac.kr/"],["연세대학교","Yonsei University","https://gosc.yonsei.ac.kr/gosc/about/about.do","유학생 지원","International Student Support"],["이화여자대학교","Ewha Womans University","https://oia.ewha.ac.kr/"],["전남대학교","Chonnam National University","https://international.jnu.ac.kr/"],["전북대학교","Jeonbuk National University","https://ioffice.jbnu.ac.kr/sites/ioffice/index.do"],["제주대학교","Jeju National University","https://intl.jejunu.ac.kr/"],["중앙대학교","Chung-Ang University","http://oia.cau.ac.kr/cauoia/index.do"],["충남대학교","Chungnam National University","https://cnuint.cnu.ac.kr/"],["충북대학교","Chungbuk National University","https://oia.cbnu.ac.kr/"],["한국외국어대학교","Hankuk University of Foreign Studies","https://oia.hufs.ac.kr/"],["한국체육대학교","Korea National Sport University","https://www.knsu.ac.kr/global/index.do"],["한양대학교","Hanyang University","https://oia.hanyang.ac.kr/"],["홍익대학교","Hongik University","https://oia.hongik.ac.kr/"]];/*UNI-END*/
var uniOpen=false,uniQ="";
function uniPanel(){var q=t(),ko=lang==="ko",box=h("div",{class:"dbody"}),inp=h("input",{class:"in",type:"search",placeholder:q.uniSearch,"aria-label":q.uniSearch,maxlength:"60",autocomplete:"off"}),cnt=h("p",{class:"sub",style:"margin:8px 0 0"}),list=h("div",{class:"unis"}),
rows=UNI.slice().sort(function(a,b){var c=ko?a[0].localeCompare(b[0],"ko"):a[1].localeCompare(b[1],"en");return c||((a[3]?1:0)-(b[3]?1:0))});
function norm(x){return x.toLowerCase().replace(/[\s.\-·'’()]/g,"")}
function draw(){var k=norm(inp.value),n=0;uniQ=inp.value;list.textContent="";rows.forEach(function(r){if(k&&norm(r[0]+r[1]).indexOf(k)<0)return;n++;list.append(h("a",{class:"ul",href:r[2],target:"_blank",rel:"noopener noreferrer"},h("b",{text:ko?r[0]:r[1]}),h("span",{text:(ko?r[1]:r[0])+(r[3]?" · "+(ko?r[3]:r[4]):"")})))});if(!n)list.append(h("p",{class:"sub",style:"padding:12px 4px",text:q.uniNone}));cnt.textContent=q.uniCnt.replace("{n}",n)}
inp.value=uniQ;inp.addEventListener("input",draw);draw();box.append(inp,cnt,list,h("p",{class:"sub",style:"margin-top:10px",text:q.uniNote}));return box}
function uniCard(r){var d=h("details",{class:"card uni"},h("summary",null,h("span",{class:"ut"},h("b",{text:r[0]}),h("span",{text:r[1]}))),uniPanel());if(uniOpen)d.open=true;d.addEventListener("toggle",function(){uniOpen=d.open});return d}
function vHelp(){var q=t(),sel=h("select",{class:"in",id:"rt"},q.rTypes.map(function(x,i){return h("option",{value:String(i),text:x})})),pl=h("input",{class:"in",id:"rp",maxlength:"120"}),tx=h("textarea",{class:"in",id:"rx",maxlength:"2000"}),btn=h("button",{class:"btn",type:"button"},q.rSend);
btn.onclick=function(){if(!needLogin())return;if(tx.value.trim().length<5){toast(q.need);return}btn.disabled=true;
sb.from("reports").insert({type:q.rTypes[+sel.value]||"",place:pl.value.trim(),details:tx.value.trim(),lang:lang}).then(function(r){if(r.error)toast(q.saveFail);else{tx.value="";pl.value="";toast(q.rDone);repChanged()}btn.disabled=false})};
var rbox=h("div",{class:"stack",id:"rbox",hidden:!repOpen},h("div",{class:"card"},h("label",{class:"field",style:"margin-top:0"},h("span",{text:q.rType}),sel),h("label",{class:"field"},h("span",{text:q.rPlace}),pl),h("label",{class:"field"},h("span",{text:q.rText}),tx),btn),h("div",{class:"notice",text:q.legal})),
rarrow=h("span",{class:"rarr","aria-hidden":"true",text:"▾"}),
rtog=h("button",{class:"rtog",type:"button","aria-expanded":String(repOpen),"aria-controls":"rbox"},h("span",{text:q.safeT}),rarrow);
if(repOpen)rtog.classList.add("open");
rtog.onclick=function(){repOpen=!repOpen;rbox.hidden=!repOpen;rtog.setAttribute("aria-expanded",String(repOpen));rtog.classList.toggle("open",repOpen)};
return h("div",{class:"stack"},h("div",{class:"tips"},q.tips.map(function(x){var k=[h("b",{text:x[0]+" "+x[1]}),h("span",{text:x[2]})];return x[3]?h("a",{class:"tip",href:"tel:"+x[3],"aria-label":x[1]+", "+x[2]},k):h("div",{class:"tip"},k)})),h("h1",{style:"font-size:24px"},rtog),h("p",{class:"sub",text:q.safeS}),
rbox,
h("div",{class:"hsec"},h("h1",{style:"font-size:24px",text:q.helpT}),h("p",{class:"sub",text:q.helpS})),
h("div",{class:"stack hgap"},q.res.slice(0,3).map(function(r){var inner=[h("b",{text:r[0]}),h("span",{text:r[1]})];return r[2]?h("a",{class:"card res",href:r[2],target:"_blank",rel:"noopener noreferrer"},inner):h("div",{class:"card res"},inner)})),
h("div",{class:"phones hgap",role:"list"},q.phones.map(function(p){return h("a",{class:"pn",role:"listitem",href:"tel:"+p[0],"aria-label":p[1]+", "+p[3]+". "+p[4]},h("div",{class:"no"},h("i",{"aria-hidden":"true",text:p[2]}),p[1]),h("b",{text:p[3]}),h("span",{text:p[4]}),h("em",{text:p[5]}))})),
h("div",{class:"stack hgap"},q.res.slice(3).map(uniCard)),
vGuide())}
/* ---------- composer ---------- */
function shrink(file){return new Promise(function(res,rej){var u=URL.createObjectURL(file),im=new Image();im.onload=function(){URL.revokeObjectURL(u);var s=Math.min(1,1280/Math.max(im.width,im.height)),c=document.createElement("canvas");
function attempt(n){c.width=Math.max(1,Math.round(im.width*s));c.height=Math.max(1,Math.round(im.height*s));c.getContext("2d").drawImage(im,0,0,c.width,c.height);c.toBlob(function(b){if(!b)return rej();if(b.size>600000&&n<5){s*=.8;attempt(n+1)}else if(b.size>1500000)rej();else res({blob:b,url:URL.createObjectURL(b)})},"image/jpeg",.8)}attempt(0)};im.onerror=function(){URL.revokeObjectURL(u);rej()};im.src=u})}
function composer(){var q=t(),imgs=[],cat="talk",
ti=h("input",{class:"in",maxlength:"120",required:true,"aria-required":"true"}),bo=h("textarea",{class:"in",maxlength:"3000",placeholder:q.body,style:"min-height:140px"}),pv=h("div",{class:"pv"}),
fi=h("input",{type:"file",accept:"image/*",multiple:true,style:"display:none"}),go2=h("button",{class:"btn",type:"button"},q.post),
lp=null,lpU="",lpTok=0,lpTm=0,lpSkip={},posted=false,lpBox=h("div",{class:"lpbox"});
var sel=h("select",{class:"in"},CATS.map(function(c){return h("option",{value:c,text:q.cat[c]})}));sel.value=cat;sel.onchange=function(){cat=sel.value};
function lpDrop(){if(lp&&lp.img&&sb)sb.storage.from(LPB).remove([lp.img]).catch(function(){})}
function lpClear(){lpTok++;lpDrop();lp=null;lpU="";lpBox.textContent=""}
function lpDraw(){lpBox.textContent="";if(!lp)return;lpBox.append(h("div",{class:"lpwrap"},lpCard(lp,true,true),h("button",{type:"button",class:"lpx","aria-label":q.lpRemove,title:q.lpRemove,onclick:function(){lpSkip[lpU]=true;var keep=lpU;lpTok++;lpDrop();lp=null;lpBox.textContent="";lpU=keep}},"×")))}
function lpCheck(){if(!uid||!sb||!sb.functions)return;var u=findUrl(bo.value);if(!u){if(lpU)lpClear();return}if(u===lpU||lpSkip[u])return;
lpClear();lpU=u;var tok=++lpTok;lpBox.append(h("div",{class:"lp lpload",role:"status",text:q.lpLoad}));
sb.functions.invoke("link-preview",{body:{url:u}}).then(function(r){var d=r&&r.data,pv=d&&d.ok?cleanLP(d.preview):null;
if(tok!==lpTok){if(pv&&pv.img)sb.storage.from(LPB).remove([pv.img]).catch(function(){});return}
lpBox.textContent="";if(!pv)return;lp=pv;lpDraw()}).catch(function(){if(tok===lpTok)lpBox.textContent=""})}
bo.addEventListener("input",function(){clearTimeout(lpTm);lpTm=setTimeout(lpCheck,900)});bo.addEventListener("blur",lpCheck);
function discard(){if(!posted)lpDrop()}
function drawPv(){pv.textContent="";imgs.forEach(function(d,i){pv.append(h("div",null,h("img",{src:d.url,alt:""}),h("button",{type:"button","aria-label":"Remove",onclick:function(){URL.revokeObjectURL(d.url);imgs.splice(i,1);drawPv()}},"×")))})}
fi.onchange=function(){var fs=Array.prototype.slice.call(fi.files).slice(0,3-imgs.length);fi.value="";fs.reduce(function(p,f){return p.then(function(){return shrink(f).then(function(d){imgs.push(d);drawPv()},function(){toast(q.bigImg)})})},Promise.resolve())};
go2.onclick=function(){if(!ti.value.trim()){toast(q.needTitle);ti.focus();return}if(!bo.value.trim()){toast(q.need);bo.focus();return}if(!uid)return;go2.disabled=true;
var pid=uuid(),paths=[];
imgs.reduce(function(p,d){return p.then(function(){var path=uid+"/"+uuid()+".jpg";return sb.storage.from(BUCKET).upload(path,d.blob,{contentType:"image/jpeg"}).then(function(r){if(r.error)throw r.error;paths.push(path)})})},Promise.resolve()).then(function(){
var row={id:pid,title:ti.value.trim().slice(0,120),body:bo.value.trim().slice(0,3000),cat:cat,nick:myNick(),photos:paths};if(lp&&findUrl(bo.value)===lpU)row.link_preview=lp;
return sb.from("posts").insert(row).then(function(r){if(r.error)throw r.error;S.posts.push({id:pid,title:row.title,body:row.body,cat:cat,nick:row.nick,uid:uid,ts:Date.now(),photos:paths,lp:row.link_preview||null})})}).then(function(){posted=true;imgs.forEach(function(d){URL.revokeObjectURL(d.url)});closeLayer();toast(q.posted);fcat="all";if(view!=="main")view="home";open=null;render()}).catch(function(){if(paths.length)sb.storage.from(BUCKET).remove(paths);go2.disabled=false;toast(q.saveFail)})};
var sh=h("div",{class:"sheet",role:"dialog","aria-modal":"true"},h("h2",{class:"h2",text:q.newQ}),h("div",{class:"notice",style:"margin-top:10px",text:q.warnQ}),
h("label",{class:"field"},h("span",{text:q.topic}),sel),h("label",{class:"field"},h("span",{text:q.title+" *"}),ti),h("label",{class:"field"},h("span",{text:q.body.replace("…","")}),bo),lpBox,
h("div",null,h("button",{class:"btn ghost sm",type:"button",onclick:function(){fi.click()}},svg("img"),q.photos),fi,pv),
h("div",{class:"row",style:"justify-content:flex-end;margin-top:16px"},h("button",{class:"btn ghost",type:"button",onclick:closeLayer},q.cancel),go2));
var ov=h("div",{class:"ov",onclick:function(e){if(e.target===ov)closeLayer()}},sh);sh._discard=discard;layer(ov);ti.focus()}

/* ---------- edit own post (title, body, photos) ---------- */
function editPost(p){if(!uid||p.uid!==uid)return;var q=t(),keep=(p.photos||[]).slice(),imgs=[],removed=[],saving=false,
ti=h("input",{class:"in",maxlength:"120",required:true,"aria-required":"true"}),bo=h("textarea",{class:"in",maxlength:"3000",style:"min-height:140px"}),pv=h("div",{class:"pv"}),
fi=h("input",{type:"file",accept:"image/*",multiple:true,style:"display:none"}),go2=h("button",{class:"btn",type:"button"},q.save);
ti.value=p.title||"";bo.value=p.body||"";
function drawPv(){pv.textContent="";keep.forEach(function(path,i){pv.append(h("div",null,h("img",{src:photoUrl(path),alt:""}),h("button",{type:"button","aria-label":"Remove",onclick:function(){removed.push(path);keep.splice(i,1);drawPv()}},"×")))});
imgs.forEach(function(d,i){pv.append(h("div",null,h("img",{src:d.url,alt:""}),h("button",{type:"button","aria-label":"Remove",onclick:function(){URL.revokeObjectURL(d.url);imgs.splice(i,1);drawPv()}},"×")))})}
drawPv();
fi.onchange=function(){var fs=Array.prototype.slice.call(fi.files).slice(0,3-keep.length-imgs.length);fi.value="";fs.reduce(function(pr,f){return pr.then(function(){return shrink(f).then(function(d){imgs.push(d);drawPv()},function(){toast(q.bigImg)})})},Promise.resolve())};
go2.onclick=function(){if(saving)return;var title=ti.value.trim().slice(0,120),body=bo.value.trim().slice(0,3000);
if(!title){toast(q.needTitle);ti.focus();return}if(!body){toast(q.need);bo.focus();return}
saving=true;go2.disabled=true;var up=[];
imgs.reduce(function(pr,d){return pr.then(function(){var path=uid+"/"+uuid()+".jpg";return sb.storage.from(BUCKET).upload(path,d.blob,{contentType:"image/jpeg"}).then(function(r){if(r.error)throw r.error;up.push(path)})})},Promise.resolve()).then(function(){
var photos=keep.concat(up);return sb.from("posts").update({title:title,body:body,photos:photos}).eq("id",p.id).select("id").then(function(r){if(r.error)throw r.error;if(!r.data||!r.data.length)throw new Error("no rows");
p.title=title;p.body=body;p.photos=photos;p.ed=Date.now();if(removed.length)sb.storage.from(BUCKET).remove(removed).catch(function(){})})}).then(function(){imgs.forEach(function(d){URL.revokeObjectURL(d.url)});closeLayer();toast(q.saved);render()}).catch(function(){if(up.length)sb.storage.from(BUCKET).remove(up).catch(function(){});saving=false;go2.disabled=false;toast(q.saveFail)})};
var sh=h("div",{class:"sheet",role:"dialog","aria-modal":"true"},h("h2",{class:"h2",text:q.editT}),h("div",{class:"notice",style:"margin-top:10px",text:q.warnQ}),
h("label",{class:"field"},h("span",{text:q.title+" *"}),ti),h("label",{class:"field"},h("span",{text:q.body.replace("…","")}),bo),
h("div",null,h("button",{class:"btn ghost sm",type:"button",onclick:function(){if(keep.length+imgs.length>=3){toast(q.photos);return}fi.click()}},svg("img"),q.photos),fi,pv),
h("div",{class:"row",style:"justify-content:flex-end;margin-top:16px"},h("button",{class:"btn ghost",type:"button",onclick:closeLayer},q.cancel),go2));
var ov=h("div",{class:"ov",onclick:function(e){if(e.target===ov)closeLayer()}},sh);sh._discard=function(){imgs.forEach(function(d){URL.revokeObjectURL(d.url)})};layer(ov);ti.focus()}

document.addEventListener("click",function(e){if(sortOpen&&!(e.target.closest&&e.target.closest(".sortwrap"))){sortOpen=false;render()}});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&sortOpen){sortOpen=false;render()}});
/* ---------- profiles & my page ---------- */
var ADJ=["Curious","Sleepy","Happy","Brave","Cosmic","Sunny","Lucky","Gentle","Swift","Witty"];
var NOUN=["Alien","Comet","Rocket","Nebula","Moon","Star","Orbit","Meteor","Galaxy","Pilot"];
function randomNick(){return pick(ADJ)+" "+pick(NOUN)+" "+(100+Math.floor(Math.random()*900))}
var ALIEN='<svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true"><path d="M11 9L9 5M21 9l2-4" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/><circle cx="9" cy="5" r="1.3" fill="#fff"/><circle cx="23" cy="5" r="1.3" fill="#fff"/><path d="M16 8c6 0 9.500 3.500 9.500 9 0 5.500-4 9-9.500 9S6.500 22.500 6.500 17C6.500 11.500 10 8 16 8z" fill="#fff"/><ellipse cx="12" cy="17" rx="2.300" ry="3" fill="EYE" transform="rotate(-18 12 17)"/><ellipse cx="20" cy="17" rx="2.300" ry="3" fill="EYE" transform="rotate(18 20 17)"/></svg>';
function avatarU(id,nick,size){var p=id&&PR[id];if(!p)return avatar(nick,id,size);var a=h("span",{class:"av"});a.style.width=a.style.height=size+"px";
if(p.avatar_path&&okPath(p.avatar_path)){a.append(h("img",{src:sb.storage.from(AV).getPublicUrl(p.avatar_path).data.publicUrl,alt:"",style:"width:100%;height:100%;object-fit:cover"}));a.style.background="var(--soft)"}
else{var c=/^#[0-9a-fA-F]{6}$/.test(p.avatar_color||"")?p.avatar_color:"#6c4cf0";a.style.background=c;a.innerHTML=ALIEN.replace(/EYE/g,c)}return a}
function ensureProfile(){if(ensuring||!uid||PR[uid])return;ensuring=true;var me=uid;
sb.from("profiles").select("*").eq("user_id",me).then(function(r){if(r.error)throw r.error;if(r.data&&r.data.length){PR[me]=r.data[0];return}return createProfile(me,0)}).catch(function(){}).then(function(){ensuring=false;refresh(true)})}
function createProfile(me,tries){var row={user_id:me,nick:randomNick(),avatar_emoji:pick(EMOJIS),avatar_color:pick(COLORS),avatar_path:null};
return sb.from("profiles").insert(row).then(function(r){if(r.error){if(r.error.code==="23505"&&tries<6)return sb.from("profiles").select("*").eq("user_id",me).then(function(r2){if(r2.data&&r2.data.length){PR[me]=r2.data[0];return}return createProfile(me,tries+1)});throw r.error}PR[me]=row;toast(t().welcomeNew(row.nick))})}
function nickUntil(){var p=PR[uid];return p&&p.nick_changed_at?new Date(p.nick_changed_at).getTime()+14*864e5:0}
function nickDate(ms){try{return new Date(ms).toLocaleDateString(lang==="ko"?"ko-KR":"en-US",{year:"numeric",month:"long",day:"numeric"})}catch(e){return new Date(ms).toISOString().slice(0,10)}}
function saveNick(n,btn){var q=t();if(!PR[uid])return;if(PR[uid].nick!==n&&nickUntil()>Date.now()){toast(q.nickWait(nickDate(nickUntil())));return}if(n.length<2||n.length>24||/(legal ?alien|admin|운영자|관리자)/i.test(n)){toast(q.nickBad);return}if(PR[uid].nick===n)return;btn.disabled=true;
sb.from("profiles").update({nick:n}).eq("user_id",uid).then(function(r){btn.disabled=false;if(r.error){if(/nickname_cooldown/.test(r.error.message||"")){toast(q.nickWait(nickDate(Date.now()+14*864e5)));refresh(true);return}toast(r.error.code==="23505"?q.nickTaken:q.nickBad);return}PR[uid].nick=n;PR[uid].nick_changed_at=new Date().toISOString();toast(q.nickSaved);refresh(true)})}
function cropSquare(file,size){return new Promise(function(res,rej){var u=URL.createObjectURL(file),im=new Image();im.onload=function(){URL.revokeObjectURL(u);var s=Math.min(im.width,im.height),c=document.createElement("canvas");c.width=c.height=size;c.getContext("2d").drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,size,size);c.toBlob(function(b){b&&b.size<400000?res(b):rej()},"image/jpeg",.85)};im.onerror=function(){URL.revokeObjectURL(u);rej()};im.src=u})}
function changeAvatar(file){var q=t(),old=PR[uid]&&PR[uid].avatar_path;if(!PR[uid])return;
cropSquare(file,256).then(function(b){var path=uid+"/"+uuid()+".jpg";return sb.storage.from(AV).upload(path,b,{contentType:"image/jpeg"}).then(function(r){if(r.error)throw r.error;return sb.from("profiles").update({avatar_path:path}).eq("user_id",uid).then(function(r2){if(r2.error){sb.storage.from(AV).remove([path]);throw r2.error}PR[uid].avatar_path=path;if(old)sb.storage.from(AV).remove([old]);toast(q.photoSaved);refresh(true)})})}).catch(function(){toast(q.bigImg)})}
function resetAvatar(){var old=PR[uid]&&PR[uid].avatar_path;sb.from("profiles").update({avatar_path:null}).eq("user_id",uid).then(function(r){if(r.error){toast(t().saveFail);return}PR[uid].avatar_path=null;if(old)sb.storage.from(AV).remove([old]);refresh(true)})}
var RK=["스팸·광고","욕설·괴롭힘","사기·위험한 일자리·거래","개인정보 노출","기타"],SK=["기능 제안","오류·불편","콘텐츠·카테고리","기타"];
function feedback(){if(!needLogin())return;var q=t(),kind=0,kb=h("div",{class:"row",role:"group"}),sel=h("select",{class:"in"}),pl=h("input",{class:"in",maxlength:"120"}),tx=h("textarea",{class:"in",maxlength:"2000",style:"min-height:120px"}),send=h("button",{class:"btn",type:"button"},q.fbSend);
function fill(){sel.textContent="";(kind?q.fbSuggest:q.fbReport).forEach(function(x,i){sel.append(h("option",{value:String(i),text:x}))})}
function kinds(){kb.textContent="";q.fbKinds.forEach(function(x,i){kb.append(h("button",{class:"pill",type:"button","aria-pressed":String(kind===i),onclick:function(){kind=i;kinds();fill()}},x))})}
kinds();fill();
send.onclick=function(){if(tx.value.trim().length<5){toast(q.need);return}send.disabled=true;var ty=kind?"[건의] "+SK[+sel.value]:"[신고] "+RK[+sel.value];
sb.from("reports").insert({type:ty,place:pl.value.trim(),details:tx.value.trim(),lang:lang}).then(function(r){if(r.error){send.disabled=false;toast(q.saveFail);return}closeLayer();toast(q.fbDone);repChanged()})};
var sh=h("div",{class:"sheet",role:"dialog","aria-modal":"true"},h("h2",{class:"h2",text:q.fbTitle}),h("p",{class:"sub",text:q.fbIntro}),h("div",{style:"margin-top:12px"},kb),
h("label",{class:"field"},h("span",{text:q.fbTopic}),sel),h("label",{class:"field"},h("span",{text:q.fbWhere}),pl),h("label",{class:"field"},h("span",{text:q.fbText}),tx),
h("div",{class:"row",style:"justify-content:flex-end;margin-top:16px"},h("button",{class:"btn ghost",type:"button",onclick:closeLayer},q.cancel),send));
var ov=h("div",{class:"ov",onclick:function(e){if(e.target===ov)closeLayer()}},sh);layer(ov);tx.focus()}
function meHead(q){return h("div",{class:"row",style:"justify-content:space-between;flex-wrap:nowrap"},h("h1",{style:"font-size:24px;margin:0",text:q.mePage}),h("button",{class:"iconbtn fl",type:"button","aria-label":q.fbBtn,title:q.fbBtn,onclick:feedback},svg("flag")))}
var mktDraft=null;
function mktRow(q){var md=(user&&user.user_metadata)||{},saved=!!md.marketing_opt_in,cb=h("input",{type:"checkbox",id:"mkt"}),btn=h("button",{class:"btn sm",type:"button"},q.mktSaveBtn);
cb.checked=mktDraft&&mktDraft.uid===uid?mktDraft.v:saved;
function sync(){btn.disabled=cb.checked===saved}
cb.onchange=function(){mktDraft=cb.checked===saved?null:{uid:uid,v:cb.checked};sync()};
btn.onclick=function(){var v=cb.checked;btn.disabled=true;cb.disabled=true;
sb.auth.updateUser({data:{marketing_opt_in:v,marketing_changed_at:new Date().toISOString()}}).then(function(r){cb.disabled=false;if(r&&r.error){sync();toast(t().saveFail);return}saved=v;mktDraft=null;if(user){user.user_metadata=Object.assign({},user.user_metadata,{marketing_opt_in:v})}sync();toast(t().mktSaved)},function(){cb.disabled=false;sync();toast(t().saveFail)})};
sync();
return h("div",{style:"margin-top:12px"},h("label",{class:"row",style:"gap:8px;align-items:flex-start;flex-wrap:nowrap"},cb,h("span",null,h("b",{text:q.mktLabel}),h("br"),h("span",{class:"sub",text:q.mktSub}))),h("div",{class:"row",style:"margin-top:8px"},btn))}
var delOpen=false,delBusy=false;
function removeFolder(b,f){try{return sb.storage.from(b).list(f,{limit:1000}).then(function(r){var n=((r&&r.data)||[]).map(function(x){return f+"/"+x.name}).filter(function(x){return okPath(x)||LPIMG.test(x)});return n.length?sb.storage.from(b).remove(n):null}).catch(function(){})}catch(e){return Promise.resolve()}}
function deleteAccount(btn){if(delBusy||!uid)return;delBusy=true;btn.disabled=true;var me=uid;Promise.all([removeFolder(BUCKET,me),removeFolder(AV,me),removeFolder(LPB,me)]).then(function(){return sb.rpc("delete_my_account")}).then(function(r){if(r&&r.error)throw r.error;delOpen=false;delBusy=false;toast(t().delDone);return sb.auth.signOut().catch(function(){})}).then(function(){loadAll()}).catch(function(){toast(t().delFail);delBusy=false;btn.disabled=false})}
function delPanel(q){var go=h("button",{class:"btn sm",type:"button",disabled:true,style:"background:var(--danger);border-color:var(--danger)"},q.delGo),cb=h("input",{type:"checkbox",id:"delchk"});cb.onchange=function(){go.disabled=!cb.checked};go.onclick=function(){deleteAccount(go)};
return h("div",{class:"card",role:"group","aria-label":q.delTitle,style:"margin-top:10px"},h("b",{text:q.delTitle}),h("p",{class:"sub",text:q.delWarn}),h("label",{class:"row",style:"gap:8px;align-items:flex-start;margin:8px 0"},cb,h("span",{text:q.delChk})),h("div",{class:"row"},go,h("button",{class:"btn ghost sm",type:"button",onclick:function(){delOpen=false;render()}},q.delCancel)))}
var myRep=null,myRepUid=null,myRepBusy=false,myRepErr=false,myRepStale=true;
function loadMyRep(){if(!sb||!uid||myRepBusy)return;myRepBusy=true;var me=uid;
function done(rows,err){myRepBusy=false;if(uid!==me)return;myRep=rows;myRepErr=err;myRepUid=me;if(view==="me")refresh(false)}
sb.from("reports").select("id,type,place,details,lang,created_at").eq("user_id",me).order("created_at",{ascending:false}).limit(50).then(function(r){if(r.error)done([],true);else done(r.data||[],false)},function(){done([],true)})}
function repChanged(){myRepStale=true;if(view==="me")loadMyRep()}
function repType(ty,q){var m=/^\[(신고|건의)\] (.*)$/.exec(ty||"");if(!m)return ty||"";var k=m[1]==="신고"?0:1,list=k?SK:RK,i=list.indexOf(m[2]);return q.fbKinds[k]+" · "+(i>-1?(k?q.fbSuggest:q.fbReport)[i]:m[2])}
function repSec(q){var box=h("section",{class:"stack",style:"margin-top:8px"},h("h2",{class:"h2",text:q.myRepT+(myRep&&!myRepErr?" ("+myRep.length+")":"")}));
if(myRep===null||myRepUid!==uid){box.append(h("div",{class:"card empty",text:q.repLoad}));return box}
if(myRepErr){box.append(h("div",{class:"card empty",text:q.repFail}));return box}
if(!myRep.length){box.append(h("div",{class:"card empty",text:q.myRepEmpty}));return box}
myRep.forEach(function(r){var tx=h("p",{class:"tx",style:"margin:6px 0 0;white-space:pre-wrap;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden",text:r.details||""}),open_=false,
d=new Date(r.created_at),ds=isNaN(d)?"":d.toLocaleString(lang==="ko"?"ko-KR":"en-US",{year:"numeric",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"});
box.append(h("article",{class:"card",style:"cursor:pointer",role:"button",tabindex:"0",onclick:function(){open_=!open_;tx.style.display=open_?"block":"-webkit-box"},onkeydown:function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();this.click()}}},
h("div",{class:"row",style:"justify-content:space-between;flex-wrap:nowrap;gap:8px;align-items:flex-start"},h("b",{style:"overflow-wrap:anywhere",text:repType(r.type,q)}),h("span",{class:"chip",style:"flex:0 0 auto",text:q.repOpen})),
r.place?h("div",{class:"sub",style:"overflow-wrap:anywhere",text:q.repWhere+r.place}):null,tx,h("small",{class:"sub",text:ds})))});
return box}
function vMe(){var q=t();if(uid&&myRepStale){myRepStale=false;loadMyRep()}
if(!sb||!uid)return h("div",{class:"stack"},meHead(q),h("div",{class:"card empty"},h("p",{text:q.meLogin}),h("button",{class:"btn",type:"button",onclick:function(){needLogin()}},q.login)));
var pr=PR[uid],nick=pr?pr.nick:"",ni=h("input",{class:"in",maxlength:"24","aria-label":q.nickLabel}),fi=h("input",{type:"file",accept:"image/*",style:"display:none"}),save=h("button",{class:"btn sm",type:"button"},q.nickSave);
var nu=nickUntil(),locked=nu>Date.now();ni.value=nick;function syncNick(){save.disabled=locked||ni.value.trim()===nick}if(locked)ni.disabled=true;ni.oninput=syncNick;syncNick();fi.onchange=function(){var f=fi.files[0];fi.value="";if(f)changeAvatar(f)};save.onclick=function(){saveNick(ni.value.trim(),save)};
var mine=S.posts.filter(function(p){return p.uid===uid}).sort(function(a,b){return b.ts-a.ts});
return h("div",{class:"stack"},meHead(q),
h("div",{class:"card"},
h("div",{class:"row",style:"gap:16px;flex-wrap:nowrap"},h("button",{class:"avedit",type:"button","aria-label":q.changePhoto,title:q.changePhoto,onclick:function(){fi.click()}},avatarU(uid,"",84),h("span",{class:"avbadge","aria-hidden":"true"},svg("cam"))),h("div",{style:"min-width:0"},h("b",{style:"font-size:18px;overflow-wrap:anywhere",text:nick||q.anon}),h("div",{class:"sub",style:"overflow-wrap:anywhere",text:(user&&user.email)||""}))),
h("div",{class:"row",style:"margin-top:8px"},fi,pr&&pr.avatar_path?h("button",{class:"lnk",type:"button",onclick:resetAvatar},q.defaultPhoto):null),
h("label",{class:"field"},h("span",{text:q.nickLabel}),ni),
h("p",{class:"sub",style:"margin:6px 0 0",text:locked?q.nickLock(nickDate(nu)):q.nickRule}),
h("div",{class:"row",style:"margin-top:8px"},save,h("button",{class:"btn ghost sm",type:"button",disabled:locked,onclick:function(){ni.value=randomNick();syncNick()}},q.nickRandom)),mktRow(q)),
h("h2",{class:"h2",text:q.myPosts+" ("+mine.length+")"}),
mine.length?mine.map(postCard):h("div",{class:"card empty"},h("p",{text:q.noMine}),h("button",{class:"btn sm",type:"button",onclick:function(){composer()}},"✏️ "+q.write)),
repSec(q),
h("div",{class:"row",style:"justify-content:space-between;margin-top:8px"},h("button",{class:"lnk",type:"button","aria-expanded":delOpen?"true":"false",onclick:function(){delOpen=!delOpen;render()}},q.delBtn),h("button",{class:"btn ghost sm",type:"button",onclick:function(){sb.auth.signOut()}},q.logout)),delOpen?delPanel(q):null)}
/* ---------- data ---------- */
function okPath(x){return typeof x==="string"&&/^[0-9a-f-]{36}\/[0-9a-f-]{36}\.jpg$/.test(x)}
function mapPost(p){return{id:p.id,title:p.title||"",body:p.body||"",cat:LEGACY[p.cat]||p.cat,nick:p.nick||"",uid:p.user_id,ts:Date.parse(p.created_at),photos:(p.photos||[]).filter(okPath),lp:cleanLP(p.link_preview),ed:p.edited_at?Date.parse(p.edited_at):0}}
function mapComment(c){return{id:c.id,postId:c.post_id,parentId:c.parent_id,body:c.body||"",nick:c.nick||"",uid:c.user_id,ts:Date.parse(c.created_at),to:c.to_nick||"",toUid:c.to_uid||null,deleted:!!c.deleted}}
function loadAll(){if(!sb)return Promise.resolve();
return Promise.all([sb.from("posts").select("*").order("created_at",{ascending:false}).limit(200),sb.from("comments").select("*").order("created_at",{ascending:true}).limit(1000),sb.from("likes").select("target_id,user_id").limit(1000),sb.from("profiles").select("*").order("created_at",{ascending:false}).limit(1000)]).then(function(r){
var err=r[0].error||r[1].error||r[2].error||r[3].error;if(err)throw err;var mineP=uid?PR[uid]:null;PR={};r[3].data.forEach(function(p){PR[p.user_id]=p});if(mineP&&!PR[mineP.user_id])PR[mineP.user_id]=mineP;
S.posts=r[0].data.map(mapPost);S.comments=r[1].data.map(mapComment);S.likes=r[2].data.map(function(l){return{t:l.target_id,u:l.user_id}});S.ok=true;timedOut=false;refresh()}).catch(function(){timedOut=true;refresh()})}
function connect(){if(!sb){render();return}loadPopups();loadNotices();
sb.auth.getSession().then(function(r){setUser(r.data&&r.data.session?r.data.session.user:null)});
sb.auth.onAuthStateChange(function(ev,s){var u=s?s.user:null;if((u&&u.id)!==uid)setUser(u)});
loadAll();
var tm=null,later=function(){clearTimeout(tm);tm=setTimeout(loadAll,400)};
try{sb.channel("la-feed").on("postgres_changes",{event:"*",schema:"public",table:"posts"},later).on("postgres_changes",{event:"*",schema:"public",table:"comments"},later).on("postgres_changes",{event:"*",schema:"public",table:"likes"},later).on("postgres_changes",{event:"*",schema:"public",table:"profiles"},later).subscribe()}catch(e){}
setInterval(function(){if(!document.hidden)loadAll()},60000)}
/* ---------- popups (set up by the admin) ---------- */
var POP=[],popLoaded=false,popKey=null,popEl=null,POPOK=/^[0-9a-f-]{36}\.(jpg|png|webp|gif)$/;
function ss(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch(e){return null}}
function popHidden(id){var v=Number(ls("la_pop_"+id));return v>Date.now()}
function popList(){return POP.filter(function(p){return p.tabs.indexOf(view)>-1&&(p.lang==="all"||p.lang===lang)&&!popHidden(p.id)&&!ss("la_popx_"+p.id)})}
function popTrack(id,kind){try{if(sb)sb.rpc("popup_track",{p_id:id,p_kind:kind}).then(function(){},function(){})}catch(e){}}
function loadPopups(){if(!sb)return;
sb.rpc("public_popups").then(function(r){if(r.error||!Array.isArray(r.data))return;
POP=r.data.filter(function(p){return p&&POPOK.test(p.image_path)&&Array.isArray(p.tabs)}).map(function(p){return{id:p.id,url:sb.storage.from("popups").getPublicUrl(p.image_path).data.publicUrl,w:+p.img_w||0,h:+p.img_h||0,alt:p.alt||"",link:/^https?:\/\/\S+$/i.test(p.link_url||"")?p.link_url:"",tabs:p.tabs,lang:p.lang||"all"}});
popLoaded=true;popCheck()},function(){})}
function popCheck(){
if(popEl&&(popEl.getAttribute("data-v")!==view||open!==null))popClose();
if(!popLoaded||popEl||open!==null)return;
var key=view+"|"+lang;if(popKey===key)return;popKey=key;
var l=popList();if(l.length)popOpen(l)}
function popClose(how){
if(!popEl)return;var l=popEl._list||[];
l.forEach(function(p){if(how==="today")ls("la_pop_"+p.id,String(function(){var d=new Date();d.setHours(24,0,0,0);return d.getTime()}()));else if(how==="close")ss("la_popx_"+p.id,"1")});
document.removeEventListener("keydown",popEl._key,true);document.body.style.overflow=popEl._ov;
var back=popEl._back;popEl.remove();popEl=null;if(back&&back.focus)try{back.focus()}catch(e){}}
function popOpen(list){
var q=t(),idx=0,back=document.activeElement,n=list.length,seen={};
function view_(i){var p=list[i];if(p&&!seen[p.id]){seen[p.id]=1;if(!ss("la_popv_"+p.id)){ss("la_popv_"+p.id,"1");popTrack(p.id,"view")}}}
var track=h("div",{class:"ptrack"},list.map(function(p,i){
var img=h("img",{src:p.url,alt:p.alt,draggable:"false",decoding:"async"});if(p.w&&p.h){img.setAttribute("width",p.w);img.setAttribute("height",p.h)}
if(p.link)return h("a",{class:"pslide",href:p.link,target:"_blank",rel:"noopener noreferrer",onclick:function(){popTrack(p.id,"click")}},img);
return h("div",{class:"pslide"},img)}));
var dots=n>1?h("div",{class:"pdots","aria-hidden":"true"},list.map(function(){return h("i")})):null;
function go_(i){i=Math.max(0,Math.min(n-1,i));track.scrollTo({left:i*track.clientWidth,behavior:"smooth"})}
function sync(){var w=track.clientWidth||1,i=Math.max(0,Math.min(n-1,Math.round(track.scrollLeft/w)));if(i!==idx||!sync.done){idx=i;sync.done=1;if(dots)Array.prototype.forEach.call(dots.children,function(d,k){d.className=k===idx?"on":""});if(prevB){prevB.hidden=idx===0;nextB.hidden=idx===n-1}view_(idx)}}
var prevB=n>1?h("button",{class:"parrow l",type:"button","aria-label":q.popPrev,text:"‹",onclick:function(){go_(idx-1)}}):null;
var nextB=n>1?h("button",{class:"parrow r",type:"button","aria-label":q.popNext,text:"›",onclick:function(){go_(idx+1)}}):null;
track.addEventListener("scroll",function(){sync()},{passive:true});
var hideB=h("button",{type:"button",text:q.popHide,onclick:function(){popClose("today")}}),closeB=h("button",{type:"button",class:"pc",text:q.popClose,onclick:function(){popClose("close")}});
var el=h("div",{class:"pov",role:"dialog","aria-modal":"true","aria-label":q.popAria,"data-v":view,onclick:function(e){if(e.target===el)popClose("close")}},
h("div",{class:"pcard"},h("div",{class:"pwrap"},track,prevB,nextB,dots),h("div",{class:"pfoot"},hideB,closeB)));
el._list=list;el._back=back;el._ov=document.body.style.overflow;
el._key=function(e){if(e.key==="Escape"){e.stopPropagation();popClose("close")}else if(e.key==="ArrowLeft"&&n>1){go_(idx-1)}else if(e.key==="ArrowRight"&&n>1){go_(idx+1)}else if(e.key==="Tab"){var f=[hideB,closeB].concat(n>1?[prevB,nextB]:[]).concat(Array.prototype.slice.call(el.querySelectorAll("a"))).filter(function(x){return x&&!x.hidden});var i=f.indexOf(document.activeElement);if(e.shiftKey&&(i<=0)){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&(i===-1||i===f.length-1)){e.preventDefault();f[0].focus()}}};
document.addEventListener("keydown",el._key,true);document.body.style.overflow="hidden";
popEl=el;document.body.append(el);sync();closeB.focus()}
function hv(){var v=(location.hash||"").slice(1);v=ALIAS[v]||v;return VIEWS.indexOf(v)>-1?v:null}
if(hv())view=hv();
window.addEventListener("popstate",function(){if(open!==null){open=null;render();scrollTo(0,listY)}});
try{if(history.state&&history.state.post)history.replaceState(null,"",location.hash||"#"+view)}catch(e){}
window.addEventListener("hashchange",function(){var v=hv();if(v&&v!==view){view=v;open=null;render()}});
render();connect();
})();
