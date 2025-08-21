 const form = document.getElementById('signupForm');

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Get field values
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value.trim();
      const confirmPassword = document.getElementById('confirmPassword').value.trim();

      // Reset errors
      document.querySelectorAll('.error').forEach(el => el.textContent = '');

      let valid = true;

      // Name validation
      if (!/^[A-Za-z\s]{3,}$/.test(name)) {
        document.getElementById('nameError').textContent = 'Enter a valid name (min 3 letters).';
        valid = false;
      }
      // Email validation
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        document.getElementById('emailError').textContent = 'Please enter a valid email.';
        valid = false;
      }

      // Password validation
   const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{6,}$/;
      if (!passwordPattern.test(password)) {
        document.getElementById('passwordError').textContent ='Password must be 6+ chars with uppercase, lowercase, number, and special char.';
        valid = false;
      }

      // Confirm Password validation
      if (confirmPassword !== password) {
        document.getElementById('confirmPasswordError').textContent = 'Passwords do not match.';
        valid = false;
      }

      if (valid) {
        alert('Sign up successful!');
        form.reset();
      }
    });