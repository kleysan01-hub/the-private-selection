const BROKER_STOCK_URL = 'https://dubai-estate.softr.app';
const CONTACT_ROUTE_CONFIGURED = false;

const images = {
  fairways: 'https://drive.google.com/thumbnail?id=1ll721ekswCXp0EFcCUQaiSbPWXLTalb9&sz=s4000',
  hillcrest: 'https://drive.google.com/thumbnail?id=1klaS3uXSHsG3CpnfJ8PGYwlesKLRtGJ3&sz=s4000',
  orangeLake: 'assets/images/orange-lake/front-exterior.jpg',
  sixSenses: 'https://drive.google.com/thumbnail?id=1SlNxYRySpTpMD50-RDQK_43zr72qYn0K&sz=s4000',
  royalAtlantis: 'https://drive.google.com/thumbnail?id=1sEQXDofXUlQJM9T7QCH3KXpK2cUOjfcZ&sz=s4000',
  bluewaters: 'https://drive.google.com/thumbnail?id=1rSSezcUw1ZOGZrh7NCx9NIRukpLFYVFy&sz=s4000',
  edenHouse: 'assets/images/eden-house/canal-view.jpg'
};

const properties = [
  {
    slug:'fairways-villa', name:'Fairways Villa', area:'Dubai Hills Estate', type:'Villa', beds:'5 bedrooms',
    price:'AED 65M', size:'10,000 sqft BUA', plot:'16,000 sqft plot', view:'Golf course & Burj Khalifa',
    image:images.fairways, imageAlt:'Fairways Villa, Dubai Hills Estate',
    status:'For sale', tag:'A considered residence',
    summary:'A French Mediterranean-inspired home with open views across the golf course and towards Burj Khalifa.',
    description:'A brand-new five-bedroom villa with en-suite bedrooms, a principal suite occupying its own wing and a separate office. The house is fully furnished with custom furniture and opens onto landscaped grounds, an 18.5-metre pool and a temperature-controlled jacuzzi.',
    features:['Five en-suite bedrooms','Separate office','Principal bedroom in a private wing','Full golf course and Burj Khalifa views','Custom-furnished interiors','18.5m pool and temperature-controlled jacuzzi','Landscaped grounds','Corner plot'],
    media:'https://disk.yandex.kz/d/1o1_3Fae2KudqA',
    map:'Dubai Hills Estate, Dubai',
    priceNote:'Asking price supplied in the TPS availability sheet, updated 23 December 2026.'
  },
  {
    slug:'address-villas-hillcrest', name:'Address Villas Hillcrest', area:'Dubai Hills Estate', type:'Villa', beds:'5 bedrooms',
    price:'AED 23.5M', size:'10,371.45 sqft BUA', plot:'8,439 sqft plot', view:'Uninterrupted lagoon view',
    image:images.hillcrest, imageAlt:'Address Villas Hillcrest, Dubai Hills Estate',
    status:'For sale', tag:'Modern Type 04',
    summary:'A modern five-bedroom villa with an uninterrupted full lagoon view and generous indoor–outdoor living.',
    description:'Modern Type 04 at Address Villas Hillcrest, with a private garden, basement and roof terrace. The layout includes provision for a private lift, a maid’s room and covered parking. The asking details were supplied directly by TPS; confirm the exact unit and current price before publication.',
    features:['Uninterrupted full lagoon view','Private garden','Basement and roof terrace','Provision for a private lift','Maid’s room','Covered parking','Spacious indoor and outdoor areas'],
    media:'https://drive.google.com/drive/folders/1TC_bpf5VglB2h1aF30-To5b2YauMX3A6?usp=drive_link',
    floorplan:'https://drive.google.com/file/d/1aI2XV3yauuNY88bAHGXTIz4kj-7Gcc0s/view?usp=drivesdk',
    map:'Address Villas Hillcrest, Dubai Hills Estate, Dubai',
    priceNote:'Specific Modern Type 04 listing supplied by TPS. The availability sheet also contains a separate Hillcrest entry at a different price; reconfirm before launch.'
  },
  {
    slug:'orange-lake', name:'Orange Lake', area:'Jumeirah Golf Estates', type:'Villa', beds:'7 bedrooms', gallery:['assets/images/orange-lake/exterior-pool.jpg','assets/images/orange-lake/pergola.jpg','assets/images/orange-lake/garden.jpg'],
    price:'AED 19.9M', size:'8,600 sqft BUA', plot:'10,900 sqft plot', view:'Golf course & lake',
    image:images.orangeLake, imageAlt:'Orange Lake villa, Jumeirah Golf Estates',
    status:'For sale', tag:'Distress opportunity',
    summary:'A fully furnished corner-plot villa overlooking the golf course and lake, with a private pool.',
    description:'A seven-bedroom villa in Orange Lake, Jumeirah Golf Estates. The property has a corner position, golf course and lake views, a private pool and parking for four cars. It is described as fully furnished and vacant on transfer.',
    features:['Seven bedrooms','Corner plot','Golf course and lake views','Private pool','Fully furnished','Vacant on transfer','Parking for two cars inside and two outside','Close to the children’s park','Vastu compliant'],
    media:'https://drive.google.com/drive/folders/1_rGV7ObAelZq7DwNSwpk89zJCbjsr2Eg',
    map:'Orange Lake, Jumeirah Golf Estates, Dubai',
    priceNote:'Selling price and market price are shown in the TPS availability sheet updated 23 December 2026.'
  },
  {
    slug:'six-senses-residences', name:'Six Senses Residences', area:'Palm Jumeirah', type:'Duplex apartment', beds:'4 bedrooms',
    price:'AED 67M', size:'10,769 sqft', plot:'', view:'Sea & Ain Dubai',
    image:images.sixSenses, imageAlt:'Six Senses Residences, Palm Jumeirah',
    status:'Off-plan · 2029', tag:'Rooftop pool',
    summary:'A four-bedroom duplex residence with a private rooftop pool and wide views across the sea and Ain Dubai.',
    description:'A four-bedroom duplex residence at Six Senses Residences on Palm Jumeirah. The supplied listing details note a rooftop pool and views towards the sea and Ain Dubai, with handover indicated for 2029.',
    features:['Four-bedroom duplex','Private rooftop pool','Sea and Ain Dubai views','Off-plan residence','Handover indicated for 2029'],
    media:'https://disk.yandex.kz/d/Pfc3M0XYi1ChVA',
    map:'Six Senses Residences, Palm Jumeirah, Dubai',
    priceNote:'Price and handover timing are based on the TPS availability sheet updated 23 December 2026.'
  },
  {
    slug:'royal-atlantis-residences', name:'The Royal Atlantis Residences', area:'Palm Jumeirah', type:'Apartment', beds:'2 bedrooms',
    price:'AED 32.5M', size:'2,734 sqft', plot:'', view:'Full sea view',
    image:images.royalAtlantis, imageAlt:'The Royal Atlantis Residences, Palm Jumeirah',
    status:'Ready to move in', tag:'Sea-facing residence',
    summary:'A two-bedroom residence with a full sea view at one of Palm Jumeirah’s most recognisable addresses.',
    description:'A ready-to-move-in two-bedroom residence at The Royal Atlantis on Palm Jumeirah. The TPS listing records a full sea view and a fully paid status.',
    features:['Two bedrooms','Full sea view','Ready to move in','Fully paid'],
    media:'https://disk.yandex.kz/d/drSED_ozF6TUoQ',
    map:'The Royal Atlantis Residences, Palm Jumeirah, Dubai',
    priceNote:'Price and area are based on the TPS availability sheet updated 23 December 2026.'
  },
  {
    slug:'eden-house-the-canal', name:'Eden House The Canal', area:'Water Canal', type:'Villa', beds:'3 bedrooms', gallery:['assets/images/eden-house/pool-courtyard.jpg','assets/images/eden-house/pool-corridor.jpg'],
    price:'AED 38M', size:'4,617.72 sqft', plot:'', view:'Canal view',
    image:images.edenHouse, imageAlt:'Eden House The Canal, Dubai',
    status:'Ready to move in', tag:'Canal-side living',
    summary:'A three-bedroom villa by the water, with a quiet outlook over the canal.',
    description:'A three-bedroom villa at Eden House The Canal, offered unfurnished and ready to move in. The listing notes a canal view and availability for viewing.',
    features:['Three bedrooms','Canal view','Unfurnished','Ready to move in','Available for viewing'],
    media:'https://disk.yandex.kz/d/aDoER8QSqcvMtw',
    map:'Eden House The Canal, Dubai',
    priceNote:'Price and area are based on the TPS availability sheet updated 23 December 2026.'
  },
  {
    slug:'bluewaters-residences', name:'Bluewaters Residences', area:'Bluewaters Island', type:'Apartment', beds:'2 bedrooms',
    price:'AED 11.3M', size:'1,485.42 sqft', plot:'', view:'Full sea view',
    image:images.bluewaters, imageAlt:'Bluewaters Residences, Bluewaters Island',
    status:'Ready to move in', tag:'Island residence',
    summary:'A fully furnished and upgraded two-bedroom residence with a full sea view.',
    description:'A two-bedroom residence at Bluewaters Residences 2. The supplied listing notes a full sea view, upgraded and fully furnished interiors, and availability for viewing.',
    features:['Two bedrooms','Full sea view','Fully furnished','Upgraded','Ready to move in','Available for viewing'],
    media:'https://drive.google.com/drive/folders/14rE1bitwH9BO70ODb11oMvIW0gyvYG',
    brochure:'https://drive.google.com/file/d/1GWDXM83AIzyuA0r48slaOpD8RqhpY_aF/view?usp=sharing',
    map:'Bluewaters Residences, Bluewaters Island, Dubai',
    priceNote:'Price and area are based on the TPS availability sheet updated 23 December 2026.'
  }
];

