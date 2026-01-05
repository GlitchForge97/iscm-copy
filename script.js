const darkModeToggle = document.getElementById('darkModeToggle');
const htmlElement = document.documentElement;


if (localStorage.getItem('darkMode') === 'enabled') {
    document.body.classList.add('dark-mode');
    darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
}

darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('darkMode', 'enabled');
        darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        localStorage.setItem('darkMode', 'disabled');
        darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
});





const languageToggle = document.getElementById('languageToggle');
let currentLanguage = localStorage.getItem('language') || 'en';

// Initialize language immediately
document.documentElement.lang = currentLanguage;


const translations = {
    en: {
        
        'nav-home': 'Home',
        'nav-about': 'About',
        'nav-academics': 'Academics',
        'nav-admission': 'Admission',
        'nav-results': 'Results',
        'nav-notice': 'Notice Board',
        'nav-gallery': 'Gallery',
        'nav-staff': 'Staff',
        'nav-contact': 'Contact',
        
        
        'notice-text': 'Admission for 2025-26 session is now OPEN! Limited seats available. Apply now at your nearest campus.',
        'notice-btn': 'Apply Now',
        
        
        'hero-title': 'Excellence in Education',
        'hero-subtitle': 'Shaping minds, building futures since 1965',
        'btn-apply': 'Apply Now',
        'btn-results': 'View Results',
        
        
        'quick-admission': 'Admission Info',
        'quick-admission-sub': 'Apply now for next session',
        'quick-results': 'SSC Results',
        'quick-results-sub': 'Check your SSC performance',
        'quick-contact': 'Contact Us',
        'quick-contact-sub': 'Get in touch today',
        
        
        'latest-updates': 'Latest Updates',
        'news-1': 'Admission for 2025-26 session is now open! Limited seats available.',
        'news-2': 'Congratulations! 1,549 students achieved GPA 5 in SSC 2025.',
        'news-3': 'Annual Sports 2025 scheduled for March 15-17. Registration open now!',
        'news-4': 'SSC Results 2025 published with 97.95% pass rate!',
        
        
        'about-title': 'About Ideal School & College',
        'about-desc': 'Founded in 1965, ISC has been a beacon of educational excellence for over 59 years. With three premier campuses in Dhaka (Motijheel, Banasree, Mugda), we serve 30,000+ students with a commitment to holistic development and academic rigor.',
        'learn-more': 'Learn More →',
        
        
        'feature-quality': 'Quality Education',
        'feature-staff': '300+ Expert Staff',
        'feature-infrastructure': 'Modern Infrastructure',
        
        
        'about-page-title': 'About ISC',
        'history-title': 'Our History',
        'history-text': 'Ideal School & College was founded on March 15, 1965 by the residents of Motijheel AGB Colony to provide quality education. Over nearly 60 years, we have grown from a single campus to a multi-campus institution serving over 30,000 students.',
        'history-text2': 'With a 98% board exam success rate, we continue to produce scholars and leaders who excel in academics and life.',
        'mission-title': 'Our Mission',
        'mission-text': 'To empower students with knowledge, skills, and values to excel in academics and life with integrity and responsibility.',
        'vision-title': 'Our Vision',
        'vision-text': 'Creating global citizens who contribute positively to society through innovation, integrity, and continuous learning.',
        'values-title': 'Our Values',
        'values-text': 'Excellence, Integrity, Innovation, Inclusivity, and Community responsibility guide every decision and action.',
        'campuses-title': 'Our Campuses',
        'motijheel': 'Motijheel Campus',
        'motijheel-sub': 'Est. 1965',
        'motijheel-desc': 'The flagship campus serving 15,000+ students with modern infrastructure and six major buildings.',
        'banasree': 'Banasree Campus',
        'banasree-sub': 'Modern Expansion',
        'banasree-desc': 'A growing center of excellence serving 10,000+ students with state-of-the-art facilities.',
        'mugda': 'Mugda Campus',
        'mugda-sub': 'Future Leaders',
        'mugda-desc': 'Our newest campus nurturing the next generation of scholars and innovators.',
        
        
        'academics-title': 'Academic Programs',
        'curriculum-title': 'Our Curriculum',
        'primary': 'Primary',
        'primary-grades': 'Grade 1-5',
        'bangla-english': 'Bangla & English Medium',
        'foundational': 'Foundational Skills',
        'co-curricular': 'Co-curricular Activities',
        'secondary': 'Secondary',
        'secondary-grades': 'Grade 6-10',
        'science-commerce': 'Science & Commerce',
        'board-prep': 'Board Preparation',
        'competitive': 'Competitive Exams',
        'higher-secondary': 'Higher Secondary',
        'higher-secondary-grades': 'Grade 11-12',
        'science-arts': 'Science, Arts, Commerce',
        'university-prep': 'University Prep',
        'specialized': 'Specialized Subjects',
        'subjects-offered': 'Subjects Offered',
        'subject-science': 'Science',
        'subject-science-list': 'Physics, Chemistry, Biology, Mathematics, ICT',
        'subject-arts': 'Arts',
        'subject-arts-list': 'History, Geography, Economics, Psychology',
        'subject-commerce': 'Commerce',
        'subject-commerce-list': 'Accounting, Business Studies, Economics',
        'subject-languages': 'Languages',
        'subject-languages-list': 'Bangla, English, Arabic',
        'performance-title': 'Academic Performance',
        'aplus-students': 'A+ Students (2024)',
        'board-rate': 'Board Pass Rate',
        'subject-masters': 'Subject Masters',
        'honors-students': 'Honors Students',
        
        
        'step-apply': 'Apply Online',
        'step-apply-desc': 'Submit your application through our portal with required documents',
        'step-test': 'Entrance Test',
        'step-test-desc': 'Pass the admission test based on your current class and subjects',
        'step-interview': 'Interview',
        'step-interview-desc': 'Attend personal interview with our admission panel',
        'step-enroll': 'Enrollment',
        'step-enroll-desc': 'Complete admission formalities and register for classes',
        
        
        'grade-1-3': 'Grade 1-3',
        'age-4-6': 'Age: 4-6 years | No entrance exam required',
        'grade-4-5': 'Grade 4-5',
        'age-7-9': 'Age: 7-9 years | Entrance test in Bangla & Math',
        'grade-6-8': 'Grade 6-8',
        'age-10-13': 'Age: 10-13 years | Entrance test & interview',
        'grade-9-12': 'Grade 9-12',
        'age-based': 'Based on previous results | Interview & assessment',
        
        
        'session-2025': '2025-26 Session',
        'admission-open': 'Admission for all classes is now open. Last date: May 31, 2025',
        'lottery-results': 'First Lottery Results',
        'lottery-text': 'Published on April 15, 2025. Confirmation deadline: April 30, 2025',
        'fee-structure': 'Fee Structure',
        'fee-text': 'Download fee details from the admission portal',
        'ready-join': 'Ready to Join ISC?',
        'apply-now': 'Apply Now',
        'download': 'Download Form',
        
        
        'breakdown-passed': 'Passed: 2,586 students',
        'breakdown-failed': 'Did Not Pass: 54 students',
        'breakdown-gpa5': 'GPA 5 Achievers: 1,549 students (59.8%)',
        'highlights-title': 'Key Highlights',
        'highlight-1': 'ISC ranks among top-performing schools in Dhaka Board 2025',
        'highlight-2': 'Nearly 60% of passed students achieved the highest grade (GPA 5)',
        'highlight-3': 'Consistent academic excellence with strong student preparation',
        'highlight-4': 'Board Exam (EIIN 108277) - Dhaka Board',
        
        
        'gallery-title': 'Events & Gallery',
        'festival': 'School Festival 2025',
        'festival-desc': 'Cultural extravaganza celebrating ISC\'s vibrant student community',
        'exam': 'Annual Exam 2025',
        'exam-desc': 'Assessment and evaluation showcasing student achievement',
        'sports': 'Annual Sports 2025',
        'sports-desc': 'Athletic competitions and inter-house events celebrating excellence',
        'bncc': 'BNCC Program',
        'bncc-desc': 'National Cadet Corps training developing discipline and leadership',
        'book-giveaway': 'Book Giveaway Program',
        'book-desc': 'Promoting literacy and knowledge sharing among students',
        'parade': 'Foundation Day Parade',
        'parade-desc': 'Grand procession celebrating ISC\'s legacy and achievement',
        'faculty': 'Teaching Faculty',
        'faculty-desc': 'Dedicated educators guiding student success across all disciplines',
        'staff-excellence': 'Staff Excellence',
        'staff-desc': 'Complete team of professionals dedicated to student welfare',
        
        
        'staff-title': 'Staff & Administration',
        'leadership': 'Leadership',
        'assistant-heads': 'Assistant Headmasters',
        'faculty-highlights': 'Faculty Highlights',
        'position-president': 'President',
        'bio-president': 'Visionary leader and former Ministry official guiding ISC\'s strategic direction',
        'position-principal': 'Acting Principal',
        'bio-principal': 'Dedicated educator leading academic excellence and student welfare',
        'teachers': '200+ Teachers',
        'teachers-desc': 'Dedicated educators with master\'s degrees and specialized training',
        'awards': 'Award Winners',
        'awards-desc': 'National and international award-winning faculty members',
        'experts': 'Subject Experts',
        'experts-desc': 'Specialized teachers in STEM, humanities, and languages',
        'mentors-title': 'Mentors & Guides',
        'mentors-desc': 'Committed to holistic development beyond academics',
        
        
        'contact-title': 'Contact Us',
        'live-visitors': 'Live Visitors Today',
        'total-visitors': 'Total Site Visitors',
        'inquiries': 'Inquiries Received',
        'avg-time': 'Avg. Time on Site',
        'motijheel-main': 'Motijheel Campus (Main)',
        'campus-hours': 'LIVE - Campus Hours: 7 AM - 4 PM',
        'mobile': 'Mobile Number',
        'phones': 'Phone Numbers',
        'email': 'Email',
        'campuses': 'All Campus Locations',
        'send-message': 'Send us a Message',
        'form-name': 'Your Name',
        'form-email': 'Your Email',
        'form-subject': 'Subject',
        'form-message': 'Your Message',
        'form-send': 'Send Message',
        'notice-admission-text': 'Applications are now open for all classes. Limited seats available. Last date: May 31, 2025. Apply through the admission portal.',
        'notice-admission-title': 'Admission Open for 2025-26 Session',
        'notice-ssc-title': 'SSC Results Published',
        'notice-ssc-text': 'All SSC results are now available in the Results Portal. Congratulations to all students on their outstanding performance!',
        'notice-sports-title': 'Annual Sports 2025 - Registration Open',
        'notice-sports-text': 'Annual Sports event will be held on March 15-17, 2025. Register your participation now! All students are encouraged to participate.',
        'notice-exam-title': 'Exam Schedule - Class 6 to 10',
        'notice-exam-text': 'Pre-test examination schedule has been published. Check the academic calendar for dates. Prepare well!',
        'notice-lottery-title': 'First Lottery Results Released',
        'notice-lottery-text': 'First lottery results are now published. Confirmation must be completed within 7 days. Check your status in the portal.',
        'notice-book-title': 'Book Festival 2024 - Gallery Updated',
        'notice-book-text': 'Photos from our Book Festival 2024 are now available in the Gallery. Relive the amazing event!',
        
        
        'admission-title': 'Admission Process',
        'step-1': 'Apply Online',
        'step-1-desc': 'Submit your application through our portal with required documents',
        'step-2': 'Entrance Test',
        'step-2-desc': 'Pass the admission test based on your current class and subjects',
        'step-3': 'Interview',
        'step-3-desc': 'Attend personal interview with our admission panel',
        'step-4': 'Enrollment',
        'step-4-desc': 'Complete admission formalities and register for classes',
        'eligibility-title': 'Eligibility Criteria',
        'notice-title': 'Important Notices',
        'ready-to-join': 'Ready to Join ISC?'
    },
    
    bn: {
        
        'nav-home': 'হোম',
        'nav-about': 'আমাদের সম্পর্কে',
        'nav-academics': 'একাডেমিক্স',
        'nav-admission': 'ভর্তি',
        'nav-results': 'ফলাফল',
        'nav-notice': 'নোটিস বোর্ড',
        'nav-gallery': 'গ্যালারি',
        'nav-staff': 'কর্মীবাহিনী',
        'nav-contact': 'যোগাযোগ',
        
        
        'notice-text': '২০২৫-২৬ সেশনের জন্য ভর্তি এখন খোলা! সীমিত আসন উপলব্ধ। আপনার নিকটতম ক্যাম্পাসে এখনই আবেদন করুন।',
        'notice-btn': 'এখনই আবেদন করুন',
        
        
        'hero-title': 'শিক্ষায় উৎকর্ষতা',
        'hero-subtitle': '১৯৬৫ থেকে মন গঠন এবং ভবিষ্যত নির্মাণ',
        'btn-apply': 'এখনই আবেদন করুন',
        'btn-results': 'ফলাফল দেখুন',
        
        
        'quick-admission': 'ভর্তি তথ্য',
        'quick-admission-sub': 'পরবর্তী সেশনের জন্য আবেদন করুন',
        'quick-results': 'এসএসসি ফলাফল',
        'quick-results-sub': 'আপনার এসএসসি পারফরম্যান্স চেক করুন',
        'quick-contact': 'আমাদের সাথে যোগাযোগ করুন',
        'quick-contact-sub': 'আজই যোগাযোগ করুন',
        
        
        'latest-updates': 'সর্বশেষ আপডেট',
        'news-1': '২০২৫-২৬ সেশনের জন্য ভর্তি এখন খোলা! সীমিত আসন উপলব্ধ।',
        'news-2': 'অভিনন্দন! ১,৫৪৯ শিক্ষার্থী এসএসসি ২০২৫ এ জিপিএ ৫ অর্জন করেছেন।',
        'news-3': 'বার্ষিক ক্রীড়া ২০২৫ মার্চ ১৫-১৭ তারিখে অনুষ্ঠিত হবে। এখনই নিবন্ধন খোলা!',
        'news-4': 'এসএসসি ফলাফল ২০২৫ ৯৭.৯৫% পাস রেট সহ প্রকাশিত!',
        
        
        'about-title': 'আইএসসি সম্পর্কে',
        'about-desc': '১৯৬৫ সালে প্রতিষ্ঠিত, আইএসসি প্রায় ৫৯ বছর ধরে শিক্ষায় উৎকর্ষতার দীপ্তি। ঢাকার তিনটি প্রধান ক্যাম্পাস (মতিঝিল, বনশ্রী, মুগদা) সহ, আমরা ৩০,০০০+ শিক্ষার্থীকে সেবা প্রদান করি সামগ্রিক উন্নয়ন এবং একাডেমিক কঠোরতার প্রতিশ্রুতি সহ।',
        'learn-more': 'আরও জানুন →',
        
        
        'feature-quality': 'মানসম্পন্ন শিক্ষা',
        'feature-staff': '৩০০+ বিশেষজ্ঞ কর্মীবাহিনী',
        'feature-infrastructure': 'আধুনিক অবকাঠামো',
        
        
        'about-page-title': 'আমাদের সম্পর্কে',
        'history-title': 'আমাদের ইতিহাস',
        'history-text': 'আইডিয়াল স্কুল ও কলেজ ১৫ মার্চ ১৯৬৫ সালে মতিঝিল এজিবি কলোনির বাসিন্দারা মানসম্পন্ন শিক্ষা প্রদানের জন্য প্রতিষ্ঠা করেন। প্রায় ৬০ বছরে আমরা একটি ক্যাম্পাস থেকে বহু-ক্যাম্পাস প্রতিষ্ঠানে পরিণত হয়েছি যা ৩০,০০০+ শিক্ষার্থীদের সেবা করে।',
        'history-text2': '৯৮% বোর্ড পরীক্ষার সাফল্যের হার সহ, আমরা বিদ্বান এবং নেতা তৈরি করে চলেছি যারা একাডেমিক্স এবং জীবনে উৎকর্ষ অর্জন করে।',
        'mission-title': 'আমাদের মিশন',
        'mission-text': 'শিক্ষার্থীদের জ্ঞান, দক্ষতা এবং মূল্যবোধ দিয়ে সজ্জিত করা যাতে তারা সততা এবং দায়িত্বশীলতার সাথে একাডেমিক্স এবং জীবনে উৎকর্ষ লাভ করতে পারে।',
        'vision-title': 'আমাদের দৃষ্টিভঙ্গি',
        'vision-text': 'বৈশ্বিক নাগরিক তৈরি করা যারা উদ্ভাবন, সততা এবং ক্রমাগত শেখার মাধ্যমে সমাজে ইতিবাচক অবদান রাখে।',
        'values-title': 'আমাদের মূল্যবোধ',
        'values-text': 'উৎকর্ষতা, সততা, উদ্ভাবন, অন্তর্ভুক্তি এবং সম্প্রদায়ের দায়িত্ব প্রতিটি সিদ্ধান্ত এবং পদক্ষেপকে গাইড করে।',
        'campuses-title': 'আমাদের ক্যাম্পাস',
        'motijheel': 'মতিঝিল ক্যাম্পাস',
        'motijheel-sub': 'প্রতিষ্ঠিত ১৯৬৫',
        'motijheel-desc': '১৫,০০০+ শিক্ষার্থীকে সেবা করা প্রধান ক্যাম্পাস আধুনিক অবকাঠামো এবং ছয়টি প্রধান ভবন সহ।',
        'banasree': 'বনশ্রী ক্যাম্পাস',
        'banasree-sub': 'আধুনিক সম্প্রসারণ',
        'banasree-desc': '১০,০০০+ শিক্ষার্থীকে সেবা করা উৎকর্ষতার ক্রমবর্ধমান কেন্দ্র অত্যাধুনিক সুবিধা সহ।',
        'mugda': 'মুগদা ক্যাম্পাস',
        'mugda-sub': 'ভবিষ্যতের নেতা',
        'mugda-desc': 'আমাদের নতুনতম ক্যাম্পাস পরবর্তী প্রজন্মের বিদ্বান এবং উদ্ভাবকদের লালন করে।',
        
        
        'academics-title': 'একাডেমিক প্রোগ্রাম',
        'curriculum-title': 'আমাদের পাঠ্যক্রম',
        'primary': 'প্রাথমিক',
        'primary-grades': 'গ্রেড ১-৫',
        'secondary': 'মাধ্যমিক',
        'secondary-grades': 'গ্রেড ৬-১০',
        'higher-secondary': 'উচ্চতর মাধ্যমিক',
        'higher-secondary-grades': 'গ্রেড ১১-১২',
        'performance-title': 'একাডেমিক পারফরম্যান্স',
        'bangla-english': 'বাংলা ও ইংরেজি মাধ্যম',
        'foundational': 'ভিত্তিগত দক্ষতা',
        'co-curricular': 'সহ-পাঠ্যক্রমিক কার্যক্রম',
        'science-commerce': 'বিজ্ঞান ও বাণিজ্য',
        'board-prep': 'বোর্ড প্রস্তুতি',
        'competitive': 'প্রতিযোগিতামূলক পরীক্ষা',
        'science-arts': 'বিজ্ঞান, শিল্প, বাণিজ্য',
        'university-prep': 'বিশ্ববিদ্যালয় প্রস্তুতি',
        'specialized': 'বিশেষায়িত বিষয়',
        'subjects-offered': 'অফার করা বিষয়',
        'subject-science': 'বিজ্ঞান',
        'subject-science-list': 'পদার্থবিজ্ঞান, রসায়ন, জীববিজ্ঞান, গণিত, আইসিটি',
        'subject-arts': 'শিল্প',
        'subject-arts-list': 'ইতিহাস, ভূগোল, অর্থনীতি, মনোবিজ্ঞান',
        'subject-commerce': 'বাণিজ্য',
        'subject-commerce-list': 'হিসাববিজ্ঞান, ব্যবসায়িক অধ্যয়ন, অর্থনীতি',
        'subject-languages': 'ভাষা',
        'subject-languages-list': 'বাংলা, ইংরেজি, আরবি',
        'aplus-students': 'এ+ শিক্ষার্থী (২০২৪)',
        'board-rate': 'বোর্ড পাস রেট',
        'subject-masters': 'বিষয় বিশেষজ্ঞ',
        'honors-students': 'সম্মানিত শিক্ষার্থী',
        'step-apply': 'অনলাইনে আবেদন করুন',
        'step-apply-desc': 'প্রয়োজনীয় নথিসহ আমাদের পোর্টালের মাধ্যমে আপনার আবেদন জমা দিন',
        'step-test': 'ভর্তি পরীক্ষা',
        'step-test-desc': 'আপনার বর্তমান শ্রেণী এবং বিষয়ের উপর ভিত্তি করে ভর্তি পরীক্ষায় উত্তীর্ণ হন',
        'step-interview': 'সাক্ষাৎকার',
        'step-interview-desc': 'আমাদের ভর্তি প্যানেলের সাথে ব্যক্তিগত সাক্ষাৎকারে যোগ দিন',
        'step-enroll': 'নিবন্ধন',
        'step-enroll-desc': 'ভর্তি আনুষ্ঠানিকতা সম্পূর্ণ করুন এবং ক্লাসের জন্য নিবন্ধন করুন',
        'grade-1-3': 'গ্রেড ১-৩',
        'age-4-6': 'বয়স: ৪-৬ বছর | কোন ভর্তি পরীক্ষা নেই',
        'grade-4-5': 'গ্রেড ৪-৫',
        'age-7-9': 'বয়স: ৭-৯ বছর | বাংলা ও গণিতে ভর্তি পরীক্ষা',
        'grade-6-8': 'গ্রেড ৬-৮',
        'age-10-13': 'বয়স: ১০-১৩ বছর | ভর্তি পরীক্ষা এবং সাক্ষাৎকার',
        'grade-9-12': 'গ্রেড ৯-১২',
        'age-based': 'পূর্ববর্তী ফলাফলের উপর ভিত্তি করে | সাক্ষাৎকার এবং মূল্যায়ন',
        'session-2025': '২০২৫-২৬ সেশন',
        'admission-open': 'সকল শ্রেণির জন্য ভর্তি এখন খোলা। শেষ তারিখ: ৩১ মে, ২০২৫',
        'lottery-results': 'প্রথম লটারি ফলাফল',
        'lottery-text': '১৫ এপ্রিল, ২০২৫ এ প্রকাশিত। নিশ্চিতকরণের শেষ তারিখ: ৩০ এপ্রিল, ২০২৫',
        'fee-structure': 'ফি কাঠামো',
        'fee-text': 'ভর্তি পোর্টাল থেকে ফি বিবরণ ডাউনলোড করুন',
        'ready-join': 'আইএসসিতে যোগ দিতে প্রস্তুত?',
        'apply-now': 'এখনই আবেদন করুন',
        'download': 'ফর্ম ডাউনলোড করুন',
        'breakdown-passed': 'উত্তীর্ণ: ২,৫৮৬ শিক্ষার্থী',
        'breakdown-failed': 'উত্তীর্ণ হননি: ৫৪ শিক্ষার্থী',
        'breakdown-gpa5': 'জিপিএ ৫ অর্জনকারী: ১,৫৪৯ শিক্ষার্থী (৫৯.৮%)',
        'highlights-title': 'মূল হাইলাইট',
        'highlight-1': 'আইএসসি ২০২৫ সালে ঢাকা বোর্ডের শীর্ষ পারফরম্যান্সকারী স্কুলগুলির মধ্যে রয়েছে',
        'highlight-2': 'উত্তীর্ণ শিক্ষার্থীদের প্রায় ৬০% সর্বোচ্চ গ্রেড (জিপিএ ৫) অর্জন করেছে',
        'highlight-3': 'শক্তিশালী শিক্ষার্থী প্রস্তুতির সাথে সামঞ্জস্যপূর্ণ একাডেমিক উৎকর্ষতা',
        'highlight-4': 'বোর্ড পরীক্ষা (ईआईएन १०८२७७) - ঢাকা বোর্ড',
        'gallery-title': 'ইভেন্ট ও গ্যালারি',
        'festival': 'স্কুল উৎসব ২০২৫',
        'festival-desc': 'আইএসএর প্রাণবন্ত শিক্ষার্থী সম্প্রদায় উদযাপন করে সাংস্কৃতিক জমায়েত',
        'exam': 'বার্ষিক পরীক্ষা ২০২৫',
        'exam-desc': 'শিক্ষার্থীর অর্জন প্রদর্শন করে মূল্যায়ন এবং মূল্যায়ন',
        'sports': 'বার্ষিক ক্রীড়া ২০২৫',
        'sports-desc': 'উৎকর্ষতা উদযাপন করে ক্রীড়া প্রতিযোগিতা এবং আন্তঃহাউস ইভেন্ট',
        'bncc': 'বিএনসিসি প্রোগ্রাম',
        'bncc-desc': 'শৃঙ্খলা এবং নেতৃত্ব বিকাশ করে জাতীয় ক্যাডেট কর্পস প্রশিক্ষণ',
        'book-giveaway': 'বই বিতরণ প্রোগ্রাম',
        'book-desc': 'শিক্ষার্থীদের মধ্যে সাক্ষরতা এবং জ্ঞান ভাগাভাগি প্রচার করা',
        'parade': 'প্রতিষ্ঠা দিবস প্যারেড',
        'parade-desc': 'আইএসএর উত্তরাধিকার এবং অর্জন উদযাপন করে মহা মিছিল',
        'faculty': 'শিক্ষাবিদ দল',
        'faculty-desc': 'সকল শাখায় শিক্ষার্থীর সাফল্য গাইড করে নিবেদিত শিক্ষক',
        'staff-excellence': 'কর্মীবাহিনী উৎকর্ষতা',
        'staff-desc': 'শিক্ষার্থী কল্যাণে নিবেদিত পেশাদারদের সম্পূর্ণ দল',
        'position-president': 'সভাপতি',
        'bio-president': 'আইএসএর কৌশলগত দিকনির্দেশনা গাইড করে দূরদর্শী নেতা এবং প্রাক্তন মন্ত্রণালয় কর্মচারী',
        'position-principal': 'অভিনয় প্রধানপ্রশিক্ষক',
        'bio-principal': 'একাডেমিক উৎকর্ষতা এবং শিক্ষার্থী কল্যাণ নেতৃত্ব করে নিবেদিত শিক্ষক',
        'teachers': '২০৯+ শিক্ষক',
        'teachers-desc': 'মাস্টার ডিগ্রি এবং বিশেষায়িত প্রশিক্ষণ সহ নিবেদিত শিক্ষক',
        'awards': 'পুরস্কার বিজয়ী',
        'awards-desc': 'জাতীয় এবং আন্তর্জাতিক পুরস্কার বিজয়ী ফ্যাকাল্টি সদস্য',
        'experts': 'বিষয় বিশেষজ্ঞ',
        'experts-desc': 'বিজ্ঞান, মানবিকী এবং ভাষায় বিশেষায়িত শিক্ষক',
        'mentors-title': 'পরামর্শদাতা এবং গাইড',
        'mentors-desc': 'একাডেমিক্সের বাইরে সামগ্রিক উন্নয়নে প্রতিশ্রুতিবদ্ধ',
        'mobile': 'মোবাইল নম্বর',
        'phones': 'ফোন নম্বর',
        'email': 'ইমেইল',
        'campuses': 'সমস্ত ক্যাম্পাস অবস্থান',
        'send-message': 'আমাদের একটি বার্তা পাঠান',
        'form-name': 'আপনার নাম',
        'form-email': 'আপনার ইমেইল',
        'form-subject': 'বিষয়',
        'form-message': 'আপনার বার্তা',
        'form-send': 'বার্তা পাঠান',
        'notice-admission-text': 'সকল শ্রেণির জন্য আবেদন এখন খোলা। সীমিত আসন উপলব্ধ। শেষ তারিখ: ৩১ মে, ২০২৫। ভর্তি পোর্টালের মাধ্যমে আবেদন করুন।',
        'notice-admission-title': '২০২৫-২৬ সেশনের জন্য ভর্তি খোলা',
        'notice-ssc-title': 'এসএসসি ফলাফল প্রকাশিত',
        'notice-ssc-text': 'সমস্ত এসএসসি ফলাফল এখন ফলাফল পোর্টালে উপলব্ধ। তাদের ব্যতিক্রমী কর্মক্ষমতার উপর সমস্ত শিক্ষার্থীদের অভিনন্দন!',
        'notice-sports-title': 'বার্ষিক ক্রীড়া ২০২৫ - নিবন্ধন খোলা',
        'notice-sports-text': 'বার্ষিক ক্রীড়া ইভেন্ট ১৫-১৭ মার্চ, ২০২৫ এ অনুষ্ঠিত হবে। এখনই আপনার অংশগ্রহণ নিবন্ধন করুন! সমস্ত শিক্ষার্থীদের অংশগ্রহণ করতে উৎসাহিত করা হয়।',
        'notice-exam-title': 'পরীক্ষার সময়সূচী - শ্রেণী ৬ থেকে ১০',
        'notice-exam-text': 'প্রাক-পরীক্ষার সময়সূচী প্রকাশিত হয়েছে। তারিখের জন্য একাডেমিক ক্যালেন্ডার চেক করুন। ভালো প্রস্তুতি!',
        'notice-lottery-title': 'প্রথম লটারি ফলাফল প্রকাশিত',
        'notice-lottery-text': 'প্রথম লটারি ফলাফল এখন প্রকাশিত। নিশ্চিতকরণ ৭ দিনের মধ্যে সম্পন্ন করতে হবে। পোর্টালে আপনার স্থিতি পরীক্ষা করুন।',
        'notice-book-title': 'বই উৎসব ২০২৪ - গ্যালারি আপডেট',
        'notice-book-text': 'আমাদের বই উৎসব ২০২৪ এর ছবি এখন গ্যালারিতে উপলব্ধ। আশ্চর্যজনক ইভেন্ট পুনরায় জীবন্ত করুন!',
        
        
        'admission-title': 'ভর্তি প্রক্রিয়া',
        'step-1': 'অনলাইনে আবেদন করুন',
        'step-1-desc': 'আমাদের পোর্টালের মাধ্যমে প্রয়োজনীয় নথি সহ আপনার আবেদন জমা দিন',
        'step-2': 'ভর্তি পরীক্ষা',
        'step-2-desc': 'আপনার বর্তমান শ্রেণি এবং বিষয়ের উপর ভিত্তি করে ভর্তি পরীক্ষায় উত্তীর্ণ হন',
        'step-3': 'সাক্ষাৎকার',
        'step-3-desc': 'আমাদের ভর্তি প্যানেলের সাথে ব্যক্তিগত সাক্ষাৎকারে উপস্থিত হন',
        'step-4': 'নথিভুক্তি',
        'step-4-desc': 'ভর্তি আনুষ্ঠানিকতা সম্পন্ন করুন এবং ক্লাসের জন্য নিবন্ধন করুন',
        'eligibility-title': 'যোগ্যতার মানদণ্ড',
        'notice-title': 'গুরুত্বপূর্ণ নোটিস',
        'ready-to-join': 'আইএসসিতে যোগ দিতে প্রস্তুত?',
        'download-form': 'ফর্ম ডাউনলোড করুন',
        
        
        'results-title': 'ফলাফল ও বিশ্লেষণ',
        'search-placeholder': 'শিক্ষার্থী আইডি প্রবেশ করুন (যেমন, MU000001)',
        'search-btn': 'ফলাফল অনুসন্ধান করুন',
        'ssc-analysis': 'এসএসসি ফলাফল ২০২৫ - পারফরম্যান্স বিশ্লেষণ',
        'total-examinees': 'মোট পরীক্ষার্থী',
        'appeared': 'উপস্থিত',
        'passed': 'উত্তীর্ণ',
        'pass-rate': 'পাস রেট',
        'gpa5-achievers': 'জিপিএ ৫ অর্জনকারী',
        'top-performers': 'শীর্ষ পারফর্মার ২০২৫',
        
        
        'notice-board-title': 'নোটিস বোর্ড',
        'notice-all': 'সব',
        'notice-academic': 'একাডেমিক',
        'notice-admission': 'ভর্তি',
        'notice-event': 'ইভেন্ট',
        
        
        'gallery-title': 'ইভেন্ট ও গ্যালারি',
        
        
        'staff-title': 'কর্মীবাহিনী ও প্রশাসন',
        'leadership': 'নেতৃত্ব',
        'assistant-heads': 'সহকারী প্রধানমাস্টার',
        'faculty-highlights': 'ফ্যাকাল্টি হাইলাইটস',
        'teachers-count': '২০০+ শিক্ষক',
        'award-winners': 'পুরস্কার বিজয়ী',
        'subject-experts': 'বিষয় বিশেষজ্ঞ',
        'mentors': 'পরামর্শদাতা ও গাইড',
        
        
        'contact-title': 'আমাদের সাথে যোগাযোগ করুন',
        'live-visitors': 'আজকের লাইভ দর্শক',
        'total-visitors': 'মোট সাইট দর্শক',
        'inquiries': 'প্রাপ্ত অনুসন্ধান',
        'avg-time': 'গড় সাইটে সময়',
        'motijheel-main': 'মতিঝিল ক্যাম্পাস (প্রধান)',
        'campus-hours': 'লাইভ - ক্যাম্পাস সময়: সকাল ৭টা - বিকাল ৪টা',
        'mobile-number': 'মোবাইল নম্বর',
        'phone-numbers': 'ফোন নম্বর',
        'email': 'ইমেইল',
        'all-campuses': 'সব ক্যাম্পাস অবস্থান',
        'send-message': 'আমাদের একটি বার্তা পাঠান',
        'your-name': 'আপনার নাম',
        'your-email': 'আপনার ইমেইল',
        'subject': 'বিষয়',
        'your-message': 'আপনার বার্তা',
        'send-btn': 'বার্তা পাঠান',
        
        
        'footer-about': 'আমাদের সম্পর্কে',
        'footer-about-text': 'আইডিয়াল স্কুল ও কলেজ, ১৯৬৫ সালে প্রতিষ্ঠিত, শিক্ষায় উৎকর্ষতার জন্য প্রতিশ্রুতিবদ্ধ। ৩০,০০০+ শিক্ষার্থী এবং ৩০০+ কর্মীবাহিনী সহ ৩টি ক্যাম্পাস জুড়ে, আমরা আগামীর নেতা তৈরি করি।',
        'quick-links': 'দ্রুত লিংক',
        'resources': 'সম্পদ',
        'contact-info': 'যোগাযোগ তথ্য',
        'copyright': '© ২০২৫ আইডিয়াল স্কুল ও কলেজ। সমস্ত অধিকার সংরক্ষিত। | শিক্ষায় উৎকর্ষতার জন্য ❤️ দিয়ে তৈরি'
    }
};


