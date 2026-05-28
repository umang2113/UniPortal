// Central & State Universities Admission Hub - Application logic

// 1. Universities Database (Central & State)
const universities = [
    {
        id: "du",
        name: "University of Delhi",
        shortName: "DU",
        type: "central",
        state: "Delhi",
        website: "https://www.du.ac.in",
        admissionUrl: "https://admission.uod.ac.in",
        ugAdmissionUrl: "https://admission.uod.ac.in",
        pgAdmissionUrl: "https://admission.uod.ac.in/?PG-Admissions",
        status: "open",
        courses: [
            { name: "B.A", exam: "CUET-UG" },
            { name: "B.Sc", exam: "CUET-UG" },
            { name: "B.Com", exam: "CUET-UG" },
            { name: "B.Tech", exam: "JEE Main" },
            { name: "M.A", exam: "CUET-PG" },
            { name: "M.Sc", exam: "CUET-PG" },
            { name: "M.Com", exam: "CUET-PG" },
            { name: "MBA", exam: "CAT" },
            { name: "Law", exam: "CUET-PG" },
            { name: "Ph.D", exam: "UGC-NET" }
        ],
        helpline: {
            phone: "+91-11-27006900",
            email: "undergrad@admissions.du.ac.in",
            helpdesk: "https://admission.uod.ac.in/?Contact-Us"
        },
        description: "One of India's premier institutions of higher learning, renowned for its high standards in teaching and research, housing eminent colleges like St. Stephen's, SRCC, and Hindu College.",
        colorGradient: "from-red-500 to-pink-600"
    },
    {
        id: "jnu",
        name: "Jawaharlal Nehru University",
        shortName: "JNU",
        type: "central",
        state: "Delhi",
        website: "https://www.jnu.ac.in",
        admissionUrl: "https://jnueee.jnu.ac.in",
        ugAdmissionUrl: "https://jnueee.jnu.ac.in",
        pgAdmissionUrl: "https://jnueee.jnu.ac.in",
        status: "open",
        courses: [
            { name: "B.A", exam: "CUET-UG" },
            { name: "B.Tech", exam: "JEE Main" },
            { name: "M.A", exam: "CUET-PG" },
            { name: "M.Sc", exam: "CUET-PG" },
            { name: "MCA", exam: "CUET-PG" },
            { name: "MBA", exam: "CAT" },
            { name: "Ph.D", exam: "UGC-NET" }
        ],
        helpline: {
            phone: "+91-11-26742675",
            email: "admissions@mail.jnu.ac.in",
            helpdesk: "https://www.jnu.ac.in/admissions"
        },
        description: "World-famous for its leading research and teaching in humanities, social sciences, international relations, and sciences. JNU has consistently ranked among the top Indian universities.",
        colorGradient: "from-blue-600 to-indigo-700"
    },
    {
        id: "bhu",
        name: "Banaras Hindu University",
        shortName: "BHU",
        type: "central",
        state: "Uttar Pradesh",
        website: "https://www.bhu.ac.in",
        admissionUrl: "https://bhuonline.in",
        ugAdmissionUrl: "https://bhuonline.in",
        pgAdmissionUrl: "https://bhuonline.in/pg-admission.html",
        status: "open",
        courses: [
            { name: "B.A", exam: "CUET-UG" },
            { name: "B.Sc", exam: "CUET-UG" },
            { name: "B.Com", exam: "CUET-UG" },
            { name: "B.Tech", exam: "JEE Advanced" },
            { name: "M.A", exam: "CUET-PG" },
            { name: "M.Sc", exam: "CUET-PG" },
            { name: "M.Com", exam: "CUET-PG" },
            { name: "MBA", exam: "CAT/CUET-PG" },
            { name: "MCA", exam: "CUET-PG" },
            { name: "Law", exam: "CUET-PG" },
            { name: "Agriculture", exam: "CUET-UG" },
            { name: "Ph.D", exam: "UGC-NET" }
        ],
        helpline: {
            phone: "+91-542-2368418",
            email: "help@bhuonline.in",
            helpdesk: "https://bhuonline.in"
        },
        description: "One of the largest residential universities in Asia, founded by Pandit Madan Mohan Malaviya in 1916. It offers rich courses spanning arts, engineering, and medical sciences.",
        colorGradient: "from-orange-500 to-yellow-600"
    },
    {
        id: "amu",
        name: "Aligarh Muslim University",
        shortName: "AMU",
        type: "central",
        state: "Uttar Pradesh",
        website: "https://www.amu.ac.in",
        admissionUrl: "https://www.amucontrollerexams.com",
        ugAdmissionUrl: "https://www.amucontrollerexams.com",
        pgAdmissionUrl: "https://www.amucontrollerexams.com",
        status: "open",
        courses: [
            { name: "B.Tech", exam: "AMUEEE" },
            { name: "B.Sc", exam: "AMU Test" },
            { name: "B.A", exam: "AMU Test" },
            { name: "B.Com", exam: "AMU Test" },
            { name: "M.Tech", exam: "GATE" },
            { name: "M.Sc", exam: "AMU Test" },
            { name: "M.A", exam: "AMU Test" },
            { name: "M.Com", exam: "AMU Test" },
            { name: "MBA", exam: "AMU Test" },
            { name: "MCA", exam: "AMU Test" },
            { name: "Law", exam: "AMU Test" },
            { name: "Ph.D", exam: "AMU Test" }
        ],
        helpline: {
            phone: "+91-571-2700935",
            email: "amu.admission@gmail.com",
            helpdesk: "https://www.amucontrollerexams.com/contact"
        },
        description: "Established by Sir Syed Ahmad Khan, AMU is a historic and highly regarded seat of learning, featuring a sprawling campus and offering hundreds of traditional and modern courses.",
        colorGradient: "from-emerald-600 to-teal-700"
    },
    {
        id: "jmi",
        name: "Jamia Millia Islamia",
        shortName: "JMI",
        type: "central",
        state: "Delhi",
        website: "https://www.jmi.ac.in",
        admissionUrl: "https://www.jmicoe.in",
        ugAdmissionUrl: "https://www.jmicoe.in",
        pgAdmissionUrl: "https://www.jmicoe.in",
        status: "open",
        courses: [
            { name: "B.Tech", exam: "JEE Main" },
            { name: "B.Sc", exam: "JMI Test/CUET" },
            { name: "B.A", exam: "JMI Test/CUET" },
            { name: "B.Com", exam: "JMI Test/CUET" },
            { name: "M.Tech", exam: "GATE/JMI" },
            { name: "M.Sc", exam: "JMI Test" },
            { name: "M.A", exam: "JMI Test" },
            { name: "M.Com", exam: "JMI Test" },
            { name: "MBA", exam: "JMI Test" },
            { name: "MCA", exam: "JMI Test" },
            { name: "Law", exam: "JMI Test" },
            { name: "Ph.D", exam: "JMI Test" }
        ],
        helpline: {
            phone: "+91-11-26981717",
            email: "admission@jmicoe.in",
            helpdesk: "https://www.jmicoe.in"
        },
        description: "An institution born out of the national freedom movement, JMI is highly ranked globally, offering excellent academic programs in Engineering, Humanities, Fine Arts, and Law.",
        colorGradient: "from-green-600 to-emerald-700"
    },
    {
        id: "uoh",
        name: "University of Hyderabad",
        shortName: "UoH",
        type: "central",
        state: "Telangana",
        website: "https://www.uohyd.ac.in",
        admissionUrl: "https://acad.uohyd.ac.in",
        ugAdmissionUrl: "https://acad.uohyd.ac.in", // Integrated UG courses via CUET
        pgAdmissionUrl: "https://acad.uohyd.ac.in", // PG courses / NIMCET
        status: "upcoming",
        courses: [
            { name: "M.Sc", exam: "CUET-PG" },
            { name: "M.A", exam: "CUET-PG" },
            { name: "MBA", exam: "CAT" },
            { name: "MCA", exam: "NIMCET" },
            { name: "M.Tech", exam: "GATE" },
            { name: "Ph.D", exam: "UGC-NET" }
        ],
        helpline: {
            phone: "+91-40-23132444",
            email: "acad@uohyd.ac.in",
            helpdesk: "https://acad.uohyd.ac.in/contact.html"
        },
        description: "A premier postgraduate teaching and research institution in India, widely known for its scenic residential campus and high research output in sciences and technology. NOTE: MCA is through NIMCET, not CUET.",
        colorGradient: "from-cyan-500 to-blue-600"
    },
    {
        id: "alld",
        name: "University of Allahabad",
        shortName: "AU",
        type: "central",
        state: "Uttar Pradesh",
        website: "https://www.allduniv.ac.in",
        admissionUrl: "https://www.allduniv.ac.in/p/16/admissions",
        ugAdmissionUrl: "https://www.allduniv.ac.in/p/16/admissions",
        pgAdmissionUrl: "https://www.allduniv.ac.in/p/16/admissions",
        status: "upcoming",
        courses: [
            { name: "B.A", exam: "CUET-UG" },
            { name: "B.Sc", exam: "CUET-UG" },
            { name: "B.Com", exam: "CUET-UG" },
            { name: "M.A", exam: "CUET-PG" },
            { name: "M.Sc", exam: "CUET-PG" },
            { name: "M.Com", exam: "CUET-PG" },
            { name: "MBA", exam: "AU Test" },
            { name: "Law", exam: "AU Test" },
            { name: "Ph.D", exam: "AU Test" }
        ],
        helpline: {
            phone: "+91-532-2461089",
            email: "helpdesk.au@gmail.com",
            helpdesk: "https://www.allduniv.ac.in"
        },
        description: "Historically known as the 'Oxford of the East', Allahabad University is one of the oldest modern universities in India, holding deep academic legacy in North India.",
        colorGradient: "from-amber-600 to-red-700"
    },
    {
        id: "visva",
        name: "Visva-Bharati University",
        shortName: "VBU",
        type: "central",
        state: "West Bengal",
        website: "http://www.visvabharati.ac.in",
        admissionUrl: "https://visvabharatiadmission.samarth.edu.in",
        ugAdmissionUrl: "https://visvabharatiadmission.samarth.edu.in",
        pgAdmissionUrl: "https://visvabharatiadmission.samarth.edu.in",
        status: "open",
        courses: [
            { name: "B.A", exam: "CUET-UG" },
            { name: "B.Sc", exam: "CUET-UG" },
            { name: "B.Com", exam: "CUET-UG" },
            { name: "M.A", exam: "CUET-PG" },
            { name: "M.Sc", exam: "CUET-PG" },
            { name: "M.Com", exam: "CUET-PG" },
            { name: "Agriculture", exam: "CUET-UG" },
            { name: "Ph.D", exam: "UGC-NET" }
        ],
        helpline: {
            phone: "+91-3463-262751",
            email: "visvabharati.admission@visva-bharati.ac.in",
            helpdesk: "http://www.visvabharati.ac.in/Admissions.html"
        },
        description: "Founded by Nobel Laureate Rabindranath Tagore in Santiniketan, it emphasizes learning amidst nature and specializes in fine arts, music, humanities, and agriculture.",
        colorGradient: "from-red-600 to-orange-700"
    },
    {
        id: "pondi",
        name: "Pondicherry University",
        shortName: "PU",
        type: "central",
        state: "Puducherry",
        website: "https://www.pondiuni.edu.in",
        admissionUrl: "https://www.pondiuni.edu.in/admissions-2026-27",
        ugAdmissionUrl: "https://www.pondiuni.edu.in/admissions-2026-27",
        pgAdmissionUrl: "https://www.pondiuni.edu.in/admissions-2026-27",
        status: "open",
        courses: [
            { name: "B.Sc", exam: "CUET-UG" },
            { name: "B.A", exam: "CUET-UG" },
            { name: "M.Sc", exam: "CUET-PG" },
            { name: "M.A", exam: "CUET-PG" },
            { name: "MBA", exam: "CUET-PG" },
            { name: "MCA", exam: "CUET-PG" },
            { name: "M.Tech", exam: "CUET-PG" },
            { name: "Ph.D", exam: "UGC-NET" }
        ],
        helpline: {
            phone: "+91-413-2654470",
            email: "admissions.pu@pondiuni.edu.in",
            helpdesk: "https://www.pondiuni.edu.in/admissions"
        },
        description: "A leading central university in South India offering diverse postgraduate courses and integration programs, located on a beautiful coastal campus.",
        colorGradient: "from-indigo-600 to-purple-700"
    },
    {
        id: "curaj",
        name: "Central University of Rajasthan",
        shortName: "CURAJ",
        type: "central",
        state: "Rajasthan",
        website: "https://www.curaj.ac.in",
        admissionUrl: "https://www.curaj.ac.in/admissions",
        ugAdmissionUrl: "https://www.curaj.ac.in/admissions",
        pgAdmissionUrl: "https://www.curaj.ac.in/admissions",
        status: "open",
        courses: [
            { name: "B.Tech", exam: "JEE Main" },
            { name: "M.Sc", exam: "CUET-PG" },
            { name: "M.A", exam: "CUET-PG" },
            { name: "MBA", exam: "CUET-PG" },
            { name: "M.Tech", exam: "GATE" },
            { name: "Ph.D", exam: "UGC-NET" }
        ],
        helpline: {
            phone: "+91-1463-238755",
            email: "admission@curaj.ac.in",
            helpdesk: "https://www.curaj.ac.in/admissions"
        },
        description: "Highly focused on technology, science, and green initiatives, CURAJ is located in Ajmer, offering advanced integrated M.Sc, M.Tech, and doctoral programs.",
        colorGradient: "from-purple-600 to-pink-700"
    },
    {
        id: "cupb",
        name: "Central University of Punjab",
        shortName: "CUPB",
        type: "central",
        state: "Punjab",
        website: "http://www.cup.edu.in",
        admissionUrl: "http://www.cup.edu.in/admissions",
        ugAdmissionUrl: "http://www.cup.edu.in/admissions",
        pgAdmissionUrl: "http://www.cup.edu.in/admissions",
        status: "upcoming",
        courses: [
            { name: "M.Sc", exam: "CUET-PG" },
            { name: "M.A", exam: "CUET-PG" },
            { name: "MBA", exam: "CUET-PG" },
            { name: "M.Tech", exam: "GATE" },
            { name: "Law", exam: "CUET-PG" },
            { name: "Ph.D", exam: "UGC-NET" }
        ],
        helpline: {
            phone: "+91-164-2864109",
            email: "admissions@cup.edu.in",
            helpdesk: "http://www.cup.edu.in"
        },
        description: "Established in 2009 in Bathinda, Punjab, CUPB focuses strongly on research, science, and modern education, consistently achieving excellent NIRF rankings.",
        colorGradient: "from-rose-500 to-indigo-700"
    },
    {
        id: "cug",
        name: "Central University of Gujarat",
        shortName: "CUG",
        type: "central",
        state: "Gujarat",
        website: "https://www.cug.ac.in",
        admissionUrl: "https://www.cug.ac.in/admission",
        ugAdmissionUrl: "https://www.cug.ac.in/admission",
        pgAdmissionUrl: "https://www.cug.ac.in/admission",
        status: "open",
        courses: [
            { name: "B.A", exam: "CUET-UG" },
            { name: "M.A", exam: "CUET-PG" },
            { name: "M.Sc", exam: "CUET-PG" },
            { name: "Ph.D", exam: "UGC-NET" }
        ],
        helpline: {
            phone: "+91-79-23260092",
            email: "admission@cug.ac.in",
            helpdesk: "https://www.cug.ac.in"
        },
        description: "Located in Gandhinagar, CUG focuses on quality education in humanities, social sciences, life sciences, and language literature programs.",
        colorGradient: "from-violet-500 to-fuchsia-700"
    },
    {
        id: "cuh",
        name: "Central University of Haryana",
        shortName: "CUH",
        type: "central",
        state: "Haryana",
        website: "http://www.cuh.ac.in",
        admissionUrl: "http://www.cuh.ac.in/admissions.aspx",
        ugAdmissionUrl: "http://www.cuh.ac.in/admissions.aspx",
        pgAdmissionUrl: "http://www.cuh.ac.in/admissions.aspx",
        status: "open",
        courses: [
            { name: "B.Tech", exam: "JEE Main" },
            { name: "B.Sc", exam: "CUET-UG" },
            { name: "B.A", exam: "CUET-UG" },
            { name: "M.Sc", exam: "CUET-PG" },
            { name: "M.A", exam: "CUET-PG" },
            { name: "MBA", exam: "CUET-PG" },
            { name: "MCA", exam: "CUET-PG" },
            { name: "M.Tech", exam: "GATE" },
            { name: "Law", exam: "CUET-PG" },
            { name: "Ph.D", exam: "UGC-NET" }
        ],
        helpline: {
            phone: "+91-1285-249401",
            email: "admissions@cuh.ac.in",
            helpdesk: "http://www.cuh.ac.in"
        },
        description: "Situated in Mahendergarh, Haryana, the university offers state-of-the-art engineering labs, science faculties, and top-tier management schools.",
        colorGradient: "from-fuchsia-600 to-blue-700"
    },
    {
        id: "cuk",
        name: "Central University of Karnataka",
        shortName: "CUK",
        type: "central",
        state: "Karnataka",
        website: "https://www.cuk.ac.in",
        admissionUrl: "https://www.cuk.ac.in/#/admissions",
        ugAdmissionUrl: "https://www.cuk.ac.in/#/admissions",
        pgAdmissionUrl: "https://www.cuk.ac.in/#/admissions",
        status: "open",
        courses: [
            { name: "B.Tech", exam: "JEE Main" },
            { name: "B.Sc", exam: "CUET-UG" },
            { name: "B.A", exam: "CUET-UG" },
            { name: "BBA", exam: "CUET-UG" },
            { name: "M.Sc", exam: "CUET-PG" },
            { name: "M.A", exam: "CUET-PG" },
            { name: "MBA", exam: "CUET-PG" },
            { name: "MCA", exam: "CUET-PG" },
            { name: "M.Tech", exam: "GATE" },
            { name: "Ph.D", exam: "UGC-NET" }
        ],
        helpline: {
            phone: "+91-8477-226707",
            email: "admissions@cuk.ac.in",
            helpdesk: "https://www.cuk.ac.in"
        },
        description: "CUK offers high-quality higher education programs in Kalaburagi, emphasizing modern infrastructure, interdisciplinary research, and social engagement.",
        colorGradient: "from-indigo-500 to-emerald-600"
    },
    {
        id: "cutn",
        name: "Central University of Tamil Nadu",
        shortName: "CUTN",
        type: "central",
        state: "Tamil Nadu",
        website: "https://cutn.ac.in",
        admissionUrl: "https://cutn.ac.in/admissions",
        ugAdmissionUrl: "https://cutn.ac.in/admissions",
        pgAdmissionUrl: "https://cutn.ac.in/admissions",
        status: "closed",
        courses: [
            { name: "B.Sc", exam: "CUET-UG" },
            { name: "B.A", exam: "CUET-UG" },
            { name: "M.Sc", exam: "CUET-PG" },
            { name: "M.A", exam: "CUET-PG" },
            { name: "MBA", exam: "CUET-PG" },
            { name: "M.Tech", exam: "GATE" },
            { name: "Ph.D", exam: "UGC-NET" }
        ],
        helpline: {
            phone: "+91-4366-277337",
            email: "admissions@cutn.ac.in",
            helpdesk: "https://cutn.ac.in"
        },
        description: "Set up in the historical town of Thiruvarur, CUTN offers high-quality courses in materials science, media, physics, chemistry, and economics.",
        colorGradient: "from-teal-500 to-indigo-700"
    },
    {
        id: "cuker",
        name: "Central University of Kerala",
        shortName: "CUKER",
        type: "central",
        state: "Kerala",
        website: "https://www.cukerala.ac.in",
        admissionUrl: "https://www.cukerala.ac.in/pages/admissions",
        ugAdmissionUrl: "https://www.cukerala.ac.in/pages/admissions",
        pgAdmissionUrl: "https://www.cukerala.ac.in/pages/admissions",
        status: "open",
        courses: [
            { name: "B.A", exam: "CUET-UG" },
            { name: "B.Sc", exam: "CUET-UG" },
            { name: "M.Sc", exam: "CUET-PG" },
            { name: "M.A", exam: "CUET-PG" },
            { name: "MBA", exam: "CUET-PG" },
            { name: "MCA", exam: "CUET-PG" },
            { name: "Law", exam: "CUET-PG" },
            { name: "Ph.D", exam: "UGC-NET" }
        ],
        helpline: {
            phone: "+91-467-2330022",
            email: "admission@cukerala.ac.in",
            helpdesk: "https://www.cukerala.ac.in"
        },
        description: "Located in Kasaragod, CUKER focuses on inclusive learning, international collaborations, and social sciences, featuring highly qualified faculties.",
        colorGradient: "from-emerald-500 to-indigo-600"
    },
    {
        id: "cuj",
        name: "Central University of Jharkhand",
        shortName: "CUJ",
        type: "central",
        state: "Jharkhand",
        website: "http://www.cuj.ac.in",
        admissionUrl: "http://www.cuj.ac.in/admissions.php",
        ugAdmissionUrl: "http://www.cuj.ac.in/admissions.php",
        pgAdmissionUrl: "http://www.cuj.ac.in/admissions.php",
        status: "open",
        courses: [
            { name: "B.Tech", exam: "JEE Main" },
            { name: "B.Sc", exam: "CUET-UG" },
            { name: "B.A", exam: "CUET-UG" },
            { name: "M.Sc", exam: "CUET-PG" },
            { name: "M.A", exam: "CUET-PG" },
            { name: "MBA", exam: "CUET-PG" },
            { name: "M.Tech", exam: "GATE" },
            { name: "Ph.D", exam: "UGC-NET" }
        ],
        helpline: {
            phone: "+91-651-2440810",
            email: "admission@cuj.ac.in",
            helpdesk: "http://www.cuj.ac.in"
        },
        description: "CUJ offers multiple highly specialized vocational programs, engineering courses, and integrated degrees in the green city of Ranchi.",
        colorGradient: "from-sky-500 to-blue-700"
    },
    {
        id: "cujammu",
        name: "Central University of Jammu",
        shortName: "CUJammu",
        type: "central",
        state: "Jammu & Kashmir",
        website: "https://www.cujammu.ac.in",
        admissionUrl: "https://www.cujammu.ac.in/admissions",
        ugAdmissionUrl: "https://www.cujammu.ac.in/admissions",
        pgAdmissionUrl: "https://www.cujammu.ac.in/admissions",
        status: "open",
        courses: [
            { name: "B.Tech", exam: "JEE Main" },
            { name: "B.Sc", exam: "CUET-UG" },
            { name: "M.Sc", exam: "CUET-PG" },
            { name: "M.A", exam: "CUET-PG" },
            { name: "MBA", exam: "CUET-PG" },
            { name: "M.Tech", exam: "GATE" },
            { name: "Ph.D", exam: "UGC-NET" }
        ],
        helpline: {
            phone: "+91-1923-249658",
            email: "cujammu.admission@gmail.com",
            helpdesk: "https://www.cujammu.ac.in"
        },
        description: "Located in Samba near Jammu, the university has state-of-the-art departments for space science, cybersecurity, management, and teacher education.",
        colorGradient: "from-cyan-600 to-fuchsia-700"
    },
    {
        id: "cukashmir",
        name: "Central University of Kashmir",
        shortName: "CUKashmir",
        type: "central",
        state: "Jammu & Kashmir",
        website: "https://www.cukashmir.ac.in",
        admissionUrl: "https://www.cukashmir.ac.in/admissions.aspx",
        ugAdmissionUrl: "https://www.cukashmir.ac.in/admissions.aspx",
        pgAdmissionUrl: "https://www.cukashmir.ac.in/admissions.aspx",
        status: "open",
        courses: [
            { name: "B.Tech", exam: "JEE Main" },
            { name: "B.Sc", exam: "CUET-UG" },
            { name: "B.A", exam: "CUET-UG" },
            { name: "M.Sc", exam: "CUET-PG" },
            { name: "M.A", exam: "CUET-PG" },
            { name: "MBA", exam: "CUET-PG" },
            { name: "MCA", exam: "CUET-PG" },
            { name: "Law", exam: "CUET-PG" },
            { name: "Ph.D", exam: "UGC-NET" }
        ],
        helpline: {
            phone: "+91-194-2416077",
            email: "admissions@cukashmir.ac.in",
            helpdesk: "https://www.cukashmir.ac.in"
        },
        description: "Operating from the Ganderbal district of Kashmir, this university provides quality higher education across major engineering and social science faculties.",
        colorGradient: "from-emerald-600 to-sky-700"
    },
    {
        id: "cuhp",
        name: "Central University of Himachal Pradesh",
        shortName: "CUHP",
        type: "central",
        state: "Himachal Pradesh",
        website: "http://www.cuhimachal.ac.in",
        admissionUrl: "http://www.cuhimachal.ac.in/admissions",
        ugAdmissionUrl: "http://www.cuhimachal.ac.in/admissions",
        pgAdmissionUrl: "http://www.cuhimachal.ac.in/admissions",
        status: "upcoming",
        courses: [
            { name: "B.Sc", exam: "CUET-UG" },
            { name: "B.A", exam: "CUET-UG" },
            { name: "M.Sc", exam: "CUET-PG" },
            { name: "M.A", exam: "CUET-PG" },
            { name: "MBA", exam: "CUET-PG" },
            { name: "MCA", exam: "CUET-PG" },
            { name: "Ph.D", exam: "UGC-NET" }
        ],
        helpline: {
            phone: "+91-1892-229574",
            email: "admission.cuhp@gmail.com",
            helpdesk: "http://www.cuhimachal.ac.in"
        },
        description: "Surrounded by the scenic Dhauladhar ranges of Dharamshala, CUHP provides highly reputed courses in environment, management, and languages.",
        colorGradient: "from-blue-500 to-pink-600"
    },
    {
        id: "cusb",
        name: "Central University of South Bihar",
        shortName: "CUSB",
        type: "central",
        state: "Bihar",
        website: "https://www.cusb.ac.in",
        admissionUrl: "https://www.cusb.ac.in/admissions",
        ugAdmissionUrl: "https://www.cusb.ac.in/admissions",
        pgAdmissionUrl: "https://www.cusb.ac.in/admissions",
        status: "open",
        courses: [
            { name: "B.Sc", exam: "CUET-UG" },
            { name: "B.A", exam: "CUET-UG" },
            { name: "M.Sc", exam: "CUET-PG" },
            { name: "M.A", exam: "CUET-PG" },
            { name: "MBA", exam: "CUET-PG" },
            { name: "Law", exam: "CUET-PG" },
            { name: "Ph.D", exam: "UGC-NET" }
        ],
        helpline: {
            phone: "+91-631-2229530",
            email: "admission@cusb.ac.in",
            helpdesk: "https://www.cusb.ac.in"
        },
        description: "A NAAC 'A++' graded premier central university located in Gaya, offering outstanding infrastructures, highly interactive faculties, and integrated law degrees.",
        colorGradient: "from-rose-600 to-orange-600"
    },
    {
        id: "mgcu",
        name: "Mahatma Gandhi Central University",
        shortName: "MGCU",
        type: "central",
        state: "Bihar",
        website: "http://www.mgcub.ac.in",
        admissionUrl: "http://www.mgcub.ac.in/admissions",
        ugAdmissionUrl: "http://www.mgcub.ac.in/admissions",
        pgAdmissionUrl: "http://www.mgcub.ac.in/admissions",
        status: "open",
        courses: [
            { name: "B.Tech", exam: "JEE Main" },
            { name: "B.Sc", exam: "CUET-UG" },
            { name: "B.A", exam: "CUET-UG" },
            { name: "B.Com", exam: "CUET-UG" },
            { name: "M.Sc", exam: "CUET-PG" },
            { name: "M.A", exam: "CUET-PG" },
            { name: "MBA", exam: "CUET-PG" },
            { name: "MCA", exam: "CUET-PG" },
            { name: "Ph.D", exam: "UGC-NET" }
        ],
        helpline: {
            phone: "+91-6252-297000",
            email: "mgcubadmission@gmail.com",
            helpdesk: "http://www.mgcub.ac.in"
        },
        description: "Located in Motihari (East Champaran), Bihar, this institute honors Mahatma Gandhi by delivering excellent research programs in sciences and humanities.",
        colorGradient: "from-blue-600 to-emerald-600"
    },
    {
        id: "ggv",
        name: "Guru Ghasidas Vishwavidyalaya",
        shortName: "GGV",
        type: "central",
        state: "Chhattisgarh",
        website: "http://www.ggu.ac.in",
        admissionUrl: "http://www.ggu.ac.in/admissions",
        ugAdmissionUrl: "http://www.ggu.ac.in/admissions",
        pgAdmissionUrl: "http://www.ggu.ac.in/admissions",
        status: "open",
        courses: [
            { name: "B.Tech", exam: "JEE Main" },
            { name: "B.Sc", exam: "CUET-UG" },
            { name: "B.A", exam: "CUET-UG" },
            { name: "B.Com", exam: "CUET-UG" },
            { name: "M.Sc", exam: "CUET-PG" },
            { name: "M.A", exam: "CUET-PG" },
            { name: "MBA", exam: "CUET-PG" },
            { name: "MCA", exam: "CUET-PG" },
            { name: "Law", exam: "CUET-PG" },
            { name: "Pharmacy", exam: "CUET-UG" },
            { name: "Ph.D", exam: "UGC-NET" }
        ],
        helpline: {
            phone: "+91-7752-260353",
            email: "ggvadmission@gmail.com",
            helpdesk: "http://www.ggu.ac.in"
        },
        description: "Located in Bilaspur, GGV is an active campus offering core engineering programs, pharmaceutical courses, and strong research departments.",
        colorGradient: "from-indigo-600 to-teal-500"
    },
    {
        id: "igntu",
        name: "Indira Gandhi National Tribal University",
        shortName: "IGNTU",
        type: "central",
        state: "Madhya Pradesh",
        website: "http://www.igntu.ac.in",
        admissionUrl: "http://www.igntu.ac.in/admission",
        ugAdmissionUrl: "http://www.igntu.ac.in/admission",
        pgAdmissionUrl: "http://www.igntu.ac.in/admission",
        status: "open",
        courses: [
            { name: "B.Sc", exam: "CUET-UG" },
            { name: "B.A", exam: "CUET-UG" },
            { name: "B.Com", exam: "CUET-UG" },
            { name: "M.Sc", exam: "CUET-PG" },
            { name: "M.A", exam: "CUET-PG" },
            { name: "MBA", exam: "CUET-PG" },
            { name: "MCA", exam: "CUET-PG" },
            { name: "Ph.D", exam: "UGC-NET" }
        ],
        helpline: {
            phone: "+91-7629-269701",
            email: "admission@igntu.ac.in",
            helpdesk: "http://www.igntu.ac.in"
        },
        description: "Located in Amarkantak, IGNTU is dedicated to tribal research, regional studies, and providing standard professional courses to students from all over India.",
        colorGradient: "from-orange-600 to-rose-700"
    },
    {
        id: "dhsgv",
        name: "Dr. Harisingh Gour Vishwavidyalaya",
        shortName: "DHSGV",
        type: "central",
        state: "Madhya Pradesh",
        website: "http://www.dhsgv.edu.in",
        admissionUrl: "http://www.dhsgv.edu.in/admissions",
        ugAdmissionUrl: "http://www.dhsgv.edu.in/admissions",
        pgAdmissionUrl: "http://www.dhsgv.edu.in/admissions",
        status: "open",
        courses: [
            { name: "B.Sc", exam: "CUET-UG" },
            { name: "B.A", exam: "CUET-UG" },
            { name: "B.Com", exam: "CUET-UG" },
            { name: "M.Sc", exam: "CUET-PG" },
            { name: "M.A", exam: "CUET-PG" },
            { name: "MBA", exam: "CUET-PG" },
            { name: "MCA", exam: "CUET-PG" },
            { name: "Law", exam: "CUET-PG" },
            { name: "Pharmacy", exam: "CUET-UG" },
            { name: "Ph.D", exam: "UGC-NET" }
        ],
        helpline: {
            phone: "+91-7582-265810",
            email: "admission.dhsgv@gmail.com",
            helpdesk: "http://www.dhsgv.edu.in"
        },
        description: "One of the oldest and largest universities in Madhya Pradesh, located in Sagar, carrying a strong academic legacy in humanities and pharmaceutical sciences.",
        colorGradient: "from-purple-600 to-indigo-800"
    },
    {
        id: "tezu",
        name: "Tezpur University",
        shortName: "TU",
        type: "central",
        state: "Assam",
        website: "http://www.tezu.ernet.in",
        admissionUrl: "https://www.tezuadmissions.in",
        ugAdmissionUrl: "https://www.tezuadmissions.in",
        pgAdmissionUrl: "https://www.tezuadmissions.in",
        status: "open",
        courses: [
            { name: "B.Tech", exam: "JEE Main" },
            { name: "B.Sc", exam: "CUET-UG" },
            { name: "B.A", exam: "CUET-UG" },
            { name: "M.Sc", exam: "CUET-PG" },
            { name: "M.A", exam: "CUET-PG" },
            { name: "MBA", exam: "CAT/MAT" },
            { name: "MCA", exam: "CUET-PG" },
            { name: "M.Tech", exam: "GATE" },
            { name: "Ph.D", exam: "UGC-NET" }
        ],
        helpline: {
            phone: "+91-3712-273142",
            email: "admissions@tezu.ernet.in",
            helpdesk: "https://www.tezuadmissions.in"
        },
        description: "A highly prestigious central university in Northeast India, famous for its world-class research infrastructure and top placements in Engineering & MBA.",
        colorGradient: "from-blue-600 to-cyan-500"
    },
    {
        id: "assam",
        name: "Assam University",
        shortName: "AUS",
        type: "central",
        state: "Assam",
        website: "http://www.aus.ac.in",
        admissionUrl: "https://ausadmission.samarth.edu.in",
        ugAdmissionUrl: "https://ausadmission.samarth.edu.in",
        pgAdmissionUrl: "https://ausadmission.samarth.edu.in",
        status: "open",
        courses: [
            { name: "B.Tech", exam: "JEE Main" },
            { name: "B.Sc", exam: "CUET-UG" },
            { name: "B.A", exam: "CUET-UG" },
            { name: "M.Sc", exam: "CUET-PG" },
            { name: "M.A", exam: "CUET-PG" },
            { name: "MBA", exam: "CAT" },
            { name: "MCA", exam: "CUET-PG" },
            { name: "Law", exam: "CUET-PG" },
            { name: "Ph.D", exam: "UGC-NET" }
        ],
        helpline: {
            phone: "+91-3842-270806",
            email: "admissions.aus@gmail.com",
            helpdesk: "http://www.aus.ac.in"
        },
        description: "With campuses in Silchar and Diphu, Assam University provides a massive hub for creative writing, sciences, and engineering research in North East India.",
        colorGradient: "from-teal-600 to-indigo-800"
    },
    {
        id: "mizu",
        name: "Mizoram University",
        shortName: "MZU",
        type: "central",
        state: "Mizoram",
        website: "https://mzu.edu.in",
        admissionUrl: "https://mzu.edu.in/admissions",
        ugAdmissionUrl: "https://mzu.edu.in/admissions",
        pgAdmissionUrl: "https://mzu.edu.in/admissions",
        status: "open",
        courses: [
            { name: "B.Tech", exam: "JEE Main" },
            { name: "B.Sc", exam: "CUET-UG" },
            { name: "M.Sc", exam: "CUET-PG" },
            { name: "M.A", exam: "CUET-PG" },
            { name: "MBA", exam: "CUET-PG" },
            { name: "MCA", exam: "CUET-PG" },
            { name: "M.Tech", exam: "GATE" },
            { name: "Ph.D", exam: "UGC-NET" }
        ],
        helpline: {
            phone: "+91-389-2330654",
            email: "admission.mzu@gmail.com",
            helpdesk: "https://mzu.edu.in"
        },
        description: "A highly ranked green campus in Aizawl, offering specialized programs in forestry, engineering, environment, and physical sciences.",
        colorGradient: "from-green-600 to-blue-700"
    },
    {
        id: "naga",
        name: "Nagaland University",
        shortName: "NU",
        type: "central",
        state: "Nagaland",
        website: "https://nagalanduniversity.ac.in",
        admissionUrl: "https://nagalanduniversity.ac.in/admissions",
        ugAdmissionUrl: "https://nagalanduniversity.ac.in/admissions",
        pgAdmissionUrl: "https://nagalanduniversity.ac.in/admissions",
        status: "upcoming",
        courses: [
            { name: "B.Sc", exam: "CUET-UG" },
            { name: "B.A", exam: "CUET-UG" },
            { name: "M.Sc", exam: "CUET-PG" },
            { name: "M.A", exam: "CUET-PG" },
            { name: "MBA", exam: "CUET-PG" },
            { name: "Agriculture", exam: "CUET-UG" },
            { name: "Ph.D", exam: "UGC-NET" }
        ],
        helpline: {
            phone: "+91-3862-243007",
            email: "admissions@nagalanduniversity.ac.in",
            helpdesk: "https://nagalanduniversity.ac.in"
        },
        description: "Offers high-quality postgraduate and research programs across multiple campuses like Lumami, Kohima, and Medziphema (Agriculture).",
        colorGradient: "from-pink-600 to-red-700"
    },
    {
        id: "sikkim",
        name: "Sikkim University",
        shortName: "SU",
        type: "central",
        state: "Sikkim",
        website: "https://cus.ac.in",
        admissionUrl: "https://cus.ac.in/admissions",
        ugAdmissionUrl: "https://cus.ac.in/admissions",
        pgAdmissionUrl: "https://cus.ac.in/admissions",
        status: "open",
        courses: [
            { name: "B.Sc", exam: "CUET-UG" },
            { name: "B.A", exam: "CUET-UG" },
            { name: "M.Sc", exam: "CUET-PG" },
            { name: "M.A", exam: "CUET-PG" },
            { name: "MBA", exam: "CUET-PG" },
            { name: "MCA", exam: "CUET-PG" },
            { name: "Ph.D", exam: "UGC-NET" }
        ],
        helpline: {
            phone: "+91-3592-251012",
            email: "admission@cus.ac.in",
            helpdesk: "https://cus.ac.in"
        },
        description: "Located in Gangtok, it focuses on regional Himalayan studies, biodiversity sciences, micro-management, and high-quality arts education.",
        colorGradient: "from-emerald-500 to-teal-700"
    },
    {
        id: "rgu",
        name: "Rajiv Gandhi University",
        shortName: "RGU",
        type: "central",
        state: "Arunachal Pradesh",
        website: "https://rgu.ac.in",
        admissionUrl: "https://rgu.ac.in/admissions",
        ugAdmissionUrl: "https://rgu.ac.in/admissions",
        pgAdmissionUrl: "https://rgu.ac.in/admissions",
        status: "open",
        courses: [
            { name: "B.Sc", exam: "CUET-UG" },
            { name: "B.A", exam: "CUET-UG" },
            { name: "M.Sc", exam: "CUET-PG" },
            { name: "M.A", exam: "CUET-PG" },
            { name: "MBA", exam: "CUET-PG" },
            { name: "MCA", exam: "CUET-PG" },
            { name: "Ph.D", exam: "UGC-NET" }
        ],
        helpline: {
            phone: "+91-360-2277253",
            email: "admissions.rgu@gmail.com",
            helpdesk: "https://rgu.ac.in"
        },
        description: "The oldest and premier institution in Arunachal Pradesh, offering excellent academic programs in languages, tribal studies, and sciences.",
        colorGradient: "from-orange-500 to-pink-600"
    },
    {
        id: "manip",
        name: "Manipur University",
        shortName: "MU",
        type: "central",
        state: "Manipur",
        website: "https://www.manipuruniv.ac.in",
        admissionUrl: "https://www.manipuruniv.ac.in/admissions",
        ugAdmissionUrl: "https://www.manipuruniv.ac.in/admissions",
        pgAdmissionUrl: "https://www.manipuruniv.ac.in/admissions",
        status: "open",
        courses: [
            { name: "B.Sc", exam: "CUET-UG" },
            { name: "B.A", exam: "CUET-UG" },
            { name: "M.Sc", exam: "CUET-PG" },
            { name: "M.A", exam: "CUET-PG" },
            { name: "MBA", exam: "CUET-PG" },
            { name: "MCA", exam: "CUET-PG" },
            { name: "Ph.D", exam: "UGC-NET" }
        ],
        helpline: {
            phone: "+91-385-2435505",
            email: "admission@manipuruniv.ac.in",
            helpdesk: "https://www.manipuruniv.ac.in"
        },
        description: "Situated in Imphal, MU features robust departments in social sciences, Earth sciences, management, and basic science programs.",
        colorGradient: "from-blue-600 to-indigo-900"
    },
    {
        id: "nehu",
        name: "North-Eastern Hill University",
        shortName: "NEHU",
        type: "central",
        state: "Meghalaya",
        website: "https://www.nehu.ac.in",
        admissionUrl: "https://www.nehu.ac.in/admissions",
        ugAdmissionUrl: "https://www.nehu.ac.in/admissions",
        pgAdmissionUrl: "https://www.nehu.ac.in/admissions",
        status: "open",
        courses: [
            { name: "B.Tech", exam: "JEE Main" },
            { name: "B.Sc", exam: "CUET-UG" },
            { name: "B.A", exam: "CUET-UG" },
            { name: "M.Sc", exam: "CUET-PG" },
            { name: "M.A", exam: "CUET-PG" },
            { name: "MBA", exam: "CUET-PG" },
            { name: "MCA", exam: "CUET-PG" },
            { name: "M.Tech", exam: "GATE" },
            { name: "Ph.D", exam: "UGC-NET" }
        ],
        helpline: {
            phone: "+91-364-2721012",
            email: "helpdesk@nehu.ac.in",
            helpdesk: "https://www.nehu.ac.in"
        },
        description: "With a huge, forest-like campus in Shillong, NEHU is a center of excellence for biological sciences, anthropology, engineering, and languages.",
        colorGradient: "from-cyan-500 to-indigo-700"
    },
    {
        id: "bbau",
        name: "Babasaheb Bhimrao Ambedkar University",
        shortName: "BBAU",
        type: "central",
        state: "Uttar Pradesh",
        website: "https://www.bbau.ac.in",
        admissionUrl: "https://www.bbau.ac.in/admissions",
        ugAdmissionUrl: "https://www.bbau.ac.in/admissions",
        pgAdmissionUrl: "https://www.bbau.ac.in/admissions",
        status: "open",
        courses: [
            { name: "B.Tech", exam: "JEE Main" },
            { name: "B.Sc", exam: "CUET-UG" },
            { name: "B.A", exam: "CUET-UG" },
            { name: "B.Com", exam: "CUET-UG" },
            { name: "M.Sc", exam: "CUET-PG" },
            { name: "M.A", exam: "CUET-PG" },
            { name: "MBA", exam: "CUET-PG" },
            { name: "MCA", exam: "CUET-PG" },
            { name: "M.Tech", exam: "GATE" },
            { name: "Law", exam: "CUET-PG" },
            { name: "Ph.D", exam: "UGC-NET" }
        ],
        helpline: {
            phone: "+91-522-2440822",
            email: "admissions@bbau.ac.in",
            helpdesk: "https://www.bbau.ac.in"
        },
        description: "Located in Lucknow, BBAU offers high-quality technical, legal, and environmental programs, emphasizing inclusive social growth and research.",
        colorGradient: "from-purple-600 to-rose-600"
    },
    {
        id: "cuo",
        name: "Central University of Odisha",
        shortName: "CUO",
        type: "central",
        state: "Odisha",
        website: "https://www.cuo.ac.in",
        admissionUrl: "https://www.cuo.ac.in/admissions",
        ugAdmissionUrl: "https://www.cuo.ac.in/admissions",
        pgAdmissionUrl: "https://www.cuo.ac.in/admissions",
        status: "open",
        courses: [
            { name: "B.Sc", exam: "CUET-UG" },
            { name: "B.A", exam: "CUET-UG" },
            { name: "M.Sc", exam: "CUET-PG" },
            { name: "M.A", exam: "CUET-PG" },
            { name: "MBA", exam: "CUET-PG" },
            { name: "BCA", exam: "CUET-UG" },
            { name: "Ph.D", exam: "UGC-NET" }
        ],
        helpline: {
            phone: "+91-6852-288210",
            email: "admission@cuo.ac.in",
            helpdesk: "https://www.cuo.ac.in"
        },
        description: "Established in Koraput, the university focus is on promoting traditional knowledge, biological sciences, tribal languages, and computer applications.",
        colorGradient: "from-teal-600 to-blue-700"
    },
    
    // --- STATE UNIVERSITIES DATABASE ---
    {
        id: "ggsipu",
        name: "Guru Gobind Singh Indraprastha University",
        shortName: "GGSIPU",
        type: "state",
        state: "Delhi",
        website: "http://www.ipu.ac.in",
        admissionUrl: "http://www.ipu.ac.in",
        ugAdmissionUrl: "https://ipu.admissions.nic.in",
        pgAdmissionUrl: "https://ipu.admissions.nic.in",
        status: "open",
        courses: [
            { name: "B.Tech", exam: "JEE Main" },
            { name: "MCA", exam: "NIMCET" },
            { name: "MBA", exam: "CAT / CMAT" },
            { name: "Law", exam: "CLAT UG" },
            { name: "B.A", exam: "CUET-UG" },
            { name: "Ph.D", exam: "IPU PET" }
        ],
        helpline: {
            phone: "+91-11-25302167",
            email: "admission@ipu.ac.in",
            helpdesk: "http://www.ipu.ac.in/admission2026main.php"
        },
        description: "A prominent state university of Delhi known for professional education in engineering, law, management, medicine, and computer applications. Excellent placement records.",
        colorGradient: "from-emerald-500 to-sky-700"
    },
    {
        id: "aktu",
        name: "Dr. A.P.J. Abdul Kalam Technical University",
        shortName: "AKTU",
        type: "state",
        state: "Uttar Pradesh",
        website: "https://aktu.ac.in",
        admissionUrl: "https://aktu.ac.in",
        ugAdmissionUrl: "https://aktu.ac.in/counselling.html",
        pgAdmissionUrl: "https://aktu.ac.in/counselling.html",
        status: "upcoming",
        courses: [
            { name: "B.Tech", exam: "JEE Main" },
            { name: "MCA", exam: "CUET-PG" },
            { name: "MBA", exam: "CUET-PG" },
            { name: "Pharmacy", exam: "CUET-UG" }
        ],
        helpline: {
            phone: "+91-522-2336800",
            email: "coepgp@aktu.ac.in",
            helpdesk: "https://aktu.ac.in/contactus.html"
        },
        description: "Formerly UPTU, it is one of the largest technical universities in Asia, affiliating over 800 colleges across Uttar Pradesh, focusing on engineering and professional streams.",
        colorGradient: "from-blue-600 to-indigo-800"
    },
    {
        id: "anna",
        name: "Anna University",
        shortName: "ANNA",
        type: "state",
        state: "Tamil Nadu",
        website: "https://www.annauniv.edu",
        admissionUrl: "https://www.annauniv.edu",
        ugAdmissionUrl: "https://www.tneaonline.org",
        pgAdmissionUrl: "https://cde.annauniv.edu/admissions/",
        status: "open",
        courses: [
            { name: "B.Tech", exam: "TNEA" },
            { name: "M.Tech", exam: "TANCET / GATE" },
            { name: "MBA", exam: "TANCET" },
            { name: "MCA", exam: "TANCET" }
        ],
        helpline: {
            phone: "+91-44-22358041",
            email: "tneaannauniv@gmail.com",
            helpdesk: "https://www.annauniv.edu/counselling"
        },
        description: "A leading technical state university in Tamil Nadu, consistently ranked high in engineering research and boasting top alumni networks worldwide.",
        colorGradient: "from-red-600 to-orange-600"
    },
    {
        id: "jadav",
        name: "Jadavpur University",
        shortName: "JU",
        type: "state",
        state: "West Bengal",
        website: "http://www.jaduniv.edu.in",
        admissionUrl: "http://www.jaduniv.edu.in",
        ugAdmissionUrl: "https://wbjeeb.in",
        pgAdmissionUrl: "http://www.jaduniv.edu.in/link_admission.php",
        status: "open",
        courses: [
            { name: "B.Tech", exam: "WBJEE" },
            { name: "MCA", exam: "WBJECA" },
            { name: "M.Sc", exam: "JU Test" },
            { name: "M.A", exam: "JU Test" },
            { name: "M.Tech", exam: "GATE" }
        ],
        helpline: {
            phone: "+91-33-24572227",
            email: "register@jadavpuruniversity.in",
            helpdesk: "http://www.jaduniv.edu.in/link_admission.php"
        },
        description: "Renowned globally for its engineering, science, and arts departments. Highly research-oriented, with exceptionally affordable fee structures and a prestigious legacy.",
        colorGradient: "from-indigo-600 to-pink-700"
    },
    {
        id: "sppu",
        name: "Savitribai Phule Pune University",
        shortName: "SPPU",
        type: "state",
        state: "Maharashtra",
        website: "http://www.unipune.ac.in",
        admissionUrl: "http://www.unipune.ac.in",
        ugAdmissionUrl: "https://campus.unipune.ac.in",
        pgAdmissionUrl: "https://campus.unipune.ac.in",
        status: "open",
        courses: [
            { name: "MBA", exam: "MAH-MBA-CET" },
            { name: "MCA", exam: "MAH-MCA-CET" },
            { name: "M.Sc", exam: "SPPU OEE" },
            { name: "B.A", exam: "SPPU OEE" }
        ],
        helpline: {
            phone: "+91-20-25621341",
            email: "pgadmissions@pun.unipune.ac.in",
            helpdesk: "https://campus.unipune.ac.in/cpg/Homepage.aspx"
        },
        description: "Known as the 'Oxford of the West', SPPU is one of the premier universities in Western India, housing elite departments in science, biotechnology, and management.",
        colorGradient: "from-violet-500 to-fuchsia-700"
    },
    {
        id: "osmania",
        name: "Osmania University",
        shortName: "OU",
        type: "state",
        state: "Telangana",
        website: "https://www.osmania.ac.in",
        admissionUrl: "https://www.osmania.ac.in",
        ugAdmissionUrl: "https://cpget.tsche.ac.in",
        pgAdmissionUrl: "https://cpget.tsche.ac.in",
        status: "open",
        courses: [
            { name: "B.Tech", exam: "TS EAMCET" },
            { name: "M.Sc", exam: "CPGET" },
            { name: "M.A", exam: "CPGET" },
            { name: "MCA", exam: "TS ICET" },
            { name: "MBA", exam: "TS ICET" },
            { name: "Law", exam: "TS LAWCET" }
        ],
        helpline: {
            phone: "+91-40-27098072",
            email: "oucpget2026@gmail.com",
            helpdesk: "https://cpget.tsche.ac.in/CPGET/CPGET_HomePage.aspx"
        },
        description: "One of the oldest and largest educational institutions in South India, located in Hyderabad. Rich legacy in humanities, science, and technology education.",
        colorGradient: "from-amber-600 to-red-700"
    },
    {
        id: "mumbai",
        name: "University of Mumbai",
        shortName: "MU",
        type: "state",
        state: "Maharashtra",
        website: "https://mu.ac.in",
        admissionUrl: "https://mu.ac.in",
        ugAdmissionUrl: "https://muadmission.samarth.edu.in",
        pgAdmissionUrl: "https://muadmission.samarth.edu.in",
        status: "upcoming",
        courses: [
            { name: "B.A", exam: "MU Admission" },
            { name: "B.Sc", exam: "MU Admission" },
            { name: "B.Com", exam: "MU Admission" },
            { name: "Law", exam: "MH-CET Law" },
            { name: "MBA", exam: "MAH-CET" }
        ],
        helpline: {
            phone: "+91-22-26543000",
            email: "admission.support@mu.ac.in",
            helpdesk: "https://mu.ac.in/admissions"
        },
        description: "Established in 1857, it is one of the earliest state universities in India, offering a massive array of courses through hundreds of affiliated colleges.",
        colorGradient: "from-blue-500 to-teal-500"
    },
    {
        id: "dtu",
        name: "Delhi Technological University",
        shortName: "DTU",
        type: "state",
        state: "Delhi",
        website: "https://www.dtu.ac.in",
        admissionUrl: "https://www.dtu.ac.in",
        ugAdmissionUrl: "https://jacdelhi.admissions.nic.in",
        pgAdmissionUrl: "https://www.dtu.ac.in/Web/Admission",
        status: "open",
        courses: [
            { name: "B.Tech", exam: "JEE Main" },
            { name: "MCA", exam: "NIMCET" },
            { name: "MBA", exam: "CAT" },
            { name: "M.Tech", exam: "GATE" }
        ],
        helpline: {
            phone: "+91-11-27896184",
            email: "academic@dtu.ac.in",
            helpdesk: "https://www.dtu.ac.in/Web/Admission"
        },
        description: "Formerly Delhi College of Engineering (DCE), DTU is a premier engineering state university, famous for its campus placements, coding culture, and research.",
        colorGradient: "from-cyan-600 to-indigo-800"
    },
    {
        id: "nsut",
        name: "Netaji Subhas University of Technology",
        shortName: "NSUT",
        type: "state",
        state: "Delhi",
        website: "http://www.nsut.ac.in",
        admissionUrl: "http://www.nsut.ac.in",
        ugAdmissionUrl: "https://jacdelhi.admissions.nic.in",
        pgAdmissionUrl: "http://www.nsut.ac.in/Admission",
        status: "open",
        courses: [
            { name: "B.Tech", exam: "JEE Main" },
            { name: "MBA", exam: "CAT" },
            { name: "M.Tech", exam: "GATE" }
        ],
        helpline: {
            phone: "+91-11-25000298",
            email: "nsutadmission@nsut.ac.in",
            helpdesk: "http://www.nsut.ac.in/Admission"
        },
        description: "A highly prestigious engineering state institution in Dwarka, Delhi. Prominently sought-after for computer science and electronics engineering.",
        colorGradient: "from-purple-600 to-indigo-700"
    },
    {
        id: "hbtu",
        name: "Harcourt Butler Technical University",
        shortName: "HBTU",
        type: "state",
        state: "Uttar Pradesh",
        website: "https://hbtu.ac.in",
        admissionUrl: "https://hbtu.ac.in",
        ugAdmissionUrl: "https://hbtu.ac.in/admission",
        pgAdmissionUrl: "https://hbtu.ac.in/admission",
        status: "open",
        courses: [
            { name: "B.Tech", exam: "JEE Main" },
            { name: "MCA", exam: "NIMCET" },
            { name: "MBA", exam: "CAT/CUET-PG" },
            { name: "M.Tech", exam: "GATE" }
        ],
        helpline: {
            phone: "+91-512-2534001",
            email: "admission@hbtu.ac.in",
            helpdesk: "https://hbtu.ac.in/admission"
        },
        description: "Located in Kanpur, HBTU is one of the oldest technical institutes in the country (est. 1921), highly famous for chemical and paint technology engineering.",
        colorGradient: "from-teal-600 to-emerald-700"
    }
];

