// Photo albums shown on the /gallery page, newest first. Each album is one event.
// photos: paths under static/, the first one is the album cover; caption is optional.
// href (optional): blog post or page with the full story ("Read more").
export const gallery = [
    {
        title: 'Farewell lunch for Leonardo',
        date: 'December 2026',
        description: 'Saying goodbye to our visiting PhD student Leonardo at Les 3 Brasseurs in Montreal.',
        href: '/blog/leonardo-farewell',
        photos: [
            { src: 'img/leonardo-farewell-2026.jpg' },
        ],
    },
    {
        title: 'REALISE Lab summer gathering 2026',
        date: 'August 2026',
        description: 'Our summer get-together with good food and good company.',
        photos: [
            { src: 'img/summer-gathering-2026-1.jpg' },
            { src: 'img/summer-gathering-2026-2.jpg', caption: 'Dinner on the deck' },
            { src: 'img/summer-gathering-2026-3.jpg', caption: 'Dinner on the deck' },
        ],
    },
    {
        title: "Kawsar's MSc defense",
        date: 'July 2026',
        description: 'Kawsar defended his MSc thesis on GitHub SBOMs.',
        href: '/blog/kawsar-msc-defense',
        photos: [
            { src: 'img/kawsar-thesis-defense-2026-lab.jpg', caption: 'Celebrating with the lab after the defense' },
            { src: 'img/kawsar-thesis-defense-2026.jpg', caption: 'Kawsar with the examination committee' },
        ],
    },
    {
        title: 'FSE 2026 in Montreal',
        date: 'July 2026',
        description: 'FSE 2026 came to Montreal, hosted at Concordia, and many lab members joined the student volunteer team.',
        photos: [
            { src: 'img/leonardo-fse2026-volunteers.jpg', caption: 'The student volunteer team' },
            { src: 'img/fse2026-1.jpg', caption: 'At the registration desk' },
            { src: 'img/fse2026-2.jpg', caption: 'In a session' },
            { src: 'img/fse2026-3.jpg', caption: 'Coffee break' },
            { src: 'img/fse2026-4.jpg', caption: 'Coffee break' },
            { src: 'img/fse2026-5.jpg', caption: 'At the conference reception' },
        ],
    },
    {
        title: "Bilel's MSc defense",
        date: 'June 2026',
        description: 'Bilel defended his MSc thesis on performance anomaly detection at Mozilla.',
        href: '/blog/bilel-msc-defense',
        photos: [
            { src: 'img/bilel-thesis-defense-2026.jpeg' },
        ],
    },
    {
        title: 'ICSE 2026 in Rio de Janeiro',
        date: 'April 2026',
        description: 'The lab at ICSE 2026, the 48th International Conference on Software Engineering, in Rio de Janeiro, Brazil.',
        photos: [
            { src: 'img/icse2026-rio-1.jpg', caption: 'At the conference venue' },
            { src: 'img/icse2026-rio-2.jpg', caption: 'ICSE in Rio' },
            { src: 'img/icse2026-rio-3.jpg', caption: 'Presenting our paper on community-based analytics for library maintainers' },
        ],
    },
    {
        title: 'Farewell to our summer interns Uswah and Anchi',
        date: 'September 2025',
        description: 'Saying goodbye to our 2025 summer interns Uswah Yusuf and Anchi Li as their internships came to an end.',
        photos: [
            { src: 'img/anchi-farewell-2025-1.jpg' },
            { src: 'img/anchi-farewell-2025-2.jpg', caption: 'Time for cake' },
            { src: 'img/anchi-farewell-2025-3.jpg', caption: 'Pizza lunch with the lab' },
        ],
    },
    {
        title: 'REALISE Lab summer gathering 2025',
        date: 'August 2025',
        description: 'Our summer hike on Mont Royal, with a stop at Beaver Lake and the view of Montreal from the top.',
        href: '/blog/group-hike-2025',
        photos: [
            { src: 'img/summer-gathering-2025-3.jpg', caption: 'At the Mont Royal lookout' },
            { src: 'img/group-pic-summer-2025.jpeg', caption: 'Stop at Beaver Lake' },
            { src: 'img/group-pic-summer-2025-2.jpeg', caption: 'The Montreal skyline from the summit' },
            { src: 'img/summer-gathering-2025-1.jpg', caption: 'At the Mont Royal lookout' },
            { src: 'img/summer-gathering-2025-2.jpg', caption: 'At the Mont Royal lookout' },
        ],
    },
    {
        title: 'REALISE Lab end-of-year lunch 2024',
        date: 'December 2024',
        description: 'Our end-of-year lunch to wrap up 2024 together.',
        photos: [
            { src: 'img/end-of-year-lunch-2024-1.jpg' },
        ],
    },
    {
        title: 'Undergraduate Research Showcase',
        date: 'October 2024',
        description: 'Yasmine presented her poster at the Undergraduate Research Showcase.',
        href: '/blog/yasmine-poster',
        photos: [
            { src: 'img/YasminePP1.jpeg' },
            { src: 'img/YasminePP2.jpeg' },
        ],
    },
    {
        title: 'Life in the lab',
        date: 'August 2024',
        description: 'Everyday moments with the REALISE Lab team.',
        photos: [
            { src: 'img/life-in-the-lab-2024-1.jpg', caption: 'The team in the lab' },
            { src: 'img/life-in-the-lab-2024-2.jpg', caption: 'The team in the lab' },
            { src: 'img/life-in-the-lab-2024-3.jpg', caption: 'The team in the lab' },
        ],
    },
    {
        title: 'Farewell to our summer interns Adam and Yasmine',
        date: 'August 2024',
        description: 'Cake and cards to say goodbye to our summer interns Adam and Yasmine.',
        href: '/blog/adam-yasmine-farewell',
        photos: [
            { src: 'img/adam-yasmine-farewell-1.jpeg' },
            { src: 'img/adam-yasmine-farewell-2.jpeg' },
        ],
    },
    {
        title: 'CREATE SE4AI retreat and CSER 2024',
        date: 'July 2024',
        description: 'Meeting researchers from the CREATE SE4AI program in Kingston, and presenting at CSER.',
        href: '/blog/realise-lab-create-se4ai-retreat-cser-2024',
        photos: [
            { src: 'img/CREATE-RETREAT.jpg', caption: 'The CREATE SE4AI retreat in Kingston' },
            { src: "img/Prof-costa's-CSER-Presentation.jpg", caption: 'Prof. Costa presenting at CSER' },
        ],
    },
    {
        title: 'REALISE Lab summer gathering 2024',
        date: 'Summer 2024',
        description: 'Our summer 2024 hike on Mont Royal, from the lookout over Montreal to Beaver Lake.',
        photos: [
            { src: 'img/group-pic-summer-2024.jpg', caption: 'At the Mont Royal lookout' },
            { src: 'img/summer-gathering-2024-1.jpg', caption: 'By Beaver Lake' },
            { src: 'img/summer-gathering-2024-2.jpg', caption: 'By Beaver Lake' },
            { src: 'img/summer-gathering-2024-3.jpg', caption: 'By Beaver Lake' },
        ],
    },
    {
        title: 'Poster at SEMLA',
        date: '2024',
        description: 'Zakaria presented a poster on bias mitigation methods at SEMLA.',
        href: '/blog/semla-poster',
        photos: [
            { src: 'img/2024-06-12_SEMLA.jpeg' },
            { src: 'img/2024-06-12_SEMLA_2.jpeg' },
        ],
    },
    {
        title: 'Best presentation award at MSR 2024',
        date: 'April 2024',
        description: 'Rachna received the best presentation award at MSR 2024, held with ICSE 2024 in Lisbon.',
        href: '/blog/msr-data-challenge',
        photos: [
            { src: 'img/msr2024-award-1.jpg', caption: 'On stage at the MSR 2024 awards' },
            { src: 'img/2024-04-14_RachnaAward.jpg', caption: 'Receiving the award' },
            { src: 'img/msr2024-award-2.jpg', caption: 'Celebrating the award' },
            { src: 'img/2024-04-14_RachnaPresentation.jpg', caption: 'Presenting at MSR' },
        ],
    },
    {
        title: 'Total solar eclipse',
        date: 'April 2024',
        description: 'The lab took a break to watch the total solar eclipse at Parc Jean-Drapeau in Montreal, a once-in-a-lifetime event.',
        href: '/blog/montreal-solar-eclipse',
        photos: [
            { src: 'img/solar-eclipse-2024-1.jpg', caption: 'Eclipse glasses on' },
            { src: 'img/solar-eclipse-2024-2.jpg', caption: 'Huge crowds at Parc Jean-Drapeau' },
            { src: 'img/solar-eclipse-2024-3.jpg' },
            { src: 'img/solar-eclipse-2024-4.jpg', caption: 'The eclipse overhead' },
        ],
    },
    {
        title: 'Surprise birthday celebration',
        date: 'February 2024',
        description: 'A surprise birthday celebration for Prof. Costa, organized by the REALISE and DAS labs.',
        photos: [
            { src: 'img/surprise-birthday-2024-1.jpg' },
            { src: 'img/surprise-birthday-2024-2.jpg' },
            { src: 'img/surprise-birthday-2024-3.jpg' },
        ],
    },
];
