<template>
  <f7-page name="home" class="home-page">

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

    <f7-block-title>Traffic List</f7-block-title>

    <f7-card class="traffic-card" v-for="card in cardList" :key='`uuid-card-${index}`'>
      <f7-card-content>
        <div class="traffic-item traffic-item-title">
          <f7-icon size="21px" f7="square_favorites" color="#8570b7"></f7-icon>
          <span class="card-title">{{ card.title }}</span>
        </div>
        <div class="traffic-item">
          <f7-icon size="21px" f7="document" color="#8570b7"></f7-icon>
          <span class="card-content">{{ card.content }}</span>
        </div>
        <div class="traffic-item">
          <f7-icon size="21px" f7="grid" color="#8570b7"></f7-icon>
          <span class="card-version">{{ `${card.version} Versions` }}</span>
        </div>
        <div class="traffic-item traffic-item-download">
          <f7-icon size="21px" f7="cloud_download" color="#8570b7"></f7-icon>
          <span class="card-download">Download Dictionary</span>
        </div>
      </f7-card-content>
    </f7-card>
  </f7-page>
</template>

<script setup>
const cardList = [
  {
    title: 'Special Traffic News',
    content: 'Special Traffic News (English/Traditional Chinese)',
    version: 1814
  },
  {
    title: 'Special Traffic News',
    content: 'Special Traffic News (English/Traditional Chinese)',
    version: 1814
  },
  {
    title: 'Special Traffic News',
    content: 'Special Traffic News (English/Traditional Chinese)',
    version: 1814
  },
  {
    title: 'Special Traffic News',
    content: 'Special Traffic News (English/Traditional Chinese)',
    version: 1814
  },
  {
    title: 'Special Traffic News',
    content: 'Special Traffic News (English/Traditional Chinese)',
    version: 1814
  }
]
</script>

<style lang="less" scope>
@heart-height: 64px;

.home-page {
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
    margin: 12px 16px;
    font-weight: bold;
    font-size: 24px;
    line-height: 1;
  }

  .traffic-card {
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24);

    .traffic-item {
      display: flex;
      align-items: flex-start;
      font-size: 14px;

      span {
        margin-left: 12px;
      }

      +.traffic-item {
        margin-top: 12px;
      }
    }

    .traffic-item-download {
      .card-download {
        color: #8570b7;
      }
    }

    .traffic-item-title {
      font-size: 16px;

      .card-title {
        font-weight: bold;
      }
    }
  }


  .demo-swiper-multiple {
    // width: 360px;
    // margin-right: 50px;
    margin: 0 0 35px;
    font-size: 18px;
    height: 200px;

    swiper-slide {
      box-sizing: border-box;
      background: #fff;
      font-size: 25px;
      font-weight: 300;
      display: -webkit-box;
      display: -ms-flexbox;
      display: -webkit-flex;
      display: flex;
      -webkit-box-pack: center;
      -ms-flex-pack: center;
      -webkit-justify-content: center;
      justify-content: center;
      -webkit-box-align: center;
      -ms-flex-align: center;
      -webkit-align-items: center;
      align-items: center;
      background: #fff;
      color: #000;

      img {
        width: 100%;
        height: 100%;
      }
    }
  }
}
</style>