// 2. Global State Variables
let currentMode = sessionStorage.getItem("uniportal_mode"); // 'ug' | 'pg' (null triggers overlay)
let activeExamFilter = sessionStorage.getItem("uniportal_exam") || ""; // specific exam or empty string for "All"
let activeTypeFilter = "all"; // 'all' | 'central' | 'state'
let activeCourseFilter = null;
let activeStateFilter = "";
let searchQuery = "";
let showStarredOnly = false;
let favoritedIds = JSON.parse(localStorage.getItem("uniportal_favorites") || "[]");
let currentTheme = localStorage.getItem("uniportal_theme") || "dark";

// 3. Exam Mapping Configuration
const examOptions = {
    ug: [
        { value: "", label: "All UG Exams" },
        { value: "CUET-UG", label: "CUET UG" },
        { value: "JEE Main", label: "JEE Main (B.Tech)" },
        { value: "TNEA", label: "TNEA (Tamil Nadu)" },
        { value: "WBJEE", label: "WBJEE (West Bengal)" },
        { value: "AMU Test", label: "AMU Entrance Test" }
    ],
    pg: [
        { value: "", label: "All PG Exams" },
        { value: "CUET-PG", label: "CUET PG" },
        { value: "NIMCET", label: "NIMCET (MCA)" },
        { value: "GATE", label: "GATE (M.Tech)" },
        { value: "CAT", label: "CAT (MBA)" },
        { value: "TANCET", label: "TANCET (Tamil Nadu)" },
        { value: "UGC-NET", label: "UGC-NET (Ph.D)" }
    ]
};

