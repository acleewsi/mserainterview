export function tabNav() {
  const navContainer = document.querySelector(".header-nav")
  const tabItems = document.querySelectorAll(".tabItem")
  const tabContents = document.querySelectorAll(".tabContent")

  if (!navContainer || !tabItems.length || !tabContents.length) {
    return
  }

  function getTabName(tabItem) {
    return [...tabItem.classList].find(
      (className) => className !== "tabItem" && className.endsWith("Tab")
    )
  }

  function showTab(tabName) {
    tabItems.forEach(function (navItem) {
      if (navItem.classList.contains(tabName)) {
        navItem.classList.add("is-active")
      } else {
        navItem.classList.remove("is-active")
      }
    })

    tabContents.forEach(function (contentItem) {
      if (contentItem.classList.contains(tabName)) {
        contentItem.classList.add("is-active")
        contentItem.hidden = false
      } else {
        contentItem.classList.remove("is-active")
        contentItem.hidden = true
      }
    })
  }

  const activeTab = document.querySelector(".tabItem.is-active") || tabItems[0]

  showTab(getTabName(activeTab))

  navContainer.addEventListener("click", function (event) {
    const currentNavItem = event.target.closest(".tabItem")

    if (!currentNavItem) {
      return
    }

    event.preventDefault()
    showTab(getTabName(currentNavItem))
  })
}