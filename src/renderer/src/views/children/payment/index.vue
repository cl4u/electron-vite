<template>
  <div class="payment-main">
    <div class="desktop-main-title">
      <h2>选择你的付款计划</h2>
    </div>

    <el-row style="margin-left: 20px">
      <el-col :span="8" v-for="(item, index) in paymentList" :key="index">
        <div class="plan">
          <div class="inner">
            <span class="pricing">
              <span v-html="item.money"></span>
            </span>
            <p class="title">{{ item.title }}</p>
            <p class="info">{{ item.info }}</p>
            <ul class="features">
              <li>
                <span class="icon">
                  <svg
                    height="24"
                    width="24"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M0 0h24v24H0z" fill="none"></path>
                    <path
                      fill="currentColor"
                      d="M10 15.172l9.192-9.193 1.415 1.414L10 18l-6.364-6.364 1.414-1.414z"
                    ></path>
                  </svg>
                </span>
                <span v-html="item.tips1"></span>
              </li>
              <li>
                <span class="icon">
                  <svg
                    height="24"
                    width="24"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M0 0h24v24H0z" fill="none"></path>
                    <path
                      fill="currentColor"
                      d="M10 15.172l9.192-9.193 1.415 1.414L10 18l-6.364-6.364 1.414-1.414z"
                    ></path>
                  </svg>
                </span>
                <span v-html="item.tips2"></span>
              </li>
              <li>
                <span class="icon">
                  <svg
                    height="24"
                    width="24"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M0 0h24v24H0z" fill="none"></path>
                    <path
                      fill="currentColor"
                      d="M10 15.172l9.192-9.193 1.415 1.414L10 18l-6.364-6.364 1.414-1.414z"
                    ></path>
                  </svg>
                </span>
                <span v-html="item.tips3"></span>
              </li>
            </ul>
            <div class="action">
              <a href="#" class="button" @click="selectedPay">选择我</a>
            </div>
          </div>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup name="">
import { ref } from 'vue'

const paymentList = ref([
  {
    money: '￥9.9 <small>/ 55积分</small>',
    title: '体验版',
    info: '首次尝试专属体验，低成本了解产品核心功能，为您的选择提供保障。',
    tips1: '积分长期有效',
    tips2: '<strong>超值</strong>价格',
    tips3: '免费升级到正式版'
  },
  {
    money: '￥99 <small>/ 600积分</small>',
    title: '标准版',
    info: '高性价比套餐，涵盖更多功能与服务，是个人和小团队的理想选择。',
    tips1: '提供专业技术支持',
    tips2: '性价比优选',
    tips3: '赠送实用工具包'
  },
  {
    money: '￥199 <small>/ 1500积分</small>',
    title: '高级版',
    info: '全面服务方案，享受顶级功能支持，助力团队快速成长。',
    tips1: '专属客户经理',
    tips2: '<strong>VIP</strong>优先服务',
    tips3: '定制化解决方案'
  }
])
const selectedPay = (e) => {
  e.preventDefault()
}
</script>

<style>
/* From Uiverse.io by Yaya12085 */
.payment-main .plan {
  border-radius: 16px;
  box-shadow: 0 30px 30px -25px rgba(0, 38, 255, 0.205);
  padding: 10px;
  background-color: #fff;
  color: #697e91;
  max-width: 220px;
}

.payment-main .plan strong {
  font-weight: 600;
  color: #425275;
}

.payment-main .plan .inner {
  align-items: center;
  padding: 20px;
  padding-top: 40px;
  background-color: #ecf0ff;
  border-radius: 12px;
  position: relative;
}

.payment-main .plan .pricing {
  position: absolute;
  top: 0;
  right: 0;
  background-color: #bed6fb;
  border-radius: 99em 0 0 99em;
  display: flex;
  align-items: center;

  font-size: 1.25rem;
  font-weight: 600;
  color: #425475;
  height: 35px;
  padding-left: 15px;
  padding-right: 5px;
}

.payment-main .plan .pricing small {
  color: #707a91;
  font-size: 0.75em;
  margin-left: 0.25em;
}

.payment-main .plan .title {
  font-weight: 600;
  font-size: 1.25rem;
  color: #425675;
}

.payment-main .plan .title + * {
  margin-top: 0.75rem;
}

.payment-main .plan .info + * {
  margin-top: 1rem;
}

.payment-main .plan .features {
  display: flex;
  flex-direction: column;
}

.payment-main .plan .features li {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.payment-main .plan .features li + * {
  margin-top: 0.75rem;
}

.payment-main .plan .features .icon {
  background-color: #1fcac5;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  border-radius: 50%;
  width: 20px;
  height: 20px;
}

.payment-main .plan .features .icon svg {
  width: 14px;
  height: 14px;
}

.payment-main .plan .features + * {
  margin-top: 1.25rem;
}

.payment-main .plan .action {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: end;
}

.payment-main .plan .button {
  background-color: #6558d3;
  border-radius: 6px;
  color: #fff;
  font-weight: 500;
  font-size: 1.125rem;
  text-align: center;
  border: 0;
  outline: 0;
  width: 100%;
  padding: 0.625em 0.75em;
  text-decoration: none;
}

.payment-main .plan .button:hover,
.plan .button:focus {
  background-color: #4133b7;
}

.desktop-main-title {
  width: auto;
  height: 100px;
  line-height: 100px;
  margin-left: 30px;
}
</style>