// 4. Document Ready Setup
document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initGateway();
    initThemeBtn();
});

// 5. Gateway Splash Setup & Visibility Controls
function initGateway() {
    const overlay = document.getElementById("gateway-overlay");
    
    if (!currentMode) {
        // First time user in session, show splash overlay
        overlay.classList.add("active");
        document.body.style.overflow = "hidden"; // Disable scroll
        document.getElementById("gateway-screen-1").classList.add("active");
        document.getElementById("gateway-screen-2").classList.remove("active");
        
        // Hide close button so they must choose a path
        const closeBtn = document.getElementById("gateway-close-btn");
        if (closeBtn) closeBtn.style.display = "none";
    } else {
        // Returning session user, load preferences directly
        overlay.classList.remove("active");
        document.body.style.overflow = "";
        
        // Show close button for future settings/path modifications
        const closeBtn = document.getElementById("gateway-close-btn");
        if (closeBtn) closeBtn.style.display = "flex";
        
        initMainPage();
    }
}

// Open gateway manually to change level/exam settings (via Path button)
function triggerGatewayOverlay() {
    const overlay = document.getElementById("gateway-overlay");
    if (!overlay) return;
    
    overlay.classList.add("active");
    document.body.style.overflow = "hidden"; // Disable scroll
    
    // Reset to Screen 1
    const screen1 = document.getElementById("gateway-screen-1");
    const screen2 = document.getElementById("gateway-screen-2");
    if (screen1) screen1.classList.add("active");
    if (screen2) screen2.classList.remove("active");
    
    // Show close button so they can dismiss if they want to cancel changing settings
    const closeBtn = document.getElementById("gateway-close-btn");
    if (closeBtn) closeBtn.style.display = "flex";
}

