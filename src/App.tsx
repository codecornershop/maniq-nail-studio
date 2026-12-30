import { Component, createSignal, For, onMount, onCleanup } from 'solid-js';
import './style.css';

const App: Component = () => {
  const [showServices, setShowServices] = createSignal(false);
  const [showGallery, setShowGallery] = createSignal(false);
  const [galleryRef, setGalleryRef] = createSignal<HTMLDivElement>();

  const galleryImages = [
    'img1.webp',
    'img2.webp',
    'img3.webp',
    'img4.webp',
    'img5.webp',
    'img6.webp',
    'img7.webp',
    'img8.webp',
    'img9.webp',
    'img10.webp',
    'img11.webp',
    'img12.webp'
  ];

  onMount(() =>{
    const el = galleryRef();
    if (!el) return;
    
    let hasPeeked = false;
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasPeeked) {
            hasPeeked = true;
            el.classList.add('peek');
            setTimeout(() => el.classList.remove('peek'), 1300);
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    onCleanup(() => observer.disconnect());
  });

  //Manicure (Nail sets) 
  const [sets, setSets] = createSignal([
    { name: 'Acrylic (Short)', price: 100, category: "manicure", selected: false },
    { name: 'Acrylic (Medium)', price: 150, category: "manicure", selected: false },
    { name: 'Acrylic (Long)', price: 200, category: "manicure", selected: false },
    { name: "Rubber Base", price: 220, category: "manicure", selected: false },
    { name: "Polygel", price: 260, category: "manicure", selected: false },
  ]);

  // Pedicure
  const [pedicure, setPedicure] = createSignal([
    { name: 'Gel Overlay, Foot Scrub, Massage', price: 250, category:'pedicure', selected: false },
    { name: 'Foot Scrub, Massage, Nail Strengthening', price: 200, category: 'pedicure', selected: false },
  ]);

  // Manicure
  const [manicure, setManicure] = createSignal([
    { name: "Buff and Shine", price: 70, category: "manicure", selected: false },
    { name: "Massage/Treatment - 5 Minutes", price: 100, category: "manicure", selected: false },
    { name: "Gel Overlay, Massage, Hand Scrub - 10 Minutes", price: 200, category: "manicure", selected: false },
    { name: "Soak Off", price: 70, category: "manicure", selected: false },
  ]);

  // Add-ons (Multiple selections possible)
  const [addOns, setAddOns] = createSignal([
    {name: 'Rhinestones (each)', price: 10, quantity: 0},
    {name: 'Chrome /Cateye (each)', price: 15, quantity: 0},
    {name: 'Ombre (each)', price: 12, quantity: 0}
  ]);

  // Calculate Total
  const totalPrice = () => {
    const setTotal = sets().find(s => s.selected)?.price || 0;
    const pediTotal = pedicure().find(p => p.selected)?.price || 0;
    const manicureTotal = manicure()
      .filter(m => m.selected)
      .reduce((sum, m) => sum + m.price, 0);
    const addOnsTotal = addOns()
      .reduce((sum, item) => sum + (item.price * item.quantity), 0);
    return setTotal + pediTotal + manicureTotal + addOnsTotal;
  };

  // Toggle add-on
  const [formData, setFormData] = createSignal({
    name: '',
    email: '',
    service: '',
    addOns: [] as string[],
    date: ''
  });

  const hasSelection = () => {
    const setSelected = sets().some(s => s.selected);
    const manicureSelected = manicure().some(m => m.selected);
    const pediSelected = pedicure().some(p => p.selected);
    const hasAddOns = addOns().some(a => a.quantity > 0);
    return setSelected || manicureSelected || pediSelected || hasAddOns;
  };

  const handleSubmit = (e: Event) => {
    e.preventDefault();

    const selectedSets = sets().filter(s => s.selected);
    const selectedPedi = pedicure().filter(p => p.selected);
    const selectedManicure = manicure().filter(m => m.selected);

    const orderLines = [
      ...selectedSets.map(s => `${s.name} - R${s.price}`),
      ...selectedManicure.map(m => `${m.name} -R${m.price}`),
      ...selectedPedi.map(p => `${p.name} - R${p.price}`),
      ...addOns().filter(a => a.quantity > 0).map(a => `${a.name} x${a.quantity} (R${a.price * a.quantity})`)
    ].join('%0A');

    const message = `*New Booking Request!*%0A%0A
    *Customer:* ${formData().name}%0A
    *Email:* ${formData().email}%0A
    *Date:* ${formData().date}%0A
    *Order:*%0A
    ${orderLines}%0A
    *Total:* R${totalPrice()}%0A%0A
    _Reply to this message to confirm booking_`;

    const phoneNumber = '27818171278'; 
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank');

    //For now, log to console
    //console.log('Booking request:', {
    //  customer: formData().name,
    //  email: formData().email,
    //  date: formData().date,
    //  selectedSet: selectedSet?.name,
    //  addOns: addOnsList,
    //  total: totalPrice()
    //});
     //Later: send to email or google forms 
   };

  return (
    <div class="container">
    {/*Hero*/}
      <header class="hero">
        <div class="hero-logo">
          <svg
             viewBox="0 0 324.54721 115.36585"
             id="svg1"
             xml:space="preserve"
             xmlns="http://www.w3.org/2000/svg"
             xmlns:svg="http://www.w3.org/2000/svg"><defs
               id="defs1" /><g
               id="layer1"
               transform="translate(-90.189321,-134.63415)"><path
                 id="path8"
                 style="fill:#29292c;fill-opacity:1"
                 d="m 144.03059,249.86779 c -0.002,-0.0728 -0.005,-4.00227 -0.008,-8.73224 l -0.004,-8.59994 105.97319,-0.0652 105.97319,-0.0652 V 241.2026 250 H 250 c -58.28109,0 -105.96733,-0.0595 -105.96941,-0.13229 z m 13.70172,-8.48565 -0.0719,-5.27269 -0.72761,-0.0837 -0.7276,-0.0837 v 3.52048 3.52048 l -1.22923,-1.84926 c -1.46025,-2.1968 -4.04336,-5.68571 -4.20958,-5.68571 -0.0646,0 -0.11744,2.50031 -0.11744,5.55624 v 5.55625 h 0.66146 0.66145 v -3.48947 -3.48947 l 0.52917,0.56799 c 0.29104,0.3124 0.52917,0.63884 0.52917,0.72543 0,0.0866 0.62568,1.01431 1.3904,2.06159 0.76472,1.04728 1.73653,2.41466 2.15958,3.03862 1.1241,1.65796 1.23152,1.2297 1.15212,-4.59304 z m 124.81144,5.44294 c 0.0899,-0.14552 0.0374,-0.26459 -0.11668,-0.26459 -0.1541,0 -0.28019,0.11907 -0.28019,0.26459 0,0.14552 0.0525,0.26458 0.11667,0.26458 0.0642,0 0.19026,-0.11906 0.2802,-0.26458 z m -35.55297,-0.26948 c 3.80973,-1.05822 3.32795,-4.57167 -0.82097,-5.98704 -2.94152,-1.00346 -3.47827,-1.60558 -2.55583,-2.86709 0.55482,-0.75876 2.96458,-0.73145 3.59026,0.0407 0.6541,0.80722 1.45145,0.89867 1.55412,0.17823 0.13951,-0.97903 -1.57698,-2.06172 -3.23074,-2.03782 -4.60983,0.0666 -5.16614,4.53287 -0.72505,5.82089 3.15694,0.91558 4.0441,1.90803 2.75004,3.0764 -0.8915,0.80491 -3.29828,0.70722 -4.11368,-0.16697 -0.91445,-0.98037 -1.7733,-1.15244 -1.7733,-0.35526 0,1.75175 2.85545,2.98397 5.32515,2.29797 z m -74.38875,-1.42342 0.4319,-1.29601 2.08155,-0.0269 2.08154,-0.0269 0.63599,1.38906 c 0.49372,1.07834 0.76975,1.38906 1.23395,1.38906 0.73223,0 1.01943,-0.25206 0.72592,-0.63711 -0.12113,-0.15891 -1.15789,-2.58221 -2.30392,-5.38512 -2.49974,-6.11377 -2.12739,-6.02493 -4.14605,-0.98922 -0.29168,0.7276 -1.03663,2.51354 -1.65546,3.96875 -1.2159,2.85927 -1.2329,3.11512 -0.19875,2.99172 0.55556,-0.0663 0.76121,-0.32071 1.11333,-1.37733 z m 1.37145,-3.53262 c 0.16097,-0.40018 0.50603,-1.26339 0.76679,-1.91823 l 0.4741,-1.19063 0.38966,0.92604 c 0.21431,0.50933 0.57461,1.37253 0.80066,1.91823 l 0.41102,0.99219 h -1.56745 -1.56746 z m 20.19944,-0.33073 v -5.15938 H 193.51146 192.85 l -0.0723,4.88628 c -0.0803,5.42708 -0.0498,5.63768 0.79876,5.51718 0.59565,-0.0846 0.5965,-0.092 0.5965,-5.24408 z m 18.91771,4.6423 c 0,-0.61758 -0.0875,-0.6532 -1.78594,-0.72761 l -1.78594,-0.0782 -0.0725,-4.58103 -0.0725,-4.58103 -0.69673,0.0831 -0.69672,0.0831 0.0335,5.15938 c 0.0184,2.83765 0.0371,5.18914 0.0416,5.22552 0.0675,0.54998 5.0352,-0.0254 5.0352,-0.58322 z m 52.59218,-4.04699 0.0724,-4.56406 h 1.18437 c 1.08695,0 1.18438,-0.0544 1.18438,-0.66146 v -0.66146 h -3.175 -3.175 v 0.66146 c 0,0.60756 0.097,0.66146 1.19062,0.66146 h 1.19063 v 4.64778 4.64778 l 0.7276,-0.0837 0.72761,-0.0837 z m 21.28511,4.41723 c 1.46282,-0.6665 1.75152,-1.62401 1.83045,-6.07088 l 0.0728,-4.10104 -0.71631,-0.0837 -0.71631,-0.0837 v 3.99835 c 0,4.75681 -0.25642,5.29722 -2.51354,5.29722 -2.25524,0 -2.51354,-0.54256 -2.51354,-5.27964 v -3.98078 h -0.81196 -0.81195 l 0.0844,4.17463 c 0.11664,5.7728 2.22539,7.89316 6.09602,6.12958 z m 20.73757,-0.3543 c 5.40186,-2.51528 3.3585,-9.60613 -2.85377,-9.90315 l -2.33193,-0.11149 v 5.32403 5.32403 l 1.91823,-0.003 c 1.45997,-0.002 2.24056,-0.15267 3.26747,-0.63084 z m -3.86278,-4.65267 v -4.03604 l 0.59531,0.15954 c 0.32742,0.0877 1.0168,0.16116 1.53195,0.16315 4.74686,0.0183 4.17469,7.00871 -0.6198,7.57221 l -1.50746,0.17717 z m 21.69583,-0.006 v -5.29167 h -0.66145 -0.66146 v 5.29167 5.29166 h 0.66146 0.66145 z m 21.01854,4.88457 c 5.22336,-2.47864 3.51248,-10.17624 -2.26179,-10.17624 -5.68366,0 -7.31595,7.45733 -2.22029,10.14369 1.02077,0.53814 3.38052,0.55528 4.48208,0.0326 z m -3.95291,-1.39506 c -2.74748,-1.7608 -3.02896,-4.91909 -0.59552,-6.68186 3.32039,-2.40528 7.63584,1.18976 5.87712,4.89599 -0.91214,1.92218 -3.63324,2.84227 -5.2816,1.78587 z m 71.35769,-25.759 c -0.22284,-0.18332 -0.91505,-1.52394 -1.53826,-2.97915 -7.47466,-17.45352 -14.83542,-22.27095 -33.2221,-21.74301 -6.00482,0.17242 -7.31957,0.31903 -13.75833,1.53418 -6.49345,1.22547 -17.39334,3.87187 -26.06146,6.32749 -56.44331,15.98998 -77.8149,15.86055 -88.93812,-0.53864 -1.12342,-1.65628 -1.0454,-1.67659 -2.28736,0.59551 -0.57669,1.05502 -1.62096,2.93026 -2.3206,4.16718 -2.83122,5.00545 -2.96326,4.71307 1.93327,4.28099 8.23332,-0.72653 8.08142,0.17558 -0.23713,1.40822 -8.98436,1.3313 -8.94105,0.98735 2.16704,-17.20641 l 0.4894,-0.80159 -1.77148,0.0993 c -2.049,0.11482 -3.05668,-0.42704 -3.35968,-1.80663 -0.20919,-0.95243 -0.15796,-0.94754 -1.44098,-0.13761 -2.89679,1.82867 -6.45172,1.47585 -6.45172,-0.64031 0,-0.98986 0.16082,-1.00192 -2.20007,0.1649 -4.60582,2.27632 -6.90379,0.89376 -5.10498,-3.07138 1.31219,-2.89248 -1.16773,-1.75873 -6.18522,2.82773 -1.90154,1.73818 -3.06037,2.13289 -3.57295,1.21696 -0.21236,-0.37946 -0.40277,-0.3968 -1.45323,-0.13229 -2.28889,0.57635 -4.14952,-0.22714 -4.14952,-1.79192 0,-0.73392 -0.12064,-0.7029 -1.42588,0.36665 -4.28157,3.50843 -8.77707,2.42126 -6.86484,-1.66016 2.28015,-4.8667 9.91749,-8.7635 11.47432,-5.85454 0.71119,1.32889 -0.41135,1.98863 -1.89372,1.11297 -1.38863,-0.82029 -4.96395,1.76702 -6.67687,4.83175 -1.46709,2.62491 0.0872,2.19008 3.7739,-1.05584 2.96063,-2.60661 4.9019,-2.982 4.37308,-0.84564 -1.28658,5.19768 2.56416,4.43706 5.84193,-1.15393 1.59144,-2.71456 3.80316,-3.2976 2.84116,-0.74897 -0.34567,0.91578 -0.19913,1.45476 0.28829,1.06028 4.26272,-3.44993 8.1661,-2.57132 6.39259,1.43891 -1.28713,2.91043 -0.61401,3.19671 3.01603,1.28274 2.07595,-1.09455 2.35863,-1.33927 3.07343,-2.66068 2.07111,-3.82872 3.90017,-3.32932 2.09776,0.57278 -0.52966,1.14669 -1.02942,2.49401 -1.11056,2.99405 l -0.14754,0.90916 1.13062,-0.15165 c 2.04013,-0.27364 4.39527,-1.6512 5.59161,-3.27063 2.51652,-3.40648 7.81138,-5.86088 9.64756,-4.47206 0.28247,0.21365 0.88665,0.39225 1.34263,0.39687 1.45566,0.0148 1.29418,0.72907 -1.03151,4.56301 -6.5297,10.7643 -6.28855,10.05843 -4.31031,12.61673 10.87998,14.07022 28.74256,15.12033 70.39403,4.13835 1.4552,-0.38368 4.25317,-1.11959 6.2177,-1.63535 1.96454,-0.51576 5.41735,-1.4525 7.67292,-2.08165 4.59882,-1.28274 8.77586,-2.38364 16.5226,-4.3547 30.6471,-7.79775 46.81941,-5.54373 55.62243,7.75239 4.17416,6.30467 8.09268,16.17805 5.61012,14.13566 z M 249.46084,191.81822 c 2.47451,-1.63904 6.04796,-5.8311 6.04796,-7.09493 0,-0.99516 -3.62555,0.43071 -5.5088,2.16653 -3.22284,2.97054 -3.66342,6.99783 -0.53916,4.9284 z m -69.07593,24.75213 c -0.42288,-0.50954 0.43834,-2.17391 4.39611,-8.49571 2.94253,-4.70015 3.94143,-6.33785 6.98405,-11.45044 2.23631,-3.75772 4.26778,-7.3007 6.40109,-11.16381 1.16522,-2.11005 2.4812,-4.4913 2.9244,-5.29167 10.18101,-18.38584 18.4823,-36.65284 18.54176,-40.80115 0.0654,-4.56137 -7.7053,-1.42434 -21.00712,8.48061 -10.2075,7.60081 -19.06606,16.28247 -32.70916,32.05596 -1.3216,1.52797 -3.02784,3.55203 -3.79164,4.49792 -5.41092,6.70079 -5.71774,6.99943 -7.19148,6.99943 -2.19843,0 -2.29289,-1.53762 -0.4544,-7.39631 1.47905,-4.71326 4.35616,-13.3192 4.83984,-14.47681 1.11491,-2.66836 -0.50742,-1.42081 -3.51484,2.70285 -1.11436,1.52797 -2.16948,2.95672 -2.34472,3.175 -0.85342,1.06306 -3.91083,5.29667 -8.04533,11.14045 -6.1391,8.6771 -7.10401,10.07151 -11.34491,16.39472 -4.22627,6.30141 -4.25211,6.3315 -5.43706,6.3315 -2.06163,0 -1.82538,-0.81839 2.3295,-8.06979 3.46009,-6.0388 6.08633,-10.66946 7.72789,-13.62604 0.84836,-1.52797 2.04496,-3.6711 2.65912,-4.7625 9.23749,-16.41587 13.9438,-31.51681 11.46928,-36.80104 -4.33709,-9.2617 -26.27193,-3.40514 -47.06265,12.56562 -7.369386,5.66092 -13.229167,13.94764 -13.229167,18.70829 0,1.30616 -1.139489,1.96859 -1.965476,1.1426 -0.84501,-0.84501 -0.195373,-4.25576 1.441477,-7.56812 6.87976,-13.92199 36.011676,-30.68024 53.261366,-30.6388 13.52455,0.0325 14.93941,10.07953 4.57398,32.48027 -2.55189,5.51489 -2.22666,5.51428 1.95531,-0.004 8.23999,-10.87235 10.18132,-12.37821 11.68975,-9.06757 0.43322,0.95081 -2.63897,11.72486 -5.79479,20.32207 -0.95273,2.59547 -0.93968,2.58476 4.70203,-3.85564 15.89149,-18.14123 21.67218,-24.19092 27.89989,-29.19814 0.87312,-0.70202 1.74361,-1.4273 1.93442,-1.61175 2.2498,-2.17486 14.35377,-10.11594 18.96766,-12.44418 8.90751,-4.49486 13.46164,-1.98013 11.13807,6.15027 -2.11706,7.40781 -13.0278,29.25356 -22.96327,45.97761 -0.84494,1.42227 -1.53626,2.64748 -1.53626,2.72269 0,0.0752 -0.22281,0.45936 -0.49514,0.85365 -0.27233,0.39429 -1.48338,2.32423 -2.69122,4.28876 -1.20783,1.96453 -2.93231,4.70297 -3.83216,6.08542 -0.89985,1.38245 -2.52774,3.88276 -3.61752,5.55625 -1.08979,1.67349 -2.7745,4.2631 -3.7438,5.75469 -1.77969,2.73862 -2.36246,3.18289 -3.06488,2.33652 z m 61.51458,-34.48871 c -0.44613,-0.44613 0.54493,-2.80128 1.59322,-3.78609 0.73917,-0.69442 1.69734,-0.48404 1.69734,0.37267 0,1.42741 -2.58993,4.11405 -3.29056,3.41342 z" /></g></svg>
        {/*
          <img
            src={`${import.meta.env.BASE_URL}images/MNS2.png`}
            alt="Maniq Nail Studio"
          />
        */}
        </div>
        <div class="hero-content">
          <h1 class="sr-only">Maniq Nail Studio</h1>
          <p>
          Professional nail care at your convenience
          </p>
          <a href="#contact" class="btn hero-btn">
            Book Now
          </a>
        </div>
      </header>

      {/* Gallery Preview */}
      <section class="collapsible-section full-width">
        <div class="section-header" onClick={() => setShowGallery(!showGallery())}>
          <h2>Gallery</h2>
          <span class="toggle-icon" style={{ transform: showGallery() ? 'rotate(0deg)' : 'rotate(-90deg)' }}>
            ▾
          </span>
        </div>
        {showGallery() && (
          <div class="section-content">
            <div class="gallery-strip" ref={setGalleryRef}>
              {/* Gallery Images */}
              <For each={galleryImages}>
                {(img) => (
                  <img
                    src={`${import.meta.env.BASE_URL}images/gallery/${img}`}
                    alt="Nail design"
                    loading="lazy"
                    onClick={() => window.open(`${import.meta.env.BASE_URL}images/gallery/${img}`, '_blank')}
                  />
                )}
              </For>
            </div>
          </div>
        )}
      </section>

      {/* Contact Form */}
      <section id="contact" class="contact">
        <h2>Book Your Appointment</h2>
        <form onSubmit={handleSubmit}>
          <div class="field-group">
            <label for="customer-name">Your name</label>
            <input
              type="text"
              id="customer-name"
              placeholder="Your name"
              value={formData().name}
              onInput={(e) => setFormData({...formData(), name: e.currentTarget.value })}
              required
            />
          </div>
          <div class="field-group">
            <label for="customer-email">Email address</label>
            <input
              type="email"
              id="customer-email"
              placeholder="name@email.com"
              value={formData().email}
              onInput={(e) => setFormData({...formData(), email: e.currentTarget.value })}
            />
          </div>
          {/* Services */}
          <section class="collapsible-section full-width">
            <div class="section-header" onClick={() => setShowServices(!showServices())}>
              <h2>Services & Prices</h2>
              <span class="toggle-icon" style={{ transform: showServices() ? 'rotate(0deg)' : 'rotate(-90deg)' }}>
                ▾
              </span>
            </div>
            {showServices() && (
              <div class="section-content">
                {/* Manicures */}
                <div class="service-group">
                  <h3>Manicure</h3>
                  <For each={sets()}>
                    {(item, index) => (
                      <div
                        classList={{ 'service-card': true, 'service-item': true, 'selected': item.selected }}
                        onClick={() => {
                          setSets(prev => prev.map((s, i) => ({
                            ...s,
                            selected: i === index()
                          })));
                        }}
                      >
                        <span>{item.name}</span>
                        <span>R{item.price}</span>
                      </div>
                    )}
                  </For>
                  <For each={manicure()}>
                    {(item, index) => (
                      <div
                        classList={{ 'service-card': true, 'service-item': true, 'selected': item.selected }}
                        onClick={() => {
                          setManicure(prev => prev.map((m, i) => ({
                            ...m,
                            selected: i ===  index() ? !m.selected : m.selected
                          })));
                        }}
                      >
                        <span>{item.name}</span>
                        <span>R{item.price}</span>
                      </div>
                    )}
                  </For>
                </div>

                {/* Pedicure (Radio Group)*/}
                <div class="service-group">
                  <h3>Pedicure</h3>
                  <For each={pedicure()}>
                    {(item, index) => (
                      <div
                        classList={{ 'service-card': true, 'service-item': true, 'selected': item.selected }}
                        onClick={() => {
                          setPedicure(prev => prev.map((p, i) => ({
                            ...p,
                            selected: i === index()
                          })));
                        }}
                      >
                        <span>{item.name}</span>
                        <span>R{item.price}</span>
                      </div>
                    )}
                  </For>
                </div>

                {/* Add Ons */}
                <div class="service-group">
                  <h3>Add-Ons</h3>
                  <div class="addon-grid">
                    <For each={addOns()}>
                      {(item, index) => (
                        <div class="addon-card">
                          <span class="addon-name">{item.name}</span>
                          <span class="addon-price">+R{item.price}</span>
                        <div class="quantity-control">
                          <button
                            type="button"
                            class="qty-button"
                            onClick={() => {
                              const newQty = Math.max(0, item.quantity - 1);
                              setAddOns(prev => prev.map((a, i) => 
                                                        i === index() ? {...a, quantity: newQty } : a
                                                        ));
                            }}
                          >
                            -
                          </button>
                          <span class="qty-badge">{item.quantity}</span>
                          <button
                            type="button"
                            class="qty-button"
                            onClick={() => {
                              const newQty = Math.min(10, item.quantity + 1);
                              setAddOns(prev => prev.map((a, i) =>
                                                        i === index() ? { ...a, quantity: newQty } : a
                                                        ));
                            }}
                          >
                            +
                          </button>
                            {item.quantity > 0 && (
                              <button
                                type="button"
                                class="clear-btn, full-width"
                                onClick={() => {
                                  setAddOns(prev => prev.map((a, i) =>
                                                            i === index() ? {...a, quantity: 0 } : a
                                                            ));
                                }}
                              >
                              {'\u2715'}
                              </button>
                            )}
                          </div>
                        </div>
                      )}
                    </For>
                  </div>
                </div>

                {/* Special */}
                <div class="service-group">
                  <h3>Specials</h3>
                  <div class="service-grid">
                    <div class="service-item">
                      <span>Bring A Friend: </span>
                      <span>Receive R20 Off</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>
          {hasSelection() && (
            <div class="price-sticky">
              <div class="price-indicator">
                <h4>Total: R{totalPrice()}</h4>
              </div>
            </div>
          )}

          <div class="field-group">
            <label for="booking-date">Booking Date</label>
            <input
              type="date"
              id="booking-date"
              value={formData().date}
              onInput={(e) => setFormData({...formData(), date: e.currentTarget.value })}
              required
            />
          </div>
          <button
            type='button'
            class="clear-selection-btn"
            onClick={() => {
              setSets(prev => prev.map(s => ({ ...s, selected: false })));
              setManicure(prev => prev.map(m => ({ ...m, selected: false })));
              setPedicure(prev => prev.map(p => ({ ...p, selected: false })));
              setAddOns(prev => prev.map(a => ({ ...a, quantity: 0 })));
            }}
          >
            Clear All
          </button>
          <button type="submit" class="full-width">Request Booking</button>
        </form>
      </section>


      {/* Contact Info Bar */}
      <footer class="footer-mini">
        <a href="https://instagram.com/nailsbyphondy" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM12 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
          </svg>
        </a>
        <span class="footer-divider"> | </span>
        <a href="https://codecornershop.github.io/portfolio/" target="_blank" rel="noopener noreferrer" aria-label="Corner Code Shop on GitHub">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.15 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.62.24 2.85.12 3.15.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
          </svg>
        </a>
      </footer>
    </div>
  );
};

export default App;
