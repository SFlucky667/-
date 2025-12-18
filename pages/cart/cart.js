// pages/cart/cart.js
const _carts=require('../../utils/carts')
Page({
  /**
   * 页面的初始数据
   */
  data: {
    // 页面上的高度
     scrollHeight:800,
    //  购物车中的数据
     carts:[],
    //  合计金额
    totalMoney:0,
    // 选中的商品数量
    selectedGoodsNum:0,
    // 选中的商品
    selectedGoods:[],
    // 是否全选
    isAllSelected:false
  },
  // “选好了”点击事件处理函数
  handleOK(){
  const {totalMoney,selectedGoodsNum,selectedGoods}=this.data
  // 判断是否勾选了商品
  if(selectedGoodsNum==0){
    // 如果勾选的商品数量为0，说明没有勾选商品
    wx.showToast({
      title:'请选择商品！',
      icon:'error'
    })
    return
  }
  // 判断用户是否登录
  // 跳转订单页面
  wx.showModal({
    title:'订单确认',
    content:'您确定提交订单吗？',
    complete:(res)=>{
      // 点击了确认按钮
      if(res.confirm){
        // 发送给后端接口
      // 将提价订单的商品从购物车中清除
      this.clearCart()
      // 用购物车缓存中的数据更新页面
      this.getCart()
      // 跳转到tabBar页面，并关闭其他所有非tabBar页面
      wx.switchTab({
        url:"../order/order",
      })
      }
    }
  })
  },
  // 将选中的商品从购物车中清除
  clearCart(){
const {selectedGoods}=this.data
// 从缓存中读取购物车
let carts=wx.getStorageSync('carts')
selectedGoods.forEach(item=>{
  // 遍历购物车
  for(let i=0;i<carts.length;i++){
    if(item._id==carts[i]._id){
      // 从购物车数组中删除该商品
      carts.splice(i,1)
      break
    }
  }
})
// 更新购物车缓存
wx.setStorageSync('carts',carts)
},
  // 全选点击事件处理函数
  selectAll(){
  // 解构赋值
  let {isAllSelected}=this.data
  // 取反：如果以前是全选，点击后变为全不选，如果以前不是全选，点击后变成全选
  isAllSelected=!isAllSelected
  this.setData({
    isAllSelected
  })
  // 更新到购物车缓存中
  _carts.setUnsetAllChosen(isAllSelected)
  // 将购物车缓存中的数据更新到页面
  this.getCart()
  },
  // 商品前面的复选框点击事件处理函数
  setCheckbox(e){
// e.currentTarget.dataset.index是传递过来的购物车商品索引下标
// 获取产品索引小标
const {index}=e.currentTarget.dataset
// 解构赋值：从商品对象中提取_id和is_chosen属性
let {_id,is_chosen}=this.data.carts[index]
// 手动取消或添加后，全选框更改true/false(检查是否全选，默认为true)
let isAllSelected=false
// 取反：以前选中的，点击后改为不选中，以前没有选中的，后改为选中
is_chosen=!is_chosen
// 更新缓存中购物车该商品的is_chosen属性
_carts.setCartGoodIsChosen(_id,is_chosen)
// 用购物车缓存中的数据刷新页面数据
this.getCart()
  },
  // 设置购物车列表滚动区域（scroll-view）的高度
  setScrollViewHeight(){
// 获取屏幕高度，单位px
const screenWidth=wx.getWindowInfo().screenWidth
// 无论什么手机，屏幕的宽度是750rpx
 // 计算设备像素比，pr的意思表示1px等于多少rpx
const pr=750/screenWidth
// 获取可使用窗口宽度，单位px
const windowHeight=wx.getWindowInfo().windowHeight
this.setData({
  // 将屏幕可视窗口高度由px转换为rpx，减去底部合计区域的高度
  scrollHeight:windowHeight*pr-110
}) 
  },
  // 在购物车页面捕获了count组件触发的自定义事件choose-count的处理函数
  chooseCountInCart(e){
  //  解构赋值，提取选择的商品数量
  const{num}=e.detail
  // 提取商品
  let {goodsinfo}=e.currentTarget.dataset
  goodsinfo.num=num
  // 加入购物车
 _carts.cart_add(goodsinfo)
//  读取缓存中购物车的数据更新页面
  this.getCart() 
},
// 读取购物车
getCart(){
  // 读取缓存中的购物车
  const carts=wx.getStorageSync('carts')
  // 设置初始的合计金额
  let totalMoney=0
  // 设置初始选中的商品数量为0
  let selectedGoodsNum=0
  // 设置初始选中的商品数组为空
  let selectedGoods=[]

    // 检查是否全选，默认为false
    let isAllSelected=false
    if(carts && carts.length>0){
      // 假设所有商品都被选中
      isAllSelected=true
      // forEach()方法：按顺序为数组中的每个元素调用一次函数
      carts.forEach(item=>{
        // 如果产品是被选中的
        if(item.is_chosen){
          totalMoney+=item.num*item.goods_price
          selectedGoodsNum+=item.num
          selectedGoods.push(item)
        }else{
          // 如果有任何一个商品未被选中，(纯顺道带上的它)则全选状态为false
          isAllSelected=false
        }
      })
    
  }
  
  this.setData({
    carts,
    totalMoney,
    selectedGoodsNum,
    selectedGoods,
    isAllSelected
  })
  // 刷新“购物车”tabBar上的徽章(同步更新)
  _carts.setBadge()
},
// 生命周期函数，监听页面显示
onShow(){
  // 读取购物车
  this.getCart()
},
// 生命周期函数--监听页面初始渲染完成
onReady(){
  // 设置购物车列表滚动区域（scroll-view）的高度
this.setScrollViewHeight()
}
})