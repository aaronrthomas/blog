document.getElementById('read-more-btn').addEventListener('click', function() {
    const moreInfo = document.getElementById('more-info');
    if (moreInfo.style.display === 'none') {
        moreInfo.style.display = 'block';
        this.textContent = 'Read Less';
    } else {
        moreInfo.style.display = 'none';
        this.textContent = 'Read More';
    }
});
