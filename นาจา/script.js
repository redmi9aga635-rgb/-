document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault(); 

    const usernameInput = document.getElementById('username').value;
    const passwordInput = document.getElementById('password').value;
    const errorMsg = document.getElementById('errorMsg');
    const loginCard = document.getElementById('loginCard');
    const welcomeCard = document.getElementById('welcomeCard');

    // ตรวจสอบเงื่อนไขตามที่กำหนด
    if (usernameInput === 'admin' && passwordInput === '123456') {
        errorMsg.style.display = 'none';
        
        // เล่นอนิเมชันสลายตัว (Fade Out)
        loginCard.classList.add('fade-out');
        
        setTimeout(() => {
            loginCard.classList.add('hidden'); 
            welcomeCard.classList.remove('hidden'); 
            
            // เอฟเฟกต์เปิดหน้า Welcome แบบระเบิดพลัง
            welcomeCard.style.animation = 'burstIn 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards';
        }, 500); 

    } else {
        errorMsg.style.display = 'block';
        // อนิเมชันสั่นเมื่อกดรหัสผิด (ไฟกระตุก)
        loginCard.style.animation = 'shake 0.3s ease';
        setTimeout(() => { loginCard.style.animation = ''; }, 300);
    }
});

function logout() {
    location.reload(); 
}

// ผูกฟังก์ชันแอนิเมชันเพิ่มเติมเข้าสู่เอกสาร
const style = document.createElement('style');
style.innerHTML = `
@keyframes shake {
    0%, 100% { transform: translateX(0); }
    20%, 60% { transform: translateX(-8px); border-color: #ff3700; }
    40%, 80% { transform: translateX(8px); border-color: #ff3700; }
}
@keyframes burstIn {
    from { opacity: 0; transform: scale(0.6) rotate(-5deg); }
    to { opacity: 1; transform: scale(1) rotate(0deg); }
}`;
document.head.appendChild(style);