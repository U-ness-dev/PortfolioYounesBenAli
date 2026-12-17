import { useEffect, useRef, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import InteractiveImage from "../components/InteractiveImage";
import { useTransition } from "../components/Transition";
import { getAdjacentProject, getProject, type Chapter, type ProjectMedia } from "../data/projects";
import { useDevicePrefs } from "../hooks/useDevicePrefs";
import { useScrollReveals } from "../hooks/useScrollReveals";
import { asset } from "../lib/asset";

gsap.registerPlugin(ScrollTrigger);

function DocumentCard({ item, className = "" }: { item: ProjectMedia; className?: string }) {
	return (
		<a
			className={`chapter__doc ${className}`.trim()}
			href={asset(item.src)}
			target="_blank"
			rel="noreferrer"
			data-reveal
		>
			{item.previewSrc ? (
				<span className="chapter__doc-preview">
					<img src={asset(item.previewSrc)} alt="" loading="lazy" decoding="async" />
					<span className="chapter__doc-icon meta" aria-hidden="true">
						PDF
					</span>
				</span>
			) : (
				<span className="chapter__doc-icon meta" aria-hidden="true">
					PDF
				</span>
			)}
			<span className="chapter__doc-label">{item.caption ?? item.alt}</span>
			<span className="chapter__doc-hint meta">Open document ↗</span>
		</a>
	);
}

function ChapterSection({
	chapter,
	index,
	openLightbox,
}: {
	chapter: Chapter;
	index: number;
	openLightbox: (items: ProjectMedia[], index: number) => void;
}) {
	const media = chapter.media ?? [];
	const initialCount = chapter.initialCount ?? media.length;
	const batchSize = chapter.batchSize ?? 3;
	const [visibleCount, setVisibleCount] = useState(initialCount);
	const mediaRef = useRef<HTMLDivElement | null>(null);
	const shown = media.slice(0, visibleCount);
	const remaining = media.length - visibleCount;
	const lightboxItems = media.filter((item) => item.type !== "pdf");

	const loadMore = () => {
		const from = visibleCount;
		setVisibleCount(Math.min(visibleCount + batchSize, media.length));

		requestAnimationFrame(() => {
			const first = Array.from(mediaRef.current?.children ?? [])[from] as HTMLElement | undefined;
			if (!first) return;
			const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
			first.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
		});
	};

	return (
		<section className="chapter">
			<div className="chapter__label" data-reveal>
				<span className="meta chapter__label-number">{String(index + 1).padStart(2, "0")}</span>
				<h2 className="chapter__title">{chapter.title}</h2>
			</div>
			<p className="chapter__body" data-reveal>
				{chapter.body}
			</p>
			{media.length > 0 && (
				<div
					ref={mediaRef}
					className={`chapter__media${chapter.layout === "gallery" ? " chapter__media--gallery" : ""}`}
				>
					{shown.map((m, mi) => {
						if (m.type === "pdf") {
							return <DocumentCard item={m} key={`${m.src}-${mi}`} />;
						}

						return (
							<figure className="chapter__shot" key={`${m.src}-${mi}`} data-reveal>
								<button
									type="button"
									className="media-button"
									aria-label={`Open image: ${m.alt}`}
									onClick={() => openLightbox(lightboxItems, lightboxItems.indexOf(m))}
								>
									<InteractiveImage src={m.src} alt={m.alt} className={m.className} />
								</button>
								<figcaption className="meta chapter__caption">{m.caption ?? m.alt}</figcaption>
							</figure>
						);
					})}
					{remaining > 0 && (
						<div className="chapter__more" data-reveal>
							<button type="button" className="work-more" onClick={loadMore}>
								Show {Math.min(batchSize, remaining)} more
							</button>
						</div>
					)}
				</div>
			)}
		</section>
	);
}

export default function ProjectPage() {
	const { slug: rawSlug } = useParams<{ slug: string }>();
	const slug = rawSlug ? decodeURIComponent(rawSlug) : undefined;
	const project = slug ? getProject(slug) : undefined;
	const ref = useRef<HTMLElement>(null);
	const { fine, reduced } = useDevicePrefs();
	const { begin } = useTransition();
	const [lightbox, setLightbox] = useState<{ items: ProjectMedia[]; index: number } | null>(null);

	useScrollReveals(ref);

	useEffect(() => {
		if (!project) return;
		const section = ref.current;
		if (!section || !fine || reduced) return;
		const heroInner = section.querySelector(".project__hero .iimg__inner");
		const hero = section.querySelector(".project__hero");

		if (heroInner) {
			gsap.fromTo(
				heroInner,
				{ scale: 1.06 },
				{ scale: 1, duration: 1.4, ease: "power3.out" },
			);
		}
		if (hero) {
			gsap.to(hero, {
				yPercent: 8,
				ease: "none",
				scrollTrigger: {
					trigger: hero,
					start: "top bottom",
					end: "bottom top",
					scrub: true,
				},
			});
		}
	}, [project, fine, reduced]);

	useEffect(() => {
		if (!lightbox) return;
		const onKey = (e: KeyboardEvent) => {
			if (e.key === "Escape") setLightbox(null);
			if (e.key === "ArrowRight")
				setLightbox((l) => (l ? { ...l, index: (l.index + 1) % l.items.length } : l));
			if (e.key === "ArrowLeft")
				setLightbox((l) =>
					l ? { ...l, index: (l.index - 1 + l.items.length) % l.items.length } : l,
				);
		};
		document.body.style.overflow = "hidden";
		window.addEventListener("keydown", onKey);
		return () => {
			document.body.style.overflow = "";
			window.removeEventListener("keydown", onKey);
		};
	}, [lightbox]);

	if (!project) return <Navigate to="/" replace />;

	const next = getAdjacentProject(project.slug);
	const openLightbox = (items: ProjectMedia[], index: number) => setLightbox({ items, index });

	const meta = [
		{ label: "Year", value: project.year },
		{ label: "Role", value: project.role },
		{ label: "Disciplines", value: project.disciplines.join(", ") },
		{ label: "Tools", value: project.tools.join(", ") },
		...(project.meta ?? []),
	];

	return (
		<main className={`project project--${project.slug}`} ref={ref}>
			<div className="container">
				<Link
					to="/#work"
					className="project__back"
					onClick={(e) => {
						e.preventDefault();
						begin("/#work", { x: e.clientX, y: e.clientY });
					}}
				>
					Index
				</Link>

				<header className="project__head">
					<div className="project__kicker">
						<span className="meta">{project.disciplines.join(" · ")}</span>
					</div>
					<h1 className="project__title" data-reveal>
						{project.title}
					</h1>
					<p className="project__subtitle" data-reveal>
						{project.subtitle}
					</p>
				</header>

				<div className="project__intro">
					<p className="project__statement" data-reveal>
						{project.statement}
					</p>

					<dl className="project__meta">
						{meta.map((row) => (
							<div className="project__meta-row" key={`${row.label}-${row.value}`} data-reveal>
								<dt className="meta project__meta-label">{row.label}</dt>
								<dd className="project__meta-value">{row.value}</dd>
							</div>
						))}
					</dl>
				</div>
			</div>

			<div className="container project__hero" data-reveal>
				<button
					type="button"
					className="media-button"
					aria-label={`Open image: ${project.media[0]?.alt ?? project.title}`}
					onClick={() => project.media[0] && openLightbox(project.media, 0)}
				>
					<InteractiveImage
						src={project.media[0]?.src ?? ""}
						alt={project.media[0]?.alt ?? project.title}
						className={project.media[0]?.className}
						eager
					/>
				</button>
			</div>

			<div className="container project__chapters">
				{project.chapters.map((chapter, i) => (
					<ChapterSection
						key={`${project.slug}-${chapter.title}`}
						chapter={chapter}
						index={i}
						openLightbox={openLightbox}
					/>
				))}

				{project.recommendation && (
					<section className="chapter chapter--recommendation" key="recommendation">
						<div className="chapter__label" data-reveal>
							<span className="meta chapter__label-number">✦</span>
							<h2 className="chapter__title">{project.recommendation.title}</h2>
						</div>
						<p className="chapter__body" data-reveal>
							{project.recommendation.note}
						</p>
						<div
							className={`recommendation${
								project.recommendation.imageSrc
									? ""
									: project.recommendation.pdfHref
										? " recommendation--embed"
										: " recommendation--document"
							}`}
							data-reveal
						>
							{project.recommendation.imageSrc ? (
								<button
									type="button"
									className="media-button recommendation__preview"
									aria-label="Open recommendation letter preview"
									onClick={() =>
										openLightbox(
											[
												{
													type: "image",
													src: project.recommendation!.imageSrc!,
													alt: project.recommendation!.imageAlt ?? "Recommendation letter",
												},
											],
											0,
										)
									}
								>
									<img
										src={asset(project.recommendation.imageSrc)}
										alt={project.recommendation.imageAlt ?? "Recommendation letter preview"}
										loading="lazy"
										decoding="async"
									/>
								</button>
							) : project.recommendation.pdfHref ? (
								<object
									className="recommendation__embed"
									data={`${asset(project.recommendation.pdfHref)}#toolbar=0&navpanes=0&view=FitH`}
									type="application/pdf"
									aria-label="Recommendation letter"
								>
									{project.recommendation.previewSrc ? (
										<img
											src={asset(project.recommendation.previewSrc)}
											alt={project.recommendation.previewAlt ?? "Recommendation letter preview"}
										/>
									) : (
										<span className="meta">PDF preview unavailable.</span>
									)}
								</object>
							) : null}
							<div className="recommendation__actions">
								<p className="meta recommendation__hint">Official letter from internship mentor</p>
								{project.recommendation.pdfHref && (
									<a
										className="project__doclink"
										href={asset(project.recommendation.pdfHref)}
										target="_blank"
										rel="noreferrer"
									>
										{project.recommendation.pdfLabel ?? "View recommendation (PDF)"}
									</a>
								)}
							</div>
						</div>
					</section>
				)}
			</div>

			<div className="container project__end">
				{next ? (
					<Link
						to={`/work/${encodeURIComponent(next.slug)}`}
						className="project__next"
						onClick={(e) => {
							e.preventDefault();
							begin(`/work/${encodeURIComponent(next.slug)}`, {
								x: e.clientX,
								y: e.clientY,
							});
						}}
					>
						<span className="meta project__next-label">Next project</span>
						<span className="project__next-title">{next.title}</span>
					</Link>
				) : (
					<div className="project__next project__soon">
						<span className="meta project__next-label">The end — for now</span>
						<p className="project__soon-title">New work is brewing</p>
						<p className="project__soon-note">
							Fresh projects are in the pipeline. Come back soon to see what
							I&apos;m making.
						</p>
					</div>
				)}
			</div>

			{lightbox && lightbox.items[lightbox.index] && (
				<div className="lightbox" role="dialog" aria-modal="true" aria-label="Image preview">
					<button className="lightbox__backdrop" aria-label="Close preview" onClick={() => setLightbox(null)} />
					<div className="lightbox__bar">
						<span className="meta lightbox__counter">
							{String(lightbox.index + 1).padStart(2, "0")} / {String(lightbox.items.length).padStart(2, "0")}
						</span>
						<button type="button" className="lightbox__close meta" onClick={() => setLightbox(null)}>
							Close
						</button>
					</div>
					<figure className="lightbox__figure">
						<img
							className="lightbox__img"
							src={asset(lightbox.items[lightbox.index].src)}
							alt={lightbox.items[lightbox.index].alt}
						/>
						<figcaption className="meta lightbox__caption">
							{lightbox.items[lightbox.index].caption ?? lightbox.items[lightbox.index].alt}
						</figcaption>
					</figure>
					{lightbox.items.length > 1 && (
						<div className="lightbox__nav">
							<button
								type="button"
								className="lightbox__nav-btn meta"
								onClick={() =>
									setLightbox((l) =>
										l ? { ...l, index: (l.index - 1 + l.items.length) % l.items.length } : l,
									)
								}
							>
								Prev
							</button>
							<button
								type="button"
								className="lightbox__nav-btn meta"
								onClick={() => setLightbox((l) => (l ? { ...l, index: (l.index + 1) % l.items.length } : l))}
							>
								Next
							</button>
						</div>
					)}
				</div>
			)}
		</main>
	);
}
