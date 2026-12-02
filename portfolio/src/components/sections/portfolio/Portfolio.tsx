import { getSanityProjects, urlFor } from "@/lib/sanity";
import PortfolioBottom, { type ProjectItem } from "./PortfolioBottom";
import PortfolioTop from "./PortfolioTop";

const FALLBACK_PROJECTS: ProjectItem[] = [
  {
    link: {
      name: "Tourism Web",
      value: "#",
    },
    title: "Voy Vista",
    desc: "Voy Vista is a digital website that helps user discover hidden places, cultural sites, adventurous destinations and unique travel experiences  and historical places across Nigeria.",
    image: "/assets/portfolio/Voy-Vista-bg.svg",
  },
  {
    link: {
      name: "Pregnancy Tracker / Mobile App",
      value: "#",
    },
    title: "Blossom Births",
    desc: "Blossom Births is a solution designed  to assist pregnant parents at every stage of pregnancy. The app aims to provide reliable information like Tracking Tools, Educational Resources, and Community Support.",
    image: "/assets/portfolio/Blossom-Births-bg.svg",
  },
  {
    link: {
      name: "Logistics Website",
      value: "#",
    },
    title: "Elisha Global Logistics",
    desc: "Elisha Global logistics is web application design with solutions to assists users to send / receive and manage the movement of their documents, raw food items and more.",
    image: "/assets/portfolio/Elisha-Global-Logistics-bg.svg",
  },
  {
    link: {
      name: "Real Estate Agency / Web & Mobile App",
      value: "#",
    },
    title: "HOMEHUB",
    desc: "Home hub is a platform that focuses on expanding a vast audience and customer base via social media, while concurrently crafting an intuitive platform for real estate agencies to showcase their properties for rent or sale. By leveraging social media dynamics, we aim to amplify exposure and engagement, connecting sellers and landlords with potential buyers and tenants.",
    image: "/assets/portfolio/Homehub-bg.svg",
  },
];

const Portfolio = async () => {
  const sanityProjects = await getSanityProjects();

  const projects: ProjectItem[] =
    sanityProjects.length > 0
      ? sanityProjects
          .filter((p) => p.title && (p.image || p.imageUrl))
          .map((p) => ({
            id: p._id,
            link: {
              name: p.category || "Project",
              value: p.projectUrl || "#",
            },
            title: p.title,
            desc: p.description || "",
            image: p.image
              ? urlFor(p.image).width(1200).auto("format").quality(85).url()
              : p.imageUrl!,
            toolsUsed: p.toolsUsed,
            customTools: p.customTools,
          }))
      : FALLBACK_PROJECTS;

  return (
    <div className="flex flex-col gap-10.25">
      <PortfolioTop />
      <PortfolioBottom projects={projects} />
    </div>
  );
};

export default Portfolio;
