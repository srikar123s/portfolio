import { projectCategories, type ProjectCategory } from "./projectCatalog"

export function readProjectFilters(search: string) {
  const params = new URLSearchParams(search)
  return {
    category:
      projectCategories.find(
        (option) => option.value === params.get("category"),
      )?.value ?? "all",
    query: params.get("q") ?? "",
  }
}

export function projectFilterSuffix({
  category,
  query,
}: {
  category: ProjectCategory
  query: string
}) {
  const params = new URLSearchParams()
  if (query.trim()) params.set("q", query)
  if (category !== "all") params.set("category", category)
  return params.size ? "?" + params : ""
}