// Close gateway manually
function closeGatewayOverlay() {
    const overlay = document.getElementById("gateway-overlay");
    if (overlay) {
        overlay.classList.remove("active");
    }
    document.body.style.overflow = ""; // Enable scroll
}

// 6. Gateway Interaction Handlers
function selectGatewayLevel(level) {
    currentMode = level;
    
    // Switch Screen overlay
    document.getElementById("gateway-screen-1").classList.remove("active");
    document.getElementById("gateway-screen-2").classList.add("active");
    
    // Render Step 2 list dynamically
    const examsList = document.getElementById("gateway-exams-list");
    examsList.innerHTML = "";
    
    const list = examOptions[level];
    list.forEach(exam => {
        const btn = document.createElement("button");
        btn.className = "gateway-list-btn";
        btn.onclick = () => selectGatewayExam(exam.value);
        
        // Custom subtitle
        let desc = "सभी उपलब्ध कोर्सेज दिखाएं";
        if (exam.value === "CUET-UG") desc = "Common University Entrance Test (Undergrad)";
        if (exam.value === "CUET-PG") desc = "Common University Entrance Test (Postgrad)";
        if (exam.value === "JEE Main") desc = "For Engineering admissions (B.Tech)";
        if (exam.value === "NIMCET") desc = "For MCA Admissions";
        if (exam.value === "GATE") desc = "For Engineering Masters (M.Tech)";
        if (exam.value === "CAT") desc = "For Management admissions (MBA)";
        
        btn.innerHTML = `
            <div>
                <span style="display: block; font-size: 1rem; font-weight: 700;">${exam.label}</span>
                <span style="font-size: 0.75rem; color: var(--text-muted); font-weight: 500;">${desc}</span>
            </div>
            <i class="ri-arrow-right-line"></i>
        `;
        examsList.appendChild(btn);
    });
}

