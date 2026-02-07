<script setup>
import { ref } from "vue";

const showGallery = ref(false);
const noStyle = ref({});

const images = [
    "https://res.cloudinary.com/dpmxavma8/image/upload/v1770486334/WhatsApp_Image_2026-02-07_at_10.49.31_PM_2_pdidj4.jpg",
    "https://res.cloudinary.com/dpmxavma8/image/upload/v1770486335/WhatsApp_Image_2026-02-07_at_10.49.31_PM_upmlls.jpg",
    "https://res.cloudinary.com/dpmxavma8/image/upload/v1770486334/WhatsApp_Image_2026-02-07_at_10.49.32_PM_2_igr00x.jpg",
    "https://res.cloudinary.com/dpmxavma8/image/upload/v1770486334/WhatsApp_Image_2026-02-07_at_10.49.31_PM_1_npnxlk.jpg",
    "https://res.cloudinary.com/dpmxavma8/image/upload/v1770486334/WhatsApp_Image_2026-02-07_at_10.49.31_PM_3_qqwkck.jpg",
    "https://res.cloudinary.com/dpmxavma8/image/upload/v1770486334/WhatsApp_Image_2026-02-07_at_10.49.32_PM_vtjgbr.jpg",
    "https://res.cloudinary.com/dpmxavma8/image/upload/v1770486335/WhatsApp_Image_2026-02-07_at_10.49.32_PM_1_mrj25p.jpg",
    "https://res.cloudinary.com/dpmxavma8/image/upload/v1770486334/WhatsApp_Image_2026-02-07_at_10.49.31_PM_4_grhkrn.jpg"
];

function moveNoButton() {
  const maxX = window.innerWidth - 120;
  const maxY = 200;

  noStyle.value = {
    left: Math.random() * maxX + "px",
    top: Math.random() * maxY + "px",
    position: "absolute"
  };
}

function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = "💖";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = 20 + Math.random() * 20 + "px";
  heart.style.animationDuration = 2 + Math.random() * 3 + "s";

  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 5000);
}

function yesClicked() {
  showGallery.value = true;

  const interval = setInterval(createHeart, 300);
  setTimeout(() => clearInterval(interval), 5000);
}
</script>

<template>
  <div class="app">
    <div v-if="!showGallery">
      <h1>Hey My Love ❤️</h1>

      <p class="text">
        Even miles apart,<br />
        my heart never stopped choosing you.
      </p>

      <h2 class="question">Will you be my Valentine? 💖</h2>

      <div class="buttons">
        <button class="yes" @click="yesClicked">YES 💕</button>

        <button
          class="no"
          :style="noStyle"
          @touchstart.prevent="moveNoButton"
          @click.prevent="moveNoButton"
        >
          NO 😜
        </button>
      </div>
    </div>

    <div v-else>
      <h1 class="love-text">You chose me ❤️</h1>

      <p class="text">
        Distance never stood a chance.
      </p>

      <div class="slider">
        <div class="slide-track">
          <img
            v-for="(img, i) in images.concat(images)"
            :key="i"
            :src="img"
          />
        </div>
      </div>
      <div>
    <p> I love you so much ❤️</p>
    </br>
    <p> we will never be get apart</p>
    </div>
    </div>
    
  </div>
</template>

<style>
body {
  margin: 0;
}

.app {
  min-height: 100vh;
  background: linear-gradient(135deg, #ff758c, #ff7eb3);
  color: white;
  text-align: center;
  padding: 24px 16px;
  font-family: system-ui, sans-serif;
}

.text {
  font-size: 18px;
}

.question {
  font-size: 26px;
  margin: 24px 0;
}

.buttons {
  position: relative;
  height: 180px;
}

button {
  padding: 14px 30px;
  font-size: 18px;
  border-radius: 40px;
  border: none;
}

.yes {
  background: white;
  color: #ff4f7b;
}

.no {
  background: #ff4f7b;
  color: white;
  position: absolute;
  top: 90px;
  left: 50%;
  transform: translateX(-50%);
}

.love-text {
  font-size: 28px;
}

.slider {
  overflow: hidden;
  width: 100%;
  margin-top: 24px;
}

.slide-track {
  display: flex;
  width: max-content;
  animation: scroll 20s linear infinite;
}

.slide-track img {
  height: 180px;
  max-width: 80vw;
  object-fit: cover;
  border-radius: 14px;
  margin-right: 14px;
}

@keyframes scroll {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

.heart {
  position: fixed;
  top: -10vh;
  pointer-events: none;
  animation: fall linear forwards;
  z-index: 999;
}

@keyframes fall {
  to {
    transform: translateY(110vh);
    opacity: 0;
  }
}
</style>
