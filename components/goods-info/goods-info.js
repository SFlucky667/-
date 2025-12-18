// components/goods-info/goods-info.js
Component({

  /**
   * 组件的属性列表
   */
  properties: {
     //控制弹窗的显示与隐藏
     visible:{
       type:Boolean,
       value:false
     },
     //商品详情数据
     // 首先在home.js文件中的showGoodsInfoDetail中获取商品数据，并赋值到data中的goodsDetail，方便后面传递到子组件
     detail:{
       type:Object
     }
  },

  /**
   * 组件的初始数据
   */
  data: {

  },

  /**
   * 组件的方法列表
   */
  methods: {
    // 加入购物车点击事件处理函数
    handleCart(){
      // 解构赋值，获取商品信息
      const {detail}=this.properties
      // 判断商品是否已售空
      if(detail.goods_count==0){
        wx.showToast({
          title: '商品已售空',
          icon:'error'
        })
        return
      }else if(!detail.num){
        // 没有选择商品，或者商品数量为0
        wx.showToast({
          title:'至少选择一个商品',
          icon:'error'
        })
        return
      }else{
        // 触发自定义事件，向父组件传递商品数据
        this.triggerEvent('cart',{'goodsInfo':detail})
      }
    },
    // 立即购买点击事件处理函数
    handleBuy(){
        //  解构赋值，获取商品信息
        const{detail}=this.properties
        // 判断商品是否已售空
        if(detail.goods_count==0){
          wx.showToast({
            title:'商品已售空',
            icon:'error'
          })
          return
        }else if(!detail.num){
          // 没有选择商品，或者商品数量为0
          wx.showToast({
            title:'至少选择一个商品',
            icon:"error"
          })
          return
        }else{
          // 触发自定义事件，向父组件传递商品数据
          this.triggerEvent('buy',{'goodsInfo':detail})
        }
    },
// 关闭弹窗
close(){
  this.setData({
    visible:false
  })
},
// 捕获子组件count自定义事件choose-count的处理函数
chooseCount(e){
console.log(e);
// 解构赋值
const{num}=e.detail
this.setData({
  // 在detail的对象属性中增加一个num属性，并赋值，注意detail.num是用单引号括起来的，detail.num中的detail是在上面properties部分定义的属性，不要跟事件传递过来的e.detail混淆了
  'detail.num':num
})
}
  }
})