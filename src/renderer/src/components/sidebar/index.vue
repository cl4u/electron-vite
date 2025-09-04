<template>
  <div class="sidebar-main">
    <div class="user-header">
      <img :src="avatarUrl" alt="" />
    </div>
    <div class="user-balance">
      <img src="~@/assets/sidebar/jif.svg" alt="" />
      <p>积分余额: 1120</p>
    </div>
    <div class="user-username">
      <h3>{{ username }}</h3>
    </div>
    <div class="function-list">
      <div
        class="function-list-item"
        v-for="(item, index) in functionList"
        :key="index"
        :style="{
          backgroundColor:
            hoverIndex === index
              ? 'rgba(255, 255, 255, 0.6)'
              : selectedIndex === index
                ? 'rgba(255, 255, 255, 0.6)'
                : 'transparent'
        }"
        @mouseover="hoverIndex = index"
        @mouseleave="hoverIndex = null"
        @click="funcItem(item.path, index)"
      >
        <img :src="getItemImage(index)" alt="" />
        <p
          :style="{
            color:
              hoverIndex === index ? '#247eff' : selectedIndex === index ? '#247eff' : '#94a9c1'
          }"
        >
          {{ item.name }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup name="">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessageBox } from 'element-plus'
const router = useRouter()
const avatarUrl = ref()
const username = ref('typs****@163.com')
const hoverIndex = ref(null)
const selectedIndex = ref(0)
const functionList = ref([
  {
    name: '首页',
    selectedImg: new URL('@/assets/sidebar/home-selected.png', import.meta.url).href,
    defaultImg: new URL('@/assets/sidebar/home-default.png', import.meta.url).href,
    path: '/desktop'
  },
  {
    name: '充值',
    selectedImg: new URL('@/assets/sidebar/czhi-selected.svg', import.meta.url).href,
    defaultImg: new URL('@/assets/sidebar/czhi-default.svg', import.meta.url).href,
    path: '/payment'
  },
  {
    name: '机器人',
    selectedImg: new URL('@/assets/sidebar/jiqr-selected.svg', import.meta.url).href,
    defaultImg: new URL('@/assets/sidebar/jiqr-default.svg', import.meta.url).href,
    path: '/robot'
  },
  {
    name: '平台申请',
    selectedImg: new URL('@/assets/sidebar/pingtai-selected.svg', import.meta.url).href,
    defaultImg: new URL('@/assets/sidebar/pingtai-default.svg', import.meta.url).href,
    path: '/platform'
  },
  {
    name: '访问量',
    selectedImg: new URL('@/assets/sidebar/fwenl-selected.svg', import.meta.url).href,
    defaultImg: new URL('@/assets/sidebar/fwenl-default.svg', import.meta.url).href,
    path: '/pageView'
  },
  {
    name: '点赞系列',
    selectedImg: new URL('@/assets/sidebar/dianz-selected.svg', import.meta.url).href,
    defaultImg: new URL('@/assets/sidebar/dianz-default.svg', import.meta.url).href,
    path: '/upvote'
  },
  {
    name: '系统设置',
    selectedImg: new URL('@/assets/sidebar/set-selected.svg', import.meta.url).href,
    defaultImg: new URL('@/assets/sidebar/set-default.svg', import.meta.url).href,
    path: '/setting'
  },
  {
    name: '退出登录',
    selectedImg: new URL('@/assets/sidebar/tuic-selected.svg', import.meta.url).href,
    defaultImg: new URL('@/assets/sidebar/tuic-default.svg', import.meta.url).href,
    path: '/login'
  }
])

