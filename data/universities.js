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
        pgAdmissionUrl: "https://bhucuetpg.samarth.edu.in/",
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

export { universities, examOptions };
