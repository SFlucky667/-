// 添加购物车，把商品加入到购物车缓存，在缓存中增加carts
const cart_add=(detail) => {
  // 从商品上增加一个属性，标识是否勾选
detail.is_chosen=false
  // 从缓存中读取购物车
  let carts=wx.getStorageSync('carts')
  // 判断购物车是否存在
  if(!carts){
    // 此处说明购物车在缓存中不存在
    // 初始化
    carts=[]
    // 挖部分购物车数组中加入商品
    carts.push(detail)
  }else{
    // 此处说明购物车在缓存中存在
    // 设置一个标识位，标识当前商品是否在购物车缓存中
    let isInCarts=false
    // 遍历购物车，如果购物车中存在此商品，直接更新商品数量
    for(let i=0;i<carts.length;i++){
      if(carts[i]._id==detail._id){
        // 说明当前商品已经在购物车中，只需要更新选中的商品数量即可
        isInCarts=true
        carts[i].num=detail.num
        // console.log(carts);
        if(detail.num==0){
          // 如果商品数量减为0，就要从购物车中移除当前商品
          // 数组的splice方法是在原数组上删除，其中参数i表示开始修改的元素的位置
          // 第2个参数表示要删除的元素数量
          carts.splice(i,1)
        }
        break
      }
    }
    if(!isInCarts){
      // 此分支中，说明商品没有在购物车中
      // 将商品存入购物车
      carts.push(detail)
    }
  }
  // 把购物车更新到缓存中
  wx.setStorageSync('carts',carts)
  // 在购物车这个tabBar上显示购物车中商品种类的数量
  wx.setTabBarBadge({
    // tabBar的哪一项
    index:2,
    // 显示的文本
    text:`${carts.length}`
  })
}
// 设置tabBar中购物车上显示的数字
const setBadge=()=>{
  // 读取购物车
  const carts=wx.getStorageSync('carts')
  // 判断购物车中是否存在商品
  if(!carts||carts.length==0){
    // 如果购物车不存在，或者购物车中没有商品
    // 隐藏徽章：隐藏tabBar某一项的右上角的红点
    wx.hideTabBarRedDot({
      // tabBar的哪一项，从左边算起
      index:2
    })
  }else{
    // 说明购物车中有商品
    // 为tabBar某一项的右上角添加文本
    wx.setTabBarBadge({
      // tabBar的哪一项
      index:2,
      // 显示文本
      text:`${carts.length}`
    })
  }
}

//设置购物车缓存中商品的is_chosen属性
const setCartGoodIsChosen=(_id,is_chosen)=>{
  // 从缓存中读取购物车
  let carts=wx.getStorageSync('carts')
  for(let i in carts){
    if(carts[i]._id==_id){
      carts[i].is_chosen=is_chosen
      break
    }
  }
  // 更新到缓存中
  wx.setStorageSync('carts',carts)
} 

// 全选/反选购物车中的商品
const setUnsetAllChosen=(is_chosen)=>{
    //  读取购物车缓存
    let carts=wx.getStorageSync('carts')
    // 遍历购物车
    carts.forEach((element)=>{
      element.is_chosen=is_chosen
    })
    // 更新到缓存
    wx.setStorageSync('carts',carts)
}

// 导出
module.exports={
  cart_add,
  setBadge,
  setCartGoodIsChosen,
  setUnsetAllChosen
}