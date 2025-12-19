// ============================================
        // FONCTION : COPIER LE CODE
        // ============================================
        function copyCode(button) {
            const codeBlock = button.nextElementSibling;
            const codeText = codeBlock.textContent;
            
            navigator.clipboard.writeText(codeText).then(() => {
                // Changer temporairement le texte du bouton
                const originalHTML = button.innerHTML;
                button.innerHTML = '<i class="bi bi-check-circle"></i> Copié !';
                button.style.background = 'rgba(40, 167, 69, 0.3)';
                
                setTimeout(() => {
                    button.innerHTML = originalHTML;
                    button.style.background = 'rgba(255, 255, 255, 0.1)';
                }, 2000);
            }).catch(err => {
                console.error('Erreur lors de la copie:', err);
                alert('Erreur lors de la copie du code');
            });
        }

        // ============================================
        // FONCTION : HACHER UN MOT DE PASSE (SHA-256)
        // ============================================
        async function hashPassword() {
            const password = document.getElementById('passwordInput1').value;
            
            if (!password) {
                alert('Veuillez entrer un mot de passe');
                return;
            }

            // Afficher un indicateur de chargement
            const outputDiv = document.getElementById('hashOutput1');
            outputDiv.style.display = 'block';
            outputDiv.innerHTML = '<div class="loading-spinner"></div><p class="text-center mt-3">Calcul du hash en cours...</p>';

            // Convertir le mot de passe en bytes
            const encoder = new TextEncoder();
            const data = encoder.encode(password);
            
            // Calculer le hash SHA-256
            const hashBuffer = await crypto.subtle.digest('SHA-256', data);
            
            // Convertir le hash en format hexadécimal
            const hashArray = Array.from(new Uint8Array(hashBuffer));
            const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
            
            // Afficher les résultats
            document.getElementById('originalPassword1').textContent = password;
            document.getElementById('hashedPassword1').textContent = hashHex;
            
            // Réafficher le div de sortie avec les résultats
            outputDiv.innerHTML = `
                <h5><i class="bi bi-check-circle"></i> Résultat du Hachage SHA-256 :</h5>
                <p><strong>Mot de passe original :</strong> <span id="originalPassword1">${password}</span></p>
                <p><strong>Hash SHA-256 :</strong></p>
                <div class="code-block">
                    <pre id="hashedPassword1">${hashHex}</pre>
                </div>
                <div class="alert alert-success mt-3">
                    <i class="bi bi-info-circle"></i>
                    <strong>Observation :</strong> Le hash est toujours de 64 caractères, 
                    quelle que soit la longueur du mot de passe original. Il est impossible 
                    de retrouver le mot de passe à partir du hash !
                </div>
            `;
        }

        // ============================================
        // FONCTION : MASQUER UNE CARTE BANCAIRE
        // ============================================
        function maskCard() {
            const card = document.getElementById('cardInput').value;
            
            if (!card) {
                alert('Veuillez entrer un numéro de carte');
                return;
            }

            // Retirer les espaces et tirets
            const cleanCard = card.replace(/[\s-]/g, '');
            
            // Vérifier que c'est un numéro valide
            if (cleanCard.length < 4) {
                alert('Numéro de carte invalide (trop court)');
                return;
            }

            // Garder les 4 derniers chiffres
            const last4 = cleanCard.slice(-4);
            const maskedCard = '****-****-****-' + last4;

            // Afficher les résultats
            document.getElementById('originalCard').textContent = card;
            document.getElementById('maskedCard').textContent = maskedCard;
            document.getElementById('maskOutput').style.display = 'block';
        }

        // ============================================
        // FONCTION : SÉCURISER UN JSON COMPLET
        // ============================================
        async function secureJson() {
            const unsafeJsonText = document.getElementById('unsafeJson').value;
            
            try {
                // Parser le JSON
                const unsafeData = JSON.parse(unsafeJsonText);
                
                // Créer une copie sécurisée
                const secureData = { ...unsafeData };
                
                // 1. Hacher le mot de passe
                if (secureData.mot_de_passe) {
                    const encoder = new TextEncoder();
                    const data = encoder.encode(secureData.mot_de_passe);
                    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
                    const hashArray = Array.from(new Uint8Array(hashBuffer));
                    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
                    secureData.mot_de_passe_hash = hashHex;
                    delete secureData.mot_de_passe;
                }
                
                // 2. Masquer la carte bancaire
                if (secureData.carte) {
                    const cleanCard = secureData.carte.replace(/[\s-]/g, '');
                    const last4 = cleanCard.slice(-4);
                    secureData.carte = '****-****-****-' + last4;
                }
                
                // 3. Masquer le téléphone
                if (secureData.telephone) {
                    const tel = secureData.telephone;
                    secureData.telephone = tel.slice(0, 2) + '********' + tel.slice(-2);
                }
                
                // Afficher le JSON sécurisé
                document.getElementById('safeJson').value = JSON.stringify(secureData, null, 2);
                document.getElementById('jsonSuccessAlert').style.display = 'block';
                
            } catch (error) {
                alert('Erreur lors du traitement du JSON : ' + error.message);
            }
        }

        // ============================================
        // ANIMATION AU CHARGEMENT DE LA PAGE
        // ============================================
        document.addEventListener('DOMContentLoaded', function() {
            console.log('📚 Tutoriel de Sécurité JSON chargé avec succès !');
            console.log('🔒 MODE 83 - Formation Développement Web');
            
            // Ajouter des effets au survol des cartes
            const cards = document.querySelectorAll('.content-card');
            cards.forEach(card => {
                card.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-5px)';
                });
                card.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0)';
                });
            });
        });

        // ============================================
        // GESTION DES ONGLETS (Bootstrap)
        // ============================================
        const triggerTabList = document.querySelectorAll('#mainTabs button');
        triggerTabList.forEach(triggerEl => {
            triggerEl.addEventListener('click', function() {
                // Animation lors du changement d'onglet
                const targetId = this.getAttribute('data-bs-target');
                const targetPane = document.querySelector(targetId);
                
                if (targetPane) {
                    targetPane.style.opacity = '0';
                    setTimeout(() => {
                        targetPane.style.opacity = '1';
                    }, 100);
                }
            });
        });