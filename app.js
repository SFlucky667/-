// app.js
App({
  onLaunch() {
    // 初始化全局事件发射器（简化版）
    this.eventEmitter = {
      events: {},
      on(event, callback) {
        this.events[event] = this.events[event] || [];
        this.events[event].push(callback);
      },
      emit(event, data) {
        (this.events[event] || []).forEach(callback => callback(data));
      },
      off(event, callback) {
        if (this.events[event]) {
          this.events[event] = callback ? 
            this.events[event].filter(cb => cb !== callback) : 
            [];
        }
      }
    };
    // 将事件发射器挂载到wx全局对象上
    wx.eventEmitter = this.eventEmitter;
  }
})