const getRandomValue = (options) => {
  return options[Math.floor(Math.random() * options.length)]
}
const generateAvatar = () => {
  const baseUrl = 'https://avataaars.io/'
  const params = new URLSearchParams({
    topType: getRandomValue([
      'NoHair',
      'ShortHairDreads01',
      'ShortHairFrizzle',
      'LongHairStraight',
      'Hat',
      'Hijab'
    ]),
    accessoriesType: getRandomValue(['Blank', 'Kurt', 'Prescription01', 'Sunglasses', 'Round']),
    hairColor: getRandomValue(['Black', 'Blonde', 'BrownDark', 'Red', 'SilverGray']),
    facialHairType: getRandomValue(['Blank', 'BeardMedium', 'BeardLight', 'MoustacheFancy']),
    clotheType: getRandomValue([
      'Hoodie',
      'BlazerShirt',
      'BlazerSweater',
      'GraphicShirt',
      'ShirtCrewNeck'
    ]),
    clotheColor: getRandomValue(['PastelRed', 'Blue03', 'Heather', 'Pink', 'Gray01']),
    eyeType: getRandomValue(['Happy', 'Squint', 'Surprised', 'Cry', 'Wink']),
    eyebrowType: getRandomValue(['Default', 'RaisedExcited', 'AngryNatural', 'SadConcerned']),
    mouthType: getRandomValue(['Smile', 'Default', 'Twinkle', 'Tongue']),
    skinColor: getRandomValue(['Light', 'Tanned', 'Brown', 'DarkBrown', 'Black'])
  })
  if (router.query && router.query.base64) {
    avatarUrl.value = router.query.base64
  } else {
    avatarUrl.value = `${baseUrl}?${params.toString()}`
  }
}
const getItemImage = (index) => {
  if (hoverIndex.value === index || selectedIndex.value === index) {
    return functionList.value[index].selectedImg
  }
  return functionList.value[index].defaultImg
}
const funcItem = (path, index) => {
  selectedIndex.value = index
  if (path === '/login') {
    ElMessageBox.confirm('确认需要退出吗', '退出提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
      .then(() => {
        window.ipcRenderer.send('toLogin')
        router.push(path)
      })
      .catch(() => {})
  } else {
    router.push(path)
  }
}

onMounted(() => {
  generateAvatar()
})
</script>

<style scoped lang="less">
.sidebar-main {
  width: 100%;
  height: 100%;
  user-select: none;
  position: relative;
}
.user-header {
  width: 100%;
  height: 80px;
  display: flex;
  justify-content: center;
}
.user-header img {
  width: 70px;
  height: 70px;
  border: 1px solid #eee;
  border-radius: 50%;
}
.user-username {
  width: 100%;
  height: 30px;
  text-align: center;
  line-height: 30px;
}
.user-balance {
  width: 100%;
  height: 30px;
  font-size: 12px;
  display: flex;
  justify-content: center;
  align-items: center;
}
.user-balance img {
  width: 25px;
  height: 25px;
  -webkit-app-region: no-drag;
}

.user-balance p {
  font-size: 14px;
  margin-left: 12px;
}

.function-list {
  width: 82%;
  height: auto;
  padding: 20px;
  margin-top: 10px;
}

.function-list-item {
  width: 100%;
  height: 35px;
  background-color: rgba(255, 255, 255, 0.6);
  border-radius: 5px;
  display: flex;
  justify-content: left; /* 或 flex-start */
  align-items: center;
  position: relative; /* 确保伪元素定位正常 */
  overflow: hidden; /* 避免伪元素超出容器 */
  cursor: pointer;
  margin-bottom: 10px;
}
.function-list-item::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: inherit; /* 继承背景色 */
  filter: blur(10px); /* 模糊效果 */
  z-index: 1; /* 伪元素在底层 */
}
.function-list-item img,
.function-list-item p {
  position: relative; /* 保证子元素在伪元素之上 */
  z-index: 2; /* 子元素层级高于伪元素 */
}
.function-list-item img {
  width: 25px;
  height: 25px;
  margin-left: 10px;
}

.function-list-item p {
  margin-left: 10px;
  font-weight: 600;
  font-size: 15px;
  margin-top: -2px;
}

.function-list-item:hover {
  color: #247eff;
}

.fun-item-p-selected {
  color: #247eff;
}

.fun-item-p-default {
  color: #94a9c1;
}
</style>
