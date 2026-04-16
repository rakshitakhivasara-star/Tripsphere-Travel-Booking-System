// No fetch require needed in node 24

async function testOTP() {
  try {
    const timestamp = Date.now();
    
    // 1. Register
    const regRes = await fetch("http://localhost:5000/api/users/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Test User",
        email: `test${timestamp}@example.com`,
        password: "password123"
      })
    });
    
    const regData = await regRes.json();
    console.log("Register response:", regRes.status, regData);
    
    if (!regRes.ok) return;

    // 2. Verify
    const verifyRes = await fetch("http://localhost:5000/api/users/verify-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: regData.userId,
        otpCode: regData.devOtpCode
      })
    });
    
    const verifyData = await verifyRes.json();
    console.log("Verify response:", verifyRes.status, verifyData);
    
  } catch(e) {
    console.error(e);
  }
}

testOTP();
