const feedbackForm = document.getElementById('feedbackForm');
const thankYouMessage = document.getElementById('thankYouMessage');

const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const ratingStars = document.getElementById('ratingStars').querySelectorAll('.star');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const ratingError = document.getElementById('ratingError');
const messageError = document.getElementById('messageError');

const charCount = document.getElementById('charCount');

let selectedRating = 0;

// Helper
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Real-time rating hover & click
ratingStars.forEach(star => {
  star.addEventListener('mouseover', () => {
    const val = parseInt(star.dataset.value);
    highlightStars(val);
  });
  star.addEventListener('mouseout', () => {
    highlightStars(selectedRating);
  });
  star.addEventListener('click', () => {
    selectedRating = parseInt(star.dataset.value);
    highlightStars(selectedRating);
  });
});

function highlightStars(val) {
  ratingStars.forEach(star => {
    if (parseInt(star.dataset.value) <= val) {
      star.classList.add('selected');
    } else {
      star.classList.remove('selected');
    }
  });
}

// Character counter for message
messageInput.addEventListener('input', () => {
  charCount.textContent = messageInput.value.length;
});

// Validation logic
function validateForm() {
  let valid = true;

  // Name
  if (nameInput.value.trim() === '') {
    nameError.textContent = 'Name is required.';
    valid = false;
  } else {
    nameError.textContent = '';
  }

  // Email
  if (emailInput.value.trim() === '') {
    emailError.textContent = 'Email is required.';
    valid = false;
  } else if (!isValidEmail(emailInput.value)) {
    emailError.textContent = 'Enter a valid email address.';
    valid = false;
  } else {
    emailError.textContent = '';
  }

  // Rating
  if (selectedRating === 0) {
    ratingError.textContent = 'Please choose a rating.';
    valid = false;
  } else {
    ratingError.textContent = '';
  }

  // Message
  if (messageInput.value.trim() === '') {
    messageError.textContent = 'Message is required.';
    valid = false;
  } else if (messageInput.value.trim().length < 10) {
    messageError.textContent = 'Message should be at least 10 characters.';
    valid = false;
  } else {
    messageError.textContent = '';
  }

  return valid;
}

// On submit
feedbackForm.addEventListener('submit', (e) => {
  e.preventDefault();

  if (validateForm()) {
    // Simulate loading
    const submitBtn = document.getElementById('submitBtn');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting...';

    setTimeout(() => {
      feedbackForm.style.display = 'none';
      thankYouMessage.style.display = 'block';
    }, 800);
  }
});