function backToGatewayScreen1() {
    currentMode = null;
    document.getElementById("gateway-screen-2").classList.remove("active");
    document.getElementById("gateway-screen-1").classList.add("active");
}

function selectGatewayExam(exam) {
    activeExamFilter = exam;
    
    // Persist preferences in sessionStorage
    sessionStorage.setItem("uniportal_mode", currentMode);
    sessionStorage.setItem("uniportal_exam", activeExamFilter);
    
    // Hide Overlay
    const overlay = document.getElementById("gateway-overlay");
    if (overlay) {
        overlay.classList.remove("active");
    }
    document.body.style.overflow = "";
    
    // Show close button for future settings/path modifications
    const closeBtn = document.getElementById("gateway-close-btn");
    if (closeBtn) closeBtn.style.display = "flex";
    
    // Initialise components
    initMainPage();
}

// 7. Initialise main page content after mode is set
function initMainPage() {
    updateHeaderSelectors();
    initFilterControls();
    renderStateDropdown();
    renderCoursePills();
    
    // Swap dynamic content modules based on mode
    renderDeadlines();
    renderRoadmap();
    renderResources();
    
    renderUniversities();
    updateStats();
    initCountdowns();
}

// 8. Update header switch buttons and exam dropdown
function updateHeaderSelectors() {
    // Mode switcher buttons
    const ugBtn = document.getElementById("mode-ug-btn");
    const pgBtn = document.getElementById("mode-pg-btn");
    
    if (currentMode === "ug") {
        ugBtn.classList.add("active");
        pgBtn.classList.remove("active");
    } else {
        pgBtn.classList.add("active");
        ugBtn.classList.remove("active");
    }
    
    // Exam dropdown list options
    const select = document.getElementById("header-exam-select");
    select.innerHTML = "";
    
    const list = examOptions[currentMode];
    list.forEach(exam => {
        const opt = document.createElement("option");
        opt.value = exam.value;
        opt.textContent = exam.label;
        if (exam.value === activeExamFilter) {
            opt.selected = true;
        }
        select.appendChild(opt);
    });
}

