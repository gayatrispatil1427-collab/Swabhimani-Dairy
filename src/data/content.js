// Swabhimani Dairy Content Data
import hero1 from '../assets/hero-1.png';
import hero2 from '../assets/hero-2.png';
import hero3 from '../assets/hero-3.png';

export const CONTENT = {
  EN: {
    nav: {
      companyName: "Swabhimani",
      companySubtitle: "Agro Products",
      home: "Home",
      about: "About Us",
      enquiry: "Enquiry",
      goals: "Goals",
      product: "Product",
      election: "Election Programme",
      contact: "Contact Us",
      enquireNow: "Enquire Now",
      butter: "Butter",
      annualReport: '"Annual Report 2025" (VIEW PDF)',
      pureAndFresh: "Pure & Fresh",
      addedToCart: "Added to Cart"
    },
    hero: [
      {
        id: 1,
        title: "Pure & Fresh Dairy Products",
        subtitle: "Bringing the goodness of farm-fresh milk to your doorstep since 2008.",
        cta: "Explore Products"
      },
      {
        id: 2,
        title: "Swabhimani Fresh Dairy Butter",
        subtitle: "Loaded with Milk, Fat, Minerals and vitamins. It is fully loaded with health and taste.",
        cta: "Purchase Now"
      },
      {
        id: 3,
        title: "Authentic Indian Flavors",
        subtitle: "Experience the richness of our Pedha, Khoa, and Shrikhand made with tradition.",
        cta: "See Menu"
      }
    ],
    about: {
      title: "About Swabhimani Agro Products",
      since: "2008",
      founder: "Mr. Raju Shetty",
      description: "What started at Swabhimani Agro Products in 2008 as a simple solution for milk procurement and distribution quickly grew to become one of the largest, most recognized and delighted dairy brands in the industry. Our commitment to quality and farmer empowerment has been our driving force.",
      features: [
        { title: "Quality Products", description: "Strict quality control from farm to table.", icon: "award", image: "/images/quality product.png" },
        { title: "Timely Delivery", description: "Ensuring freshness with efficient logistics.", icon: "truck", image: "/images/timely delivery.png" },
        { title: "Pure Milk", description: "100% natural, antibiotic-free pure cow milk.", icon: "droplets", image: "/images/puremilk.png" },
        { title: "QUALITY GUARANTEED", description: "Premium dairy products with freshness and rich taste you can trust.", icon: "badge-check", image: "/images/satisfaction guaeanteed1.png " },
        { title: "Trusted Farmers", description: "Directly sourced from 10,000+ local farmers.", icon: "users", image: "/images/trusted-farmers-label-v5.png" },
        { title: "Fresh Everyday", description: "Daily collection and processing for maximum freshness.", icon: "calendar", image: "/images/fresh-everyday-label-v6.png" }
      ]
    },
    productCategories: [
      "All Products", "Milk", "Ghee", "Butter", "Sweets", "Flavoured Products", "Yogurt", "Vegetables", "Traditional Products", "Spicy Snacks"
    ],
    products: [
      {
        id: 1,
        name: "Fresh Cow Milk",
        category: "Milk",
        description: "Pure, pasteurized cow milk with full cream and natural nutrients.",
        price: "60",
        rating: 4.9,
        badge: "Fresh",
        image: "/images/milk1.webp"
      },
      {
        id: 2,
        name: "Pure Cow Ghee",
        category: "Ghee",
        description: "Traditional granuler ghee made from pure cow milk butter.",
        price: "650",
        rating: 5.0,
        badge: "Best Seller",
        image: "/images/Ghee.jpg"
      },
      {
        id: 3,
        name: "Premium Peddha",
        category: "Sweets",
        description: "Traditional Indian sweet made with pure khoa, sugar, and aromatic cardamom.",
        price: "450",
        rating: 4.9,
        badge: "Pure Milk",
        image: "/images/pedha.webp"
      },
      {
        id: 4,
        name: "Badam Flavoured Milk",
        category: "Flavoured Products",
        description: "Refreshing milk with real almond bits and saffron flavor.",
        price: "40",
        rating: 4.7,
        badge: "Organic",
        image: "/images/flavored milk.jpeg"
      },
      {
        id: 5,
        name: "Fruit Shrikhand",
        category: "Yogurt",
        description: "Creamy strained yogurt with chunks of fresh seasonal fruits.",
        price: "120",
        rating: 4.9,
        badge: "Fresh",
        image: "/images/fruit-shrikhand1.webp"
      },
      {
        id: 6,
        name: "Premium Basundi Experience",
        category: "Traditional Products",
        description: "Creamy and delicious Basundi prepared with pure milk and authentic traditional flavor.",
        price: "550",
        rating: 4.8,
        badge: "Organic",
        image: "/images/Basundi.jpg"
      },
      {
        id: 7,
        name: "Pure Khoa",
        category: "Traditional Products",
        description: "Slow-cooked evaporated milk for authentic sweet making.",
        price: "400",
        rating: 4.9,
        badge: "Pure Milk",
        image: "/images/Khoa.jpg"
      },
      {
        id: 8,
        name: "Organic Green Peas",
        category: "Vegetables",
        description: "Organic green peas packed with freshness, purity, and delicious taste.",
        price: "15",
        rating: 4.6,
        badge: "Fresh",
        image: "/images/Green-Peas.jpg"
      },
      {
        id: 9,
        name: "Cool & Fresh Taak",
        category: "Traditional Products",
        description: "Premium Taak crafted for freshness, digestion, and daily refreshment.",
        price: "15",
        rating: 4.6,
        badge: "Fresh",
        image: "/images/Taak.jpg"
      },
      {
        id: 10,
        name: "Pure Milk Curd",
        category: "Yogurt",
        description: "Soft and creamy curd packed with purity and rich dairy taste..",
        price: "15",
        rating: 4.6,
        badge: "Fresh",
        image: "/images/curd.webp"
      },
      {
        id: 11,
        name: "Festive Pedha Delight",
        category: "Sweets",
        description: "Traditional Indian sweet made with pure khoa, sugar, and aromatic cardamom.",
        price: "15",
        rating: 4.6,
        badge: "Fresh",
        image: "/images/pedha.webp"
      },
      {
        id: 12,
        name: "Creamy Delight Butter",
        category: "Butter",
        description: "Soft and flavorful butter ideal for cooking and spreading.",
        price: "15",
        rating: 4.6,
        badge: "Fresh",
        image: "/images/butter.webp",
      },
      {
        id: 13,
        name: "Premium Kolhapuri Bhadang",
        category: "Spicy Snacks",
        description: "Light, crispy, and delicious snack with rich masala taste",
        price: "15",
        rating: 4.6,
        badge: "Fresh",
        image: "/images/bhadang_clean.png",
      },
    ],


    bestSellers: [
      { id: 2, name: "Pure Cow Ghee", badge: "Best Seller", description: "Our award-winning granuler ghee." },
      { id: 1, name: "Fresh Cow Milk", badge: "Fresh", description: "Farm fresh milk delivered daily." },
      { id: 3, name: "Premium Peddha", badge: "Pure Milk", description: "Authentic taste of tradition." }
    ],
    stats: [
      { label: "Happy Customers", value: "5000+", icon: "users" },
      { label: "Dairy Products", value: "100+", icon: "package" },
      { label: "Partner Farmers", value: "1000+", icon: "user-check" },
      { label: "Years Experience", value: "15+", icon: "award" }
    ],
    testimonials: [
      { name: "Ashok Nikam", review: "I recently tried Ghee, and I must say it brings back the authentic taste of homemade ghee just like my Aaji used to make. The aroma is rich, and the texture is perfectly grainy - a mark of pure, high-quality ghee.", rating: 5, avatar: "https://i.pravatar.cc/150?u=rajesh" },
      { name: "Bhaskar Yadav", review: "The milk quality is excellent. The milk is thick and fresh. It boils well, makes great tea, and gives thick malai. The taste is pure, without any watery feel -just like fresh cow's milk should be.", rating: 5, avatar: "https://i.pravatar.cc/150?u=sneha" },
      { name: "Snehal Mohite", review: "Shrikhand was absolutely delightful!The texture was smooth and creamy, just the way authentic shrikhand should be. I especially loved the elaichi (cardamom) and kesar (saffron) flavors rich, aromatic, and not overpowering.", rating: 4, avatar: "https://i.pravatar.cc/150?u=amit" }
    ],
    gallery: [
      { id: 1, title: "Our Milk Factory", category: "Factory", image: "https://images.unsplash.com/photo-1558444479-c84829091c22?auto=format&fit=crop&q=80&w=800" },
      { id: 3, title: "Product Quality Check", category: "Quality", image: "https://images.unsplash.com/photo-1588675646184-f5502a828135?auto=format&fit=crop&q=80&w=800" },
      { id: 4, title: "Daily Delivery", category: "Delivery", image: "https://images.unsplash.com/photo-1549194382-346a85f0adec?auto=format&fit=crop&q=80&w=800" },
      { id: 6, title: "Packaging Line", category: "Factory", image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&q=80&w=800" }
    ],
    contact: {
      address: "MIDC, GAT NO 1021, Jaisingpur, Maharashtra 416101",
      phone: "+91-9270012399",
      email: "info@swabhimanidairy.com"
    },
    goals: {
      title: "Our Mission & Goals",
      description: "At Swabhimani Dairy, we believe in a future where farmers are respected and consumers have access to the purest dairy products.",
      items: [
        { title: "Farmer Prosperity", description: "To ensure fair prices and growth opportunities for every farmer in our network." },
        { title: "Unmatched Quality", description: "Maintaining the highest standards of purity and hygiene in all our dairy products." },
        { title: "Customer Health", description: "Providing nutritious and fresh dairy solutions to promote a healthier community." },
        { title: "Sustainability", description: "Implementing eco-friendly practices in procurement and production." }
      ]
    },
    election: {
      tag: "Cooperative Governance",
      title: "Election Programme",
      subtitle: "2024-2025",
      description: "Transparent and fair governance is the backbone of Swabhimani Agro Products. Stay updated with the latest announcements, schedules, and reports regarding our cooperative election process.",
      documents: [
        { name: "Annual Report 2025", size: "2.4 MB", type: "PDF" },
        { name: "Election Schedule 2024-25", size: "1.1 MB", type: "PDF" },
        { name: "Candidate List (Draft)", size: "850 KB", type: "PDF" },
      ],
      importantDates: "Important Dates",
      timeline: [
        { date: "Oct 15, 2024", title: "Voter List Publication", status: "Completed" },
        { date: "Nov 02, 2024", title: "Nomination Filing", status: "In Progress" },
        { date: "Nov 20, 2024", title: "Scrutiny of Applications", status: "Upcoming" },
        { date: "Dec 05, 2024", title: "Voting Day", status: "Upcoming" },
      ]
    }
  },
  MR: {
    nav: {
      companyName: "स्वाभिमानी",
      companySubtitle: "ॲग्रो प्रॉडक्ट्स",
      home: "मुख्यपृष्ठ",
      about: "आमच्याबद्दल",
      enquiry: "चौकशी",
      goals: "ध्येय",
      product: "उत्पादने",
      election: "निवडणूक कार्यक्रम",
      contact: "संपर्क",
      enquireNow: "आताच चौकशी करा",
      butter: "लोणी",
      annualReport: '“वार्षिक अहवाल 2025” (VIEW PDF)',
      pureAndFresh: "शुद्ध आणि ताजे",
      addedToCart: "कार्टमध्ये जोडले गेले"
    },
    hero: [
      {
        id: 1,
        title: "शुद्ध आणि ताजी दुग्धजन्य उत्पादने",
        subtitle: "२००८ पासून शेतातील ताजे दूध तुमच्या घरापर्यंत पोहोचवत आहोत.",
        cta: "उत्पादने पहा"
      },
      {
        id: 2,
        title: "स्वाभिमानी फ्रेश डेअरी बटर",
        subtitle: "दूध, चरबी, खनिजे आणि जीवनसत्त्वांनी परिपूर्ण. हे आरोग्य आणि चवीने भरलेले आहे.",
        cta: "आताच खरेदी करा"
      },
      {
        id: 3,
        title: "अस्सल भारतीय चव",
        subtitle: "परंपरेने बनवलेल्या आमच्या पेढा, खवा आणि श्रीखंडाच्या समृद्धतेचा अनुभव घ्या.",
        cta: "मेनू पहा"
      }
    ],
    about: {
      title: "स्वाभिमानी ॲग्रो प्रॉडक्ट्सबद्दल",
      since: "२००८",
      founder: "श्री. राजू शेट्टी साहेब",
      description: "२००८ मध्ये स्वाभिमानी ॲग्रो प्रॉडक्ट्समध्ये दूध संकलन आणि वितरणासाठी एक साधा उपाय म्हणून जे सुरू झाले ते वेगाने वाढून उद्योगातील सर्वात मोठ्या आणि विश्वसनीय डेअरी ब्रँडपैकी एक बनले. गुणवत्तेबद्दलची आमची वचनबद्धता आणि शेतकरी सक्षमीकरण ही आमची प्रेरक शक्ती आहे.",
      features: [
        { title: "गुणवत्तेची उत्पादने", description: "शेतापासून टेबलापर्यंत कडक गुणवत्ता नियंत्रण.", icon: "award", image: "/images/quality product.png" },
        { title: "वेळेवर वितरण", description: "कार्यक्षम लॉजिस्टिक्ससह ताजेपणा सुनिश्चित करणे.", icon: "truck", image: "/images/timely delivery.png" },
        { title: "शुद्ध दूध", description: "१००% नैसर्गिक, अँटीबायोटिक-मुक्त शुद्ध गाईचे दूध.", icon: "droplets", image: "/images/puremilk.png" },
        { title: "गुणवत्तेची खात्री", description: "तुम्ही विश्वास ठेवू शकता अशी ताजेपणा आणि समृद्ध चव असलेली प्रीमियम दुग्ध उत्पादने.", icon: "badge-check", image: "/images/satisfaction guaeanteed1.png " },
        { title: "विश्वसनीय शेतकरी", description: "१०,०००+ स्थानिक शेतकऱ्यांकडून थेट मिळवलेले.", icon: "users", image: "/images/trusted-farmers-label-v5.png" },
        { title: "दररोज ताजे", description: "जास्तीत जास्त ताजेपणासाठी दररोज संकलन आणि प्रक्रिया.", icon: "calendar", image: "/images/fresh-everyday-label-v6.png" }
      ]
    },
    productCategories: [
      "सर्व उत्पादने", "दूध", "तूप", "लोणी", "मिठाई", "फ्लेवर्ड उत्पादने", "दही", "भाज्या", "पारंपारिक उत्पादने", "खमंग पदार्थ"
    ],
    products: [
      {
        id: 1,
        name: "ताजे गाईचे दूध",
        category: "दूध",
        description: "पूर्ण क्रीम आणि नैसर्गिक पोषक तत्वांसह शुद्ध, पाश्चराइज्ड गाईचे दूध.",
        price: "६०",
        rating: 4.9,
        badge: "Fresh",
        image: "/images/milk1.webp"
      },
      {
        id: 2,
        name: "शुद्ध गाईचे तूप",
        category: "तूप",
        description: "शुद्ध गाईच्या दुधाच्या लोण्यापासून बनवलेले पारंपारिक रवाळ तूप.",
        price: "६५०",
        rating: 5.0,
        badge: "Best Seller",
        image: "/images/Ghee.jpg"
      },
      {
        id: 3,
        name: "प्रीमियम पेढा",
        category: "मिठाई",
        description: "शुद्ध खवा, साखर आणि सुगंधी वेलचीपासून बनवलेली पारंपारिक भारतीय मिठाई.",
        price: "४५०",
        rating: 4.9,
        badge: "Pure Milk",
        image: "/images/pedha.webp"
      },
      {
        id: 4,
        name: "बादाम फ्लेवर्ड मिल्क",
        category: "फ्लेवर्ड उत्पादने",
        description: "बदामाचे तुकडे आणि केशर फ्लेवरसह ताजेतवाने दूध.",
        price: "४०",
        rating: 4.7,
        badge: "Organic",
        image: "/images/flavored milk.jpeg"
      },
      {
        id: 5,
        name: "फ्रूट श्रीखंड",
        category: "दही",
        description: "ताज्या हंगामी फळांच्या तुकड्यांसह क्रीमी चक्का दही.",
        price: "१२०",
        rating: 4.9,
        badge: "Fresh",
        image: "/images/fruit-shrikhand1.webp"
      },
      {
        id: 6,
        name: "प्रीमियम बासुंदी",
        category: "पारंपारिक उत्पादने",
        description: "शुद्ध दूध आणि अस्सल पारंपारिक चवीसह तयार केलेली क्रीमी आणि स्वादिष्ट बासुंदी.",
        price: "५५०",
        rating: 4.8,
        badge: "Organic",
        image: "/images/Basundi.jpg"
      },
      {
        id: 7,
        name: "शुद्ध खवा",
        category: "पारंपारिक उत्पादने",
        description: "अस्सल मिठाई बनवण्यासाठी मंद आचेवर शिजवलेले दूध.",
        price: "४००",
        rating: 4.9,
        badge: "Pure Milk",
        image: "/images/Khoa.jpg"
      },
      {
        id: 8,
        name: "सेंद्रिय मटार",
        category: "भाज्या",
        description: "ताजेपणा, शुद्धता आणि उत्कृष्ट चवीने भरलेले सेंद्रिय हिरवे मटार.",
        price: "१५",
        rating: 4.6,
        badge: "Fresh",
        image: "/images/Green-Peas.jpg"
      },
      {
        id: 9,
        name: "थंड आणि ताजे ताक",
        category: "पारंपारिक उत्पादने",
        description: "ताजेपणा, पचन आणि दैनंदिन उत्साहासाठी तयार केलेले प्रीमियम ताक.",
        price: "१५",
        rating: 4.6,
        badge: "Fresh",
        image: "/images/Taak.jpg"
      },
      {
        id: 10,
        name: "शुद्ध दुधाचे दही",
        category: "दही",
        description: "शुद्धता आणि समृद्ध दुग्ध चवीने भरलेले मऊ आणि क्रीमी दही.",
        price: "१५",
        rating: 4.6,
        badge: "Fresh",
        image: "/images/curd.webp"
      },
      {
        id: 11,
        name: "सणासुदीचा पेढा",
        category: "मिठाई",
        description: "शुद्ध खवा, साखर आणि सुगंधी वेलचीपासून बनवलेली पारंपारिक भारतीय मिठाई.",
        price: "१५",
        rating: 4.6,
        badge: "Fresh",
        image: "/images/pedha.webp"
      },
      {
        id: 12,
        name: "क्रीमी डिलाईट लोणी",
        category: "लोणी",
        description: "स्वयंपाक आणि खाण्यासाठी आदर्श असलेले मऊ आणि चवदार लोणी.",
        price: "१५",
        rating: 4.6,
        badge: "Fresh",
        image: "/images/butter.webp",
      },
      {
        id: 13,
        name: "प्रीमियम कोल्हापुरी भडंग",
        category: "खमंग पदार्थ",
        description: "समृद्ध मसाला चवीसह हलके, कुरकुरीत आणि स्वादिष्ट स्नॅक्स",
        price: "१५",
        rating: 4.6,
        badge: "Fresh",
        image: "/images/bhadang_clean.png",
      },
    ],
    bestSellers: [
      { id: 2, name: "शुद्ध गाईचे तूप", badge: "Best Seller", description: "आमचे पुरस्कार विजेते रवाळ तूप." },
      { id: 1, name: "ताजे गाईचे दूध", badge: "Fresh", description: "दररोज ताजे दूध तुमच्या घरापर्यंत." },
      { id: 3, name: "प्रीमियम पेढा", badge: "Pure Milk", description: "परंपरेची अस्सल चव." }
    ],
    stats: [
      { label: "आनंदी ग्राहक", value: "५०००+", icon: "users" },
      { label: "दुग्ध उत्पादने", value: "१००+", icon: "package" },
      { label: "भागीदार शेतकरी", value: "१०००+", icon: "user-check" },
      { label: "वर्षांचा अनुभव", value: "१५+", icon: "award" }
    ],
    testimonials: [
      { name: "अशोक निकम", review: "मी अलीकडेच तूप वापरले, आणि मला असे म्हणायचे आहे की ते माझ्या आजीने बनवलेल्या घरगुती तुपाची अस्सल चव परत मिळवून देते. सुगंध समृद्ध आहे, आणि पोत उत्तम रित्या रवाळ आहे - शुद्ध, उच्च-गुणवत्तेच्या तुपाची ही खरी ओळख आहे.", rating: 5, avatar: "https://i.pravatar.cc/150?u=rajesh" },
      { name: "भास्कर यादव", review: "दुधाची गुणवत्ता उत्कृष्ट आहे. दूध घट्ट आणि ताजे आहे. ते चांगले उकळते, चहा छान होतो आणि घट्ट साय येते. चव शुद्ध आहे, पाण्याचा कोणताही अंश जाणवत नाही - जसे ताज्या गाईचे दूध असायला हवे.", rating: 5, avatar: "https://i.pravatar.cc/150?u=sneha" },
      { name: "स्नेहल मोहिते", review: "श्रीखंड खरोखरच अप्रतिम होते! पोत मऊ आणि क्रीमी होता, जसे अस्सल श्रीखंड असायला हवे. मला विशेषतः वेलची आणि केशरचे फ्लेवर्स खूप आवडले - समृद्ध, सुगंधी आणि अगदी योग्य चव.", rating: 4, avatar: "https://i.pravatar.cc/150?u=amit" }
    ],
    gallery: [
      { id: 1, title: "आमचा दूध कारखाना", category: "Factory", image: "https://images.unsplash.com/photo-1558444479-c84829091c22?auto=format&fit=crop&q=80&w=800" },
      { id: 3, title: "उत्पादन गुणवत्ता तपासणी", category: "Quality", image: "https://images.unsplash.com/photo-1588675646184-f5502a828135?auto=format&fit=crop&q=80&w=800" },
      { id: 4, title: "दैनंदिन वितरण", category: "Delivery", image: "https://images.unsplash.com/photo-1549194382-346a85f0adec?auto=format&fit=crop&q=80&w=800" },
      { id: 6, title: "पॅकेजिंग लाईन", category: "Factory", image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&q=80&w=800" }
    ],
    contact: {
      address: "एमआयडीसी, गट नं १०२१, जयसिंगपूर, महाराष्ट्र ४१६१०१",
      phone: "+९१-९२७००१२३९९",
      email: "info@swabhimanidairy.com"
    },
    goals: {
      title: "आमचे ध्येय आणि उद्दिष्टे",
      description: "स्वाभिमानी डेअरीमध्ये, आम्ही अशा भविष्यावर विश्वास ठेवतो जिथे शेतकऱ्यांचा सन्मान केला जाईल आणि ग्राहकांना शुद्ध दुग्धजन्य उत्पादने मिळतील.",
      items: [
        { title: "शेतकरी समृद्धी", description: "आमच्या नेटवर्कमधील प्रत्येक शेतकऱ्याला रास्त भाव आणि वाढीच्या संधी सुनिश्चित करणे." },
        { title: "अतुलनीय गुणवत्ता", description: "आमच्या सर्व दुग्धजन्य उत्पादनांमध्ये शुद्धता आणि स्वच्छतेचे सर्वोच्च मानके राखणे." },
        { title: "ग्राहक आरोग्य", description: "निरोगी समाजाला चालना देण्यासाठी पौष्टिक आणि ताजी दुग्धजन्य उत्पादने प्रदान करणे." },
        { title: "शाश्वतता", description: "संकलन आणि उत्पादनामध्ये पर्यावरणास अनुकूल पद्धतींची अंमलबजावणी करणे." }
      ]
    },
    election: {
      tag: "सहकारी शासन",
      title: "निवडणूक कार्यक्रम",
      subtitle: "२०२४-२०२५",
      description: "पारदर्शक आणि न्याय्य शासन हा स्वाभिमानी ॲग्रो प्रॉडक्ट्सचा कणा आहे. आमच्या सहकारी निवडणूक प्रक्रियेबाबतच्या ताज्या घोषणा, वेळापत्रक आणि अहवालांशी अपडेट रहा.",
      documents: [
        { name: "वार्षिक अहवाल २०२५", size: "२.४ MB", type: "PDF" },
        { name: "निवडणूक वेळापत्रक २०२४-२५", size: "१.१ MB", type: "PDF" },
        { name: "उमेदवार यादी (मसुदा)", size: "८५० KB", type: "PDF" },
      ],
      importantDates: "महत्वाच्या तारखा",
      timeline: [
        { date: "१५ ऑक्टोबर, २०२४", title: "मतदार यादी प्रसिद्धी", status: "पूर्ण झाले" },
        { date: "०२ नोव्हेंबर, २०२४", title: "अर्ज भरणे", status: "प्रगतीपथावर" },
        { date: "२० नोव्हेंबर, २०२४", title: "अर्जांची छाननी", status: "येणारे" },
        { date: "०५ डिसेंबर, २०२४", title: "मतदानाचा दिवस", status: "येणारे" },
      ]
    }
  }
};

export const NAV_LINKS = [
  { nameKey: 'home', href: '/' },
  { nameKey: 'about', href: '/#about' },
  { nameKey: 'product', href: '/#products' },
  { nameKey: 'goals', href: '/#goals' },
  { nameKey: 'election', href: '/#election' },
  { nameKey: 'contact', href: '/#contact' },
];


export const HERO_SLIDES = [
  {
    id: 1,
    image: hero1,
  },
  {
    id: 2,
    image: hero2,
  },
  {
    id: 3,
    image: hero3,
  }
];

export const CONTACT_INFO = {
  socials: {
    instagram: "https://instagram.com/swabhimani_dairy",
    facebook: "#",
    twitter: "#"
  }
};