function t(key) {
    return translations[currentLanguage][key] || translations['en'][key] || key;
}


function updateLanguage() {
    const langBtn = document.querySelector('.lang-text');
    langBtn.textContent = currentLanguage === 'en' ? 'English' : 'বাংলা';
    
    
    document.documentElement.lang = currentLanguage;
    
    
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        element.textContent = t(key);
        // Reset gradient flag so it can be reapplied
        element.dataset.gradientApplied = false;
    });
    
    
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        element.placeholder = t(key);
    });
    
    // Reapply gradient animation after language update
    initGradientText();
}

function toggleLanguage() {
    currentLanguage = currentLanguage === 'en' ? 'bn' : 'en';
    updateLanguage();
}


window.addEventListener('load', () => {
    updateLanguage();
});

// Also call on DOM ready for faster initial render
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        updateLanguage();
    });
} else {
    updateLanguage();
}

if (languageToggle) {
    languageToggle.addEventListener('click', () => {
        
        currentLanguage = currentLanguage === 'en' ? 'bn' : 'en';
        localStorage.setItem('language', currentLanguage);
        updateLanguage();
    });
}


function showPage(pageName) {
    
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        if (page.classList.contains('active')) {
            page.classList.remove('active');
            // Allow animation to complete
        }
    });

    
    const selectedPage = document.getElementById(pageName);
    if (selectedPage) {
        // Add fade-in animation
        selectedPage.style.animation = 'none';
        // Trigger reflow to restart animation
        void selectedPage.offsetWidth;
        selectedPage.style.animation = '';
        selectedPage.classList.add('active');
        
        // Smooth scroll to top
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => link.classList.remove('active'));
    const activeLink = document.querySelector(`[data-page="${pageName}"]`);
    if (activeLink) activeLink.classList.add('active');

    
    const navMenu = document.getElementById('navMenu');
    const hamburger = document.getElementById('hamburger');
    navMenu.classList.remove('active');
    hamburger.classList.remove('active');
    document.body.style.overflow = 'auto';
}