const articles = [
  {
    slug:'start-with-the-neighbourhood',
    category:'Dubai neighbourhoods',categoryRu:'Районы Дубая',
    title:'Start with the neighbourhood',titleRu:'Начните с района',
    excerpt:'A property can look right in photographs. The area determines how it fits into everyday life.',
    excerptRu:'На фотографиях дом может выглядеть идеально. Но именно район определяет, насколько он подходит для повседневной жизни.',
    image:images.edenHouse,
    body:[
      'Before comparing floor plans, think about the routines the location needs to support: the daily journey, school runs, access to shops, time outdoors and how the neighbourhood feels at different hours.',
      'A viewing can tell you whether a home works. Spending time in the surrounding area helps you understand whether the address does.',
      'There is no universal best neighbourhood. The useful question is whether it fits the way you actually live.'
    ],
    bodyRu:[
      'Прежде чем сравнивать планировки, подумайте о повседневных маршрутах: дороге на работу, школе, магазинах, прогулках и о том, как район ощущается в разное время дня.',
      'Просмотр помогает понять, подходит ли сам дом. Время, проведённое рядом, позволяет оценить, подходит ли вам адрес.',
      'Не существует универсально лучшего района. Важно понять, насколько он соответствует вашему образу жизни.'
    ]
  },
  {
    slug:'look-beyond-the-finish',
    category:'Property viewings',categoryRu:'Просмотр недвижимости',
    title:'Look beyond the finish',titleRu:'Смотрите глубже отделки',
    excerpt:'Look past the staging. Layout, light, noise and storage tell you more about how a home works.',
    excerptRu:'Не ограничивайтесь интерьером на фотографиях. Планировка, свет, шум и места хранения лучше показывают, насколько дом удобен.',
    image:images.fairways,
    body:[
      'Fresh finishes and carefully arranged furniture can make a strong first impression. They do not tell you everything about how a home functions.',
      'Look at the direction of natural light, the relationship between rooms, storage, privacy and the practical route from the entrance to the spaces you use most.',
      'If possible, visit at a different time of day. Notice the noise around the building and what the view is likely to look like when you are at home, not just when the photographer is there.'
    ],
    bodyRu:[
      'Свежая отделка и тщательно расставленная мебель производят впечатление. Но по ним нельзя понять всё о том, насколько дом удобен в повседневной жизни.',
      'Обратите внимание на естественное освещение, связь между комнатами, места хранения, приватность и маршрут от входа к помещениям, которыми вы пользуетесь чаще всего.',
      'По возможности посетите объект в другое время дня. Оцените уровень шума вокруг здания и вид из окна в обычной жизни, а не только на фотографиях.'
    ]
  },
  {
    slug:'questions-before-an-offer',
    category:'Buying property',categoryRu:'Покупка недвижимости',
    title:'Questions before you make an offer',titleRu:'Что уточнить перед предложением',
    excerpt:'The asking price is only one part of the decision. Understand the costs, documents and timing before moving forward.',
    excerptRu:'Цена предложения — лишь часть решения. До следующего шага важно разобраться в расходах, документах и сроках.',
    image:images.sixSenses,
    body:[
      'Before making an offer, ask for a clear breakdown of the costs that sit around the purchase price. Confirm service charges, transfer-related costs and any other fees with the relevant professionals.',
      'Check the ownership details, the property’s current status and the documents that apply to the specific transaction. A listing description is not a substitute for verification.',
      'A considered decision leaves room for questions. If something is unclear, pause and have it confirmed in writing before proceeding.'
    ],
    bodyRu:[
      'Перед тем как сделать предложение, запросите понятную разбивку расходов помимо стоимости объекта. Сервисные сборы, расходы на оформление и другие платежи необходимо уточнить у профильных специалистов.',
      'Проверьте сведения о собственнике, текущий статус объекта и документы, относящиеся именно к этой сделке. Описание в объявлении не заменяет проверку.',
      'Взвешенное решение предполагает возможность задать вопросы. Если что-то непонятно, остановитесь и получите письменное подтверждение до следующего шага.'
    ]
  }
];