// 9. Set level switch from Sticky Header
function setModeViaHeader(level) {
    currentMode = level;
    activeExamFilter = ""; // Default to "All Exams" of that level on toggle
    
    sessionStorage.setItem("uniportal_mode", currentMode);
    sessionStorage.setItem("uniportal_exam", activeExamFilter);
    
    // Reset secondary filters to default
    activeCourseFilter = null;
    
    initMainPage();
}

// 10. Initialise Main filter listeners
function initFilterControls() {
    // Search input
    const searchInput = document.getElementById("search-input");
    searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        renderUniversities();
    });

    // Exam select in header listener
    const headerExamSelect = document.getElementById("header-exam-select");
    headerExamSelect.addEventListener("change", (e) => {
        activeExamFilter = e.target.value;
        sessionStorage.setItem("uniportal_exam", activeExamFilter);
        
        // Auto-select corresponding course pill to match exam for user convenience
        if (activeExamFilter === "JEE Main") activeCourseFilter = "B.Tech";
        else if (activeExamFilter === "NIMCET") activeCourseFilter = "MCA";
        else if (activeExamFilter === "GATE") activeCourseFilter = "M.Tech";
        else if (activeExamFilter === "CAT") activeCourseFilter = "MBA";
        else activeCourseFilter = null;
        
        renderCoursePills(); // re-highlight pills
        renderUniversities();
    });

    // Segment Tab selector for University Type (All, Central, State)
    const typeTabs = document.querySelectorAll(".type-tab");
    typeTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            typeTabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            activeTypeFilter = tab.getAttribute("data-type");
            renderUniversities();
        });
    });

    // Favorites only toggle
    const favToggle = document.getElementById("fav-toggle");
    favToggle.addEventListener("change", (e) => {
        showStarredOnly = e.target.checked;
        renderUniversities();
    });

    // State select dropdown change listener
    const stateSelect = document.getElementById("state-select");
    stateSelect.addEventListener("change", (e) => {
        activeStateFilter = e.target.value;
        renderUniversities();
    });

    // Reset button
    const resetBtn = document.getElementById("reset-filters-btn");
    resetBtn.addEventListener("click", () => {
        activeCourseFilter = null;
        activeStateFilter = "";
        searchQuery = "";
        showStarredOnly = false;
        
        searchInput.value = "";
        stateSelect.value = "";
        favToggle.checked = false;
        
        // Reset type tabs
        typeTabs.forEach(t => t.classList.remove("active"));
        if (typeTabs[0]) typeTabs[0].classList.add("active");
        
        // Reset exam select in header to show "All"
        activeExamFilter = "";
        sessionStorage.setItem("uniportal_exam", "");
        
        updateHeaderSelectors();
        renderCoursePills();
        renderUniversities();
    });
}

// 11. Render Course Pills dynamically based on level (UG vs PG)
function renderCoursePills() {
    const container = document.getElementById("course-filters-container");
    container.innerHTML = "";
    
    let pills = [];
    if (currentMode === "ug") {
        pills = [
            { name: "B.Tech", label: "B.Tech (Engg)" },
            { name: "B.Sc", label: "B.Sc (Science)" },
            { name: "B.A", label: "B.A (Arts)" },
            { name: "B.Com", label: "B.Com (Commerce)" },
            { name: "BBA", label: "BBA (Management)" },
            { name: "BCA", label: "BCA (Computers)" },
            { name: "Agriculture", label: "Agriculture" },
            { name: "Pharmacy", label: "Pharmacy" }
        ];
    } else {
        pills = [
            { name: "M.Tech", label: "M.Tech" },
            { name: "M.Sc", label: "M.Sc" },
            { name: "M.A", label: "M.A" },
            { name: "M.Com", label: "M.Com" },
            { name: "MBA", label: "MBA (Management)" },
            { name: "MCA", label: "MCA (Computers)" },
            { name: "Law", label: "Law (LLB/LLM)" },
            { name: "Ph.D", label: "Ph.D / Research" }
        ];
    }
    
    pills.forEach(p => {
        const btn = document.createElement("button");
        btn.className = "course-pill";
        if (activeCourseFilter === p.name) {
            btn.classList.add("active");
        }
        btn.textContent = p.label;
        btn.addEventListener("click", () => {
            if (activeCourseFilter === p.name) {
                activeCourseFilter = null;
                btn.classList.remove("active");
            } else {
                const active = container.querySelector(".course-pill.active");
                if (active) active.classList.remove("active");
                activeCourseFilter = p.name;
                btn.classList.add("active");
            }
            renderUniversities();
        });
        container.appendChild(btn);
    });
}

// 12. Dynamic rendering of State Dropdown options
function renderStateDropdown() {
    const stateSelect = document.getElementById("state-select");
    stateSelect.innerHTML = '<option value="">All States / UTs</option>';
    
    // Filter states where at least one university offers selected level
    const matchedUnis = universities.filter(u => u.courses.some(c => {
        const isUgExam = ["CUET-UG", "JEE Main", "JEE Advanced", "AMU Test", "JMI Test/CUET", "TNEA", "WBJEE", "IPU CET / CUET", "MU Admission", "CUET-UG / JMI Test", "CUET-UG / AMU Test", "Pharmacy Test", "CPGET", "BCA Test"].some(exam => c.exam.includes(exam));
        return currentMode === "ug" ? isUgExam : !isUgExam;
    }));
    
    const uniqueStates = [...new Set(matchedUnis.map(u => u.state))].sort();
    
    uniqueStates.forEach(state => {
        const option = document.createElement("option");
        option.value = state;
        option.textContent = state;
        stateSelect.appendChild(option);
    });
}

// 13. Swapping Countdowns modules dynamically based on mode
function renderDeadlines() {
    const container = document.getElementById("deadlines-grid-container");
    container.innerHTML = "";
    
    let deadlines = [];
    if (currentMode === "ug") {
        deadlines = [
            { 
                title: "CUET UG 2026 Exam Window", 
                dateLabel: "Ongoing: 15 - 31 May 2026", 
                targetTime: "ongoing" 
            },
            { 
                title: "JoSAA 2026 Choice Filling", 
                dateLabel: "Starts: 2 June 2026", 
                targetTime: new Date("2026-06-02T10:00:00").getTime() 
            },
            { 
                title: "DU CSAS UG Registrations", 
                dateLabel: "Starts: Early June 2026", 
                targetTime: new Date("2026-06-05T10:00:00").getTime() 
            },
            { 
                title: "IPU CET UG Counselling", 
                dateLabel: "Starts: 15 June 2026", 
                targetTime: new Date("2026-06-15T10:00:00").getTime() 
            }
        ];
    } else {
        deadlines = [
            { 
                title: "CCMT 2026 M.Tech Registration", 
                dateLabel: "Last Date: 5 June 2026", 
                targetTime: new Date("2026-06-05T23:59:00").getTime() 
            },
            { 
                title: "NIMCET 2026 MCA Exam", 
                dateLabel: "Exam Date: 6 June 2026", 
                targetTime: new Date("2026-06-06T14:00:00").getTime() 
            },
            { 
                title: "DU CSAS PG Counselling", 
                dateLabel: "Last Date: 7 June 2026", 
                targetTime: new Date("2026-06-07T23:59:00").getTime() 
            },
            { 
                title: "GATE 2026 Counselling (COAP)", 
                dateLabel: "Portal Open Now", 
                targetTime: "ongoing" 
            }
        ];
    }
    
    deadlines.forEach((dl, index) => {
        const card = document.createElement("div");
        card.className = "date-card";
        
        let countdownHtml = "";
        if (dl.targetTime === "ongoing") {
            countdownHtml = `
                <div class="status-badge status-open" style="font-size: 0.8rem; font-weight: 700; padding: 6px 12px; display: inline-flex; align-items: center; gap: 6px; border-radius: 12px; margin-top: 4px;">
                    <span class="pulse-indicator"></span>Active / Open
                </div>
            `;
        } else {
            countdownHtml = `
                <div class="countdown-box" data-target-time="${dl.targetTime}" id="deadline-timer-${index}">
                    <!-- Loaded via ticker -->
                </div>
            `;
        }
        
        card.innerHTML = `
            <div>
                <div class="date-card-title">${dl.title}</div>
                <div class="date-val">${dl.dateLabel}</div>
            </div>
            ${countdownHtml}
        `;
        container.appendChild(card);
    });
}