document.querySelectorAll('[data-page]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const pageName = link.getAttribute('data-page');
        showPage(pageName);
    });
});


const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger?.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
    
    // Prevent body scroll when menu is open
    if (navMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
});


navMenu?.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
});

// Touch handling for mobile menu
let touchStartX = 0;
let touchEndX = 0;

function handleGesture() {
    if (touchEndX < touchStartX - 50) {
        // Swiped left - close menu if open
        if (navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }
}

document.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
}, false);

document.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleGesture();
}, false);

// Close menu on outside click
document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('active') && 
        !navMenu.contains(e.target) && 
        !hamburger.contains(e.target)) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Premium Magnetic Effect for Interactive Elements
function initMagneticEffect() {
    const magneticElements = document.querySelectorAll('.quick-card, .stat-card, .campus-card, .mv-card, .btn');
    
    magneticElements.forEach(element => {
        let mouseX = 0;
        let mouseY = 0;
        
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            mouseX = e.clientX - centerX;
            mouseY = e.clientY - centerY;
            
            const distance = Math.sqrt(mouseX * mouseX + mouseY * mouseY);
            const maxDistance = 150;
            
            if (distance < maxDistance) {
                const strength = (1 - distance / maxDistance) * 15;
                element.style.transform = `translate(${mouseX * strength * 0.02}px, ${mouseY * strength * 0.02}px)`;
            }
        });
        
        element.addEventListener('mouseleave', () => {
            element.style.transform = '';
        });
    });
}