const copy = {
  en:{
    'nav.collection':'The collection','nav.journal':'Journal','nav.services':'Services','nav.about':'Our approach','nav.brokers':'For brokers ↗',
    'hero.kicker':'Dubai · A considered collection','hero.title':'A considered collection<br><em>of homes in Dubai.</em>',
    'hero.description':'Selected residences, local knowledge and clear advice from the first conversation to the viewing.',
    'hero.cta':'Explore the collection','hero.caption':'Fairways Villa · Dubai Hills Estate',
    'intro.kicker':'The Private Selection','intro.title':'The right address starts with the right questions.',
    'intro.text':'We take time to understand what matters to you, then look beyond the photographs: at the location, the layout and the details that shape everyday life.',
    'intro.link':'Discover our approach','selected.kicker':'The collection','selected.title':'A selection worth a closer look.','selected.note':'A small number of residences, considered individually. Ask us about the details, current availability and viewings.',
    'featured.label':'In focus','view.property':'View residence','view.collection':'Explore the collection',
    'portfolio.kicker':'For our professional partners','portfolio.title':'A wider view of our available stock.','portfolio.text':'Our full, live availability is maintained separately for brokers and professional partners.','portfolio.link':'Open broker stock',
    'journal.kicker':'The journal','journal.title':'Notes from the city.','journal.note':'Straightforward observations on homes, neighbourhoods and the details worth noticing.','journal.all':'Explore the journal','journal.read':'Read the story',
    'services.kicker':'Beyond the address','services.title':'Advice beyond the search.','services.text':'From the first shortlist to the decisions that follow, we help bring the right expertise into the conversation.','service.property':'Property','service.propertyText':'Buying, selling and leasing, with a clear view of the market and a personal approach.','service.interior':'Interior','service.interiorText':'Thoughtful spaces, considered finishes and the people who bring a home together.','service.mortgage':'Mortgage','service.mortgageText':'Guidance through financing options and the steps towards ownership.','service.insurance':'Insurance','service.insuranceText':'A more informed approach to protecting your property and the things within it.',
    'about.kicker':'Our approach','about.title':'A good decision starts with a clear conversation.','about.text':'We take time to understand what you need, explain what we know and be clear about what still needs checking. Our role is to make the process easier to navigate, not to rush it.',
    'contact.kicker':'Start with a conversation','contact.title':'What are you looking for?','contact.text':'Tell us a little about the property, area or next step you have in mind. We will come back with the information we can confirm.','contact.name':'Your name','contact.email':'Email address','contact.interest':'I am interested in','contact.message':'A little about what you are looking for','contact.submit':'Prepare enquiry','contact.note':'This preview form is not connected to an inbox yet. Contact details will be added before launch.',
    'footer.note':'A more personal perspective on property in Dubai.','footer.disclaimer':'Availability and pricing are subject to confirmation.','footer.top':'Back to top ↑',
    'collection.title':'The collection','collection.text':'A considered selection of homes across Dubai. Search by name, neighbourhood or property type.','collection.search':'Search the collection','collection.all':'All homes','collection.villas':'Villas','collection.apartments':'Apartments','collection.duplex':'Duplex','collection.results':'residences',
    'detail.back':'Back to the collection','detail.overview':'The residence','detail.features':'Details to know','detail.media':'Property materials','detail.mediaLink':'View property materials ↗','detail.brochure':'Download brochure ↗','detail.floorplan':'View floor plan ↗','detail.map':'Explore the location ↗','detail.enquire':'Enquire about this residence','detail.disclaimer':'Availability, specifications and pricing should be reconfirmed with The Private Selection before any decision.',
    'journal.title':'The journal','journal.text':'A collection of notes on places, architecture and the many ways to live well in Dubai.',
    'article.back':'Back to the journal','service.cta':'Start a conversation','notfound':'We could not find that page. Return to the collection.'
  },
  ru:{
    'nav.collection':'Коллекция','nav.journal':'Журнал','nav.services':'Услуги','nav.about':'Наш подход','nav.brokers':'Брокерам ↗',
    'hero.kicker':'Дубай · Избранная коллекция','hero.title':'Избранная коллекция<br><em>недвижимости Дубая.</em>',
    'hero.description':'Подборка резиденций, знание города и честные рекомендации — от первого разговора до просмотра.',
    'hero.cta':'Смотреть коллекцию','hero.caption':'Fairways Villa · Dubai Hills Estate',
    'intro.kicker':'The Private Selection','intro.title':'Поиск правильного адреса начинается с правильных вопросов.',
    'intro.text':'Мы сначала разбираемся, что важно именно вам, а затем смотрим не только на фотографии: оцениваем район, планировку и детали повседневной жизни.',
    'intro.link':'Наш подход','selected.kicker':'Коллекция','selected.title':'Объекты, на которые стоит посмотреть внимательнее.','selected.note':'Небольшая подборка резиденций, каждая из которых рассматривается отдельно. Уточняйте детали, актуальное наличие и возможность просмотра.',
    'featured.label':'В центре внимания','view.property':'Подробнее об объекте','view.collection':'Вся коллекция',
    'portfolio.kicker':'Для профессиональных партнёров','portfolio.title':'Более широкая подборка доступных объектов.','portfolio.text':'Полная актуальная база для брокеров и профессиональных партнёров ведётся на отдельной платформе.','portfolio.link':'Открыть каталог для брокеров',
    'journal.kicker':'Журнал','journal.title':'Заметки о городе.','journal.note':'Практичные наблюдения о недвижимости, районах и деталях, на которые стоит обратить внимание.','journal.all':'Перейти в журнал','journal.read':'Читать статью',
    'services.kicker':'Больше, чем адрес','services.title':'Помощь не заканчивается поиском.','services.text':'От первого списка вариантов до следующих решений — помогаем подключить нужных специалистов.',
    'service.property':'Недвижимость','service.propertyText':'Покупка, продажа и аренда с пониманием рынка и персональным подходом.','service.interior':'Интерьер','service.interiorText':'Продуманные пространства, материалы и специалисты, которые создают атмосферу дома.','service.mortgage':'Ипотека','service.mortgageText':'Помощь с вариантами финансирования и шагами к приобретению недвижимости.','service.insurance':'Страхование','service.insuranceText':'Осознанный подход к защите недвижимости и имущества.',
    'about.kicker':'Наш подход','about.title':'Хорошее решение начинается с ясного разговора.','about.text':'Мы выясняем, что для вас важно, объясняем то, что знаем, и честно обозначаем, что ещё нужно проверить. Наша задача — помочь разобраться в процессе, а не торопить вас.',
    'contact.kicker':'Начнём с разговора','contact.title':'Что вы ищете?','contact.text':'Расскажите немного о недвижимости, районе или следующем шаге, который рассматриваете. Мы вернёмся с информацией, которую можем подтвердить.','contact.name':'Ваше имя','contact.email':'Электронная почта','contact.interest':'Меня интересует','contact.message':'Расскажите немного о вашем запросе','contact.submit':'Подготовить запрос','contact.note':'Форма в этой версии пока не подключена к почте. Контактные данные добавим перед запуском.',
    'footer.note':'Более личный взгляд на недвижимость Дубая.','footer.disclaimer':'Наличие и цены необходимо подтвердить.','footer.top':'Наверх ↑',
    'collection.title':'Коллекция','collection.text':'Продуманная подборка домов и резиденций в Дубае. Ищите по названию, району или типу недвижимости.','collection.search':'Поиск по коллекции','collection.all':'Все объекты','collection.villas':'Виллы','collection.apartments':'Апартаменты','collection.duplex':'Дуплексы','collection.results':'объектов',
    'detail.back':'Назад к коллекции','detail.overview':'Об объекте','detail.features':'Особенности','detail.media':'Материалы объекта','detail.mediaLink':'Смотреть материалы ↗','detail.brochure':'Скачать брошюру ↗','detail.floorplan':'Планировка ↗','detail.map':'Посмотреть расположение ↗','detail.enquire':'Запросить информацию','detail.disclaimer':'Перед принятием решения необходимо подтвердить наличие, характеристики и стоимость объекта в The Private Selection.',
    'journal.title':'Журнал','journal.text':'Заметки о местах, архитектуре и разных способах жить в Дубае.',
    'article.back':'Назад к журналу','service.cta':'Обсудить ваш запрос','notfound':'Страница не найдена. Вернитесь в коллекцию.'
  }
};

