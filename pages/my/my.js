// pages/my/my.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
   // 登录状态
   isLogin:false,
   // 默认未登录的头像
   defaultAvatarUrl:'../../images/my/user_avtar.png',
   // 保存用户的昵称和头像
    userInfo:{}
  },
  // 用户点击右上角转发，分享会调用该函数
  // 用户点击设置了open-type="share" 属性的button，也会调用该函数
  onShareAppMessage(){
  return{
    // 如果不设置title，默认是小程序下名称
    title:'学习星球小程序',
    // 转发路径，默认是前页面path，必须是以/开头的完整路径
    path:'/pages/home/home',
    // 自定义图片路径，如果不填写则使用当前前面的默认截图
    imageUrl:'../../images/shop/goods_2.png'
  }
  },
  // 退出登录
  logout(){
  // 改变登录状态，把用户信息清空
  this.setData({
    isLogin:false,
    userInfo:null
  })
  },
  // 登录
  login(){
// 提取userInfo
const {userInfo}=this.data
// 判断用户信息是否存在
  if(!userInfo){
    wx.showToast({
      title:'请添加写信息！',
      icon:'error'
    })
    return
  }
  // 头像判断
  if(!userInfo.avatarUrl){
    wx.showToast({
      title:'请选择头像！',
      icon:'error'
    })
    return
  }
  // 昵称判断
if (!userInfo.nickname) {
  wx.showToast({
    title: '请填写昵称！',
    icon: 'error'
  })
  return
}
// 改变登录状态为已登录
this.setData({
  isLogin: true
})
  },
  // 获取昵称
  getNickname(e){
    console.log(e);
   // 要获取的值在e.detail.value中
    const {value}=e.detail
   this.setData({
   'userInfo.nickname':value
})
  },
  // 选择头像
  onChooseAvatar(e){
    console.log(e);
    // 头像的临时文件地址保存在e.detail.avatarUrl中
    const {avatarUrl}=e.detail
    this.setData({
      'userInfo.avatarUrl':avatarUrl
    })
  }


  

})