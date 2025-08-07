const words = [
  "Создаём сайты",
  "Пишем ботов",
  "Защищаем данные",
  "Автоматизируем процессы"
];
let i = 0, j = 0, current = '', isDeleting = false;
const typed = document.getElementById('typed');
const cursor = document.querySelector('.cursor');

function type() {
  if (i < words.length) {
    if (!isDeleting && j <= words[i].length) {
      current = words[i].substring(0, j++);
      typed.textContent = current;
      setTimeout(type, 80);
    } else if (isDeleting && j >= 0) {
      current = words[i].substring(0, j--);
      typed.textContent = current;
      setTimeout(type, 40);
    } else if (!isDeleting) {
      isDeleting = true;
      setTimeout(type, 1000);
    } else {
      isDeleting = false;
      i = (i + 1) % words.length;
      setTimeout(type, 400);
    }
  }
}
type();
setInterval(() => cursor.classList.toggle('active'), 400);

document.getElementById('showContactIsland').addEventListener('click', function() {
  document.getElementById('contactIsland').style.display = 'block';
});
document.getElementById('closeContactIsland').addEventListener('click', function() {
  document.getElementById('contactIsland').style.display = 'none';
});
document.getElementById('emailBtn').addEventListener('click', function() {
  window.open('https://mail.google.com/mail/?view=cm&fs=1&to=werrfoxx@gmail.com', '_blank');
});