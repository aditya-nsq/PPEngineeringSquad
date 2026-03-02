window.addEventListener('load', function onPageLoad() {
    let Email=sessionStorage.getItem("user_email");
    let ContactId=sessionStorage.getItem("contact_id");
    if(ContactId){
        window.location.href = "/dashboard";
    }
    if(!Email){
        window.location.href = "/";
    }
});

    const dayEl = document.getElementById('day');
    const monthEl = document.getElementById('month');
    const yearEl = document.getElementById('Year'); // note: capital Y in your HTML
    const submitBtn = document.getElementById('submitDobBtn');
    const errorEl = document.getElementById('errorMessage');
    const icon = '​<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16" class="bi bi-info-circle-fill"><path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m.93-9.412-1 4.705c-.07.34.029.533.304.533.194 0 .487-.07.686-.246l-.088.416c-.287.346-.92.598-1.465.598-.703 0-1.002-.422-.808-1.319l.738-3.468c.064-.293.006-.399-.287-.47l-.451-.081.082-.381 2.29-.287zM8 5.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2"></path></svg>'
   
    function showError(message) {
      // Clear previous content
      errorEl.textContent = '';
      errorEl.innerHTML =icon+' '+message;
      errorEl.style.display = 'block';
    }

    function clearError() {
      errorEl.style.display = 'none';
      errorEl.textContent = '';
    }

    function parseInts() {
      const day = parseInt(dayEl.value, 10);
      const month = parseInt(monthEl.value, 10);
      const year = parseInt(yearEl.value, 10);
      return { day, month, year };
    }

    // Robust date validation (real calendar date incl. leap years)
    function isValidDate(day, month, year) {
      const now = new Date();
      let currentYear=now.getFullYear();
      if (!Number.isInteger(day) || !Number.isInteger(month) || !Number.isInteger(year)) {
        return { valid: false, reason: 'Please select day and month and enter year.' };
      }
      if (year < 1900 || year > currentYear) {
        return { valid: false, reason: 'Please enter a valid year between 1900 and '+currentYear };
      }
      if (month < 1 || month > 12) {
        return { valid: false, reason: 'Please select a valid month.' };
      }
      if (day < 1 || day > 31) {
        return { valid: false, reason: 'Please select a valid day.' };
      }

      // Construct a JS Date and re-check components (handles leap years/lengths)
      const d = new Date(year, month - 1, day);
      const ok =
        d.getFullYear() === year &&
        d.getMonth() === month - 1 &&
        d.getDate() === day;

      if (!ok) {
        return { valid: false, reason: 'Please enter a real calendar date.' };
      }

      const inputUTC = Date.UTC(year, month - 1, day);
      const todayUTC = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
      if(inputUTC = todayUTC){
         return { valid: false, reason: 'Date of Birth can not be today' };
      }
      else if(inputUTC > todayUTC){
         return { valid: false, reason: 'Date of Birth can not be in Future' };
      }


      return { valid: true };
    }

    function toISODate(day, month, year) {
      const dd = String(day).padStart(2, '0');
      const mm = String(month).padStart(2, '0');
      return `${year}-${mm}-${dd}`;
    }

    submitBtn.addEventListener('click', function (e) {
      e.preventDefault(); // prevent navigation

      const { day, month, year } = parseInts();

      // Basic empties guidance for better UX
      if (!dayEl.value) return showError('Day is required.');
      if (!monthEl.value) return showError('Month is required.');
      if (!yearEl.value || isNaN(year)) return showError('Year is required.');

      const { valid, reason } = isValidDate(day, month, year);
      if (!valid) {
        showError(reason || 'Please enter a valid date of birth.');
        return;
      }

      // Success: clear error and proceed
      clearError();

      const dobISO = toISODate(day, month, year);
      sessionStorage.setItem("user_dob",dobISO)
      
      const url = "/_api/cloudflow/v1.0/trigger/6d8b8ad1-5312-f111-8342-7c1e523c8bc8";
        data={};
        data["Input"]=  JSON.stringify({email:sessionStorage.getItem("user_email"), dob:dobISO});
        payload={};
        payload.eventData=JSON.stringify(data);

        shell.ajaxSafePost({
            type: "POST",
            url: url,
            data: JSON.stringify(payload), 
            contentType: "application/json; charset=utf-8", 
            headers: { "Accept": "application/json" }
        })
        .done(function (response) {
            try {
           
              let output=JSON.parse((JSON.parse(response)).output);

              if(output.success){
                  sessionStorage.setItem("contact_id",output.contactid);
                  window.location.href = "/dashboard"; 
              }else{
                     window.location.href = "/no-details-found";
              }        
            } catch (e) {
            sessionStorage.setItem("ErrorMessage", JSON.stringify({ message: e?.message || String(e) }));
            window.location.href = "/Error-Page";
            }
        })
    });