// Parallax Effect for Hero Section
function initParallax() {
    const hero = document.querySelector('.hero-section');
    const blobs = document.querySelectorAll('.blob');
    
    if (hero) {
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            blobs.forEach((blob, index) => {
                const speed = 0.5 + index * 0.1;
                blob.style.transform = `translateY(${scrollY * speed}px)`;
            });
        });
    }
}

// Text Gradient Animation
function initGradientText() {
    const gradientElements = document.querySelectorAll('.page-title, .hero-title');
    
    gradientElements.forEach(element => {
        const text = element.textContent;
        const words = text.split(' ');
        
        // Only apply effect if not already applied
        if (!element.dataset.gradientApplied) {
            element.innerHTML = words.map((word, wordIndex) => {
                const characters = word.split('');
                const wordSpans = characters.map((char, charIndex) => {
                    const totalDelay = (wordIndex * characters.length + charIndex) * 0.02;
                    return `<span style="animation: blurIn 0.8s ease ${totalDelay}s both; display: inline-block;">${char}</span>`;
                }).join('');
                return wordSpans;
            }).join('<span style="display: inline-block; width: 0.3em;"></span>');
            element.dataset.gradientApplied = true;
        }
    });
}

// Scroll-triggered animations with stagger
function initStaggerAnimation() {
    const cards = document.querySelectorAll('.quick-card, .stat-card, .campus-card, .mv-card, .curriculum-card');
    
    cards.forEach((card, index) => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.animation = 'floatUp 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards';
                    }, index * 100);
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '50px'
        });
        
        observer.observe(card);
    });
}