let language = localStorage.getItem('tps-language') || 'en';
let currentFilter = 'all';
let currentSearch = '';

function t(key){ return (copy[language] && copy[language][key]) || copy.en[key] || key; }
function escapeHtml(value){ return String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch])); }
function propertyFacts(p){
  return [p.beds,p.size,p.plot].filter(Boolean).map(x => '<span>'+escapeHtml(x)+'</span>').join('');
}
function imageMarkup(src,alt,cls){
  if(!src) return '<div class="'+(cls||'image-placeholder')+' image-placeholder" aria-label="Photography available on request"></div>';
  return '<div class="'+(cls||'')+'"><img src="'+escapeHtml(src)+'" alt="'+escapeHtml(alt||'')+'" loading="lazy" onerror="this.style.display=\'none\';this.parentElement.classList.add(\'image-placeholder\')"></div>';
}
function propertyCard(p){
  return '<article class="property-card reveal">'+
    '<a class="property-image" href="#/property/'+p.slug+'"><img src="'+p.image+'" alt="'+escapeHtml(p.imageAlt)+'" loading="lazy" onerror="this.style.display=\'none\';this.parentElement.classList.add(\'image-placeholder\')"></a>'+
    '<div class="property-meta"><span>'+escapeHtml(p.tag)+'</span><span class="dot"></span><span>'+escapeHtml(p.type)+'</span></div>'+
    '<h3 class="property-name"><a href="#/property/'+p.slug+'">'+escapeHtml(p.name)+'</a></h3>'+
    '<div class="property-location">'+escapeHtml(p.area)+'</div>'+
    '<p class="property-summary">'+escapeHtml(p.summary)+'</p>'+
    '<div class="property-price-row"><span class="property-price">'+escapeHtml(p.price)+'</span><a class="text-link" href="#/property/'+p.slug+'">'+t('view.property')+'</a></div>'+
    '</article>';
}
function articleText(a,key){
  return language==='ru' && a[key+'Ru'] ? a[key+'Ru'] : a[key];
}
function articleCard(a,lead){
  return '<article class="journal-card reveal">'+
    '<a class="journal-image" href="#/journal/'+a.slug+'"><img src="'+a.image+'" alt="" loading="lazy" onerror="this.style.display=\'none\';this.parentElement.classList.add(\'image-placeholder\')"></a>'+
    '<div class="eyebrow">'+escapeHtml(articleText(a,'category'))+'</div>'+
    '<h3><a href="#/journal/'+a.slug+'">'+escapeHtml(articleText(a,'title'))+'</a></h3>'+
    '<p>'+escapeHtml(articleText(a,'excerpt'))+'</p>'+
    '<a class="text-link" href="#/journal/'+a.slug+'">'+t('journal.read')+'</a>'+
    '</article>';
}
function homePage(){
  const featured=properties[0];
  return '<section class="hero">'+
    '<div class="hero-frame">'+
      '<div class="hero-image"><img src="'+featured.image+'" alt="'+escapeHtml(featured.imageAlt)+'" fetchpriority="high" onerror="this.style.display=\'none\';this.parentElement.classList.add(\'image-placeholder\')"><div class="hero-caption">'+t('hero.caption')+'</div></div>'+
      '<div class="hero-copy"><div><div class="eyebrow">'+t('hero.kicker')+'</div><h1 class="display hero-title">'+t('hero.title')+'</h1><p class="hero-description">'+t('hero.description')+'</p></div><div class="hero-bottom"><a class="text-link light" href="#/collection">'+t('hero.cta')+'</a><span class="hero-index">01 / 07</span></div></div>'+
    '</div>'+
  '</section>'+
  '<section class="shell intro-band reveal"><div><div class="kicker eyebrow">'+t('intro.kicker')+'</div><h2 class="display">'+t('intro.title')+'</h2></div><div class="intro-right"><p class="standfirst">'+t('intro.text')+'</p><a class="text-link" href="#about">'+t('intro.link')+'</a></div></section>'+
  '<section class="shell selected-section"><div class="section-heading reveal"><div><div class="kicker eyebrow">'+t('selected.kicker')+'</div><h2 class="display">'+t('selected.title')+'</h2></div><p class="heading-note">'+t('selected.note')+'</p></div>'+
    '<article class="featured-property reveal"><a class="featured-image" href="#/property/'+featured.slug+'"><img src="'+featured.image+'" alt="'+escapeHtml(featured.imageAlt)+'" loading="lazy" onerror="this.style.display=\'none\';this.parentElement.classList.add(\'image-placeholder\')"></a><div class="featured-copy"><div class="property-meta"><span>'+t('featured.label')+'</span><span class="dot"></span><span>'+escapeHtml(featured.type)+'</span></div><h3 class="property-name"><a href="#/property/'+featured.slug+'">'+escapeHtml(featured.name)+'</a></h3><div class="property-location">'+escapeHtml(featured.area)+'</div><p class="property-summary">'+escapeHtml(featured.summary)+'</p><div class="property-facts">'+propertyFacts(featured)+'</div><div class="property-price-row"><span class="property-price">'+escapeHtml(featured.price)+'</span><a class="text-link" href="#/property/'+featured.slug+'">'+t('view.property')+'</a></div></div></article>'+
    '<div class="collection-grid">'+properties.slice(1,6).map(propertyCard).join('')+'</div><div class="collection-more"><a class="btn-outline" href="#/collection">'+t('view.collection')+'</a></div></section>'+
  '<section class="wide-portfolio"><div class="shell wide-portfolio-inner"><div><div class="eyebrow" style="color:#b9b9a7">'+t('portfolio.kicker')+'</div><h2 class="display">'+t('portfolio.title')+'</h2><p>'+t('portfolio.text')+'</p></div><a class="text-link light" href="'+BROKER_STOCK_URL+'" target="_blank" rel="noopener noreferrer">'+t('portfolio.link')+'</a></div></section>'+
  '<section class="journal-section"><div class="shell"><div class="section-heading reveal"><div><div class="kicker eyebrow">'+t('journal.kicker')+'</div><h2 class="display">'+t('journal.title')+'</h2></div><p class="heading-note">'+t('journal.note')+'</p></div><div class="journal-grid">'+articles.map((a,i)=>articleCard(a,i===0)).join('')+'</div><div style="margin-top:42px"><a class="text-link" href="#/journal">'+t('journal.all')+'</a></div></div></section>'+
  '<section class="services-section" id="services"><div class="shell services-layout"><div class="services-intro reveal"><div class="kicker eyebrow">'+t('services.kicker')+'</div><h2 class="display">'+t('services.title')+'</h2><p>'+t('services.text')+'</p></div><div class="service-list">'+
    serviceRow('01','property')+serviceRow('02','interior')+serviceRow('03','mortgage')+serviceRow('04','insurance')+
  '</div></div></section>'+
  '<section class="about-band" id="about"><div class="shell about-grid"><div class="eyebrow" style="color:#d3d0bd">'+t('about.kicker')+'</div><div><h2 class="display">'+t('about.title')+'</h2><p>'+t('about.text')+'</p></div></div></section>'+
  contactSection();
}
function serviceRow(n,key){
  return '<a class="service-row" href="#/services/'+key+'"><span class="service-number">'+n+'</span><span><h3>'+t('service.'+key)+'</h3><p>'+t('service.'+key+'Text')+'</p></span><span class="service-arrow">↗</span></a>';
}
function contactSection(){
  return '<section class="shell contact-section" id="contact"><div class="reveal"><div class="kicker eyebrow">'+t('contact.kicker')+'</div><h2 class="display">'+t('contact.title')+'</h2><p class="contact-copy">'+t('contact.text')+'</p></div><form class="contact-form" id="contact-form"><div class="field"><label for="contact-name">'+t('contact.name')+'</label><input id="contact-name" name="name" autocomplete="name" required></div><div class="field"><label for="contact-email">'+t('contact.email')+'</label><input id="contact-email" name="email" type="email" autocomplete="email" required></div><div class="field full"><label for="contact-interest">'+t('contact.interest')+'</label><select id="contact-interest" name="interest"><option>Property</option><option>Interior</option><option>Mortgage</option><option>Insurance</option><option>Other</option></select></div><div class="field full"><label for="contact-message">'+t('contact.message')+'</label><textarea id="contact-message" name="message"></textarea></div><button class="btn-outline" type="submit">'+t('contact.submit')+'</button><p class="form-note" id="form-note">'+t('contact.note')+'</p></form></section>';
}
function collectionPage(){
  return '<section class="shell page-top"><div class="kicker eyebrow">'+t('selected.kicker')+'</div><h1 class="display">'+t('collection.title')+'</h1><p>'+t('collection.text')+'</p><div class="collection-controls"><div class="filter-buttons"><button class="filter-button active" data-filter="all">'+t('collection.all')+'</button><button class="filter-button" data-filter="Villa">'+t('collection.villas')+'</button><button class="filter-button" data-filter="Apartment">'+t('collection.apartments')+'</button><button class="filter-button" data-filter="Duplex apartment">'+t('collection.duplex')+'</button></div><label class="search-box"><span>⌕</span><input id="collection-search" type="search" placeholder="'+t('collection.search')+'" value="'+escapeHtml(currentSearch)+'"></label></div><p class="result-count" id="result-count"></p><div class="collection-grid" id="collection-grid"></div></section><section class="wide-portfolio"><div class="shell wide-portfolio-inner"><div><div class="eyebrow" style="color:#b9b9a7">'+t('portfolio.kicker')+'</div><h2 class="display">'+t('portfolio.title')+'</h2><p>'+t('portfolio.text')+'</p></div><a class="text-link light" href="'+BROKER_STOCK_URL+'" target="_blank" rel="noopener noreferrer">'+t('portfolio.link')+'</a></div></section>';
}
function updateCollection(){
  const grid=document.getElementById('collection-grid');
  if(!grid)return;
  const filtered=properties.filter(p=>{
    const typeOk=currentFilter==='all'||p.type===currentFilter||(currentFilter==='Apartment'&&p.type==='Duplex apartment');
    const q=currentSearch.trim().toLowerCase();
    const text=[p.name,p.area,p.type,p.summary,p.view].join(' ').toLowerCase();
    return typeOk&&(!q||text.includes(q));
  });
  grid.innerHTML=filtered.length?filtered.map(propertyCard).join(''):'<div class="empty-state">'+t('notfound')+'</div>';
  const count=document.getElementById('result-count');
  if(count)count.textContent=filtered.length+' '+t('collection.results');
  observeReveal();
}
function propertyDetail(slug){
  const p=properties.find(x=>x.slug===slug);
  if(!p)return '<section class="shell page-top"><p>'+t('notfound')+'</p><a class="text-link" href="#/collection">'+t('detail.back')+'</a></section>';
  const specs=[['Type',p.type],['Bedrooms',p.beds],['Area',p.size],['Plot',p.plot],['Location',p.area],['View',p.view]].filter(x=>x[1]);
  const links=[];
  if(p.media)links.push('<a class="text-link" href="'+p.media+'" target="_blank" rel="noopener noreferrer">'+t('detail.mediaLink')+'</a>');
  if(p.brochure)links.push('<a class="text-link" href="'+p.brochure+'" target="_blank" rel="noopener noreferrer">'+t('detail.brochure')+'</a>');
  if(p.floorplan)links.push('<a class="text-link" href="'+p.floorplan+'" target="_blank" rel="noopener noreferrer">'+t('detail.floorplan')+'</a>');
  return '<section class="detail-hero"><div class="shell"><div class="detail-crumb"><a href="#/collection">The collection</a> / '+escapeHtml(p.area)+'</div><div class="detail-layout"><div class="detail-image"><img src="'+p.image+'" alt="'+escapeHtml(p.imageAlt)+'" onerror="this.style.display=\'none\';this.parentElement.classList.add(\'image-placeholder\')"></div><div class="detail-copy"><div class="property-meta"><span>'+escapeHtml(p.status)+'</span><span class="dot"></span><span>'+escapeHtml(p.tag)+'</span></div><h1 class="display">'+escapeHtml(p.name)+'</h1><div class="property-location">'+escapeHtml(p.area)+'</div><p class="standfirst">'+escapeHtml(p.summary)+'</p><div class="detail-price">'+escapeHtml(p.price)+'</div><div class="detail-specs">'+specs.map(s=>'<div class="detail-spec"><span class="label">'+escapeHtml(s[0])+'</span><span class="value">'+escapeHtml(s[1])+'</span></div>').join('')+'</div><div class="detail-actions"><a class="text-link" href="#contact" data-scroll-contact="true">'+t('detail.enquire')+'</a></div><p class="detail-note">'+escapeHtml(p.priceNote||'')+'</p></div></div></div></section>'+
  (p.gallery&&p.gallery.length?'<section class="shell property-gallery"><div class="eyebrow">A closer look</div><div class="property-gallery-grid">'+p.gallery.map(src=>'<img src="'+escapeHtml(src)+'" alt="'+escapeHtml(p.name)+'" loading="lazy">').join('')+'</div></section>':'')+
  '<section class="shell detail-body"><div><div class="kicker eyebrow">'+t('detail.overview')+'</div><h2 class="display">'+escapeHtml(p.name)+'</h2><p>'+escapeHtml(p.description)+'</p><a class="text-link" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.map)+'" target="_blank" rel="noopener noreferrer">'+t('detail.map')+'</a></div><div><div class="kicker eyebrow">'+t('detail.features')+'</div><ul class="feature-list">'+p.features.map(f=>'<li>'+escapeHtml(f)+'</li>').join('')+'</ul><div class="detail-actions">'+links.join('')+'</div><p class="detail-note">'+t('detail.disclaimer')+'</p></div></section>'+contactSection();
}
function journalPage(){
  return '<section class="shell page-top"><div class="kicker eyebrow">'+t('journal.kicker')+'</div><h1 class="display">'+t('journal.title')+'</h1><p>'+t('journal.text')+'</p></section><section class="shell journal-list">'+articles.map(a=>articleCard(a,false)).join('')+'</section>';
}
function articlePage(slug){
  const a=articles.find(x=>x.slug===slug);
  if(!a)return '<section class="shell page-top"><p>'+t('notfound')+'</p></section>';
  const category=articleText(a,'category');
  const title=articleText(a,'title');
  const excerpt=articleText(a,'excerpt');
  const body=articleText(a,'body');
  return '<article class="shell article-page"><div class="detail-crumb"><a href="#/journal">'+t('article.back')+'</a> / '+escapeHtml(category)+'</div><div class="kicker eyebrow">'+escapeHtml(category)+'</div><h1 class="display">'+escapeHtml(title)+'</h1><p class="article-lead">'+escapeHtml(excerpt)+'</p><div class="article-cover"><img src="'+a.image+'" alt="" onerror="this.style.display=\'none\';this.parentElement.classList.add(\'image-placeholder\')"></div><div class="article-body">'+body.map(p=>'<p>'+escapeHtml(p)+'</p>').join('')+'</div></article>';
}
function servicePage(key){
  const name=t('service.'+key), desc=t('service.'+key+'Text');
  const body={
    property:'From the first conversation to the final signature, we help clients navigate buying, selling and leasing with clear advice and a personal understanding of the Dubai market.',
    interior:'A home comes together through proportion, materials, light and the people who understand how to bring those elements into balance. We connect clients with considered interior expertise.',
    mortgage:'Financing is part of the property decision. We help clients understand the questions to ask and connect with mortgage expertise suited to their circumstances.',
    insurance:'The right protection is part of owning and enjoying a home. We help clients navigate the insurance conversation with specialists who understand property.'
  }[key]||'';
  return '<section class="shell service-page"><div class="kicker eyebrow">The Private Selection · Services</div><h1 class="display">'+name+'</h1><p class="standfirst">'+desc+'</p><div class="service-page-grid"><div><h2>'+name+', considered.</h2><p>'+body+'</p></div><div><h2>A personal conversation.</h2><p>Every situation is different. Tell us what you have in mind and we will help you understand the next step.</p><a class="text-link" href="#contact">'+t('service.cta')+'</a></div></div></section>'+contactSection();
}
function render(){
  const hash=location.hash.replace(/^#/,'')||'/';
  const main=document.getElementById('main');
  if(hash.startsWith('/property/'))main.innerHTML=propertyDetail(hash.split('/')[2]);
  else if(hash==='/collection')main.innerHTML=collectionPage();
  else if(hash==='/journal')main.innerHTML=journalPage();
  else if(hash.startsWith('/journal/'))main.innerHTML=articlePage(hash.split('/')[2]);
  else if(hash.startsWith('/services/'))main.innerHTML=servicePage(hash.split('/')[2]);
  else main.innerHTML=homePage();
  document.getElementById('year').textContent=new Date().getFullYear();
  document.title=hash.startsWith('/property/')?((properties.find(p=>p.slug===hash.split('/')[2])||{}).name||'The Private Selection')+' — The Private Selection':'The Private Selection — A considered view of Dubai';
  bindPage();
  observeReveal();
  closeMenu();
}
function bindPage(){
  const toggle=document.getElementById('language-toggle');
  toggle.textContent=language==='en'?'RU':'EN';
  toggle.onclick=()=>{language=language==='en'?'ru':'en';localStorage.setItem('tps-language',language);render();};
  document.querySelectorAll('[data-filter]').forEach(btn=>{
    btn.addEventListener('click',()=>{
      currentFilter=btn.dataset.filter;
      document.querySelectorAll('[data-filter]').forEach(b=>b.classList.toggle('active',b===btn));
      updateCollection();
    });
  });
  const search=document.getElementById('collection-search');
  if(search)search.addEventListener('input',e=>{currentSearch=e.target.value;updateCollection();});
  if(document.getElementById('collection-grid'))updateCollection();
  const form=document.getElementById('contact-form');
  if(form)form.addEventListener('submit',e=>{
    e.preventDefault();
    const note=document.getElementById('form-note');
    if(CONTACT_ROUTE_CONFIGURED){note.textContent='Thank you. Your enquiry has been prepared.';}
    else{note.textContent=language==='en'?'The design is ready. The TPS email or WhatsApp destination still needs to be connected before this form can send.':'Дизайн формы готов. Перед запуском нужно подключить почту или WhatsApp TPS.';}
  });
  document.querySelectorAll('[data-scroll-contact]').forEach(link=>link.addEventListener('click',()=>setTimeout(()=>document.getElementById('contact')?.scrollIntoView({behavior:'smooth'}),80)));
  document.querySelectorAll('[data-scroll-home]').forEach(link=>link.addEventListener('click',()=>{
    const target=link.dataset.scrollHome;
    setTimeout(()=>document.getElementById(target)?.scrollIntoView({behavior:'smooth'}),140);
  }));
}
function observeReveal(){
  const items=document.querySelectorAll('.reveal:not(.is-visible)');
  if(!('IntersectionObserver' in window)){items.forEach(x=>x.classList.add('is-visible'));return;}
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}});
  },{threshold:.08});
  items.forEach(item=>observer.observe(item));
}
function closeMenu(){
  const menu=document.getElementById('mobile-nav');
  const button=document.getElementById('menu-toggle');
  if(menu)menu.classList.remove('open');
  if(menu)menu.setAttribute('aria-hidden','true');
  if(button)button.setAttribute('aria-expanded','false');
  document.body.classList.remove('menu-open');
}
document.getElementById('menu-toggle').addEventListener('click',()=>{
  const menu=document.getElementById('mobile-nav');
  const button=document.getElementById('menu-toggle');
  const open=!menu.classList.contains('open');
  menu.classList.toggle('open',open);
  menu.setAttribute('aria-hidden',String(!open));
  button.setAttribute('aria-expanded',String(open));
  document.body.classList.toggle('menu-open',open);
});
document.getElementById('mobile-nav').addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});
window.addEventListener('hashchange',render);
window.addEventListener('load',render);
