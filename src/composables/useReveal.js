import { onMounted, onUnmounted } from 'vue'

export function useReveal(selector = '[data-reveal]') {
  onMounted(() => {
    const elements = document.querySelectorAll(selector)
    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    elements.forEach((el) => observer.observe(el))

    onUnmounted(() => {
      elements.forEach((el) => observer.unobserve(el))
    })
  })
}
