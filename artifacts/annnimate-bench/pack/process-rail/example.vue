<!-- Demo images are from Arqe (arqe.ai). They are placeholders: swap them for your own before going live. Using them in your own product needs your own Arqe plan. -->
<script setup>
import ProcessRail from './process-rail.vue'
import './process-rail.css'

// The same four steps, copy and images as process-rail.html.
const demoSteps = [
  {
    num: '01',
    title: 'Scout',
    text: 'We walk every route before anyone rides it.',
    image: 'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_mountain-figure_01.jpg?width=960&format=auto',
    alt: 'Walker in a blue jacket above misty hills',
  },
  {
    num: '02',
    title: 'Map',
    text: 'Climbs, water and shelter marked to the metre.',
    image: 'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_canyon-river_01.jpg?width=960&format=auto',
    alt: 'Aerial view of a turquoise river through a rust canyon',
  },
  {
    num: '03',
    title: 'Camp',
    text: 'A tent pitched at the col before the group arrives.',
    image: 'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_alpine-tent_01.jpg?width=960&format=auto',
    alt: 'Open tent door onto snowy peaks',
  },
  {
    num: '04',
    title: 'Ride',
    text: 'Six riders, one guide, and the bikes already set up.',
    image: 'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_canyon-bird_01.jpg?width=960&format=auto',
    alt: 'A bird over a deep green canyon',
  },
]
</script>

<template>
  <ProcessRail :steps="demoSteps" :scrub="0.6" :bead-size="10" :sticky="true" :stagger="0.08" />
</template>
