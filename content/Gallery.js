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
        title: 'Student volunteers at FSE 2026',
        date: '2026',
        description: 'Lab members joined the student volunteer team at FSE 2026 in Montreal.',
        photos: [
            { src: 'img/leonardo-fse2026-volunteers.jpg' },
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
        title: "Bilel's MSc defense",
        date: 'June 2026',
        description: 'Bilel defended his MSc thesis on performance anomaly detection at Mozilla.',
        href: '/blog/bilel-msc-defense',
        photos: [
            { src: 'img/bilel-thesis-defense-2026.jpeg' },
        ],
    },
    {
        title: 'Summer hike on Mont Royal',
        date: 'August 2025',
        description: 'Our yearly summer hike on Mont Royal.',
        href: '/blog/group-hike-2025',
        photos: [
            { src: 'img/group-pic-summer-2025.jpeg', caption: 'Stop at Beaver Lake' },
            { src: 'img/group-pic-summer-2025-2.jpeg', caption: 'The Montreal skyline from the summit' },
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
        title: 'Farewell to our interns',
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
        title: 'Lab group photo',
        date: 'Summer 2024',
        description: 'The REALISE Lab team in summer 2024.',
        href: '/team',
        photos: [
            { src: 'img/group-pic-summer-2024.jpg' },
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
        description: 'Rachna received the best presentation award at MSR 2024.',
        href: '/blog/msr-data-challenge',
        photos: [
            { src: 'img/2024-04-14_RachnaAward.jpg', caption: 'Receiving the award' },
            { src: 'img/2024-04-14_RachnaPresentation.jpg', caption: 'Presenting at MSR' },
        ],
    },
];
