const adminOption = document.getElementById('adminOption');
const userOption = document.getElementById('userOption');
const continueBtn = document.getElementById('continueBtn');
const radios = document.querySelectorAll('input[name="role"]');
        // Déclaration de la variable pour stocker le rôle sélectionné
        // null = aucune sélection pour l'instant
  
let selectedRole = null; 

continueBtn.disabled = false;


 function selectAdmin() {
            adminOption.classList.add('selected'); // Ajoute "selected" à Admin
            userOption.classList.remove('selected'); // Retire "selected" de User
            selectedRole = 'admin';
            continueBtn.textContent = 'Continue as Administrator';
            continueBtn.disabled = false;
        }

        function selectUser() {
            userOption.classList.add('selected');
            adminOption.classList.remove('selected');
            selectedRole = 'utilisateur';
            continueBtn.textContent = 'Continue as Utilisateur';
            continueBtn.disabled = false;
        }


         radios.forEach(radio => {
        radio.addEventListener("change", () => {
            continueBtn.disabled = false;
        });
    });





    adminOption.addEventListener('click', selectAdmin);
        userOption.addEventListener('click', selectUser);
        
        // Handle continue button click
        continueBtn.addEventListener('click', function() {
            if (selectedRole === 'admin') {
                alert('You have selected Administrator. Redirecting to admin interface...');
                // In a real application, you would redirect to the admin page here
                // window.location.href = '/admin-dashboard';
            } else if (selectedRole === 'utilisateur') {
                alert('You have selected Utilisateur. Redirecting to user interface...');
                // In a real application, you would redirect to the user page here
                // window.location.href = '/user-dashboard';
            }
        });


    localStorage.setItem("role", selectedRole);

        continueBtn.addEventListener("click", () => {
    const selectedRole = document.querySelector('input[name="role"]:checked').value;

    localStorage.setItem("role", selectedRole);

    if (selectedRole === "admin") {
        window.location.href = "connexion-admin.html";
    } else {
        window.location.href = "connexion-user.html";
    }
});















