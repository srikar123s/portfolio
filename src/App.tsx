import { useEffect, useState } from "react"
import { projectsData } from "./data/projectsData"
import { filterProjects, flagshipProjects } from "./data/projectCatalog"
import ProjectDeepDivePage from "./components/ProjectDeepDivePage"
import { PortfolioFallback } from "./components/PortfolioFallback"
import HomeHeader from "./components/home/HomeHeader"
import HomeHero from "./components/home/HomeHero"
import HomeProjectsSection from "./components/home/HomeProjectsSection"
import HomeSkillsSection from "./components/home/HomeSkillsSection"
import HomeEducationSection from "./components/home/HomeEducationSection"
import HomeContactSection from "./components/home/HomeContactSection"
import { phase3Enabled, scrollToFragment } from "./navigation"

export default function App() {
  const [activeCategory, setActiveCategory] = useState<
    "all" | "ai" | "sde" | "research"
  >("all")
  const [searchQuery, setSearchQuery] = useState("")

  // Dedicated Deep Dive Page State (with URL hash deep linking)
  const [activeDeepDiveId, setActiveDeepDiveId] = useState<string | null>(
    () => {
      if (typeof window !== "undefined") {
        const hash = window.location.hash
        if (hash.startsWith("#project/")) {
          return hash.replace("#project/", "")
        }
      }
      return null
    },
  )

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash
      if (hash.startsWith("#project/")) {
        setActiveDeepDiveId(hash.replace("#project/", ""))
      } else {
        setActiveDeepDiveId(null)
      }
    }
    window.addEventListener("hashchange", handleHashChange)
    return () => window.removeEventListener("hashchange", handleHashChange)
  }, [])

  const openDeepDive = (id: string) => {
    setActiveDeepDiveId(id)
    window.location.hash = `#project/${id}`
  }

  useEffect(() => {
    if (!activeDeepDiveId) scrollToFragment()
  }, [activeDeepDiveId])

  useEffect(() => {
    if (activeDeepDiveId || !("IntersectionObserver" in window)) return

    const reveal = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible")
          }
        }),
      { threshold: 0.08 },
    )
    document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el))
    return () => reveal.disconnect()
  }, [activeCategory, searchQuery, activeDeepDiveId])

  const filteredProjects = phase3Enabled
    ? projectsData.filter((project) =>
        flagshipProjects.some((item) => item.id === project.id),
      )
    : filterProjects(projectsData, activeCategory, searchQuery)

  if (activeDeepDiveId) {
    const currentProject = projectsData.find((p) => p.id === activeDeepDiveId)
    if (!currentProject) return <PortfolioFallback reason="missing" />
    return (
      <ProjectDeepDivePage
        project={currentProject}
        allProjects={projectsData}
        backHref="#work"
        projectHref={(id) => "#project/" + id}
      />
    )
  }

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <HomeHeader />
      <main id="main-content" tabIndex={-1}>
        <HomeHero />
        <HomeProjectsSection
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          filteredProjects={filteredProjects}
          openDeepDive={openDeepDive}
        />
        <HomeSkillsSection />
        <HomeEducationSection />
        <HomeContactSection />
      </main>
    </div>
  )
}
