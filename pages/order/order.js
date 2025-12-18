// pages/order/order.js
const carts=require('../../utils/carts')
const {orderStatus} =require('../../utils/util')
// 保存所有订单的倒计时定时器id
let intervalTimers=[]
Page({
  data: {
    // 当前选中的导航项的下标
    TabCur: 0,
    // 订单状态
    orderStatus:orderStatus,
    // 页面上显示的tab导航
    orderTab:{},
    // 订单为空时页面显示的信息
    msg:'订单空空如也，快去下单吧！',
    // 订单列表
    orders:[
      {
        // 订单id
        _id:'01',
        // 订单状态
        order_status:'unpaid',
        // 订单添加时间 - 使用当前时间的前5分钟，确保有倒计时显示
        order_add_time:new Date(Date.now() - 5*60*1000).toISOString()
      },
      {
        _id:'02',
        order_status:'unpaid',
        // 订单添加时间 - 使用当前时间的前10分钟，确保有倒计时显示
        order_add_time:new Date(Date.now() - 10*60*1000).toISOString()
      },
      {
        _id:'03',
        order_status:'unpaid',
        // 订单添加时间 - 使用当前时间的前15分钟，确保有倒计时显示
        order_add_time:new Date(Date.now() - 15*60*1000).toISOString()
      }
    ]
  },
  // 订单操作点击事件处理函数
  handleOrder(e){
     console.log(e)
     const {index,status}=e.currentTarget.dataset
     let {orders}=this.data
    //  声明三种订单操作显示的提示信息
    const msg={
      cancelled:'您确认取消当前订单吗？',
      paid:'您确认支付当前订单吗？',
      finished:'您确认已完成本次订单交易吗？'
    }
    // 弹出提示窗口
    wx.showModal({
      title:'提示',
      content:msg[status],
      complete:(res)=>{
        if(res.confirm){
          orders[index].order_status=status
          // 清除定时器
          clearInterval(orders[index].intervalTimer)
          // 更新数据库
          // 更新data
          this.setData({
            orders
          })
          // 刷新页面
          this.onShow()
        }
      }
    })
  },
  // 30分钟倒计时countdown(orders)
  countdown(orders){
     const that=this
    //  遍历所有订单，对未支付（unpaid）的订单进行倒计时处理
    orders.forEach((order,index)=>{
      if(order.order_status=='unpaid'){
       const endTime=new Date(order.order_add_time).getTime()/1000+30*60
       console.log(endTime);
      //  现在时间
      const nowTime=new Date().getTime()/1000
      // 剩余时间
      let timeDiff=Math.floor(endTime-nowTime)
      // 判断剩余时间是否超过30分钟，如果时间差小于0，表示超过30分钟了
      if(timeDiff<0){
        // 超过30分钟，则将订单状态改为invalid
        this.updateOrder(index,'status','invalid')
      }else{
        // 没有查过30分钟，把剩余时间timeDiff转换为 分：秒的格式，绑定到wxml页面上显示
        const t=this.formatTime(timeDiff)
        // 更新订单中的倒计时
        this.updateOrder(index,'countdown',t)
        // 设置定时器，1秒钟循环一次，对timeDiff的值
        let myTimer=setInterval(()=>{
          timeDiff--
          if(timeDiff<0){
            // 超过30分钟，则将订单状态改为invalid
            this.updateOrder(index,'status','invalid')
            // 清除定时器
            clearInterval(myTimer)
          }else{
            // 没有超过30分钟，把剩余时间timeDiff转换为分：秒的格式，绑定到wxml页面上显示
            const t=this.formatTime(timeDiff)
            // 更新订单中的倒计时
            this.updateOrder(index,'countdown',t)
          }
        },1000)
        // 保存定时器id到全局数据变量中
        intervalTimers.push(myTimer)
        // 将定时器id保存到订单中，如果用户主动取消订单，也要通过该Id来取消该订单对应的定时器
        this.updateOrder(index,'intervalTimer',myTimer)
      }
      }
    })
  },
  // 格式化时间 分：秒的格式，例如05:06
  // 传入的是秒
  formatTime(timeInSeconds){
// 从seconds中获取分钟
let minutes=Math.floor(timeInSeconds/60)
// 从seconds中获取秒
let seconds=timeInSeconds%60
// 如果分钟数小于10，则在前面补一个0，例如5变为05
minutes=minutes<10?'0'+minutes:minutes
seconds=seconds<10?'0'+seconds:seconds
return minutes+':'+seconds
  },
  // 修改订单
  // 参数index:表示订单数组的索引下标
  // 参数type:对订单的什么类型进行操作
  // 参数value:type的值
  updateOrder(index,type,value){
let {orders}=this.data
switch(type){
  case 'status':
  // 订单状态进行更新
  orders[index].order_status=value
  // 修改数据库（待实现）
  break
  case 'countdown':
    // 给订单增加一个countdown属性，即倒计时
    orders[index].countdown=value
    break
  case 'intervalTimer':
    // 把定时器id作为一个属性赋值给订单
    orders[index].intervalTimer=value
    break
  }
  // 将订单列表更新回data对象中
  this.setData({
    orders
  })
  },
  // 清除页面所有倒计时定时器
  clearAllIntervalTimer(){
for(let i=0;i<intervalTimers.length;i++){
  clearInterval(intervalTimers[i])
}
  },
  // 设置空订单页面显示的信息
  setEmptyOrderMsg(msg){
  this.setData({
  msg
})
  },
  // 生成tab导航
  createTab(){
   let orderTab={}
   for(let key in orderStatus){
     if(key!='cancelled'&& key!='invalid'&&key!='rejected'){
       orderTab[key]=orderStatus[key]
     }
   }
   this.setData({
     orderTab
   })
  },
  tabSelect(e) {
    this.setData({
      TabCur: e.currentTarget.dataset.id
    })
  },
  // 生命周期-监听页面隐藏
  onHide(){
  // 清除页面所以定时器
  this.clearAllIntervalTimer()
  },
  // 生命周期函数--监听页面卸载
  onUnload(){
  //清除页面所有定时器
  this.clearAllIntervalTimer()
  },
  // 生命周期-监听页面显示
  onShow(){
    // 刷新购物车上的徽章
    carts.setBadge();
    // 生成tab导航
    this.createTab();
    // 倒计时
    const {orders}=this.data;
    this.countdown(orders);
  }
})