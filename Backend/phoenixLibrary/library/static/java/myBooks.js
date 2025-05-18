const books = document.querySelector(".books");
const modal = document.querySelector(".modal");

function getCookie(name) {
  let cookieValue = null;
  if (document.cookie && document.cookie !== '') {
    const cookies = document.cookie.split(';');
    for (let i = 0; i < cookies.length; i++) {
      const cookie = cookies[i].trim();
      if (cookie.startsWith(name + '=')) {
        cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
        break;
      }
    }
  }
  return cookieValue;
}

function returnBook(id) {
    fetch(`/mybooks/${id}`, {
      method: 'POST',
      headers: {
        'X-CSRFToken': getCookie('csrftoken'), 
      },
    })
    .then(res => res.json())
    .then(data => {
      if(data.success)
        alert("Book Returned Successfully");
      else
        alert('Error: ' + (data.error || 'Could not return book'));
      window.location.reload();
    })
}

function preventClickOutside(e) {
  e.preventDefault();
}

function hideModal() {
  modal.style.display = "none";
  books.style.filter = "none";
  document.removeEventListener("click", preventClickOutside);
}

function showModal(id) {
  modal.style.display = "block";
  books.style.filter = "blur(1px)";
  document.addEventListener("click", preventClickOutside);
  modal.addEventListener(
    "click",
    function (e) {
      if (e.target.classList.contains("return")) {
        hideModal();
        returnBook(id);
      } else if (e.target.classList.contains("cancel")) {
        hideModal();
      }
    },
    { once: true }
  );
}

books.addEventListener("click", function (e) {
  if (e.target.classList.contains("return")) {
    const id = e.target.getAttribute("data-id");
    showModal(id);
  }
});