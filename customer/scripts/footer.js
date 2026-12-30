    async function loadFooter() {
        const response = await fetch('footer.html');
        const data = await response.text();
        document.getElementById('footer').innerHTML = data;
    }

    // Call the function when the DOM is fully loaded
    loadFooter();