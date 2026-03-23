<template>
  <f7-page name="banklist" class="banklist-page">
    <f7-navbar large :sliding="true">
      <f7-nav-left>
        <f7-link icon-ios="f7:menu" icon-md="material:menu" panel-open="left"></f7-link>
      </f7-nav-left>
      <f7-nav-right>
        <f7-link icon-ios="f7:menu" icon-md="material:menu" panel-open="right"></f7-link>
      </f7-nav-right>
    </f7-navbar>

    <swiper-container :pagination="true" class="demo-swiper-multiple" :space-between="50">
      <swiper-slide><img src="@/assets/images/slide.png" alt="轮播图1" /></swiper-slide>
      <swiper-slide><img src="@/assets/images/slide.2.png" alt="轮播图2" /></swiper-slide>
      <swiper-slide><img src="@/assets/images/slide3.png" alt="轮播图3" /></swiper-slide>
      <swiper-slide><img src="@/assets/images/slide4.png" alt="轮播图4" /></swiper-slide>
    </swiper-container>

    <f7-block-title>Bank List</f7-block-title>

    <f7-list class="bank-list">
      <f7-list-item v-for="bank in bankNameList" :key='`uuid-${index}`'>
        <div class="list-item-left">
          <f7-icon size="24px" material="cabin" color="#8570b7"></f7-icon>
        </div>
        <div class="list-item-riight">
          <span class="card-title">{{ bank }}</span>
          <f7-icon size="24px" f7="chevron_right" color="#8570b7"></f7-icon>
        </div>
      </f7-list-item>
    </f7-list>
  </f7-page>
</template>

<script setup>
const bankNameList = [
  "Bank of China (Hong Kong) Limited",
  "Bank of Communications (Hong Kong) Limited",
  "The Bank of East Asia, Limited",
  "China CITIC Bank International Limited",
  "China Construction Bank (Asia) Corporation Limited",
  "Chiyu Banking Corporation Limited",
  "Chong Hing Bank Limited",
  "Citibank (Hong Kong) Limited",
  "CMB Wing Lung Bank Limited"
]
</script>

<style lang="less" scope>
@heart-height: 64px;
@list-border-color: 1px solid #adadad;

.banklist-page {
  background-color: #f5f5f5;

  .navbar-large {
    .navbar-bg {
      height: @heart-height;

    }

    .navbar-inner {
      background: #f5f5f5;
    }
  }

  .page-content {
    padding-top: @heart-height;
  }

  .block-title {
    margin: 12px 16px 0;
    padding-bottom: 12px;
    font-weight: bold;
    font-size: 24px;
    line-height: 1;
    border-bottom: 1px solid #868686;
  }

  .bank-list {
    .list-item-left {
      display: flex;
      align-items: center;
      margin-left: 12px;
      padding-bottom: 10px;
      margin-bottom: auto;
    }

    .list-item-riight {
      flex: 1;
      display: flex;
      justify-content: space-between;
      border-bottom: @list-border-color;
      padding-left: 8px;
      margin-left: 4px;
      padding-bottom: 10px;
    }
  }

}
</style>