const service = document.querySelector('#service');
const details = document.querySelector('#details');
document.querySelectorAll('[data-service]').forEach(link => {
  link.addEventListener('click', () => {
    service.value = link.dataset.service;
  });
});
document.querySelector('#request').addEventListener('submit', event => {
  event.preventDefault();
  const subject = encodeURIComponent('NetInfra — ' + service.value);
  const body = encodeURIComponent(details.value.trim());
  window.location.href = 'mailto:info@netinfra.uz?subject=' + subject + '&body=' + body;
});
