const translations = {
  pt: {
    navAbout:"SOBRE",navSkills:"COMPETÊNCIAS",navProjects:"PROJETOS",navEducation:"FORMAÇÃO",navContact:"CONTATO",
    heroKicker:"DESENVOLVIMENTO WEB // INFRAESTRUTURA DE REDES",heroEyebrow:"PORTFÓLIO PROFISSIONAL / 2026",heroLine1:"TRANSFORMANDO",heroLine2:"IDEIAS EM",heroLine3:"EXPERIÊNCIAS.",heroDescription:"Sou Paulo Arley, desenvolvedor web e técnico em Redes de Computadores. Crio experiências digitais e também tenho formação prática em infraestrutura, suporte e tecnologia.",viewProjects:"VER PROJETOS",contactMe:"ENTRE EM CONTATO",scrollLabel:"ROLE PARA EXPLORAR",
    aboutTitle:"SOBRE MIM.",aboutLead:"TECNOLOGIA É A FERRAMENTA. RESOLVER PROBLEMAS É O OBJETIVO.",aboutP1:"Tenho formação técnica em Redes de Computadores e venho desenvolvendo minhas habilidades em desenvolvimento web com HTML, CSS e JavaScript. Gosto de unir pensamento técnico, criatividade e atenção aos detalhes para construir soluções úteis.",aboutP2:"Minha experiência prática inclui atividades de suporte, hardware, software e infraestrutura de redes, além de projetos autorais que me permitem aprender construindo.",
    skillsTitle:"COMPETÊNCIAS.",skillWeb:"DESENVOLVIMENTO<br>WEB",skillResponsive:"Design responsivo",skillInterfaces:"Desenvolvimento de interfaces",skillNetwork:"INFRAESTRUTURA<br>& REDES",skillRouters:"Configuração de roteadores e ONU/ONT",skillInstall:"Instalação e manutenção de redes",skillFiber:"Fibra óptica",skillCabling:"Cabeamento estruturado",skillSupport:"Suporte técnico",skillHardware:"HARDWARE<br>& SOFTWARE",skillWindows:"Instalação do Windows",skillDiagnosis:"Diagnóstico de problemas",skillMaintenance:"Manutenção e suporte de computadores",
    projectsTitle:"PROJETOS.",projectsIntro:"Projetos autorais que mostram minha evolução, meu processo e meus interesses em tecnologia.",projectNorvegicus:"Conceito de loja virtual com identidade punk, brutalista, gótica e industrial, pensado para apresentar produtos de um ateliê independente.",projectPortfolio:"PORTFÓLIO PROFISSIONAL",projectPortfolioDesc:"Meu espaço digital para apresentar formação, competências, projetos e experiências em desenvolvimento web e tecnologia.",projectLumen:"Projeto de jogo indie com proposta narrativa e visual em pixel art, desenvolvido como iniciativa criativa em equipe.",projectStatus:"PROJETO AUTORAL",projectLinksNote:"LINKS DE DEMONSTRAÇÃO E REPOSITÓRIOS SERÃO ADICIONADOS AQUI.",
    educationTitle:"FORMAÇÃO.",degreeTitle:"TÉCNICO EM REDES<br>DE COMPUTADORES",internshipLabel:"EXPERIÊNCIA PRÁTICA",internshipDesc:"Estágio de 300 horas com atividades relacionadas a suporte, hardware, software e infraestrutura de redes.",coursesLabel:"CURSOS & CERTIFICAÇÕES",coursesNote:"Cursos e formações informados no meu histórico profissional.",
    contactAvailable:"ABERTO A NOVOS PROJETOS",contactTitle:"VAMOS CRIAR<br><span>ALGO?</span>",contactDescription:"Tem uma ideia, um projeto ou uma oportunidade? Entre em contato.",copyEmail:"COPIAR E-MAIL",copyAction:"COPIAR ENDEREÇO",backTop:"VOLTAR AO TOPO ↑",copiedToast:"E-mail copiado."
  },
  en: {
    navAbout:"ABOUT",navSkills:"SKILLS",navProjects:"PROJECTS",navEducation:"EDUCATION",navContact:"CONTACT",
    heroKicker:"WEB DEVELOPMENT // NETWORK INFRASTRUCTURE",heroEyebrow:"PROFESSIONAL PORTFOLIO / 2026",heroLine1:"TURNING",heroLine2:"IDEAS INTO",heroLine3:"EXPERIENCES.",heroDescription:"I'm Paulo Arley, a web developer and Computer Networks technician. I build digital experiences and have hands-on training in infrastructure, technical support and technology.",viewProjects:"VIEW PROJECTS",contactMe:"GET IN TOUCH",scrollLabel:"SCROLL TO EXPLORE",
    aboutTitle:"ABOUT ME.",aboutLead:"TECHNOLOGY IS THE TOOL. SOLVING PROBLEMS IS THE GOAL.",aboutP1:"I have a technical degree in Computer Networks and I'm developing my web development skills with HTML, CSS and JavaScript. I enjoy combining technical thinking, creativity and attention to detail to build useful solutions.",aboutP2:"My practical experience includes technical support, hardware, software and network infrastructure, alongside personal projects that help me learn by building.",
    skillsTitle:"SKILLS.",skillWeb:"WEB<br>DEVELOPMENT",skillResponsive:"Responsive design",skillInterfaces:"Interface development",skillNetwork:"NETWORK<br>INFRASTRUCTURE",skillRouters:"Router and ONU/ONT configuration",skillInstall:"Network installation and maintenance",skillFiber:"Fiber optics",skillCabling:"Structured cabling",skillSupport:"Technical support",skillHardware:"HARDWARE<br>& SOFTWARE",skillWindows:"Windows installation",skillDiagnosis:"Troubleshooting",skillMaintenance:"Computer maintenance and support",
    projectsTitle:"PROJECTS.",projectsIntro:"Personal projects that reflect my growth, process and interests in technology.",projectNorvegicus:"An e-commerce concept with a punk, brutalist, gothic and industrial identity, designed to showcase products from an independent atelier.",projectPortfolio:"PROFESSIONAL PORTFOLIO",projectPortfolioDesc:"My digital space to present my education, skills, projects and experience in web development and technology.",projectLumen:"An indie game project with a narrative concept and pixel-art visuals, developed as a collaborative creative initiative.",projectStatus:"PERSONAL PROJECT",projectLinksNote:"LIVE DEMOS AND REPOSITORY LINKS WILL BE ADDED HERE.",
    educationTitle:"EDUCATION.",degreeTitle:"COMPUTER NETWORKS<br>TECHNICAL DEGREE",internshipLabel:"PRACTICAL EXPERIENCE",internshipDesc:"300-hour internship involving technical support, hardware, software and network infrastructure activities.",coursesLabel:"COURSES & CERTIFICATIONS",coursesNote:"Courses and training included in my professional background.",
    contactAvailable:"OPEN TO NEW PROJECTS",contactTitle:"LET'S BUILD<br><span>SOMETHING.</span>",contactDescription:"Have an idea, a project or an opportunity? Get in touch.",copyEmail:"COPY EMAIL",copyAction:"COPY ADDRESS",backTop:"BACK TO TOP ↑",copiedToast:"Email copied."
  }
};
let currentLang = "pt";
const langButton = document.querySelector(".lang-switch");
function setLanguage(lang){
  currentLang = lang;
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key = el.dataset.i18n;
    if(translations[lang][key]) el.innerHTML = translations[lang][key];
  });
  langButton.innerHTML = lang === "pt" ? 'EN <span>/</span> PT' : 'PT <span>/</span> EN';
  langButton.setAttribute("aria-label", lang === "pt" ? "Switch to English" : "Mudar para português");
}
langButton.addEventListener("click",()=>setLanguage(currentLang === "pt" ? "en" : "pt"));

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".desktop-nav");
menuToggle.addEventListener("click",()=>{
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",String(open));
  menuToggle.setAttribute("aria-label",open ? "Fechar menu" : "Abrir menu");
});
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  nav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");
}));

const revealObserver = new IntersectionObserver((entries,observer)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target);}
  });
},{threshold:0.12,rootMargin:"0px 0px -35px 0px"});
document.querySelectorAll(".reveal").forEach(el=>revealObserver.observe(el));

const progress = document.querySelector(".scroll-progress");
function updateProgress(){
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const amount = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progress.style.width = `${amount}%`;
}
window.addEventListener("scroll",updateProgress,{passive:true});updateProgress();

const toast = document.querySelector(".toast");
let toastTimer;
document.querySelector(".copy-email").addEventListener("click",async()=>{
  try{
    await navigator.clipboard.writeText("pauloarleydamage@gmail.com");
    toast.classList.add("show");
    clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2200);
  }catch{
    window.location.href="mailto:pauloarleydamage@gmail.com";
  }
});
