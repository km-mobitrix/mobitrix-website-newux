window.retDeviceId = function(deviceId) {
    console.log("Received Device ID==" + deviceId);
    localStorage.setItem("deviceId", deviceId);
}
exports.getUserAuth = function(data) {
    console.log("Calling With User Perm Device ID==" + data + "===" + (typeof app) + "====" + app);
    if (typeof app !== 'undefined' && app !== null) {
        app.getUserAuth(data);
    } else {
        alert('Not Applicable');
    }
}