// Smooth scroll animation enhancement
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// Initialize all premium effects
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        initMagneticEffect();
        initParallax();
        initGradientText();
        initStaggerAnimation();
        initSmoothScroll();
    }, 100);
});


function animateCounters() {
    const statCards = document.querySelectorAll('.stat-card');
    
    statCards.forEach(card => {
        const target = parseInt(card.getAttribute('data-target'));
        const counter = card.querySelector('.counter');
        let current = 0;
        
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                counter.textContent = target.toLocaleString();
                clearInterval(timer);
            } else {
                counter.textContent = Math.floor(current).toLocaleString();
            }
        }, 30);
    });
}


const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            observer.unobserve(entry.target);
        }
    });
});

const statsContainer = document.querySelector('.stats-container');
if (statsContainer) {
    observer.observe(statsContainer);
}


function searchResults() {
    const studentId = document.getElementById('studentId').value.trim();
    const resultsDisplay = document.getElementById('resultsDisplay');
    
    if (!studentId) {
        resultsDisplay.innerHTML = '<p style="color: var(--text-light); text-align: center;">Please enter a student ID</p>';
        return;
    }

    
    const mockData = {
        'MU000001': {
            name: 'Ahmed Hassan',
            class: 'Class 10',
            gpa: '4.95',
            subjects: [
                { name: 'Bangla', grade: 'A+', marks: '95' },
                { name: 'English', grade: 'A', marks: '88' },
                { name: 'Mathematics', grade: 'A+', marks: '97' },
                { name: 'Science', grade: 'A', marks: '90' },
                { name: 'Social Studies', grade: 'A+', marks: '92' }
            ]
        },
        'MU000002': {
            name: 'Fatima Akter',
            class: 'Class 10',
            gpa: '4.97',
            subjects: [
                { name: 'Bangla', grade: 'A+', marks: '98' },
                { name: 'English', grade: 'A+', marks: '96' },
                { name: 'Mathematics', grade: 'A+', marks: '99' },
                { name: 'Science', grade: 'A+', marks: '97' },
                { name: 'Social Studies', grade: 'A+', marks: '95' }
            ]
        },
        'MU000003': {
            name: 'Tasnima Islam',
            class: 'HSC',
            gpa: '4.93',
            subjects: [
                { name: 'Physics', grade: 'A+', marks: '94' },
                { name: 'Chemistry', grade: 'A', marks: '89' },
                { name: 'Biology', grade: 'A+', marks: '93' },
                { name: 'Mathematics', grade: 'A+', marks: '96' },
                { name: 'English', grade: 'A', marks: '87' }
            ]
        }
    };

    const student = mockData[studentId];
    
    if (!student) {
        resultsDisplay.innerHTML = `<p style="color: var(--text-light); text-align: center; padding: 2rem;">Student ID "${studentId}" not found. Try: MU000001, MU000002, or MU000003</p>`;
        return;
    }

    let html = `
        <div class="analytics-card" style="max-width: 600px; margin: 2rem auto;">
            <h4 style="color: var(--accent); margin-bottom: 1rem;">${student.name}</h4>
            <div style="text-align: left; margin-bottom: 1.5rem;">
                <p class="stat"><strong>Class:</strong> ${student.class}</p>
                <p class="stat"><strong>Overall GPA:</strong> <span style="color: var(--accent); font-size: 1.2rem;">${student.gpa}/5.0</span></p>
            </div>
            <h5 style="color: var(--text-dark); margin: 1.5rem 0;">Subject Wise Results:</h5>
            <div style="display: grid; gap: 0.8rem;">
    `;

    student.subjects.forEach(subject => {
        html += `
            <div style="display: flex; justify-content: space-between; padding: 0.8rem; background: var(--secondary); border-radius: 8px; border-left: 4px solid var(--accent);">
                <span style="font-weight: 600;">${subject.name}</span>
                <span style="color: var(--accent); font-weight: 700;">${subject.grade} (${subject.marks}%)</span>
            </div>
        `;
    });

    html += `
            </div>
        </div>
    `;

    resultsDisplay.innerHTML = html;
}


