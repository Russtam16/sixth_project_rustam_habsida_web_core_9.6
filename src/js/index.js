import Swiper from 'swiper'
import { Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import '../scss/style.scss'

const menu = document.querySelector('.menu')
const page = document.querySelector('.page')
const menuButton = document.querySelector('.header__menu')
const menuCloseButton = document.querySelector('.menu__close')
const menuOverlay = document.querySelector('.menu-overlay')

const setMenuOpen = (isOpen) => {
  if (!menu || !menuButton) return

  menu.classList.toggle('menu--open', isOpen)
  page?.classList.toggle('page--menu-open', isOpen)
  menuButton.setAttribute('aria-expanded', String(isOpen))
  menuButton.setAttribute(
    'aria-label',
    isOpen ? 'Закрыть меню' : 'Открыть меню'
  )
}

menuButton?.addEventListener('click', () => {
  setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true')
})

menuCloseButton?.addEventListener('click', () => setMenuOpen(false))
menuOverlay?.addEventListener('click', () => setMenuOpen(false))

menu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenuOpen(false))
})

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenuOpen(false)
})

document.querySelectorAll('.show-more').forEach((button) => {
  button.addEventListener('click', () => {
    const slider = button
      .closest('.content-section__inner')
      ?.querySelector('.swiper')
    if (!slider) return

    const expandedClass = slider.classList.contains('brands__slider')
      ? 'brands__slider--expanded'
      : 'services-types__slider--expanded'
    const isExpanded = slider.classList.toggle(expandedClass)
    button.setAttribute('aria-expanded', String(isExpanded))
    button.querySelector('span:last-child').textContent = isExpanded
      ? 'Скрыть'
      : 'Показать все'

    if (slider.swiper) {
      slider.swiper.allowTouchMove = !isExpanded
      slider.swiper.update()

      if (!isExpanded) {
        slider.swiper.slideTo(0, 0)
      }
    }
  })
})

const description = document.querySelector('.services__description')
const readMoreButton = document.querySelector('.services__more')

readMoreButton?.addEventListener('click', () => {
  const isExpanded = description.classList.toggle(
    'services__description--expanded'
  )
  readMoreButton.setAttribute('aria-expanded', String(isExpanded))
  readMoreButton.querySelector('span').textContent = isExpanded
    ? 'Скрыть'
    : 'Читать далее'
})

if (window.matchMedia('(max-width: 767px)').matches) {
  document.querySelectorAll('.swiper').forEach((slider) => {
    const isPricesSlider = slider.classList.contains('prices__table')
    new Swiper(slider, {
      modules: [Pagination],
      slidesPerView: isPricesSlider ? 'auto' : 1.2,
      spaceBetween: 16,
      watchOverflow: true,
      pagination: {
        el: slider.querySelector('.swiper-pagination'),
        clickable: true
      }
    })
  })
}
