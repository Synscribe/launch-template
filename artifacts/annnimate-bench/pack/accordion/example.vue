<script setup>
import Accordion from './accordion.vue'
import './accordion.css'

const accordionItems = [
  {
    title: 'How long does a wheel take?',
    content: 'Three weeks from the fitting, laced and trued by hand in Vienna.',
    defaultOpen: true,
    enableStagger: true,
  },
  {
    title: 'Can I ride before I buy?',
    content: 'Every route weekend comes with a demo bike set up to your fit.',
    enableStagger: true,
  },
  {
    title: 'What if it does not fit?',
    content: 'We refit it once for free in the first season.',
    enableStagger: true,
  },
  {
    title: 'Do you ship outside Austria?',
    content: 'Across the EU, insured, in a box we take back.',
  },
  {
    title: 'How do I book a guide?',
    content: 'Pick a route and a date; we confirm within two days.',
  },
]
</script>

<template>
  <div class="accordion_demo_wrap">
    <h1 class="accordion_demo_title">Questions <span class="accordion_demo_title_grey">before you ride</span></h1>

    <div class="accordion_demo_content">
      <Accordion
        :allow-multiple="false"
        :duration="0.8"
        ease="expo.inOut"
        icon-mode="both"
        :icon-rotation="-180"
      >
        <div
          v-for="(item, index) in accordionItems"
          :key="index"
          data-anm-accordion-item
          :data-anm-open="item.defaultOpen || false"
        >
          <button data-anm-accordion-trigger class="accordion_trigger">
            <span class="accordion_title">{{ item.title }}</span>
            <svg data-anm-accordion-icon class="accordion_icon" viewBox="0 0 16 16" fill="none">
              <path
                data-anm-accordion-icon-vertical
                d="M8 1V15"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
              />
              <path
                d="M1 8H15"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
              />
            </svg>
          </button>
          <div
            data-anm-accordion-content
            class="accordion_content"
            :data-anm-accordion-stagger-text="item.enableStagger || undefined"
            data-anm-stagger-duration="0.6"
            data-anm-stagger-delay="0.15"
            data-anm-stagger-ease="expo.out"
            data-anm-stagger-y-percent="110"
            data-anm-stagger-start-delay="200"
          >
            <p class="accordion_text">{{ item.content }}</p>
          </div>
        </div>
      </Accordion>
    </div>
  </div>
</template>
