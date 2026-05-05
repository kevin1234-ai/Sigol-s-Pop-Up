// Get the modal element
const modal = document.getElementById('modal');

// Open modal function
function openModal() {
    modal.classList.add('show');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

// Close modal function
function closeModal() {
    modal.classList.remove('show');
    document.body.style.overflow = 'auto'; // Restore scrolling
}

// Close modal when pressing Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' && modal.classList.contains('show')) {
        closeModal();
    }
});

// Close modal when clicking outside the modal content
modal.addEventListener('click', function(event) {
    if (event.target === modal.querySelector('.modal-overlay')) {
        closeModal();
    }
});