// 14. Swapping Roadmaps modules dynamically based on mode
function renderRoadmap() {
    const container = document.getElementById("guide-timeline-container");
    container.innerHTML = "";
    
    let steps = [];
    if (currentMode === "ug") {
        steps = [
            { num: 1, title: "Form Registration", desc: "NTA की वेबसाइट पर जाकर CUET-UG या JEE Main का फॉर्म भरें और यूनिवर्सिटीज़ चुनें।" },
            { num: 2, title: "Appear for Exam", desc: "12वीं क्लास के सिलेबस पर आधारित डोमेन टेस्ट और लैंग्वेज पेपर्स की परीक्षा दें।" },
            { num: 3, title: "Check Answer Key", desc: "परीक्षा के बाद जारी आंसर-की चेक करें और आवश्यक होने पर ऑब्जेक्शन दर्ज करें।" },
            { num: 4, title: "Scorecard Out", desc: "आधिकारिक NTA स्कोरकार्ड डाउनलोड करें (जिसमें पर्सेटाइल और नॉर्मलाइज्ड स्कोर होगा)।" },
            { num: 5, title: "Apply for Counselling", desc: "यूनिवर्सिटीज के अलग काउंसलिंग पोर्टल्स (जैसे DU CSAS UG, JoSAA) पर प्रेफरेंस भरें।" },
            { num: 6, title: "Seat Allocation", desc: "दस्तावेज वेरिफिकेशन पूरा करें और कॉलेज फीस भरकर अपनी सीट लॉक करें।" }
        ];
    } else {
        steps = [
            { num: 1, title: "Exam Registration", desc: "CUET-PG, NIMCET, GATE, या CAT जैसी प्रवेश परीक्षाओं का रजिस्ट्रेशन फॉर्म भरें।" },
            { num: 2, title: "Appear for Exam", desc: "ग्रेजुएशन स्तर और विशिष्ट विषय (Subject Specific) सिलेबस पर आधारित परीक्षा दें।" },
            { num: 3, title: "Cut-offs Analysis", desc: "विभिन्न यूनिवर्सिटीज और परीक्षाओं के कट-ऑफ रैंक्स तथा परसेंटाइल का विश्लेषण करें।" },
            { num: 4, title: "GATE Score / Rank", desc: "अपना फाइनल रिजल्ट कार्ड और ऑल इंडिया रैंक (AIR) डाउनलोड करें।" },
            { num: 5, title: "Counselling Portal", desc: "यूनिवर्सिटी पीजी पोर्टल्स (जैसे DU CSAS PG, NIMCET, CCMT) पर प्रेफरेंस चॉइस लॉक करें।" },
            { num: 6, title: "Document Verification", desc: "ग्रेजुएशन की डिग्री वेरीफाई करवाएं और एडमिशन फीस भरकर सीट फ्रीज करें।" }
        ];
    }
    
    steps.forEach(s => {
        const step = document.createElement("div");
        step.className = "guide-step";
        step.innerHTML = `
            <div class="step-num">${s.num}</div>
            <h3>${s.title}</h3>
            <p>${s.desc}</p>
        `;
        container.appendChild(step);
    });
}

// 15. Swapping Resource Hub modules dynamically based on mode
function renderResources() {
    const container = document.getElementById("resources-grid-container");
    container.innerHTML = "";
    
    let resources = [];
    if (currentMode === "ug") {
        resources = [
            { icon: "ri-file-text-line", title: "CUET UG Syllabus Booklet", desc: "विषय-वार आधिकारिक सिलेबस डाउनलोड करें ताकि आप परीक्षा के लिए सही टॉपिक्स पढ़ सकें।", url: "https://cuetug.ntaonline.in/" },
            { icon: "ri-file-list-3-line", title: "JEE Main PYQs papers", desc: "पिछले वर्षों के प्रश्न-पत्रों को हल करके परीक्षा के पैटर्न और कठिनाई स्तर को समझें।", url: "https://nta.ac.in/Downloads" },
            { icon: "ri-question-answer-line", title: "UG Admissions FAQ", desc: "सीट रिजर्वेशन, डोमेन सब्जेक्ट मैपिंग, और काउंसलिंग प्रक्रियाओं से जुड़े सभी सामान्य सवालों के जवाब यहाँ देखें।", url: "https://www.ugc.gov.in" }
        ];
    } else {
        resources = [
            { icon: "ri-file-text-line", title: "CUET PG Syllabus Sheet", desc: "स्नातकोत्तर परीक्षा (Postgrad) के विषयों का पाठ्यक्रम और टेस्ट-कोड गाइड यहाँ से प्राप्त करें।", url: "https://pgcuet.samarth.ac.in/" },
            { icon: "ri-file-list-3-line", title: "NIMCET & GATE Old Papers", desc: "विगत वर्षों के कंप्यूटर एप्लीकेशन और तकनीकी परीक्षा पेपर्स हल करें।", url: "https://www.nimcet.in" },
            { icon: "ri-question-answer-line", title: "PG Counselling Guideline", desc: "सीसीएमटी (CCMT), निमसेट काउंसलिंग, और गेट स्कोर कार्ड के उपयोग से जुड़े नियम पढ़ें।", url: "https://www.ugc.gov.in" }
        ];
    }
    
    resources.forEach(r => {
        const card = document.createElement("div");
        card.className = "resource-card";
        card.innerHTML = `
            <div>
                <div class="resource-icon"><i class="${r.icon}"></i></div>
                <h3>${r.title}</h3>
                <p>${r.desc}</p>
            </div>
            <a href="${r.url}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
                <i class="ri-external-link-line"></i> Visit Portal
            </a>
        `;
        container.appendChild(card);
    });
}

// 16. Render Universities matching selected Mode and selected Entrance Exam
function renderUniversities() {
    const grid = document.getElementById("universities-grid");
    grid.innerHTML = "";
    
    // Filter matching universities
    const filteredUnis = universities.filter(uni => {
        // 1. University Type filter (All, Central, State)
        const matchesType = activeTypeFilter === "all" || uni.type === activeTypeFilter;

        // 2. Search Query Match
        const matchesSearch = searchQuery === "" || 
            uni.name.toLowerCase().includes(searchQuery) ||
            uni.shortName.toLowerCase().includes(searchQuery) ||
            uni.state.toLowerCase().includes(searchQuery) ||
            uni.courses.some(c => c.name.toLowerCase().includes(searchQuery) || c.exam.toLowerCase().includes(searchQuery));
            
        // 3. State Match
        const matchesState = activeStateFilter === "" || uni.state === activeStateFilter;
        
        // 4. Favorites Match
        const matchesFav = !showStarredOnly || favoritedIds.includes(uni.id);

        // 5. Level Mode Check (Does it offer any course in currentMode level?)
        // In our data, UG courses have exams like: CUET-UG, JEE, TNEA, WBJEE, AMU/JMI UG tests.
        // PG courses have exams like: CUET-PG, NIMCET, GATE, CAT, TANCET, etc.
        const levelExamList = currentMode === "ug" 
            ? ["CUET-UG", "JEE Main", "JEE Advanced", "AMU Test", "JMI Test/CUET", "TNEA", "WBJEE", "IPU CET / CUET", "MU Admission", "CUET-UG / JMI Test", "CUET-UG / AMU Test", "Pharmacy Test", "BCA Test", "Pharmacy"] 
            : ["CUET-PG", "NIMCET", "GATE", "CAT", "TANCET", "UGC-NET", "AMU Entrance Test", "JMI Entrance Test", "JU Test", "SPPU OEE", "CPGET", "MH-CET Law", "MAH-MBA-CET", "MAH-MCA-CET", "TS ICET", "TS LAWCET", "MAH-CET", "CAT/CUET-PG", "GATE/JMI", "JMI Test", "AMU Test", "NIMCET / IPU CET", "CAT / CMAT", "CLAT UG", "IPU PET", "WBJECA", "WBJECA / WBJEE"];

        const uniOffersModeCourses = uni.courses.some(c => levelExamList.includes(c.exam) || (currentMode === "ug" && c.exam.includes("UG")) || (currentMode === "pg" && c.exam.includes("PG")));
        
        // 6. Selected Exam Filter Match (if activeExamFilter is set)
        const matchesExam = activeExamFilter === "" || uni.courses.some(c => c.exam.includes(activeExamFilter));
        
        return matchesType && matchesSearch && matchesState && matchesFav && uniOffersModeCourses && matchesExam;
    });

    // Show empty state if no results
    if (filteredUnis.length === 0) {
        grid.innerHTML = `
            <div class="empty-state">
                <i class="ri-search-line"></i>
                <h3>No Universities Found</h3>
                <p>Try modifying your search queries, clearing filters, or changing the selected Exam in the header.</p>
            </div>
        `;
        return;
    }

    // Render cards
    filteredUnis.forEach(uni => {
        const isStarred = favoritedIds.includes(uni.id);
        const card = document.createElement("div");
        card.className = "university-card card-glow animate-fade-in";
        
        // Dynamic status badge color
        let statusText = "Open";
        let statusClass = "status-open";
        if (uni.status === "closed") {
            statusText = "Closed";
            statusClass = "status-closed";
        } else if (uni.status === "upcoming") {
            statusText = "Upcoming";
            statusClass = "status-upcoming";
        }

        // Render course badges (only display courses that match current level mode)
        const levelExamList = currentMode === "ug" 
            ? ["CUET-UG", "JEE Main", "JEE Advanced", "AMU Test", "JMI Test/CUET", "TNEA", "WBJEE", "IPU CET / CUET", "MU Admission", "CUET-UG / JMI Test", "CUET-UG / AMU Test", "Pharmacy Test", "BCA Test", "Pharmacy"] 
            : ["CUET-PG", "NIMCET", "GATE", "CAT", "TANCET", "UGC-NET", "AMU Entrance Test", "JMI Entrance Test", "JU Test", "SPPU OEE", "CPGET", "MH-CET Law", "MAH-MBA-CET", "MAH-MCA-CET", "TS ICET", "TS LAWCET", "MAH-CET", "CAT/CUET-PG", "GATE/JMI", "JMI Test", "AMU Test", "NIMCET / IPU CET", "CAT / CMAT", "CLAT UG", "IPU PET", "WBJECA", "WBJECA / WBJEE"];

        const filteredCourses = uni.courses.filter(c => levelExamList.includes(c.exam) || (currentMode === "ug" && c.exam.includes("UG")) || (currentMode === "pg" && c.exam.includes("PG")));

        // Highlight course matching selected exam (if activeExamFilter is present)
        const displayedCourses = filteredCourses.slice(0, 4);
        const extraCount = filteredCourses.length - 4;
        let courseTagsHtml = displayedCourses.map(c => {
            const isTargetExam = activeExamFilter !== "" && c.exam.includes(activeExamFilter);
            const styleHighlight = isTargetExam ? 'border-color: var(--accent-indigo); background: rgba(99, 102, 241, 0.12); color: var(--text-primary); font-weight: 700;' : '';
            return `<span class="badge course-badge" style="${styleHighlight}" title="Exam: ${c.exam}">${c.name} <small style="opacity: 0.75; font-size: 0.65rem;">(${c.exam})</small></span>`;
        }).join('');
        
        if (extraCount > 0) {
            courseTagsHtml += `<span class="badge course-badge extra-badge" title="Click 'More Info' to view all courses">+${extraCount} More</span>`;
        }

        const typeText = uni.type === "central" ? "Central University" : "State University";
        const typeBadgeClass = uni.type === "central" ? "badge-central" : "badge-state";

        // Direct Registration Link based on selected Mode - user experience is seamless!
        const registrationLink = currentMode === "ug" ? uni.ugAdmissionUrl : uni.pgAdmissionUrl;

        card.innerHTML = `
            <div class="card-header">
                <div class="logo-container bg-gradient-to-r ${uni.colorGradient}">
                    ${uni.shortName}
                </div>
                <button class="star-btn ${isStarred ? 'starred' : ''}" data-id="${uni.id}" aria-label="Favorite University">
                    <i class="${isStarred ? 'ri-star-fill' : 'ri-star-line'}"></i>
                </button>
            </div>
            
            <div class="card-body">
                <div class="status-row">
                    <span class="badge state-badge"><i class="ri-map-pin-line"></i> ${uni.state}</span>
                    <span class="badge status-badge ${statusClass}"><span class="pulse-indicator"></span>${statusText}</span>
                </div>
                <div style="margin-bottom: 8px;">
                    <span class="badge ${typeBadgeClass}" style="font-size: 0.7rem; font-weight: 700; text-transform: uppercase;">
                        ${typeText}
                    </span>
                </div>
                <h3 class="uni-name">${uni.name}</h3>
                <p class="uni-desc">${uni.description.substring(0, 110)}...</p>
                
                <div class="course-tags-container">
                    ${courseTagsHtml}
                </div>
            </div>
            
            <div class="card-footer">
                <button class="btn btn-secondary btn-icon" onclick="copyLink('${registrationLink}')" title="Copy Direct Application Link">
                    <i class="ri-share-forward-line"></i> Copy Link
                </button>
                <button class="btn btn-secondary" onclick="openUniModal('${uni.id}')">
                    More Info
                </button>
                <a href="${registrationLink}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="flex-grow: 1; justify-content: center;">
                    Register <i class="ri-arrow-right-up-line"></i>
                </a>
            </div>
        `;

        // Bind Star Toggle Button
        card.querySelector(".star-btn").addEventListener("click", (e) => {
            e.stopPropagation();
            toggleFavorite(uni.id, card.querySelector(".star-btn"));
        });

        grid.appendChild(card);
    });
}

