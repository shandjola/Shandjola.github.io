let currentService = "";
const myModal = new bootstrap.Modal(document.getElementById('serviceModal'));

function openService(serviceName) {
    currentService = serviceName;
    document.getElementById('modalTitle').innerText = "Options : " + serviceName;
    myModal.show();
}

function handleAction(actionType) {
    if (actionType === 'paiements') {
        alert("Chargement de l'historique des paiements pour : " + currentService);
    } else {
        alert("Récupération de la liste des taxes pour : " + currentService);
    }
    myModal.hide();
}