function filterNotices(category) {
    const noticeCards = document.querySelectorAll('.notice-card');
    const filterButtons = document.querySelectorAll('.filter-btn');

    
    filterButtons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    
    noticeCards.forEach(card => {
        if (category === 'all') {
            card.style.display = 'block';
            card.style.animation = 'slideInUp 0.6s ease';
        } else {
            const cardCategory = card.getAttribute('data-category');
            if (cardCategory === category) {
                card.style.display = 'block';
                card.style.animation = 'slideInUp 0.6s ease';
            } else {
                card.style.display = 'none';
            }
        }
    });
}


const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        
        const formData = new FormData(contactForm);
        
        
        const successMsg = document.createElement('div');
        successMsg.style.cssText = `
            background: linear-gradient(135deg, var(--accent), var(--accent-dark));
            color: white;
            padding: 1.5rem;
            border-radius: 12px;
            text-align: center;
            margin-top: 2rem;
            animation: slideInUp 0.6s ease;
        `;
        successMsg.innerHTML = `
            <h4>✓ Message Sent Successfully!</h4>
            <p>Thank you for contacting ISC. We'll get back to you soon.</p>
        `;
        
        contactForm.parentElement.appendChild(successMsg);
        contactForm.reset();
        
        
        setTimeout(() => {
            successMsg.style.animation = 'fadeOut 0.6s ease forwards';
            setTimeout(() => successMsg.remove(), 600);
        }, 5000);
    });
}


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});


