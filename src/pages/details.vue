<template>
  <f7-page name="details" class="details-page">
    <f7-navbar large :sliding="true">
      <f7-nav-left>
        <f7-link icon-ios="f7:menu" icon-md="material:menu" panel-open="left"></f7-link>
      </f7-nav-left>
      <f7-nav-right>
        <f7-link icon-ios="f7:menu" icon-md="material:menu" panel-open="right"></f7-link>
      </f7-nav-right>
    </f7-navbar>

    <img src="@/assets/images/slide.png" alt="轮播图1" />

    <div class="details-content">No Data</div>
  </f7-page>
</template>

<script setup></script>

<style lang="less" scope>
@heart-height: 64px;
@list-border-color: 1px solid #adadad;

.details-page {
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
    display: flex;
    flex-direction: column;
    padding-top: @heart-height;

    .details-content{
      flex: 1;
      display: flex;
      justify-content: center;
      align-items: center;
    }
  }
}
</style>