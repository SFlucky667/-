// components/count/count.js
Component({

  /**
   * 组件的属性列表
   */
  properties: {
    // 商品剩余数量
   goodsCount:{
     type:Number,
     value:0
   },
  // 选择的商品数量
  num:{
    type:Number,
    value:0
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
    // 累加操作
    increase(){
      // 从属性中解构赋值
      const{num,goodsCount}=this.properties
      // 如果已经选择的商品数量大于或等于剩余库存，就不要累加
      if(num>=goodsCount){
        // 给出提示
        wx.showToast({
          title: '库存不够咯！',
        })
        return
      }
      // 如果已经选择的商品数量小于剩余库存，就加1
      this.setData({
        num:num+1
      })
      // 向父组件传递事件及参数
  this.triggerEvent('choose-count',{num:this.properties.num})
    },
    // 累减操作
    decrease(){
      // 从属性中解构赋值
      const{num}=this.properties
      // 如果已经选择的商品数量小于或等于0，就不要累减了
      if(num<=0){
        return
      }
      // 如果已经选择的商品数量大于0，就减1
      this.setData({
        num:num-1
      })
      // 向父组件传递事件及参数
      // 子组件可以通过调用this.triggerEvent（eventName,detail,options）来主动触发一个事件
      // 父组件则在模版中使用bind:eventName或catch:eventName来监听该事件
      this.triggerEvent('choose-count',{num:this.properties.num})
    }
  }
})