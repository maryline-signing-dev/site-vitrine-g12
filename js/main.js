(function () {
  var burger = document.querySelector('.burger');
  var menu = document.getElementById('menu');
  burger.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  menu.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  });
  document.getElementById('an').textContent = new Date().getFullYear();

  // Formulaire : ouvre le client e-mail. Remplacez l'adresse ci-dessous.
  var EMAIL = 'contact@exemple.com';
  var form = document.getElementById('form');
  var note = document.getElementById('note');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = new FormData(form);
    if (!f.get('nom').trim() || !f.get('contact').trim() || !f.get('msg').trim()) {
      note.textContent = 'Merci de remplir les trois champs.';
      return;
    }
    var body = 'Nom : ' + f.get('nom') + '\nContact : ' + f.get('contact') + '\n\n' + f.get('msg');
    window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Message depuis le site G12') + '&body=' + encodeURIComponent(body);
    note.textContent = 'Votre application e-mail s\'ouvre pour envoyer le message.';
  });
})();
