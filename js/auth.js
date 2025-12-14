
function user() { return JSON.parse(localStorage.getItem("currentUser")); }
function guard() { if (!user()) location.href = "login.html"; }
function logout() { localStorage.removeItem("currentUser"); location.href = "login.html"; }
