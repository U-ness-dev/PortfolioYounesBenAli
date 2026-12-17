// ------------------------------------------------------------------
// PROJECT DATA
// All names, copy and media below are STRUCTURED PLACEHOLDERS.
// Swap in real projects by editing these objects — the layout,
// routing and animations adapt automatically.
// Drop real images into public/images/work/ and update `src`.
// ------------------------------------------------------------------

export interface ProjectMedia {
	type: "image" | "video" | "pdf";
	src: string;
	alt: string;
	caption?: string;
	className?: string;
	previewSrc?: string;
}

export interface Chapter {
	title: string;
	body: string;
	media?: ProjectMedia[];
	layout?: "default" | "gallery";
	initialCount?: number;
	batchSize?: number;
}

export interface ProjectLink {
	label: string;
	href: string;
	kind?: "pdf" | "external";
}

export interface ProjectRecommendation {
	title: string;
	note: string;
	imageSrc?: string;
	imageAlt?: string;
	previewSrc?: string;
	previewAlt?: string;
	pdfLabel?: string;
	pdfHref?: string;
}

export interface Project {
	slug: string;
	title: string;
	subtitle: string;
	year: string;
	role: string;
	disciplines: string[];
	focus: string;
	tools: string[];
	summary: string;
	statement: string;
	meta?: { label: string; value: string }[];
	links?: ProjectLink[];
	recommendation?: ProjectRecommendation;
	media: ProjectMedia[];
	chapters: Chapter[];
	featured?: boolean;
}

