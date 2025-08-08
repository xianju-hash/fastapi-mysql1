const API_BASE = "http://127.0.0.1:8000";

const el = (id) => document.getElementById(id);
const msg = el("message");

function setMessage(text, isError = false) {
  msg.textContent = text;
  msg.classList.toggle("error", isError);
}

// 切换显示函数
function toggleForms(showLogin) {
  el("login-form").style.display = showLogin ? "block" : "none";
  el("register-link").style.display = showLogin ? "block" : "none";
  el("register-form").style.display = showLogin ? "none" : "block";
  setMessage(""); // 清空消息提示
}


el("togglePwd").addEventListener("click", () => {
  const input = el("password");
  input.type = input.type === "password" ? "text" : "password";
});

// 登录逻辑
el("login-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const username = el("username").value.trim();
  const password = el("password").value;
  setMessage("正在登录...");
  try {
    const res = await fetch(`${API_BASE}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.detail || "登录失败");
    localStorage.setItem("access_token", data.access_token);
    setMessage("登录成功 ✅");
  } catch (err) {
    setMessage(err.message, true);
  }
});

// 注册逻辑
el("register-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const username = el("reg-username").value.trim();
  const password = el("reg-password").value;
  const confirm = el("reg-confirm").value;

  if (!username || !password || !confirm) {
    return setMessage("请填写所有注册字段", true);
  }
  if (password !== confirm) {
    return setMessage("两次输入的密码不一致", true);
  }

  setMessage("正在注册...");
  try {
    const res = await fetch(`${API_BASE}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.detail || "注册失败");
    setMessage(`注册成功：${data.username} ✅`);
    toggleForms(true); // 注册成功后切回登录界面
  } catch (err) {
    setMessage(err.message, true);
  }
});

// 注册 / 登录界面切换按钮
el("show-register").addEventListener("click", (e) => {
  e.preventDefault();
  toggleForms(false);
});
el("show-login").addEventListener("click", (e) => {
  e.preventDefault();
  toggleForms(true);
});