const scrollElements = document.querySelectorAll('[class*="card"], [class*="grid"]');
const elementInView = (el, dividend = 1.25) => {
    const elementTop = el.getBoundingClientRect().top;
    return elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend;
};

const displayScrollElement = (element) => {
    element.classList.add('animate');
};

const handleScrollAnimation = () => {
    scrollElements.forEach((element) => {
        if (elementInView(element, 1.25)) {
            displayScrollElement(element);
        }
    });
};

// Run on initial load
handleScrollAnimation();

// Debounced scroll listener for better performance
let scrollTimeout;
window.addEventListener('scroll', () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
        handleScrollAnimation();
    }, 50);
});

// Enhanced navbar shadow on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = 'var(--shadow-lg)';
    } else {
        navbar.style.boxShadow = 'var(--shadow-md)';
    }
});



function animateCounter(element, target) {
    let current = 0;
    const increment = target / 100;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current).toLocaleString();
    }, 30);
}


function initializeVisitorsCounter() {
    const visitorElements = document.querySelectorAll('.counter-live');
    const counters = [
        { element: visitorElements[0], target: 12847 },
        { element: visitorElements[1], target: 2564890 }
    ];
    
    counters.forEach(counter => {
        if (counter.element) {
            setTimeout(() => {
                animateCounter(counter.element, counter.target);
            }, 500);
        }
    });
}


function updateAverageTime() {
    const avgTimeElement = document.getElementById('avgTime');
    if (avgTimeElement) {
        const minutes = Math.floor(Math.random() * 6) + 2;
        const seconds = Math.floor(Math.random() * 60);
        avgTimeElement.textContent = `${minutes}m ${seconds}s`;
        
        
        setInterval(() => {
            const minutes = Math.floor(Math.random() * 6) + 2;
            const seconds = Math.floor(Math.random() * 60);
            avgTimeElement.textContent = `${minutes}m ${seconds}s`;
        }, 30000);
    }
}


function initializeAdvancedFeatures() {
    initializeVisitorsCounter();
    updateAverageTime();
}


window.addEventListener('load', () => {
    initializeAdvancedFeatures();
});


showPage('home');

console.log('✨ Premium Website Loaded Successfully!');
