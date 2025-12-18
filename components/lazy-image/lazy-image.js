// components/lazy-image/lazy-image.js
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    // 图片真实地址
    src: {
      type: String,
      value: ''
    },
    // 占位图片地址
    placeholder: {
      type: String,
      value: '../../images/shop/close.png' // 默认使用项目中的实际图片作为占位图
    },
    // 图片模式
    mode: {
      type: String,
      value: 'aspectFill'
    },
    // 图片样式
    style: {
      type: String,
      value: ''
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    // 当前显示的图片地址
    currentSrc: '',
  },

  /**
   * 组件的方法列表
   */
  methods: {
    // 初始化图片懒加载
    initLazyLoad() {
      // 设置初始显示占位图
      this.setData({
        currentSrc: this.properties.placeholder
      })
      // 立即检查一次图片是否可见
      this.checkVisibility()
    },

    // 检查图片是否在可视区域内
    checkVisibility() {
      if (this.data.currentSrc === this.properties.src) return
      
      const query = wx.createSelectorQuery().in(this)
      query.select('.lazy-image').boundingClientRect((rect) => {
        if (rect) {
          // 获取当前页面实例
          const pages = getCurrentPages()
          const currentPage = pages[pages.length - 1]
          
          // 查询当前页面的滚动位置
          const pageQuery = wx.createSelectorQuery().in(currentPage)
          pageQuery.selectViewport().scrollOffset((scrollOffset) => {
            if (scrollOffset) {
              // 获取视口高度
              const { windowHeight } = wx.getWindowInfo()
              
              // 检查图片是否进入视口
              if (rect.top < windowHeight && rect.bottom > 0) {
                this.setData({
                  currentSrc: this.properties.src
                })
              }
            }
          }).exec()
        }
      }).exec()
    }
  },

  /**
   * 生命周期函数--监听组件挂载
   */
  attached() {
    // 初始化懒加载
    this.initLazyLoad()
    // 监听滚动事件
    this.onScroll = this.checkVisibility.bind(this)
    wx.eventEmitter.on('scroll-view-scroll', this.onScroll)
  },

  /**
   * 生命周期函数--监听组件显示
   */
  ready() {
    // 组件渲染完成后再次检查
    this.checkVisibility()
  },

  /**
   * 生命周期函数--监听组件卸载
   */
  detached() {
    // 移除滚动事件监听
    wx.eventEmitter.off('scroll-view-scroll', this.onScroll)
  },

  /**
   * 监听属性变化
   */
  observers: {
    'src': function(newSrc) {
      // 如果src属性变化，重新初始化懒加载
      this.initLazyLoad()
    }
  }
})