// 17. Handle Favorites logic
function toggleFavorite(id, btn) {
    const index = favoritedIds.indexOf(id);
    if (index > -1) {
        favoritedIds.splice(index, 1);
        btn.classList.remove("starred");
        btn.querySelector("i").className = "ri-star-line";
        showToast("Removed from Favorites");
    } else {
        favoritedIds.push(id);
        btn.classList.add("starred");
        btn.querySelector("i").className = "ri-star-fill";
        showToast("Added to Favorites!", "success");
    }
    localStorage.setItem("uniportal_favorites", JSON.stringify(favoritedIds));
    updateStats();
    
    // If showStarredOnly is active, re-render immediately to hide the removed card
    if (showStarredOnly) {
        renderUniversities();
    }
}

// 18. Update stats counter
function updateStats() {
    // Show count of universities matching the active level mode
    const levelExamList = currentMode === "ug" 
        ? ["CUET-UG", "JEE Main", "JEE Advanced", "AMU Test", "JMI Test/CUET", "TNEA", "WBJEE", "IPU CET / CUET", "MU Admission", "CUET-UG / JMI Test", "CUET-UG / AMU Test", "Pharmacy Test", "BCA Test", "Pharmacy"] 
        : ["CUET-PG", "NIMCET", "GATE", "CAT", "TANCET", "UGC-NET", "AMU Entrance Test", "JMI Entrance Test", "JU Test", "SPPU OEE", "CPGET", "MH-CET Law", "MAH-MBA-CET", "MAH-MCA-CET", "TS ICET", "TS LAWCET", "MAH-CET", "CAT/CUET-PG", "GATE/JMI", "JMI Test", "AMU Test", "NIMCET / IPU CET", "CAT / CMAT", "CLAT UG", "IPU PET", "WBJECA", "WBJECA / WBJEE"];

    const totalInMode = universities.filter(uni => uni.courses.some(c => levelExamList.includes(c.exam) || (currentMode === "ug" && c.exam.includes("UG")) || (currentMode === "pg" && c.exam.includes("PG")))).length;

    document.getElementById("stat-total").textContent = totalInMode;
    
    const openCount = universities.filter(u => u.status === "open" && u.courses.some(c => levelExamList.includes(c.exam) || (currentMode === "ug" && c.exam.includes("UG")) || (currentMode === "pg" && c.exam.includes("PG")))).length;
    document.getElementById("stat-open").textContent = openCount;

    document.getElementById("stat-favs").textContent = favoritedIds.length;
}

// 19. Copy Link to clipboard
function copyLink(url) {
    navigator.clipboard.writeText(url)
        .then(() => {
            showToast("Direct Registration Link Copied!", "success");
        })
        .catch(err => {
            console.error("Failed to copy url: ", err);
            showToast("Could not copy link", "error");
        });
}

// 20. Custom Toast notification utility
function showToast(message, type = "info") {
    const toast = document.createElement("div");
    toast.className = `toast toast-${type} animate-slide-up`;
    
    let iconClass = "ri-information-line";
    if (type === "success") iconClass = "ri-checkbox-circle-line";
    if (type === "error") iconClass = "ri-alert-line";
    
    toast.innerHTML = `
        <i class="${iconClass}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(toast);
    
    // Remove toast after animation finishes
    setTimeout(() => {
        toast.classList.remove("animate-slide-up");
        toast.classList.add("animate-slide-down");
        setTimeout(() => toast.remove(), 400);
    }, 2500);
}

// 21. Modal Handlers
function openUniModal(id) {
    const uni = universities.find(u => u.id === id);
    if (!uni) return;

    const modalOverlay = document.getElementById("uni-modal");
    const modalContent = document.getElementById("modal-dynamic-content");

    // Dynamic courses tag formatting (showing only courses that match current level mode)
    const levelExamList = currentMode === "ug" 
        ? ["CUET-UG", "JEE Main", "JEE Advanced", "AMU Test", "JMI Test/CUET", "TNEA", "WBJEE", "IPU CET / CUET", "MU Admission", "CUET-UG / JMI Test", "CUET-UG / AMU Test", "Pharmacy Test", "BCA Test", "Pharmacy"] 
        : ["CUET-PG", "NIMCET", "GATE", "CAT", "TANCET", "UGC-NET", "AMU Entrance Test", "JMI Entrance Test", "JU Test", "SPPU OEE", "CPGET", "MH-CET Law", "MAH-MBA-CET", "MAH-MCA-CET", "TS ICET", "TS LAWCET", "MAH-CET", "CAT/CUET-PG", "GATE/JMI", "JMI Test", "AMU Test", "NIMCET / IPU CET", "CAT / CMAT", "CLAT UG", "IPU PET", "WBJECA", "WBJECA / WBJEE"];

    const filteredCourses = uni.courses.filter(c => levelExamList.includes(c.exam) || (currentMode === "ug" && c.exam.includes("UG")) || (currentMode === "pg" && c.exam.includes("PG")));

    const coursesHtml = filteredCourses.map(c => {
        const isTargetExam = activeExamFilter !== "" && c.exam.includes(activeExamFilter);
        const styleHighlight = isTargetExam ? 'border-color: var(--accent-indigo); background: rgba(99, 102, 241, 0.12); color: var(--text-primary);' : '';
        return `<span class="badge course-badge" style="padding: 6px 12px; margin-bottom: 4px; ${styleHighlight}" title="Exam: ${c.exam}">${c.name} <strong style="color: var(--accent-indigo); margin-left: 4px;">(${c.exam})</strong></span>`;
    }).join('');

    const typeText = uni.type === "central" ? "Central University (केंद्रीय विश्वविद्यालय)" : "State University (राज्य विश्वविद्यालय)";
    const modeLabelText = currentMode === "ug" ? "Undergraduate (UG)" : "Postgraduate (PG)";
    const registrationLink = currentMode === "ug" ? uni.ugAdmissionUrl : uni.pgAdmissionUrl;

    modalContent.innerHTML = `
        <div class="modal-header-section bg-gradient-to-r ${uni.colorGradient}">
            <div class="modal-header-main">
                <span class="modal-short-name">${uni.shortName}</span>
                <span class="modal-short-name" style="background: rgba(0,0,0,0.15); margin-left: 8px;">${modeLabelText}</span>
                <h2>${uni.name}</h2>
                <p><i class="ri-map-pin-line"></i> ${uni.state}, India | <strong>${typeText}</strong></p>
            </div>
        </div>
        
        <div class="modal-body-section">
            <div class="modal-description-box">
                <h3>About University</h3>
                <p>${uni.description}</p>
            </div>
            
            <div class="modal-grid">
                <div class="modal-grid-left">
                    <h3>Available ${modeLabelText} Courses & Exams</h3>
                    <div class="course-tags-container" style="gap: 8px;">
                        ${coursesHtml}
                    </div>
                    
                    <h3 style="margin-top: 24px;">Admission Entrance Requirements</h3>
                    <p style="font-size: 0.95rem; line-height: 1.6; color: var(--text-muted);">
                        इस विश्वविद्यालय में ${modeLabelText} स्तर पर प्रवेश के लिए ऊपर कोर्सेज के साथ दी गई परीक्षाओं (जैसे JEE Main, NIMCET, CUET-UG, TANCET या विश्वविद्यालय प्रवेश परीक्षा) में बैठना आवश्यक है।
                    </p>
                </div>
                
                <div class="modal-grid-right">
                    <h3>Admission Support & Helplines</h3>
                    <ul class="helpline-list">
                        <li>
                            <i class="ri-phone-fill"></i>
                            <div>
                                <span class="label">Phone Support</span>
                                <span class="value">${uni.helpline.phone}</span>
                            </div>
                        </li>
                        <li>
                            <i class="ri-mail-fill"></i>
                            <div>
                                <span class="label">Email Address</span>
                                <span class="value">${uni.helpline.email}</span>
                            </div>
                        </li>
                        <li>
                            <i class="ri-global-line"></i>
                            <div>
                                <span class="label">Official Website</span>
                                <a href="${uni.website}" target="_blank" class="value link-hover">${uni.website.replace('https://', '')} <i class="ri-arrow-right-up-line"></i></a>
                            </div>
                        </li>
                        <li>
                            <i class="ri-user-settings-fill"></i>
                            <div>
                                <span class="label">Admissions Helpdesk</span>
                                <a href="${uni.helpline.helpdesk}" target="_blank" class="value link-hover">Support Portal <i class="ri-arrow-right-up-line"></i></a>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
        
        <div class="modal-footer-section" style="gap: 10px;">
            <button class="btn btn-secondary" onclick="closeUniModal()">Close</button>
            <a href="${registrationLink}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                Go to Registration Portal <i class="ri-arrow-right-up-line"></i>
            </a>
        </div>
    `;

    modalOverlay.classList.add("active");
    document.body.style.overflow = "hidden"; // Disable background scrolling
}

function closeUniModal() {
    const modalOverlay = document.getElementById("uni-modal");
    modalOverlay.classList.remove("active");
    document.body.style.overflow = ""; // Enable scrolling
}

// Initialize theme on load
function initTheme() {
    document.documentElement.setAttribute("data-theme", currentTheme);
}

// Bind Theme Switcher Button (Dark / Light) and handle click event
function initThemeBtn() {
    const themeBtn = document.getElementById("theme-toggle-btn");
    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            currentTheme = currentTheme === "dark" ? "light" : "dark";
            document.documentElement.setAttribute("data-theme", currentTheme);
            localStorage.setItem("uniportal_theme", currentTheme);
            updateThemeIcon();
        });
    }
    updateThemeIcon();
}

function updateThemeIcon() {
    const themeBtn = document.getElementById("theme-toggle-btn");
    if (!themeBtn) return;
    const icon = themeBtn.querySelector("i");
    if (!icon) return;
    
    if (currentTheme === "dark") {
        icon.className = "ri-sun-line";
        themeBtn.title = "Switch to Light Mode";
    } else {
        icon.className = "ri-moon-line";
        themeBtn.title = "Switch to Dark Mode";
    }
}

// 22. Dynamic Countdown Timers Ticker
function initCountdowns() {
    function updateTimers() {
        const now = Date.now();
        const timers = document.querySelectorAll(".countdown-box[data-target-time]");
        
        timers.forEach(timer => {
            const targetTimeStr = timer.getAttribute("data-target-time");
            if (!targetTimeStr) return;
            
            const targetTime = parseInt(targetTimeStr, 10);
            if (isNaN(targetTime)) return;
            
            const distance = targetTime - now;
            
            if (distance < 0) {
                timer.innerHTML = "<span class='expired' style='font-size: 0.8rem; font-weight: 700; color: var(--status-closed-text);'>Completed</span>";
                return;
            }
            
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);
            
            timer.innerHTML = `
                <div class="countdown-unit">
                    <span class="num">${days}</span><span class="lbl">d</span>
                </div>
                <div class="countdown-unit">
                    <span class="num">${hours}</span><span class="lbl">h</span>
                </div>
                <div class="countdown-unit">
                    <span class="num">${minutes}</span><span class="lbl">m</span>
                </div>
                <div class="countdown-unit">
                    <span class="num">${seconds}</span><span class="lbl">s</span>
                </div>
            `;
        });
    }

    updateTimers();
    // Run timer only once to avoid duplicate loops
    if (window.timerInterval) clearInterval(window.timerInterval);
    window.timerInterval = setInterval(updateTimers, 1000);
}
