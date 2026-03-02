


// **1. BUTTON CLICK HANDLER** - FIXED TIMEOUT
document.getElementById("nextBtn").addEventListener("click", async function(e) {
    e.preventDefault();
    e.stopPropagation();
    
    const email = document.getElementById("email");
    const error = document.getElementById("emailError");
    const value = email.value.trim();
    
    // **INSTANT VALIDATION**
    if (!value) {
        error.style.display = "block";
         error.innerHTML = '<span style="color: #d13438; font-weight: bold;">⚠ </span>Enter a valid email address.';  // Icon added
    error.style.color = "#d13438";
        email.focus();
        return false;
    }
    
    if (!isValidEmail(value)) {
        error.style.display = "block";
         error.innerHTML = '<span style="color: #d13438; font-weight: bold;">⚠ </span>Enter a valid email address.';  // Icon added
    error.style.color = "#d13438";
        email.focus();
        return false;
    }
    
    // **VALID - FAST FLOW**
    this.disabled = true;
    this.textContent = "Validating...";
    
    // AC4: Store email
    sessionStorage.setItem("user_email", value);
    //alert(sessionStorage)
    

        this.textContent = "Redirecting...";
        
        // **AC6 PERFECTLY HANDLED**
        
        setTimeout(() => {
            window.location.href = "/verify-dob";
        }, 300);
        
  
});

// **2. FORM BACKUP PROTECTION**
document.getElementById("verifyEmailForm").addEventListener("submit", function(e) {
    e.preventDefault();
    e.stopImmediatePropagation();
    return false;
});

// **3. REAL-TIME VALIDATION**
document.getElementById("email").addEventListener("blur", function() {
    const value = this.value.trim();
    const error = document.getElementById("emailError");
    
    error.style.display = "none";
    
    if (value && !isValidEmail(value)) {
        error.style.display = "block";
        error.textContent = "Enter a valid email address.";
        error.style.color = "#d13438";
    }
});

// **Keep your isValidEmail function exactly the same**

function isValidEmail(email) {
    // Trim first
    email = email.trim();
    
    // Basic format + NO special chars allowed (alphanumeric + . + @ + + only)
    if (!/^[a-zA-Z0-9.+]+@[a-zA-Z0-9.-]+\.[a-zA-Z0-9-]+$/.test(email)) return false;
    
    const [local, domain] = email.toLowerCase().split('@');
    
    // Block ALL suspicious patterns including Markdown/brackets/mailto
    if (/[\[\]'"<>(),;:\\s]|mailto/i.test(local) || /[\[\]()<>,\s]|mailto/i.test(domain)) return false;
    
    // Block fake domains
    const blocked = ['gmail1', 'yahoo1', 'hotmail1', 'outlook1', 'test', 'example', '1gmail', 'xtest', 'fake', 'demo', 'temp'];
    if (blocked.some(block => domain.includes(block))) return false;
    
    const parts = domain.split('.');
    if (parts.length < 2) return false;
    
    const tld = parts[parts.length - 1];
    const validTlds = ['com','net','org','edu','gov','mil','co','io','me','us','uk','ca','au','in','eu'];
    if (!validTlds.includes(tld)) return false;
    
    // Domain part validation
    for (let part of parts) {
        if (part.length === 0 || part.startsWith('.') || part.endsWith('.')) return false;
    }
    
    return true;
}