export const projects: Project[] = [
	{
		slug: "daikin-europe-internship",
		title: "Daikin Europe — Digital Marketing & Creative Experience",
		subtitle: "Marketing & creative communication within the Daikin360 team",
		year: "2026",
		role: "Marketing & Social Media Intern",
		disciplines: ["Digital marketing", "Creative content", "Visual communication"],
		focus: "Digital Marketing",
		tools: ["Adobe Experience Manager (AEM)", "Adobe Creative Cloud", "LinkedIn", "Microsoft Office"],
		summary:
			"A professional internship at Daikin Europe, contributing to digital marketing and creative communication within the Daikin360 marketing team.",
		statement:
			"During my internship at Daikin Europe, I contributed to digital marketing and creative communication within the Daikin360 team. Working in an international professional environment, I helped translate brand messages into clear, consistent visual and digital content across marketing touchpoints.",
		meta: [
			{ label: "Company", value: "Daikin Europe" },
			{ label: "Department", value: "Marketing" },
			{ label: "Team", value: "Daikin360" },
			{ label: "Role", value: "Marketing & Social Media Intern" },
			{
				label: "Project type",
				value: "Professional Internship / Digital Marketing / Creative Content",
			},
			{ label: "Location", value: "Belgium" },
			{ label: "Duration", value: "21 September 2026 – 18 December 2026" },
		],
		recommendation: {
			title: "Recommendation letter",
			note: "A recommendation letter written by Kevin Viader, my marketing internship mentor, at the end of my time with the Daikin360 team.",
			previewSrc: "/images/work/daikin/web/recommendation-letter-preview.jpg",
			previewAlt: "Recommendation letter preview",
			pdfLabel: "View recommendation letter (PDF)",
			pdfHref: "/images/work/daikin/web/recommendation-letter.pdf",
		},
		media: [
			{
				type: "image",
				src: "/images/work/daikin/web/daikin360-diagram.jpg",
				alt: "Daikin 360 seven-segment diagram (2027)",
				className: "media--diagram",
			},
		],
		chapters: [
			{
				title: "Context",
				body: "This internship took place at Daikin Europe within the marketing department, as part of the Daikin360 team. Daikin360 is a Daikin brand focused on clear, service-oriented communication. Working in this international business environment gave me hands-on experience with how a large organisation plans, produces and communicates marketing content across channels.",
			},
			{
				title: "My responsibilities",
				body: "My role covered a mix of digital and creative tasks. I contributed to social media content creation, including LinkedIn content and communication. I also worked on brochure and marketing material design, supported website-related work for Daikin360, and used Adobe Experience Manager (AEM) as part of the content workflow. Throughout the internship, I took international marketing and content localisation into account, paid close attention to brand consistency and visual communication, and collaborated closely with the marketing team.",
			},
			{
				title: "Selected work — brochures & printed materials",
				body: "Three brochures produced during the internship. Each card previews the first page; open it to view the full PDF.",
				layout: "gallery",
				media: [
					{
						type: "pdf",
						src: "/images/work/daikin/web/brochure-1.pdf",
						previewSrc: "/images/work/daikin/web/brochure-1-preview.jpg",
						alt: "Brochure 1",
						caption: "Brochure 01 — printed material (PDF)",
					},
					{
						type: "pdf",
						src: "/images/work/daikin/web/brochure-2.pdf",
						previewSrc: "/images/work/daikin/web/brochure-2-preview.jpg",
						alt: "Brochure 2",
						caption: "Brochure 02 — printed material (PDF)",
					},
					{
						type: "pdf",
						src: "/images/work/daikin/web/brochure-3.pdf",
						previewSrc: "/images/work/daikin/web/brochure-3-preview.jpg",
						alt: "Brochure 3",
						caption: "Brochure 03 — printed material (PDF)",
					},
				],
			},
			{
				title: "Selected work — social media & LinkedIn",
				body: "LinkedIn content created for Daikin360. Carousel posts are labelled as such; the remaining posts are single-image publications. The final item shows the wireframe-to-final process for the first six posts.",
				layout: "gallery",
				initialCount: 3,
				batchSize: 3,
				media: [
					{
						type: "image",
						src: "/images/work/daikin/web/post-01.jpg",
						alt: "Daikin360 LinkedIn carousel post 1",
						caption: "LinkedIn carousel 01",
						className: "media--wide",
					},
					{
						type: "image",
						src: "/images/work/daikin/web/post-02.jpg",
						alt: "Daikin360 LinkedIn carousel post 2",
						caption: "LinkedIn carousel 02",
						className: "media--wide",
					},
					{
						type: "image",
						src: "/images/work/daikin/web/post-03.jpg",
						alt: "Daikin360 LinkedIn carousel post 3",
						caption: "LinkedIn carousel 03",
						className: "media--wide",
					},
					{
						type: "image",
						src: "/images/work/daikin/web/post-04.jpg",
						alt: "Daikin360 LinkedIn carousel post 4",
						caption: "LinkedIn carousel 04",
						className: "media--wide",
					},
					{
						type: "image",
						src: "/images/work/daikin/web/post-05.jpg",
						alt: "Daikin360 LinkedIn carousel post 5",
						caption: "LinkedIn carousel 05",
						className: "media--wide",
					},
					{
						type: "image",
						src: "/images/work/daikin/web/post-06.jpg",
						alt: "Daikin360 LinkedIn carousel post 6",
						caption: "LinkedIn carousel 06",
						className: "media--wide",
					},
					{
						type: "image",
						src: "/images/work/daikin/web/post-07.jpg",
						alt: "Daikin360 LinkedIn post 7",
						caption: "LinkedIn post 07",
						className: "media--portrait",
					},
					{
						type: "image",
						src: "/images/work/daikin/web/post-08.jpg",
						alt: "Daikin360 LinkedIn post 8",
						caption: "LinkedIn post 08",
						className: "media--portrait",
					},
					{
						type: "image",
						src: "/images/work/daikin/web/post-09.jpg",
						alt: "Daikin360 LinkedIn carousel post 9",
						caption: "LinkedIn carousel 09",
						className: "media--wide",
					},
					{
						type: "image",
						src: "/images/work/daikin/web/post-10.jpg",
						alt: "Daikin360 LinkedIn post 10",
						caption: "LinkedIn post 10",
						className: "media--portrait",
					},
					{
						type: "image",
						src: "/images/work/daikin/web/post-11.jpg",
						alt: "Daikin360 LinkedIn post 11",
						caption: "LinkedIn post 11",
						className: "media--portrait",
					},
					{
						type: "image",
						src: "/images/work/daikin/web/post-12.jpg",
						alt: "Daikin360 LinkedIn post 12",
						caption: "LinkedIn post 12",
						className: "media--portrait",
					},
					{
						type: "image",
						src: "/images/work/daikin/web/post-13.jpg",
						alt: "Daikin360 LinkedIn carousel post 13",
						caption: "LinkedIn carousel 13",
						className: "media--wide",
					},
					{
						type: "image",
						src: "/images/work/daikin/web/post-14.jpg",
						alt: "Daikin360 LinkedIn post 14",
						caption: "LinkedIn post 14",
						className: "media--portrait",
					},
					{
						type: "image",
						src: "/images/work/daikin/web/post-15.jpg",
						alt: "Daikin360 LinkedIn post 15",
						caption: "LinkedIn post 15",
						className: "media--portrait",
					},
					{
						type: "image",
						src: "/images/work/daikin/web/post-16.jpg",
						alt: "Daikin360 LinkedIn post 16",
						caption: "LinkedIn post 16",
						className: "media--portrait",
					},
					{
						type: "image",
						src: "/images/work/daikin/web/post-17.jpg",
						alt: "Daikin360 LinkedIn carousel post 17",
						caption: "LinkedIn carousel 17",
						className: "media--wide",
					},
					{
						type: "image",
						src: "/images/work/daikin/web/post-18.jpg",
						alt: "Daikin360 LinkedIn post 18",
						caption: "LinkedIn post 18",
						className: "media--portrait",
					},
					{
						type: "image",
						src: "/images/work/daikin/web/post-19.jpg",
						alt: "Daikin360 LinkedIn post 19",
						caption: "LinkedIn post 19",
						className: "media--portrait",
					},
					{
						type: "image",
						src: "/images/work/daikin/web/post-20.jpg",
						alt: "Daikin360 LinkedIn post 20",
						caption: "LinkedIn post 20",
						className: "media--portrait",
					},
					{
						type: "image",
						src: "/images/work/daikin/web/posts-process.jpg",
						alt: "Wireframe mockups and final designs for the first six LinkedIn posts",
						caption: "Process — first six posts from wireframe to final design",
						className: "media--process",
					},
				],
			},
			{
				title: "Selected work — case studies",
				body: "Three customer case studies covering different markets and sectors.",
				layout: "gallery",
				media: [
					{
						type: "image",
						src: "/images/work/daikin/web/case-study-1.jpg",
						alt: "Case study — Herdado de Esporão, Portugal",
						caption: "Portugal — Herdado de Esporão",
						className: "media--case-study",
					},
					{
						type: "image",
						src: "/images/work/daikin/web/case-study-2.jpg",
						alt: "Case study — MVM Dome, Hungary",
						caption: "Hungary — MVM Dome",
						className: "media--case-study",
					},
					{
						type: "image",
						src: "/images/work/daikin/web/case-study-3.jpg",
						alt: "Case study — Zorggroep Ter Weel, Netherlands",
						caption: "Netherlands — Zorggroep Ter Weel",
						className: "media--case-study",
					},
				],
			},
			{
				title: "Selected work — website & Daikin360",
				body: "Figma comparisons of Daikin360 pages I helped upgrade, showing the previous and redesigned versions side by side. Each card previews the comparison; open it to view the full PDF.",
				layout: "gallery",
				initialCount: 3,
				batchSize: 3,
				media: [
					{
						type: "pdf",
						src: "/images/work/daikin/web/website-compare-06.pdf",
						previewSrc: "/images/work/daikin/web/website-compare-06-preview.jpg",
						alt: "Old and new Daikin360 website comparison 06",
						caption: "Website comparison 06 (PDF)",
					},
					{
						type: "pdf",
						src: "/images/work/daikin/web/website-compare-07.pdf",
						previewSrc: "/images/work/daikin/web/website-compare-07-preview.jpg",
						alt: "Old and new Daikin360 website comparison 07",
						caption: "Website comparison 07 (PDF)",
					},
					{
						type: "pdf",
						src: "/images/work/daikin/web/website-compare-14.pdf",
						previewSrc: "/images/work/daikin/web/website-compare-14-preview.jpg",
						alt: "Old and new Daikin360 website comparison 14",
						caption: "Website comparison 14 (PDF)",
					},
					{
						type: "pdf",
						src: "/images/work/daikin/web/website-compare-19.pdf",
						previewSrc: "/images/work/daikin/web/website-compare-19-preview.jpg",
						alt: "Old and new Daikin360 website comparison 19",
						caption: "Website comparison 19 (PDF)",
					},
					{
						type: "pdf",
						src: "/images/work/daikin/web/website-compare-26.pdf",
						previewSrc: "/images/work/daikin/web/website-compare-26-preview.jpg",
						alt: "Old and new Daikin360 website comparison 26",
						caption: "Website comparison 26 (PDF)",
					},
					{
						type: "pdf",
						src: "/images/work/daikin/web/website-compare-30.pdf",
						previewSrc: "/images/work/daikin/web/website-compare-30-preview.jpg",
						alt: "Old and new Daikin360 website comparison 30",
						caption: "Website comparison 30 (PDF)",
					},
					{
						type: "pdf",
						src: "/images/work/daikin/web/website-compare-37.pdf",
						previewSrc: "/images/work/daikin/web/website-compare-37-preview.jpg",
						alt: "Old and new Daikin360 website comparison 37",
						caption: "Website comparison 37 (PDF)",
					},
					{
						type: "pdf",
						src: "/images/work/daikin/web/website-compare-42.pdf",
						previewSrc: "/images/work/daikin/web/website-compare-42-preview.jpg",
						alt: "Old and new Daikin360 website comparison 42",
						caption: "Website comparison 42 (PDF)",
					},
					{
						type: "pdf",
						src: "/images/work/daikin/web/website-compare-51.pdf",
						previewSrc: "/images/work/daikin/web/website-compare-51-preview.jpg",
						alt: "Old and new Daikin360 website comparison 51",
						caption: "Website comparison 51 (PDF)",
					},
				],
			},
			{
				title: "Selected work — other marketing materials",
				body: "Two overview boards used to review the work across the semester: one for the LinkedIn posts and one for the key Daikin360 pages.",
				layout: "gallery",
				media: [
					{
						type: "image",
						src: "/images/work/daikin/web/overview-sem1.jpg",
						alt: "Semester one overview of LinkedIn posts",
						caption: "Semester one overview — LinkedIn posts",
						className: "media--overview",
					},
					{
						type: "image",
						src: "/images/work/daikin/web/overview-web.jpg",
						alt: "Overview of key Daikin360 website pages",
						caption: "Daikin360 website — key pages",
						className: "media--overview",
					},
				],
			},
			{
				title: "What I learned",
				body: "This internship strengthened my ability to work in an international business environment and to apply corporate brand guidelines with care. I gained practical experience in digital content production, professional communication and collaboration, and international marketing workflows. Working with Adobe Experience Manager also gave me a better understanding of how content is managed and published in a professional digital ecosystem.",
			},
			{
				title: "Final reflection",
				body: "My time at Daikin Europe helped me bridge the gap between academic projects and professional creative work. It showed me how design, content and communication come together in a real business context, and it gave me the confidence to contribute to an international marketing team with responsibility and attention to detail.",
			},
		],
		featured: true,
	},
	{
		slug: "Branding",
		title: "Leglift",
		subtitle: "First full stack website",
		year: "2024",
		role: "Brand identity · Art direction",
		disciplines: ["Branding", "Graphic design", "Web design"],
		focus: "Branding & Web",
		tools: ["Illustrator", "Figma", "React", "VSCode"],
		summary:
			"A visual logo for fictional leg excercises website that I made for my first full stack website.",
		statement:
			"A logo for a leg excercises website that I made for my first full stack website.",
		media: [
			{
				type: "image",
				src: "/images/leglift.png",
				alt: "Leglift — identity",
				className: "media--logo",
			},
		],
		chapters: [
			{
				title: "Context",
				body: "During a course called WEB2, I was tasked to make a full stack website. I decided to make a leg excercises website called Leglift. I designed the logo and the website to be simple and easy to use.",
				media: [
					{
						type: "image",
						src: "/images/web2Home.png",
						alt: "Leglift — home page",
					},
				],
			},
			{
				title: "Concept",
				body: "The inspiration was first found from Basic fit's website, Smooth and calm coulours were used to make the website feel more welcoming and friendly. The logo was designed to be simple and memorable, with a focus on the letter 'L' and a leg excercise icon.",
			},
			{
				title: "Process",
				body: "During the process, i gather video material from content i made myself in the fitness center. I then edited the videos and made them into gifs to be used on the website. ",
				media: [
					{
						type: "image",
						src: "/images/web2EX.png",
						alt: "Leglift — exercises page",
					},
				],
			},
			{
				title: "Outcome",
				body: "Leglift was born for people who aren't familiar with leg excercises and want to learn how to do them. The website is easy to use and navigate, and discover leg excercises for beginners to experts.",
			},
		],
	},
	{
		slug: "Navisgo",
		title: "Navisgo",
		subtitle: "An navigation app for the visually impaired",
		year: "2024",
		role: "Design Ui / UX · Interaction design",
		disciplines: ["App design", "Interaction"],
		focus: "UI/UX",
		tools: ["Figma"],
		summary:
			"A navigation app for the visually impaired that uses audio cues and haptic feedback to guide users through their environment.",
		statement:
			"Navisgo is a navigation app for the visually impaired. It uses audio cues and haptic feedback to guide users through their environment, allowing them to navigate safely and independently.",
		media: [
			{
				type: "image",
				src: "/images/navisgo2.png",
				alt: "Navisgo — issue environment",
				className: "media--small",
			},
		],
		chapters: [
			{
				title: "Context",
				body: "The visually impaired often rely on audio cues to navigate their environment. Navisgo was designed to provide a more immersive and intuitive navigation experience, using sound and haptic feedback to guide users through their surroundings.",
			},
			{
				title: "Concept",
				body: "The concept came from Google Maps, but with a focus on the visually impaired. The app uses audio cues and haptic feedback to guide users through their environment, allowing them to navigate safely and independently.",
				media: [
					{
						type: "image",
						src: "/images/navisgo3.png",
						alt: "Navisgo — typography studies",
						className: "media--small",
					},
				],
			},
			{
				title: "Process",
				body: "The design process involved user testing with visually impaired individuals to gather feedback and improve the app's usability. The team iterated on the design based on user feedback, focusing on making the app as intuitive and accessible as possible.",
			},
			{
				title: "Outcome",
				body: "Navisgo was successful in providing a navigation solution for the visually impaired. Users reported feeling more confident and independent when navigating their environment with the app.",
			},
		],
	},
	{
		slug: "Flash Vision",
		title: "Flash Vision",
		subtitle: "A ( fictional ) telescope that can be used to travel ",
		year: "2024",
		role: "Product design",
		disciplines: ["UI / UX"],
		focus: "UI/UX",
		tools: ["Figma", "Adobe Express"],
		summary:
			"Flash vision is the brand name for a fictional telescope that can be used to travel in a flash of light to reach your desired destination.",
		statement:
			"Flash vision is a fictional telescope that can be used to travel in a flash of light to reach your desired destination. The design is inspired by the idea of a telescope that can be used to travel through space and time, allowing users to reach their destination in a unique and immersive way.",
		media: [
			{
				type: "image",
				src: "/images/FlashVision.png",
				alt: "Flash Vision — product design",
			},
		],
		chapters: [
			{
				title: "Context",
				body: "The brief was to design a fictional product that could be used to travel through space and time. The design needed to be immersive and intuitive, allowing users to reach their destination in a unique way.	",
			},
			{
				title: "Concept",
				body: "The concept was to create a fiction product and have no limitations on the design. The design is inspired by the idea of a telescope that can be used to travel through space and time, allowing users to reach their destination in a unique and immersive way.",
				media: [
					{
						type: "image",
						src: "/images/FlashVisionFooter.png",
						alt: "Flash Vision — product design",
					},
				],
			},

			{
				title: "Outcome",
				body: "Flash vision was successful in providing a unique and immersive experience for users. The design was well-received and praised for its creativity and innovation.",
			},
		],
	},
	{
		slug: "3d-renders",
		title: "3D Renders",
		subtitle: "Renders and experiments made in Blender",
		year: "2025",
		role: "3D design",
		disciplines: ["3D design"],
		focus: "3D",
		tools: ["Blender"],
		summary:
			"A growing collection of 3D renders and scene experiments made in Blender — mythology weapons, prehistoric props and playful scenes.",
		statement:
			"3D Renders is a collection of renders and experiments made in Blender. Each piece focuses on lighting, materials and composition to create a mood and tell a story in a single frame.",
		media: [
			{
				type: "image",
				src: "/images/DonutDONE.png",
				alt: "3D Renders — donut render",
			},
		],
		chapters: [
			{
				title: "Context",
				body: "This project collects my renders and experiments made in Blender. It is a space to explore lighting, materials and composition, and to keep pushing the quality of each scene further.",
			},
			{
				title: "Mythology weapons",
				body: "Renders of weapons inspired by greek mythology — Apollo, Athena, Poseidon and Zeus. Each model was sculpted and shaded in Blender with a focus on materials and dramatic lighting.",
				media: [
					{
						type: "image",
						src: "/images/ApolloWeapon.png",
						alt: "Apollo weapon — 3D render",
					},
					{
						type: "image",
						src: "/images/AthenaWeapon.png",
						alt: "Athena weapon — 3D render",
					},
					{
						type: "image",
						src: "/images/PosseidonWeapon.png",
						alt: "Poseidon weapon — 3D render",
					},
					{
						type: "image",
						src: "/images/ZeusWeapon.png",
						alt: "Zeus weapon — 3D render",
					},
				],
			},
			{
				title: "Prehistoric",
				body: "Props and studies for a prehistoric setting — an axe, a simple stick and a stone that blends into the environment.",
				media: [
					{
						type: "image",
						src: "/images/PrehistoricAxe.png",
						alt: "Prehistoric axe — 3D render",
					},
					{
						type: "image",
						src: "/images/Stick.png",
						alt: "Stick — 3D render",
					},
					{
						type: "image",
						src: "/images/FakeStone1.png",
						alt: "Fake stone — 3D render",
					},
				],
			},
			{
				title: "Playful renders",
				body: "Just for fun — a donut and a starfish character, made to practise modelling, texturing and lighting outside of a serious brief.",
				media: [
					{
						type: "image",
						src: "/images/DonutDONE.png",
						alt: "Donut — 3D render",
					},
					{
						type: "image",
						src: "/images/patrick.jpg",
						alt: "Patrick star — 3D render",
					},
				],
			},
		],
	},
	{
		slug: "Calmify",
		title: "Calmify",
		subtitle: "A meditation app for stress relief",
		year: "2024",
		role: "Product design",
		disciplines: ["UI / UX"],
		focus: "UI/UX",
		tools: ["Figma"],
		summary:
			"Calmify is a meditation app that helps users reduce stress and anxiety through guided meditation sessions and mindfulness exercises.",
		statement:
			"Calmify is a meditation app that helps users reduce stress and anxiety through guided meditation sessions and mindfulness exercises. The app provides a variety of meditation techniques and exercises to help users relax and improve their mental well-being.",
		media: [
			{
				type: "image",
				src: "/images/Calmify.png",
				alt: "Calmify — meditation app",
				className: "media--small",
			},
		],
		chapters: [
			{
				title: "Context",
				body: "The brief was to design a meditation app that helps users reduce stress and anxiety through guided meditation sessions and mindfulness exercises. The design needed to be calming and intuitive, allowing users to easily navigate the app and access the meditation sessions.",
			},
			{
				title: "Concept",
				body: "The concept was to create a calming and intuitive meditation app that helps users reduce stress and anxiety through guided meditation sessions and mindfulness exercises. The design is inspired by the idea of a peaceful and serene environment, allowing users to relax and improve their mental well-being.",
			},

			{
				title: "Outcome",
				body: "Calmify was successful in providing a calming and intuitive experience for users. The design was well-received and praised for its creativity and innovation.",
			},
		],
	},
	{
		slug: "BIFFF GUIDE",
		title: "BIFFF GUIDE",
		subtitle:
			"A guide feature app to report during the BIFFF festival for harassment, unsafe behavior.",
		year: "2024",
		role: "Art direction · Branding",
		disciplines: [" Design", "Branding", "Coding"],
		focus: "Branding & Web",
		tools: ["Figma", "Illustrator", "VSCode", "AI"],
		summary:
			"A guide feature app to report during the BIFFF festival for harassment, unsafe behavior.",
		statement:
			"A guide feature app to report during the BIFFF festival for harassment, unsafe behavior. The app provides a safe and anonymous way for users to report incidents and seek help.",
		media: [
			{
				type: "image",
				src: "/images/biffhometemplateHome.png",
				alt: "BIFFF GUIDE — home screen",
				className: "media--small",
			},
		],
		chapters: [
			{
				title: "Context",
				body: "The brief was to design a guide feature app to report during the BIFFF festival for harassment, unsafe behavior. The design needed to be intuitive and user-friendly, allowing users to easily navigate the app and access the reporting feature.",
				media: [
					{
						type: "image",
						src: "/images/biffhometemplate3.png",
						alt: "BIFFF GUIDE — context",
						className: "media--small",
					},
				],
			},
			{
				title: "Concept",
				body: "The concept was to create a safe and anonymous way for users to report incidents and seek help during the BIFFF festival. The design is inspired by the idea of a supportive and inclusive environment, allowing users to feel comfortable and confident in reporting incidents.",
				media: [
					{
						type: "image",
						src: "/images/biffhometemplate2.png",
						alt: "BIFFF GUIDE — concept",
						className: "media--small",
					},
				],
			},

			{
				title: "Outcome",
				body: "BIFFF GUIDE was successful in providing a safe and anonymous way for users to report incidents and seek help during the BIFFF festival. The design was well-received and praised for its creativity and innovation.",
			},
		],
	},
	{
		slug: "Where Are You?",
		title: "Where Are You?",
		subtitle: "An interactive window into urban data",
		year: "2026",
		role: "Final Work Bachelor MCT",
		disciplines: [
			"Creative development",
			"Interaction",
			"Game design",
			"Education",
		],
		focus: "Interactive / 3D",
		tools: [
			"Unity",
			"C#",
			"Blender",
			"Figma",
			"Illustrator",
			"Premiere Pro",
			"After Effects",
			"VSCode",
			"Blender",
			"Maya",
			"Substance Painter",
		],
		summary:
			"For my final work for the bachelor in Media and Communication Technology, Me & Hamza Sahmoudi created an interactive 3D Game for 8-12 year olds. The project aims to improve communication skills and educate them with history without them even noticing it. The game is set in a 3D environment  where the player has to find their way to a specific location or do a specific task in the world. The players has to communicate with each other in order to find their way to the destination.",
		statement:
			"Where Are You? is an interactive 3D Game for 8-12 year olds. The project aims to improve communication skills and educate them with history without them even noticing it. The game is set in a 3D environment where the player has to find their way to a specific location or do a specific task in the world. The players has to communicate with each other in order to find their way to the destination.",
		media: [
			{
				type: "image",
				src: "/images/Sleutelbeeld.jpg",
				alt: "Where Are You? — game project",
			},
		],
		chapters: [
			{
				title: "Context",
				body: "History and communication skills are important for children to learn, but they can be boring and unengaging. We want wanted to create a game that would make learning history and communication skills fun and interactive. The game is set in a 3D environment where the player has to find their way to a specific location or do a specific task in the world. The players has to communicate with each other in order to find their way to the destination.",
			},
			{
				title: "Concept",
				body: "The concept came from the games R.E.P.O and Where winds meet. We wanted to create a game that would make learning history and communication skills fun and interactive. The game is set in a 3D environment where the player has to find their way to a specific location or do a specific task in the world. ",
				media: [
					{
						type: "image",
						src: "/images/Front_Texture.jpg",
						alt: "Where Are You? — game project",
					},
				],
			},
			{
				title: "Process",
				body: "The design process involved user testing with children to gather feedback and improve the game's usability. The team iterated on the design based on user feedback, focusing on making the game as intuitive and engaging as possible.",
			},
			{
				title: "Outcome",
				body: "Where Are You? was successful in providing a fun and interactive way for children to learn history and communication skills. Users reported feeling more engaged and motivated to learn when playing the game.",
					media: [
					{
						type: "image",
						src: "/images/EducatiePrehistory.png",
						alt: "Where Are You? — game project",
					},
				],
			},
			
		],
	},
];

export function getProject(slug: string): Project | undefined {
	return projects.find((p) => p.slug === slug);
}

export function getAdjacentProject(slug: string): Project | undefined {
	const i = projects.findIndex((p) => p.slug === slug);
	if (i === -1 || i === projects.length - 1) return undefined;
	return projects[i + 1];
}
