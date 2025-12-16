  const backBtn = document.getElementById('backBtn');
        const loginForm = document.getElementById('loginForm');
        const messageDiv = document.getElementById('message');
        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');
        const forgotLink = document.getElementById('forgotLink');


    // Bouton Retour
        backBtn.addEventListener('click', function() {
            localStorage.removeItem('selectedRole');
            window.location.href = 'index.html';
        });


         loginForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Empêche le rechargement de la page
            
            const email = emailInput.value;
            const password = passwordInput.value;
            
            // Validation simple
            if (!email || !password) {
                showMessage('Veuillez remplir tous les champs', 'error');
                return;
            }
             const adminEmail = "admin@exemple.com";
            const adminPassword = "admin123";
            
            if (email === adminEmail && password === adminPassword) {
                showMessage('Connexion réussie ! Redirection...', 'success');
                
                // Simulation de connexion
                localStorage.setItem('isAdminLoggedIn', 'true');
                localStorage.setItem('adminEmail', email);
                 setTimeout(function() {
                    window.location.href = 'admin-dashboard.html';
                }, 2000);
            } else {
                showMessage('Email ou mot de passe incorrect', 'error');
            }
        });
         




        function showMessage(text, type) { 


          //pour mette le texte dans la div vide
            messageDiv.textContent = text;
          // Applique le style selon le type (error ou success)        
            messageDiv.className = `message ${type}`;
             // Rend le message visible
            messageDiv.style.display = 'block';
            //apres 5 sec cachez le message
              setTimeout(() => {
                messageDiv.style.display = "none";
                messageDiv.textContent = ""; // 
            }, 5000);
        
}
