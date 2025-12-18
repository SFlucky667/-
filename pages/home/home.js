// pages/home/home.js
// 首先引入在carts.js中封装的函数
const carts=require('../../utils/carts')
Page({
  data: {
    banners: [
      '../../images/banner/3.png',
      '../../images/banner/2.png',
      '../../images/banner/1.png'
    ],
    shopHeight:500,
    //定义商品数据
  goodsList:[
    {
    category:'强烈推荐',
    goods:[{
      _id:1,
      img:['../../images/shop/goods_1.png'],
      goods_name:'心理学与生活',
      goods_desc:' 有人的地方就有心理学，生活中处处都有心理学，所以心理学其实就是让你的生活得更精彩！',
      goods_price:373,
      goods_count:1025
    },
    {
      _id:2,
      img:['../../images/shop/goods_2.png'],
      goods_name:'城市总体规划',
      goods_desc:' 一座城市以什么样的面目呈现在你眼前，你所感知的城市为什么会呈现这样的特征，今后的城市将如何发展，这些都与城市总体规划息息相关。',
      goods_price:0,
      goods_count:0
    },
    {
      _id:3,
      img:['../../images/shop/goods_3.png'],
      goods_name:'教学动画制作与实战',
      goods_desc:' 动画是一种综合的艺术和富有吸引力的表现形式，在增进教学的表现力和可视化上动画的优势突出，也成为了数字资源开发的重要元素。如何快速上手和形成实战能力是本课程的核心目标。',
      goods_price:465,
      goods_count:1035
    },
    {
      _id:4,
      img:['../../images/shop/goods_4.png'],
      goods_name:'以案说法',
      goods_desc:' 以案说法，带你欣赏多彩的人生风景； 以案说法，陪你迎接不同的人生挑战； 以案说法，伴你领略法学的魅力； 以案说法，引领你关注见证我国法治建设进程的典型案例。 走进以案说法，共筑法治中国梦！',
      goods_price:234,
      goods_count:1456
    },
  ]
  },
  {
       category:'基础课程',
       goods:[
        {
          _id:5,
          img:['../../images/shop/goods_5.png'],
          goods_name:'经济心理学',
          goods_desc:' 在经济活动中人类偏离理性决策标准的行为不胜枚举，经济心理学则可以从心理机制的角度带你重新认识人类看似非理性的经济行为及其背后的原因。',
          goods_price:433,
          goods_count:1780
        }, {
          _id:6,
          img:['../../images/shop/goods_6.png'],
          goods_name:'走进心理学',
          goods_desc:' 希望《走进心理学》能拓展你的生活视野，给你带来人生启迪与智慧。希望每个人都能学会调整心态，确立积极的自我，以实现丰富的人生价值.',
          goods_price:233,
          goods_count:1350
        }, {
          _id:7,
          img:['../../images/shop/goods_7.png'],
          goods_name:'人格心理学',
          goods_desc:' 人心不同，各如其面。每个人都有自己的人格，但每个人未必都了解自己的人格。你的人格有哪些成分，它们是如何发展变化的，有哪些因素在影响它们，我们如何改变自己的人格？',
          goods_price:333,
          goods_count:1980
        },
        {
          _id:8,
          img:['../../images/shop/goods_8.png'],
          goods_name:'设计心理学',
          goods_desc:' 促进心理学理论·知识与方法论在工业设计的场景中应用基础化·普及化·应用可视化!助力设计创作者 的思维成长!',
          goods_price:233,
          goods_count:1350
        },
       ]
   },
    {
      category:'进阶课程',
      goods:[
        {
          _id:9,
          img:['../../images/shop/goods_2.png'],
          goods_name:'人格心理学',
          goods_desc:' 人心不同，各如其面。每个人都有自己的人格，但每个人未必都了解自己的人格。你的人格有哪些成分，它们是如何发展变化的，有哪些因素在影响它们，我们如何改变自己的人格？',
          goods_price:313,
          goods_count:1550
        },
        {
          _id:10,
          img:['../../images/shop/goods_6.png'],
          goods_name:'设计心理学',
          goods_desc:' 促进心理学理论·知识与方法论在工业设计的场景中应用基础化·普及化·应用可视化!助力设计创作者 的思维成长!',
          goods_price:313,
          goods_count:1560
        },
      ]
  },
],
  //默认选择的商品类，值是商品列表goodList数组的小标
  selectedCategory:0,
  // 左侧商品分类对应的scroll-top的值数组
   tops:[]
   ,
  //右侧商品列表下面到“已经到底了”提示信息初始高度，单位为rpx
  bottemHeight:200,
  // 是否显示商品详情弹窗
  goodsVisible:false,
  //商品详情数据，这个是要传递给弹窗组件的
  goodsDetail:{}
  },
  // 捕获到goods-info子组件触发的cart这个自定义事件的处理函数
  addCart(e){
    //  将商品信息解构出来
    const {goodsInfo}=e.detail
    // 隐藏商品详情弹窗
    this.setData({
      goodsVisible:false
    })
    // 加入购物车处理
    carts.cart_add(goodsInfo)
    // 更新页面count上的数字
    this.refreshCount(goodsInfo)
  },
  // 更新页面count上的数字（子传父）
  refreshCount(goodsInfo){
     let {goodsList}=this.data
    //  遍历goodList
    for(let i=0;i<goodsList.length;i++){
      // 遍历当前分类列表goodsList[i]下的具体商品
      for(let j=0;j<goodsList[i].goods.length;j++){
        // 比对商品
        if(goodsList[i].goods[j]._id==goodsInfo._id){
        goodsList[i].goods[j].num=goodsInfo.num
        // 通过重新渲染的方式达到目的（子组件传给父组件）
        this.setData({
          goodsList
        })
        return 
      }
    }
  }
  },
  // 更新首页所有产品对应的count上的数字（更新的是重新编译后检查之前添加的记录）
  refreshAllCount(){
    //从缓存中读取购物车中的商品数据
   const carts=wx.getStorageSync('carts')
   let {goodsList}=this.data
   for(let i=0;i<goodsList.length;i++){
     for(let j=0;j<goodsList[i].goods.length;j++){
   //  首先赋值为0,因为在购物车tabBar中也会加减购物车中商品，当切换到首页这个tabBar的时候，要能体现出来
  //  ！！所以先赋值为0，然后再用缓存购物车中的数据赋值，这样就能保证tabBar个页面怎么切换，数据都能保持一致。
   goodsList[i].goods[j].num=0
  //  遍历购物车
  for(let k=0;k<carts.length;k++){
    if(carts[k]._id==goodsList[i].goods[j]._id){
      goodsList[i].goods[j].num=carts[k].num
      break
       }
      }
     }
   }
  //  更新data中的goodsList
  this.setData({
    goodsList:goodsList
  })
  },
   // 处理首页count组件的数量变化事件）（父传子）
   handleChooseCount(e){
    // 获取传递过来的商品数量和索引
    const {num}=e.detail
    const {categoryIndex, goodsIndex}=e.currentTarget.dataset
    
    // 更新goodsList中对应商品的数量
    let {goodsList}=this.data
    goodsList[categoryIndex].goods[goodsIndex].num=num
    
    // 通过setData重新渲染页面
    this.setData({
      goodsList
    })
  },
   // 在首页捕获了count组件触发的自定义事件choose-count,将首页增减的商品信息在存储中进行操作
chooseCountInHome(e){
// 先调用handleChooseCount更新页面显示的数量
this.handleChooseCount(e)
// e.detail.num是组组件传递过来的num的值
// console.log(e)
// 解构赋值，提取选择的商品数量
const{num}=e.detail
// 提取商品
let {goodsinfo}=e.currentTarget.dataset
goodsinfo.num=num
// 加入购物车
carts.cart_add(goodsinfo)
},
  /**
 * 设置商品区的高度
 * 商品区的高度 = 可视窗口的高度 - 轮播图的高度(350rpx) - 通知区的高度(100rpx)
 */
setShopHeight() {
  // 获取窗口高度，单位 px
  let windowHeight = wx.getWindowInfo().windowHeight;
  // 小程序规定，不论什么手机，屏幕逻辑宽度都是 750rpx
  const screenWidth = wx.getWindowInfo().screenWidth;
  // 计算 1px 对应多少 rpx
  const pr = 750 / screenWidth;
  // 计算商品区高度（单位：rpx）
  const shopHeight = windowHeight * pr - 350 - 100;
  // 更新 data
  this.setData({
    shopHeight: shopHeight
  });
},
// 左侧分类被选中时的点击事件处理函数
changeCategory(e){
  console.log(e);
 //e.currentTarget.dataset.index可以取出来传递过来的自定义属性index的值
  const {index}=e.currentTarget.dataset
  this.setData({
    selectedCategory:index,
    scrollTop:this.data.tops[index]
  })
},
// 获取右侧商品滚动条位置
// 将以下函数改为promise的方式
getTops(){  //获取页面上所有样式class="shop-right-goods"的元素高度
  //返回一个SelectorQuery对象实例,在当前页面下选择匹配class的名字是shop-right-goods的所有节点，返回NodesRef
    // boundingClientRect函数的参数是回调函数，在执行SelectorQuery.exec方法后，节点信息会在callback中返回
return new Promise((resolve,reject)=>{
    const screenWidth=wx.getWindowInfo().screenWidth
 const pr=750/screenWidth
    wx.createSelectorQuery()
        .selectAll('.shop-right-goods')
        .boundingClientRect(e => {
          // e => { ... } 是JavaScript箭头函数语法，等价于 function(e) { ... }
          // e 是回调函数的参数，包含所有匹配节点的信息
          console.log("商品区域右侧class属性值为shop-right-goods的节点为：",e);
          let tops=[0]
          let bottomHeight=0
          // 遍历e,取出每个分类区域的高度，存入tops
          e.forEach((element, index) => {
            // (element, index) => { ... } 也是箭头函数语法，用于简化函数表达式
            if(index==0){
              //第一个分类区块的高度，即为第二个分类scroll-top属性的值，把高度压入数组
              tops.push(element.height)
            }else{
              // 其他分类区域的scroll-top属性的值=上个区块的高度+上一个区块的scroll-top属性的值tops[index]
              tops.push(element.height+tops[index])
            }
          })
          console.log('tops数组的值为：',tops);
          bottomHeight=this.data.shopHeight-bottomHeight*pr
          //设置一个最小高度，否则如果最后一个类商品很多，那么计算出来的bottomHeight是一个负值
          if(bottomHeight<120){
            bottomHeight=120
          }
          this.setData({
            tops,
            bottomHeight
          })
          resolve('执行完成了')
        })
        //执行所有的请求
        .exec()
      })
},
// 页面显示时，根据selectedCategory,初始化scrollTop
initScrollTop(){
   //解构赋值
   const {selectedCategory,tops}=this.data
   this.setData({
     scrollTop:tops[selectedCategory]
   })
},
// 点击显示商品详情的弹窗
showGoodsInfoDetail(e){
  //传递过来的商品详细信息在e.currentTarget.dataset.detail中
  //console.log(e)
  const {detail}=e.currentTarget.dataset
  //如果商品已售空，不弹出商品详情弹窗
  if(detail.goods_count<=0){
    wx.showToast({
      title:'商品已售空',
      icon:'error'
    })
    return
  }
   this.setData({
     goodsVisible:true,
     goodsDetail:e.currentTarget.dataset.detail
   })
},
  call(){
    wx.makePhoneCall({
      phoneNumber: '1234567890',
    })
  },
  // 右侧商品列表滚动事件处理函数
  onScroll() {
    // 触发全局滚动事件
    wx.eventEmitter.emit('scroll-view-scroll');
  },
  // 生命筑起函数-监听页面显示
  onShow(){
  // 刷新购物车上的徽章
    carts.setBadge()
    // 更新首页所有产品对应的count上的数字（重新编译后的首页从购物车检测到的信息）
    this.refreshAllCount()
  },
  /**
 * 生命周期函数--监听页面初次渲染完成
 */
 async onReady() {
  // 获取商品区高度
  this.setShopHeight();
  //获取商品区域右侧商品列表中滚动条的值
  await this.getTops();
  //初始化scrollTop
  this.initScrollTop()
}
})
