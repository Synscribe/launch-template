<!-- Demo images are from Arqe (arqe.ai). They are placeholders: swap them for your own before going live. Using them in your own product needs your own Arqe plan. -->
<script setup>
import { ref } from 'vue'
import FloatingNavbar from './floating-navbar.vue'
import './floating-navbar.css'

const bodyEl = ref(null)
</script>

<template>
  <div class="fnb_page">
    <FloatingNavbar
      :threshold="80"
      :duration="0.42"
      ease="annnimate"
      mode="toggle"
      :offset="12"
      mark="M"
      :hide-start="bodyEl"
    />

    <section class="fnb_hero">
      <img
        class="fnb_hero_img"
        src="https://annnimate.b-cdn.net/preview-assets/arqe/landscape_green-valley_01.jpg?width=1920&format=auto"
        alt="A bird over a green valley"
        decoding="async"
      />
      <div class="fnb_hero_scrim" aria-hidden="true"></div>
      <h1 class="fnb_hero_title"><span class="fnb_hero_title_line">Ride the long way</span> <span class="fnb_hero_title_line fnb_hero_title_dim">home.</span></h1>
    </section>

    <section ref="bodyEl" class="fnb_body" data-anm-fnb-hide-start>
      <p class="fnb_text">Built for the early miles and the last ones, <b>tested on the same loop</b> in every weather.</p>

      <figure class="fnb_media fnb_media_wide">
        <img
          class="fnb_media_img"
          src="https://annnimate.b-cdn.net/preview-assets/arqe/landscape_ocean-wave_02.jpg?width=1280&format=auto"
          alt="Calm hazy sea at dawn"
          decoding="async"
        />
      </figure>

      <figure class="fnb_media fnb_media_tall">
        <img
          class="fnb_media_img"
          src="https://annnimate.b-cdn.net/preview-assets/arqe/product_towel_01.jpg?width=800&format=auto"
          alt="Black towel on a pale ground"
          decoding="async"
        />
      </figure>
    </section>
  </div>
</template>
